# Memoize with a resolver, an exposed cache and async eviction

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Atlassian (with an optional resolver), Zeta, Meesho, Rippling (async) | 20 min | Custom keys, `this`, caching `undefined`, in-flight dedupe, evicting rejected promises |

## Contract

```ts
memoize(fn, resolver?) → memoized
memoized(...args)   // returns the cached result for the key, or calls fn and caches it
memoized.cache      // a Map from key to result; memoized.cache.clear() empties it
```

## Rules

1. The cache key is `resolver(...args)` (called with the same `this`) when a resolver is given, otherwise the **first argument** (this is what lodash does).
2. `fn` is called with the original `this` and all the arguments.
3. A result of `undefined` is cached too. Check with `has`, not `get`.
4. If `fn` **throws**, nothing is cached and the error propagates.
5. **Async:** if `fn` returns a promise, cache the promise itself, so two calls made before it settles share one request. If that promise **rejects**, delete the key so the next call tries again. A resolved promise stays cached.

## Examples

```ts
const square = memoize((n: number) => n * n);
square(4); square(4);            // fn runs once
const add = memoize((a: number, b: number) => a + b, (a, b) => `${a},${b}`);
add(1, 2); add(1, 3);            // two different keys
const getUser = memoize((id: string) => fetch(`/u/${id}`)); // concurrent calls share one fetch
```

## Run it

```bash
npm run sjs watch -- memoize
```

## Follow-ups

1. Memoize **every** argument, including objects, without `JSON.stringify` (Uber). Hint: a trie of `Map`s, one level per argument, plus a `WeakMap` for object keys so they can be garbage-collected. That is Day 13.
2. Add a TTL so entries expire (Zepto). Add a max size with LRU eviction.
3. When is memoization wrong? (Impure functions, huge argument spaces, results that must stay fresh.)
