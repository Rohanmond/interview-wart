// 02 · inside an I/O callback: setTimeout(0) vs setImmediate vs nextTick
import { readFile } from 'node:fs';

readFile(import.meta.filename ?? process.argv[1], () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
  process.nextTick(() => console.log('nextTick'));
  console.log('io callback');
});
