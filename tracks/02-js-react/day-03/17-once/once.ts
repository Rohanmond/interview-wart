import { isMain } from '../../lib/harness';

/** #17 · once — full spec in README.md. */
export function once<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {
  // TODO(Rohan): implement.
  throw new Error('once: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run js run -- day-03/17-once/once.ts
if (isMain(import.meta.url)) {
  const init = once(() => {
    console.log('connecting to DB…');
    return { connected: true };
  });
  console.log(init());
  console.log(init()); // no "connecting" log the second time
}
