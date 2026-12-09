# #11 · `debounce(fn, wait, options)`

| Time box | Sprint day | Reported at |
| --- | --- | --- |
| 15 min (basic) + 15 min (options) | Day 1 · Thu 10 Dec | Adobe, PayPal, UiPath, GoKwik, Swiggy (as part of a search input) |

## What to build

`debounce` takes a function and returns a **debounced** version of it. Calling the debounced version many times in a burst runs the original function **once**, `wait` milliseconds after the **last** call, with the **latest** arguments and the latest `this`.

It is used for search inputs (wait until the user stops typing), window resize handlers and autosave.

### Signature

```ts
export interface DebounceOptions {
  leading?: boolean;  // default false: also call at the START of a burst
  trailing?: boolean; // default true:  call at the END of a burst
}

export interface Debounced<A extends unknown[]> {
  (...args: A): void;
  cancel(): void;     // drop the pending call, if any
  flush(): void;      // run the pending call right now, if any
  pending(): boolean; // true while a timer is waiting
}

export function debounce<A extends unknown[]>(
  fn: (...args: A) => unknown,
  wait: number,
  options?: DebounceOptions,
): Debounced<A>;
```

### Exact behaviour (the tests check all of this)

| # | Rule |
| --- | --- |
| 1 | Default (`trailing: true`, `leading: false`): calls at t = 0, 100 and 200 with `wait = 300` produce **one** call to `fn`, at t = 500, with the args from t = 200. |
| 2 | Each new call **restarts** the timer. |
| 3 | `this` inside `fn` is the `this` of the **latest** call, so `obj.debounced()` works as a method. |
| 4 | Two bursts separated by more than `wait` produce two calls. |
| 5 | `leading: true` calls `fn` immediately on the first call of a burst. With `trailing: true` as well, `fn` is called again at the end **only if** at least one more call happened during the burst. |
| 6 | `leading: true, trailing: false` calls once at the start of each burst and never at the end. |
| 7 | `cancel()` drops the pending trailing call. A later call starts fresh. |
| 8 | `flush()` runs the pending call immediately with the latest args, then clears the timer. If nothing is pending it does nothing. |
| 9 | `pending()` is `true` from a call until the timer fires, or until `cancel()` / `flush()`. |
| 10 | The debounced function returns `undefined`. Mention in the interview that lodash returns the last result. |

### Timeline for rule 5 (`wait = 100`, `leading: true, trailing: true`)

```
calls:      a        b   c
time(ms):   0        30  60                 160
fn runs:    a(0)                            c(160)    <- trailing, latest args
```

## Run it

```bash
npm run js run   -- day-01/11-debounce/debounce.ts   # playground with real timers and console.logs
npm run js watch -- 11-debounce                      # tests on every save
```

## Follow-ups interviewers ask

1. Add `maxWait`, so `fn` runs at least every `maxWait` ms during a never-ending burst. That is how lodash builds `throttle` from `debounce`.
2. Make it return a Promise that resolves with `fn`'s result.
3. Write a React hook `useDebouncedValue(value, delay)`, and explain why the timer must be cleaned up in the effect.
4. Debounce vs throttle: give one use case where each is the **wrong** choice.

## Done when

- [ ] All tests pass.
- [ ] You can draw the timeline for leading + trailing from memory.
