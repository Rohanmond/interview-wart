import { isMain } from '../../lib/harness';

export interface Memoized<A extends unknown[], R> {
  (this: unknown, ...args: A): R;
  cache: Map<unknown, R>;
}

/** Spec: README.md in this folder. */
export function memoize<A extends unknown[], R>(
  fn: (...args: A) => R,
  resolver?: (...args: A) => unknown,
): Memoized<A, R> {
  // TODO(Rohan)
  throw new Error('memoize: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run sjs run -- day-05/memoize/solution.ts
if (isMain(import.meta.url)) {
  const slowSquare = memoize((n: number) => {
    console.log('computing', n);
    return n * n;
  });
  console.log(slowSquare(4), slowSquare(4), slowSquare.cache); // "computing 4" printed once
}
