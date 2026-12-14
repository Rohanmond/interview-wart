# JS internals round

Each utility has a folder with `README.md` (spec, where it was asked, follow-ups), `solution.ts` (your starter, with a playground at the bottom) and `solution.test.ts`. There are no solutions in the repo; ask in chat for hint 1, 2 or 3.

| Day | Utilities | Tests |
| --- | --- | --- |
| 5 | `debounce` (leading, trailing, cancel, flush) · `memoize` (resolver, async eviction) | 23 |
| 9 | `throttle` (leading, trailing): the folder stays in `day-05/`; do it on Day 9 as a 15-min recall drill | 7 |
| 6 | `MyPromise` (then, catch, finally, adoption) · `promiseAll` / `AllSettled` / `Race` / `Any` | 32 |
| 7 | `runWithLimit` · `retry` with backoff · `withTimeout` with abort | 21 |
| 8 | `myNew` / `myInstanceOf` / `objectCreate` · `sum` + `curry` · chainable `calc` | 30 |

```bash
npm run sjs watch -- day-05                       # every test for the day, re-run on save
npm run sjs watch -- debounce                     # one utility
npm run sjs run -- day-05/debounce/solution.ts    # run the playground block with your console.logs
npm run sjs test                                  # everything once
```

Time box: 20 minutes per utility (40 for `MyPromise`). Say the contract and the edge cases out loud first.
