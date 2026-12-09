# #13 · `memoize(fn, options)` with object and array arguments

| Time box | Sprint day | Reported at |
| --- | --- | --- |
| 25 min | Day 2 · Fri 11 Dec | Zeta (the "what if the argument is `{a: 1, b: 2}`" twist), Meesho (memoise as a HOF) |

## What to build

`memoize` wraps a pure function so repeated calls with **equal arguments** return the cached result instead of running `fn` again.

The easy version keys the cache on primitive arguments. Zeta's twist is that arguments can be **objects and arrays**, and two different objects with the same content must hit the same cache entry. Most candidates freeze here.

### Signature

```ts
export interface MemoizeOptions {
  maxSize?: number; // optional LRU limit; default unlimited
}

export interface Memoized<A extends unknown[], R> {
  (...args: A): R;
  cache: Map<string, R>; // exposed so tests and you can inspect it
  clear(): void;
}

export function memoize<A extends unknown[], R>(fn: (...args: A) => R, options?: MemoizeOptions): Memoized<A, R>;

/** Also export the key function so you can unit-test it on its own. */
export function stableKey(value: unknown): string;
```

### Exact behaviour (the tests check all of this)

| # | Rule |
| --- | --- |
| 1 | Same primitive args → `fn` runs once. |
| 2 | Different args → `fn` runs again. Argument **count** matters: `f(1)` and `f(1, undefined)` are different. |
| 3 | Types are distinguished: `1` vs `"1"`, `null` vs `undefined`, `true` vs `"true"`. |
| 4 | `NaN` equals `NaN` for caching, and `0` equals `-0`. |
| 5 | Plain objects are compared **by content, deeply**, and **key order does not matter**: `{a: 1, b: 2}` hits the same entry as `{b: 2, a: 1}`. |
| 6 | Arrays are compared by content, deeply, and **order matters**: `[1, 2]` ≠ `[2, 1]`. |
| 7 | Nested mixes work: `{ ids: [1, 2], filter: { q: 'x' } }`. |
| 8 | `this` is passed through to `fn` (it is **not** part of the key; say this trade-off out loud). |
| 9 | `clear()` empties the cache. `cache.size` reflects the number of entries. |
| 10 | With `maxSize`, the cache evicts the **least recently used** entry when full. A cache hit counts as "use". |
| 11 | If `fn` throws, nothing is cached. The error propagates, and the next call tries again. |

`stableKey` must be **injective** for the supported types: different values must never produce the same string. Watch out for `"1"` vs `1`, and for a string that looks like serialised JSON.

## Run it

```bash
npm run js run   -- day-02/13-memoize/memoize.ts
npm run js watch -- 13-memoize
```

## Follow-ups interviewers ask

1. Why not just `JSON.stringify(args)`? Name 3 ways it breaks: key order, `undefined` versus missing keys, `NaN` → `null`, Dates, cycles.
2. Arguments are **objects that may be mutated**. Is content-based caching still safe?
3. Use a `WeakMap` when the argument is a single object by **identity**. When is that the better choice?
4. Memoise an **async** function so concurrent calls share one in-flight promise. That is #6 on Day 8.

## Done when

- [ ] All tests pass.
- [ ] You can list the `JSON.stringify` pitfalls from memory.
