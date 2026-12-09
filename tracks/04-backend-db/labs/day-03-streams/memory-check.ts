/**
 * GIVEN: proves salesByModel runs in constant memory.
 * The test runs this with `node --max-old-space-size=48`. 1.5M rows is about 100 MB of CSV, so a solution
 * that buffers the file (or every line) crashes with "heap out of memory".
 *   node --max-old-space-size=48 --import tsx labs/day-03-streams/memory-check.ts 1500000
 */
import { salesByModel } from './src/aggregate';
import { salesCsvStream } from './src/sales-source';

const rows = Number(process.argv[2] ?? 1_500_000);
const totals = await salesByModel(salesCsvStream(rows));
console.log(JSON.stringify(totals));
