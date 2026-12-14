# Debounce with leading, trailing, cancel and flush

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Flipkart (code review), Swiggy (`useDebounce`), Dream11, Freshworks | 20 min | Options, `cancel`, `flush`, `pending`, keeping `this` |

The mid-level version ("wait N ms after the last call") is a warm-up. At senior level the interviewer adds options and asks you to keep the API of lodash's `debounce`.

## Contract

```ts
debounce(fn, wait, { leading = false, trailing = true } = {}) → debounced
debounced(...args)   // returns the result of the most recent fn invocation (or undefined)
debounced.cancel()   // drop any scheduled call; the next call starts a fresh burst
debounced.flush()    // if a call is scheduled, run it now and return its result; otherwise return the last result
debounced.pending()  // true while a trailing call is scheduled
```

## Rules

1. A **burst** is a run of calls where each one comes less than `wait` ms after the previous one. The timer **resets on every call**.
2. `trailing: true` (default): when the burst ends (`wait` ms after the last call), call `fn` once with the **latest** arguments and `this`.
3. `leading: true`: call `fn` immediately on the **first** call of a burst.
4. `leading` and `trailing` both true: the trailing call happens only if `debounced` was called **more than once** in the burst. One click = one call.
5. Both false: `fn` is never called.
6. `fn` is called with the `this` the debounced function was called with.

## Examples (wait = 100)

| Calls at (ms) | Options | `fn` runs at |
| --- | --- | --- |
| 0, 50, 90 | default | 190, with the args from 90 |
| 0, 80, 160 | default | 260 |
| 0, 50, 140, 300 | `{ leading: true, trailing: false }` | 0 and 300 |
| 0 | `{ leading: true }` (trailing stays true) | 0 only |
| 0, 50 | `{ leading: true }` | 0 and 150 |

## Run it

```bash
npm run sjs watch -- debounce
npm run sjs run -- day-05/debounce/solution.ts
```

## Follow-ups interviewers ask

1. Add `maxWait` (lodash): make sure `fn` runs at least every `maxWait` ms during a never-ending burst. How does that turn debounce into throttle?
2. Write `useDebounce(value, delay)` and `useDebouncedCallback(fn, delay)` hooks. Why must the callback version keep the latest `fn` in a ref?
3. A search box debounced at 300 ms still shows stale results sometimes. Why? (Race between responses; fix with AbortController or a request id.)
