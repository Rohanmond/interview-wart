# #17 · `once(fn)`

| Time box | Sprint day | Reported at |
| --- | --- | --- |
| 10 min | Day 3 · Sat 12 Dec | Common warm-up before memoise or bind |

## What to build

`once(fn)` returns a function that calls `fn` **at most once successfully**. Every later call returns the first result without calling `fn` again.

```ts
export function once<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R;
```

| # | Rule |
| --- | --- |
| 1 | The first call runs `fn` with its args and `this` and returns the result. |
| 2 | Later calls return the **same** result and do not call `fn`, whatever args they pass. |
| 3 | `undefined` is a valid first result. Later calls still must not re-run `fn`, so do not use `if (!result)`. |
| 4 | If the first call **throws**, nothing is remembered. The error propagates and the next call tries again. |
| 5 | After a successful run, drop the reference to `fn` so it can be garbage-collected. Not tested, but say it. |

## Run it

```bash
npm run js run   -- day-03/17-once/once.ts
npm run js watch -- 17-once
```

## Follow-ups interviewers ask

1. Make `once` for **async** functions so concurrent first calls share one promise. Where would you use that? Lazy-initialising a DB pool or an SDK.
2. Write `after(n, fn)`: call `fn` only on the n-th call and after.
3. Where in React would `once` be wrong? Strict Mode double-invoking effects in development.

## Done when

- [ ] All tests pass.
