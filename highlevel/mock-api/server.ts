/**
 * A small fake "HighLevel-style" CRM API, so the build exercises feel like the real round
 * (where you wire a component to the company's existing API).
 *
 *   npm run hl api            → http://localhost:4010  (slow, flaky, like production)
 *   npm run hl dev            → API + Vue playground on http://localhost:5175 (calls /api/...)
 *   HL_LATENCY=0 HL_FAIL=0 npm run hl api   → instant and reliable
 *
 * Endpoints (all JSON, CORS open):
 *   GET   /contacts/search?q=acme&limit=10      → { contacts, total }        q is required (400 if empty)
 *                                                  a query containing "boom" → 500 (to see your error state)
 *                                                  1-character queries are SLOW (≈900 ms), longer ones fast,
 *                                                  so typing "ac" quickly makes responses arrive out of order.
 *   GET   /pipelines                              → { pipelines }
 *   GET   /pipelines/:id/opportunities?stageId=&cursor=&limit=50
 *                                                 → { opportunities, nextCursor, total }   ordered by position
 *   GET   /opportunities/:id                      → { opportunity }
 *   PATCH /opportunities/:id  { version, stageId?, position?, customFields? }
 *                                                 → 200 { opportunity }  (version + 1)
 *                                                 → 409 { error: { code: 'VERSION_CONFLICT', current } } if version is stale
 *                                                 → 500 for the card "Always fails to move", and randomly (HL_FAIL, default 10%)
 *         header x-mutation-id: <your id>  is echoed on the /events stream so you can ignore your own change.
 *   GET   /custom-fields?model=opportunity        → { fields }   (includes one type the UI won't know: 'rating')
 *   GET   /events                                 → Server-Sent Events. Every HL_REALTIME ms (default 8000) "Priya"
 *                                                    moves a random deal on the small board. Data: OpportunityUpdatedEvent.
 */
import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import { pathToFileURL } from 'node:url';
import { createDb, seeded } from './data';
import type { ApiErrorBody, Opportunity, OpportunityUpdatedEvent } from './types';

export interface MockApiOptions {
  /** Extra delay per request in ms. Default: production-like (80–900 ms). */
  latency?: (path: string, url: URL) => number;
  /** Chance (0–1) that a PATCH fails with 500. Default 0.1. */
  failRate?: number;
  /** How often another user moves a card (ms). 0 = never. Default 8000. */
  realtimeMs?: number;
  seed?: number;
}

const defaultLatency = (path: string, url: URL) => {
  if (path === '/contacts/search') return (url.searchParams.get('q') ?? '').trim().length <= 1 ? 900 : 120 + Math.random() * 200;
  return 80 + Math.random() * 400;
};

export function createMockApi(options: MockApiOptions = {}): Server {
  const db = createDb(options.seed);
  const latency = options.latency ?? defaultLatency;
  const failRate = options.failRate ?? 0.1;
  const rand = seeded(7);
  const listeners = new Set<ServerResponse>();

  const broadcast = (event: OpportunityUpdatedEvent) => {
    const line = `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`;
    for (const res of listeners) res.write(line);
  };

  const send = (res: ServerResponse, status: number, body: unknown) => {
    res.writeHead(status, { 'content-type': 'application/json' });
    res.end(JSON.stringify(body));
  };
  const fail = (res: ServerResponse, status: number, code: string, message: string, extra: Partial<ApiErrorBody['error']> = {}) =>
    send(res, status, { error: { code, message, ...extra } } satisfies ApiErrorBody);

  const readBody = (req: IncomingMessage) =>
    new Promise<any>((resolve) => {
      let raw = '';
      req.on('data', (c) => (raw += c));
      req.on('end', () => {
        try {
          resolve(raw ? JSON.parse(raw) : {});
        } catch {
          resolve(undefined);
        }
      });
    });

  const write = (opp: Opportunity, patch: Partial<Opportunity>): Opportunity => {
    const next = { ...opp, ...patch, version: opp.version + 1, updatedAt: new Date().toISOString() };
    db.opportunities.set(opp.id, next);
    return next;
  };

  const server = createServer(async (req, res) => {
    res.setHeader('access-control-allow-origin', '*');
    res.setHeader('access-control-allow-headers', 'content-type, x-mutation-id, authorization');
    res.setHeader('access-control-allow-methods', 'GET, PATCH, OPTIONS');
    if (req.method === 'OPTIONS') return res.writeHead(204).end();

    const url = new URL(req.url ?? '/', 'http://localhost');
    const path = url.pathname.replace(/\/+$/, '') || '/';

    if (req.method === 'GET' && path === '/events') {
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache', connection: 'keep-alive' });
      res.write(': connected\n\n');
      listeners.add(res);
      req.on('close', () => listeners.delete(res));
      return;
    }

    const wait = latency(path, url);
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    if (res.destroyed) return; // client aborted while we "worked"

    // GET /contacts/search
    if (req.method === 'GET' && path === '/contacts/search') {
      const q = (url.searchParams.get('q') ?? '').trim().toLowerCase();
      const limit = Math.min(Number(url.searchParams.get('limit') ?? 10) || 10, 50);
      if (!q) return fail(res, 400, 'QUERY_REQUIRED', 'q is required');
      if (q.includes('boom')) return fail(res, 500, 'INTERNAL', 'Search is having a bad day');
      const hits = db.contacts.filter(
        (c) => c.name.toLowerCase().includes(q) || c.email.includes(q) || c.companyName.toLowerCase().includes(q),
      );
      return send(res, 200, { contacts: hits.slice(0, limit), total: hits.length });
    }

    if (req.method === 'GET' && path === '/pipelines') return send(res, 200, { pipelines: db.pipelines });

    // GET /pipelines/:id/opportunities
    let m = /^\/pipelines\/([^/]+)\/opportunities$/.exec(path);
    if (req.method === 'GET' && m) {
      const pipeline = db.pipelines.find((p) => p.id === m![1]);
      if (!pipeline) return fail(res, 404, 'NOT_FOUND', 'No such pipeline');
      const stageId = url.searchParams.get('stageId');
      const limit = Math.min(Number(url.searchParams.get('limit') ?? 50) || 50, 200);
      const cursor = Number(url.searchParams.get('cursor') ?? 0) || 0;
      const all = [...db.opportunities.values()]
        .filter((o) => o.pipelineId === pipeline.id && (!stageId || o.stageId === stageId))
        .sort((a, b) => a.position - b.position || a.id.localeCompare(b.id));
      const page = all.slice(cursor, cursor + limit);
      const nextCursor = cursor + limit < all.length ? String(cursor + limit) : null;
      return send(res, 200, { opportunities: page, nextCursor, total: all.length });
    }

    m = /^\/opportunities\/([^/]+)$/.exec(path);
    if (m) {
      const opp = db.opportunities.get(m[1]);
      if (!opp) return fail(res, 404, 'NOT_FOUND', 'No such opportunity');
      if (req.method === 'GET') return send(res, 200, { opportunity: opp });
      if (req.method === 'PATCH') {
        const body = await readBody(req);
        if (!body || typeof body.version !== 'number') return fail(res, 400, 'BAD_REQUEST', 'Body must be JSON with a numeric version');
        if (body.version !== opp.version) {
          return fail(res, 409, 'VERSION_CONFLICT', 'Someone else changed this deal', { current: opp });
        }
        if (opp.id === 'o_fail' || rand() < failRate) return fail(res, 500, 'INTERNAL', 'Could not save, try again');
        if (body.stageId && !db.pipelines.some((p) => p.id === opp.pipelineId && p.stages.some((s) => s.id === body.stageId))) {
          return fail(res, 422, 'INVALID_STAGE', 'Stage is not in this pipeline');
        }
        const patch: Partial<Opportunity> = {};
        if (body.stageId) patch.stageId = body.stageId;
        if (typeof body.position === 'number') patch.position = body.position;
        if (body.customFields) patch.customFields = { ...opp.customFields, ...body.customFields };
        const next = write(opp, patch);
        const mutationId = req.headers['x-mutation-id'];
        broadcast({ type: 'opportunity.updated', opportunity: next, actor: 'you', mutationId: typeof mutationId === 'string' ? mutationId : null });
        return send(res, 200, { opportunity: next });
      }
    }

    if (req.method === 'GET' && path === '/custom-fields') return send(res, 200, { fields: db.customFields });

    return fail(res, 404, 'NOT_FOUND', `No route for ${req.method} ${path}`);
  });

  const realtimeMs = options.realtimeMs ?? 8000;
  if (realtimeMs > 0) {
    const timer = setInterval(() => {
      if (listeners.size === 0) return;
      const small = db.pipelines[0];
      const deals = [...db.opportunities.values()].filter((o) => o.pipelineId === small.id && o.id !== 'o_fail');
      const deal = deals[Math.floor(rand() * deals.length)];
      const others = small.stages.filter((s) => s.id !== deal.stageId);
      const stage = others[Math.floor(rand() * others.length)];
      const next = write(deal, { stageId: stage.id, position: Date.now() % 1e6 });
      broadcast({ type: 'opportunity.updated', opportunity: next, actor: 'Priya (another user)', mutationId: null });
    }, realtimeMs);
    server.on('close', () => clearInterval(timer));
  }
  server.on('close', () => listeners.forEach((r) => r.end()));
  return server;
}

// npm run hl api
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 4010);
  const fixed = process.env.HL_LATENCY;
  const server = createMockApi({
    latency: fixed !== undefined ? () => Number(fixed) : undefined,
    failRate: process.env.HL_FAIL !== undefined ? Number(process.env.HL_FAIL) : undefined,
    realtimeMs: process.env.HL_REALTIME !== undefined ? Number(process.env.HL_REALTIME) : undefined,
  });
  server.listen(port, () => {
    console.log(`Mock HighLevel API on http://localhost:${port}`);
    console.log('  try: curl "http://localhost:4010/contacts/search?q=acme&limit=3"');
  });
}
