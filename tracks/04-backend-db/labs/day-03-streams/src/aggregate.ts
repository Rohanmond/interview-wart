import type { Readable } from 'node:stream';

export interface ModelTotals {
  count: number;
  revenuePaise: number;
}

/**
 * Day 3 · Task B — YOUR FILE. Spec in ../README.md.
 *
 * Read a sales CSV (header: id,showroom,model,price_paise,sold_at) from `input` and return totals per model.
 * Constant memory: never hold the whole file. Use stream.pipeline (or for await) + your lineSplitter().
 * Reject with an Error that mentions the 1-based line number for a malformed row.
 */
export async function salesByModel(input: Readable): Promise<Record<string, ModelTotals>> {
  // TODO(Rohan): implement.
  void input;
  throw new Error('salesByModel: not implemented yet');
}
