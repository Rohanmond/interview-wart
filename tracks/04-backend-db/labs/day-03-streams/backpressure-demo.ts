/**
 * GIVEN · exploration (not tested). See what backpressure looks like.
 *   npm run be run -- labs/day-03-streams/backpressure-demo.ts
 *
 * A fast producer writes into a slow consumer (10 ms per chunk, highWaterMark 4 chunks).
 * Version 1 ignores write()'s return value. Version 2 respects it. Compare the buffered size over time.
 */
import { once } from 'node:events';
import { Writable } from 'node:stream';

function slowSink(name: string) {
  return new Writable({
    objectMode: true,
    highWaterMark: 4,
    write(_chunk, _enc, cb) {
      setTimeout(cb, 10);
    },
  }).on('finish', () => console.log(`${name}: finished`));
}

async function ignoreBackpressure() {
  const sink = slowSink('ignore');
  for (let i = 0; i < 200; i++) sink.write(i); // never waits
  console.log(`ignore: buffered right after the loop = ${sink.writableLength} chunks (memory grows unbounded)`);
  sink.end();
  await once(sink, 'finish');
}

async function respectBackpressure() {
  const sink = slowSink('respect');
  let maxBuffered = 0;
  for (let i = 0; i < 200; i++) {
    if (!sink.write(i)) await once(sink, 'drain');
    maxBuffered = Math.max(maxBuffered, sink.writableLength);
  }
  console.log(`respect: max buffered = ${maxBuffered} chunks (bounded by highWaterMark)`);
  sink.end();
  await once(sink, 'finish');
}

await ignoreBackpressure();
await respectBackpressure();
console.log('\nQuestion: which of these would take down a server that streams a 5 GB upload to S3, and why?');
