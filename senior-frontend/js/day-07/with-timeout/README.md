# Timeout wrapper with abort and cleanup

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Flipkart (circuit breaker that waits 300 ms), MakeMyTrip, Atlassian | 15 min | Abort the underlying work, clear the timer, a typed error |

## Contract

```ts
class TimeoutError extends Error {}   // already written for you
withTimeout(task, ms) → Promise<T>
// task is either a Promise<T>, or a function (signal: AbortSignal) => Promise<T>
```

## Rules

1. If `task` settles within `ms`, settle the same way (same value or same error).
2. Otherwise reject with a `TimeoutError` whose message includes `ms`.
3. If `task` is a **function**, call it with an `AbortSignal`, and **abort** that signal on timeout so the work (a `fetch`, say) is actually cancelled.
4. **Clean up:** when the task settles first, clear the timer. A test checks that no timers are left.
5. A late result after the timeout is ignored.

## Run it

```bash
npm run sjs watch -- with-timeout
```

## Follow-ups

1. Flipkart's version: an unstable API answers in 10 ms or 1 s. Wait 300 ms; if it hasn't answered, fail or retry. Build that from `withTimeout` + `retry`.
2. Turn it into a **circuit breaker**: after N failures in a row, fail fast for a cool-down period without calling the API.
3. `AbortSignal.timeout(ms)` exists in browsers. When would you still write your own?
