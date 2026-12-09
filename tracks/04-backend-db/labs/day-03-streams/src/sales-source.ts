import { Readable } from 'node:stream';

/** GIVEN: a lazy CSV source. Rows are generated on demand, never all in memory. Used by the tests and generator. */
export const MODELS = ['Pulsar 150', 'Pulsar NS200', 'Dominar 400', 'Chetak EV', 'Platina 110'];
export const PRICES: Record<string, number> = {
  'Pulsar 150': 14_999_900,
  'Pulsar NS200': 15_899_900,
  'Dominar 400': 23_499_900,
  'Chetak EV': 11_999_900,
  'Platina 110': 7_199_900,
};
const SHOWROOMS = ['Indiranagar', 'Koramangala', 'Whitefield'];

export function saleRow(i: number): string {
  const model = MODELS[i % MODELS.length];
  const day = String((i % 28) + 1).padStart(2, '0');
  return `${i + 1},${SHOWROOMS[i % SHOWROOMS.length]},${model},${PRICES[model]},2026-11-${day}T10:00:00Z`;
}

/** Expected totals for `rows` generated rows (computed with math, not by reading the data). */
export function expectedTotals(rows: number): Record<string, { count: number; revenuePaise: number }> {
  const out: Record<string, { count: number; revenuePaise: number }> = {};
  MODELS.forEach((m, idx) => {
    const count = Math.floor(rows / MODELS.length) + (idx < rows % MODELS.length ? 1 : 0);
    if (count > 0) out[m] = { count, revenuePaise: count * PRICES[m] };
  });
  return out;
}

/** A Readable that yields the CSV in ~64 KB string chunks, cut at arbitrary points (not on line boundaries). */
export function salesCsvStream(rows: number): Readable {
  function* gen() {
    let buf = 'id,showroom,model,price_paise,sold_at\n';
    for (let i = 0; i < rows; i++) {
      buf += saleRow(i) + '\n';
      if (buf.length >= 65_536) {
        const cut = 65_536 - 17; // deliberately mid-line
        yield buf.slice(0, cut);
        buf = buf.slice(cut);
      }
    }
    if (buf) yield buf;
  }
  return Readable.from(gen(), { objectMode: false });
}
