import { isMain } from '../../lib/harness';

export interface MemoizeOptions {
  /** LRU limit. Default: unlimited. */
  maxSize?: number;
}

export interface Memoized<A extends unknown[], R> {
  (...args: A): R;
  cache: Map<string, R>;
  clear(): void;
}

/**
 * Turn any supported value into a string key.
 * Different values must give different keys; equal-by-content objects (any key order) give the same key.
 */
export function stableKey(value: unknown): string {
  // TODO(Rohan): implement.
  throw new Error('stableKey: not implemented yet');
}

/** #13 · memoize — full spec and the exact rules in README.md. */
export function memoize<A extends unknown[], R>(fn: (...args: A) => R, options: MemoizeOptions = {}): Memoized<A, R> {
  // TODO(Rohan): implement using stableKey for the arguments.
  throw new Error('memoize: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run js run -- day-02/13-memoize/memoize.ts
if (isMain(import.meta.url)) {
  let calls = 0;
  const search = memoize((filter: { q: string; page: number }) => {
    calls++;
    return `results for ${filter.q} p${filter.page}`;
  });
  console.log(search({ q: 'bajaj', page: 1 }));
  console.log(search({ page: 1, q: 'bajaj' })); // same content, different key order -> cache hit
  console.log('fn ran', calls, 'time(s)'); // expected 1
  console.log(stableKey({ b: 2, a: [1, { c: 3 }] }));
}
