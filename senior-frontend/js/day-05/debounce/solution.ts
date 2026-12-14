import { isMain } from '../../lib/harness';

export interface DebounceOptions {
  leading?: boolean;
  trailing?: boolean;
}

export interface Debounced<A extends unknown[], R> {
  (this: unknown, ...args: A): R | undefined;
  cancel(): void;
  flush(): R | undefined;
  pending(): boolean;
}

/** Spec: README.md in this folder. */
export function debounce<A extends unknown[], R>(
  fn: (...args: A) => R,
  wait: number,
  options: DebounceOptions = {},
): Debounced<A, R> {
  // TODO(Rohan)
  throw new Error('debounce: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run sjs run -- day-05/debounce/solution.ts
if (isMain(import.meta.url)) {
  const start = Date.now();
  const log = debounce((msg: string) => console.log(`${Date.now() - start}ms`, msg), 100);
  log('a');
  setTimeout(() => log('b'), 50);
  setTimeout(() => log('c'), 90); // expect one line around 190ms: "c"
}
