import { isMain, sleep } from '../../lib/harness';

export interface ThrottleOptions {
  /** Run on the first call of a window. Default true. */
  leading?: boolean;
  /** Run once more at the end of a window if calls happened during it. Default true. */
  trailing?: boolean;
}

export interface Throttled<A extends unknown[]> {
  (...args: A): void;
  cancel(): void;
}

/** #12 · throttle — full spec and the exact rules in README.md. */
export function throttle<A extends unknown[]>(
  fn: (...args: A) => unknown,
  wait: number,
  options: ThrottleOptions = {},
): Throttled<A> {
  // TODO(Rohan): implement.
  throw new Error('throttle: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run js run -- day-01/12-throttle/throttle.ts
if (isMain(import.meta.url)) {
  const start = Date.now();
  const onScroll = throttle((y: number) => console.log(`${Date.now() - start}ms -> scroll y=${y}`), 100);
  for (let y = 0; y < 30; y++) {
    onScroll(y * 10); // fires every 15ms for 450ms
    await sleep(15);
  }
  await sleep(200); // expect ~5 logs, roughly 100ms apart, last one with the latest y
}
