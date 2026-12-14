import { isMain } from '../../lib/harness';

export interface ThrottleOptions {
  leading?: boolean;
  trailing?: boolean;
}

export interface Throttled<A extends unknown[], R> {
  (this: unknown, ...args: A): R | undefined;
  cancel(): void;
}

/** Spec: README.md in this folder. */
export function throttle<A extends unknown[], R>(
  fn: (...args: A) => R,
  wait: number,
  options: ThrottleOptions = {},
): Throttled<A, R> {
  // TODO(Rohan)
  throw new Error('throttle: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run sjs run -- day-05/throttle/solution.ts
if (isMain(import.meta.url)) {
  const start = Date.now();
  const log = throttle((i: number) => console.log(`${Date.now() - start}ms call #${i}`), 100);
  let i = 0;
  const id = setInterval(() => {
    log(++i);
    if (i === 35) clearInterval(id);
  }, 10); // expect lines near 0, 100, 200, 300, 400ms
}
