# Debounce with leading, trailing, cancel and flush

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Flipkart (code review), Swiggy (`useDebounce`), Dream11, Freshworks | 20 min | Options, `cancel`, `flush`, `pending`, keeping `this` |

The mid-level version ("wait N ms after the last call") is a warm-up. At senior level the interviewer adds options and asks you to keep the API of lodash's `debounce`.

## In plain words

**Debounce = "wait until they stop".** `fn` runs only after the calls have **paused** for `wait` ms. Every new call restarts the countdown, like a lift door that stays open as long as people keep walking in.

Where you've used it: a search box that calls the API only when you stop typing, not on every key.

```
wait = 100 ms
calls:    a        b       c
time:     0 ------ 50 ---- 90 ---------------- 190
fn runs:                                        c   ← once, with the LATEST args, 100 ms after the last call
```

With `leading: true`, it also runs at the **start** of a burst (good for "submit" buttons: react instantly, ignore double clicks).

## How to approach it

1. List the state you need between calls: the timer id, the latest args, the latest `this`, the last result.
2. On every call: save the args and `this`, **clear** the old timer, start a new one.
3. When the timer fires: run `fn` with the saved args (if `trailing`), then reset the state.
4. Add `leading`: if no timer is running (a new burst), run `fn` now. Remember whether more calls came after it, so you don't run it twice for a single click.
5. Last: `cancel` (clear everything), `flush` (if something is waiting, run it now), `pending` (is something waiting?).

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
