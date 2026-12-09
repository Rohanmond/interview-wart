/**
 * GIVEN: writes data/sales.csv with N rows (default 1,000,000, about 70 MB) using a stream with proper backpressure.
 *   npm run be run -- labs/day-03-streams/generate-sales-csv.ts 1000000
 * Read this file too: it is a correct example of handling write() === false with 'drain'.
 */
import { createWriteStream, mkdirSync } from 'node:fs';
import { once } from 'node:events';
import { resolve } from 'node:path';
import { saleRow } from './src/sales-source';

const rows = Number(process.argv[2] ?? 1_000_000);
const dir = resolve(process.cwd(), 'labs/day-03-streams/data');
mkdirSync(dir, { recursive: true });
const file = resolve(dir, 'sales.csv');
const out = createWriteStream(file);

const start = Date.now();
let drains = 0;
if (!out.write('id,showroom,model,price_paise,sold_at\n')) await once(out, 'drain');
for (let i = 0; i < rows; i++) {
  if (!out.write(saleRow(i) + '\n')) {
    drains++;
    await once(out, 'drain'); // backpressure: wait until the OS has flushed the buffer
  }
}
out.end();
await once(out, 'finish');
console.log(`wrote ${rows.toLocaleString()} rows to ${file} in ${Date.now() - start} ms (waited for 'drain' ${drains} times)`);
