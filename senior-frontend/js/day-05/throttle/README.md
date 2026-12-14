# Throttle with leading and trailing

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Atlassian (JS round), Dream11, Unacademy | 20 min | `leading` / `trailing` options, `cancel`, latest-args trailing call |

Throttle runs `fn` **at most once per `wait` ms**, however often it is called. Scroll and resize handlers are the classic use.

## Contract

```ts
throttle(fn, wait, { leading = true, trailing = true } = {}) → throttled
throttled(...args)   // returns the result of the most recent fn invocation (or undefined)
throttled.cancel()   // drop the scheduled trailing call and end the current window
```

## Rules

1. A **window** is `wait` ms long.
2. `leading: true` (default): a call with no open window runs `fn` immediately and opens a window.
3. Calls during an open window are not run immediately; the latest args and `this` are remembered.
4. `trailing: true` (default): when the window closes, if there were calls during it, run `fn` once with the latest args. That run opens a new window.
5. `leading: false`: a call with no open window opens a window **without** running `fn`; it runs at the window's end (if `trailing` is true).
6. `trailing: false`: calls during a window are dropped. After the window closes, the next call runs immediately.

## Examples (wait = 100)

| Calls at (ms) | Options | `fn` runs at (with args from) |
| --- | --- | --- |
| 0, 10, 20 | default | 0 (0), 100 (20) |
| every 10 ms from 0 to 340 | default | 0, 100, 200, 300, 400 (last one with args from 340) |
| 0, 10, 20, 150 | `{ trailing: false }` | 0, 150 |
| 0, 10 | `{ leading: false }` | 100 (10) |

## Run it

```bash
npm run sjs watch -- throttle
```

## Follow-ups

1. Throttle a scroll handler with `requestAnimationFrame` instead of a timer. When is that better?
2. How do debounce and throttle differ for a search box vs an infinite-scroll trigger? Which would you use for each, and why?
3. Write `useThrottle` and explain why the throttled function must be created once (`useRef` / `useMemo`).
