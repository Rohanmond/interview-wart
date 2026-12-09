/**
 * Day 2 · exploration (not tested). Run it, read the timings, answer the README questions.
 *
 *   npm run be run -- labs/day-02-event-loop/threadpool-explore.ts
 *   UV_THREADPOOL_SIZE=8 npm run be run -- labs/day-02-event-loop/threadpool-explore.ts
 *
 * crypto.pbkdf2 runs on libuv's thread pool (default size 4). Six of them are started at once.
 */
import { pbkdf2 } from 'node:crypto';

const start = Date.now();
for (let i = 1; i <= 6; i++) {
  pbkdf2('password', 'salt', 200_000, 64, 'sha512', () => {
    console.log(`hash ${i} done after ${Date.now() - start} ms`);
  });
}

// Meanwhile, is the event loop itself blocked? This timer measures loop lag.
const tick = setInterval(() => console.log(`  loop tick at ${Date.now() - start} ms (the main thread is free)`), 100);
setTimeout(() => clearInterval(tick), 1500);
