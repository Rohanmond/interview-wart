# Promise.all, allSettled, race and any polyfills

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Flipkart UI-2 (race vs any), PhysicsWallah, Dream11, Zeta | 25 min for all four | Order, empty input, non-promise values, `AggregateError` |

Write four functions that behave like the built-ins. You may use `new Promise` and `Promise.resolve`, but **not** `Promise.all`, `Promise.allSettled`, `Promise.race` or `Promise.any` (a test checks).

## Contract

```ts
promiseAll(iterable)        // resolves to an array of values in INPUT order; rejects with the first rejection
promiseAllSettled(iterable) // resolves to [{ status: 'fulfilled', value } | { status: 'rejected', reason }] in input order; never rejects
promiseRace(iterable)       // settles like whichever input settles first
promiseAny(iterable)        // resolves with the first fulfilment; if all reject, rejects with AggregateError(errors in INPUT order)
```

## Rules

1. Inputs can be any iterable (array, Set, generator). Items can be promises, thenables or plain values. Wrap each with `Promise.resolve`.
2. Results keep **input order**, not finishing order.
3. Empty input: `all` → `[]`, `allSettled` → `[]`, `race` → stays pending forever, `any` → rejects with an `AggregateError`.
4. `all` rejects as soon as any input rejects, without waiting for the rest.

## Run it

```bash
npm run sjs watch -- promise-combinators
```

## Follow-ups

1. `race` vs `any`: when would you use each? (Timeouts vs fastest healthy mirror.)
2. How does a rejection in `all` affect the other requests? (They keep running. How would you cancel them? AbortController.)
3. Write `all` with a concurrency limit. That's tomorrow's `runWithLimit`.
