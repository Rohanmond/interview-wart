import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import pg from 'pg';
import { describe, expect, it } from 'vitest';
import { salesByModel } from './src/aggregate';
import { importSalesCsv } from './src/import-to-postgres';
import { lineSplitter } from './src/lines';
import { expectedTotals, saleRow } from './src/sales-source';

/** Push the given chunks through lineSplitter and collect what comes out. */
async function split(chunks: (string | Buffer)[]): Promise<unknown[]> {
  const out: unknown[] = [];
  await pipeline(Readable.from(chunks, { objectMode: false }), lineSplitter(), async function (source) {
    for await (const line of source) out.push(line);
  });
  return out;
}

describe('Day 3 · Task A · lineSplitter', () => {
  it('splits simple lines', async () => {
    expect(await split(['a\nb\nc\n'])).toEqual(['a', 'b', 'c']);
  });
  it('joins lines that are split across chunks', async () => {
    expect(await split(['ab', 'c\nde', 'f\n', 'g'])).toEqual(['abc', 'def', 'g']);
  });
  it('emits the last line even without a trailing newline', async () => {
    expect(await split(['x\ny'])).toEqual(['x', 'y']);
  });
  it('handles \\r\\n line endings, even when \\r and \\n are in different chunks', async () => {
    expect(await split(['a\r', '\nb\r\nc'])).toEqual(['a', 'b', 'c']);
  });
  it('skips empty lines', async () => {
    expect(await split(['a\n\n\nb\n\n'])).toEqual(['a', 'b']);
  });
  it('decodes multi-byte UTF-8 split across Buffer chunks (₹ is 3 bytes)', async () => {
    const bytes = Buffer.from('price ₹1,49,999\nnext\n', 'utf8');
    const cut = bytes.indexOf(0xe2) + 1; // split inside the ₹ character
    expect(await split([bytes.subarray(0, cut), bytes.subarray(cut)])).toEqual(['price ₹1,49,999', 'next']);
  });
  it('outputs strings, one line per chunk (objectMode)', async () => {
    const out = await split(['one\ntwo\n']);
    expect(out.every((l) => typeof l === 'string')).toBe(true);
  });
});

describe('Day 3 · Task B · salesByModel', () => {
  const csv = (rows: string[]) => Readable.from(['id,showroom,model,price_paise,sold_at\n' + rows.join('\n')]);

  it('totals count and revenue per model, skipping the header', async () => {
    const result = await salesByModel(
      csv([
        '1,Indiranagar,Pulsar 150,14999900,2026-11-01T10:00:00Z',
        '2,Koramangala,Dominar 400,23499900,2026-11-01T11:00:00Z',
        '3,Indiranagar,Pulsar 150,14999900,2026-11-02T10:00:00Z',
      ]),
    );
    expect(result).toEqual({
      'Pulsar 150': { count: 2, revenuePaise: 29_999_800 },
      'Dominar 400': { count: 1, revenuePaise: 23_499_900 },
    });
  });

  it('works when chunks cut rows in half', async () => {
    const text = 'id,showroom,model,price_paise,sold_at\n' + [0, 1, 2, 3, 4, 5, 6].map(saleRow).join('\n') + '\n';
    const chunks = text.match(/.{1,7}/gs)!; // 7-character chunks
    expect(await salesByModel(Readable.from(chunks))).toEqual(expectedTotals(7));
  });

  it('rejects a malformed row and names its line number', async () => {
    await expect(
      salesByModel(csv(['1,Indiranagar,Pulsar 150,14999900,2026-11-01T10:00:00Z', '2,Koramangala,BROKEN ROW'])),
    ).rejects.toThrow(/line 3/);
  });

  it('rejects a non-integer price', async () => {
    await expect(salesByModel(csv(['1,Indiranagar,Pulsar 150,abc,2026-11-01T10:00:00Z']))).rejects.toThrow(/line 2/);
  });

  it('constant memory: 1.5M rows (~100 MB) under a 48 MB heap limit', () => {
    const script = resolve(process.cwd(), 'labs/day-03-streams/memory-check.ts');
    const out = spawnSync(process.execPath, ['--max-old-space-size=48', '--import', 'tsx', script, '1500000'], {
      encoding: 'utf8',
      timeout: 120_000,
    });
    expect(out.stderr, 'crashed: did you buffer the whole file or every line?').not.toMatch(/heap out of memory/i);
    expect(out.status).toBe(0);
    expect(JSON.parse(out.stdout)).toEqual(expectedTotals(1_500_000));
  }, 150_000);
});

/** Task C runs only when Postgres is reachable (npm run db:up). */
const DATABASE_URL = process.env.DATABASE_URL ?? 'postgres://wart:wart@localhost:5432/wart';
async function dbUp(): Promise<boolean> {
  const client = new pg.Client({ connectionString: DATABASE_URL, connectionTimeoutMillis: 1000 });
  try {
    await client.connect();
    await client.end();
    return true;
  } catch {
    return false;
  }
}
const hasDb = await dbUp();

describe.skipIf(!hasDb)('Day 3 · Task C · COPY into Postgres (needs `npm run db:up`)', () => {
  it('imports every row with COPY and is re-runnable', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'wart-'));
    const file = join(dir, 'sales.csv');
    writeFileSync(file, 'id,showroom,model,price_paise,sold_at\n' + Array.from({ length: 5000 }, (_, i) => saleRow(i)).join('\n') + '\n');
    const pool = new pg.Pool({ connectionString: DATABASE_URL });
    try {
      expect(await importSalesCsv(file, pool)).toBe(5000);
      expect(await importSalesCsv(file, pool)).toBe(5000); // truncates first, so a second run works
      const { rows } = await pool.query('SELECT count(*)::int AS n, sum(price_paise)::bigint AS total FROM sales_import');
      expect(rows[0].n).toBe(5000);
      const expected = Object.values(expectedTotals(5000)).reduce((s, t) => s + t.revenuePaise, 0);
      expect(Number(rows[0].total)).toBe(expected);
    } finally {
      await pool.end();
    }
  });
});

if (!hasDb) {
  describe('Day 3 · Task C', () => {
    it.skip('skipped: Postgres is not running (start it with `npm run db:up`, then re-run)', () => {});
  });
}
