# Memoize with a resolver, an exposed cache and async eviction

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Atlassian (with an optional resolver), Zeta, Meesho, Rippling (async) | 20 min | Custom keys, `this`, caching `undefined`, in-flight dedupe, evicting rejected promises |

## In plain words

**Memoize = "remember the answer".** The first time you call the function with some input, it computes the result and stores it. The next time you ask with the same input, it returns the stored result without computing again.

Where you've used it: React's `useMemo`, a selector library like Reselect, or caching API responses so two components asking for the same user make one request.

```
square(4)  → not in cache → compute 16 → store {4: 16} → return 16
square(4)  → in cache      → return 16 (fn not called)
square(5)  → not in cache → compute 25 → store {4: 16, 5: 25}
```

The **key** is what decides "same input". By default it's the first argument; a **resolver** function lets the caller build the key from several arguments, for example ``(a, b) => `${a},${b}` ``.

## How to approach it

1. Create a `Map` for the cache and attach it to the returned function as `.cache`.
2. On each call: work out the key (`resolver` with the same `this` and args, else `args[0]`).
3. If `cache.has(key)`: return the stored value. (Use `has`, not `get`, because `undefined` is a valid stored result.)
4. Otherwise call `fn` with the original `this` and args, store the result, return it. If `fn` throws, store nothing.
5. Async: if the result is a promise, store the promise. Attach a `.catch` that removes the key if it rejects, so a failed request can be retried.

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
