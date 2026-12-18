// Sanity checks for the mock API itself (not an exercise).
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startMockApi } from './testing';

let api: Awaited<ReturnType<typeof startMockApi>>;
beforeAll(async () => (api = await startMockApi()));
afterAll(() => api.close());

const get = (p: string) => fetch(api.baseUrl + p).then(async (r) => ({ status: r.status, body: await r.json() }));

describe('mock API', () => {
  it('searches contacts', async () => {
    const r = await get('/contacts/search?q=acme&limit=3');
    expect(r.status).toBe(200);
    expect(r.body.contacts).toHaveLength(3);
    expect(r.body.total).toBeGreaterThan(3);
  });
  it('400 on empty query, 500 on "boom"', async () => {
    expect((await get('/contacts/search?q=')).status).toBe(400);
    expect((await get('/contacts/search?q=boom')).status).toBe(500);
  });
  it('pages opportunities and enforces versions', async () => {
    const page = await get('/pipelines/p_small/opportunities?limit=10');
    expect(page.body.opportunities).toHaveLength(10);
    const opp = page.body.opportunities.find((o: any) => o.id !== 'o_fail');
    const patch = (version: number) =>
      fetch(`${api.baseUrl}/opportunities/${opp.id}`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ version, stageId: 's_small_2' }) });
    const ok = await patch(opp.version);
    expect(ok.status).toBe(200);
    expect((await ok.json()).opportunity.version).toBe(opp.version + 1);
    const stale = await patch(opp.version);
    expect(stale.status).toBe(409);
    expect((await stale.json()).error.current.stageId).toBe('s_small_2');
  });
  it('custom fields include an unknown type', async () => {
    const r = await get('/custom-fields?model=opportunity');
    expect(r.body.fields.some((f: any) => f.type === 'rating')).toBe(true);
  });
});
