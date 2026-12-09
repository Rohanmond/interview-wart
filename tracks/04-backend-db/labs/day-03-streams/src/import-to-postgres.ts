import type { Pool } from 'pg';

/**
 * Day 3 · Task C (needs Docker: `npm run db:up`) — YOUR FILE. Spec in ../README.md.
 *
 * Stream the CSV file at `filePath` into the `sales_import` table using Postgres COPY ... FROM STDIN,
 * via `pg-copy-streams` and `stream/promises` pipeline. Return the number of rows imported.
 * Truncate the table first so the function is re-runnable.
 */
export async function importSalesCsv(filePath: string, pool: Pool): Promise<number> {
  // TODO(Rohan): implement.
  void filePath;
  void pool;
  throw new Error('importSalesCsv: not implemented yet');
}
