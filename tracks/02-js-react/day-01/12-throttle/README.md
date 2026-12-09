# #12 · `throttle(fn, wait, options)`

| Time box | Sprint day | Reported at |
| --- | --- | --- |
| 20 min | Day 1 · Thu 10 Dec | Zeta (explain the difference from debounce, then write it), Adobe, PayPal |

## What to build

`throttle` returns a function that runs `fn` **at most once per `wait` milliseconds**, no matter how often it is called. Debounce waits for calls to *stop*. Throttle keeps running at a steady rate *while* calls continue.

It is used for scroll and resize handlers, mouse-move tracking, and "send location at most every 5 s".

### Signature

```ts
export interface ThrottleOptions {
  leading?: boolean;  // default true:  run on the first call of a window
  trailing?: boolean; // default true:  run once more at the end of a window if calls happened during it
}

export interface Throttled<A extends unknown[]> {
  (...args: A): void;
  cancel(): void; // drop any pending trailing call and reset, so the next call is treated as the first
}

export function throttle<A extends unknown[]>(
  fn: (...args: A) => unknown,
  wait: number,
  options?: ThrottleOptions,
): Throttled<A>;
```

### Exact behaviour (the tests check all of this)

| # | Rule |
| --- | --- |
| 1 | Default: the first call runs `fn` **immediately** and opens a window of `wait` ms. |
| 2 | Calls during the window do not run `fn` immediately. If `trailing` is on and at least one call happened, `fn` runs **once at the end of the window** with the **latest** args and `this`. |
| 3 | That trailing run **opens a new window**, so a call right after a trailing run waits for the next window. |
| 4 | When a window ends with no calls during it, the throttle goes idle. The next call runs immediately again (rule 1). |
| 5 | `leading: false`: the first call does not run immediately. It runs at the end of the window (trailing). |
| 6 | `trailing: false`: calls during the window are dropped. Only leading calls run. |
| 7 | `cancel()` clears the timer and any pending args. The next call behaves like a first call. |

### Timeline (`wait = 100`, defaults)

```
calls:     a   b      c                         d
time(ms):  0   20     70        100             250
fn runs:   a(0)                 c(100)          d(250)
           |---- window 1 ----|---- window 2 ----| idle -> d runs immediately
```

## Run it

```bash
npm run js run   -- day-01/12-throttle/throttle.ts
npm run js watch -- 12-throttle
```

## Follow-ups interviewers ask

1. Build throttle **from** debounce with `maxWait`. That is how lodash does it.
2. Throttle with `requestAnimationFrame` instead of a fixed `wait`. When is that better for scroll handlers?
3. Throttle an **async** function so a new call never overlaps a running one.

## Done when

- [ ] All tests pass.
- [ ] You can explain debounce vs throttle with one real example each from your Simpplr work.
