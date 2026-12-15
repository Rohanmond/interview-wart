# Retry with exponential backoff

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| MakeMyTrip, Zepto, Flipkart ("auto retry promise"), Atlassian (max retries + wait interval) | 15 min | Backoff, a `shouldRetry` filter, rejecting with the LAST error |

## In plain words

**Try again if it fails, waiting longer each time.** Networks fail randomly; a second try often works. Waiting longer between tries ("exponential backoff") gives a struggling server room to recover.

```
retries: 3, delayMs: 100, factor: 2
attempt 1 ✗ ── wait 100 ──▶ attempt 2 ✗ ── wait 200 ──▶ attempt 3 ✓ → resolve
time:   0                  100                       300
```

If every attempt fails, it rejects with the **last** error. `shouldRetry` lets you give up early, for errors that will never succeed, like a 400 response.

## How to approach it

1. An `async` function with a loop over `attempt = 1, 2, 3…`.
2. Inside: `try { return await fn(attempt) }`.
3. In `catch`: if there are no retries left, or `shouldRetry(error, attempt)` says no, re-throw the error.
4. Otherwise wait `delayMs * factor ** (attempt - 1)` (a small `sleep` with `setTimeout` in a promise), then loop.

## Contract

```ts
retry(fn, { retries, delayMs = 0, factor = 2, shouldRetry? }) → Promise<T>
// fn(attempt) is called with attempt = 1, 2, 3, ...
// shouldRetry(error, attempt) → boolean; default: always retry
```

## Rules

1. Call `fn(1)`. If it resolves, resolve with its value.
2. If it rejects and there are retries left, wait, then call again. The total number of calls is at most `retries + 1`.
3. The wait before attempt `n + 1` is `delayMs * factor ** (n - 1)`. With `delayMs: 100, factor: 2` the waits are 100, 200, 400 ms.
4. If `shouldRetry(error, attempt)` returns `false`, reject at once with that error.
5. When attempts run out, reject with the **last** error.

## Run it

```bash
npm run sjs watch -- retry
```

## Follow-ups

1. Add **jitter** (randomise each wait). Why do real clients need it? (Many clients retrying at the same moment overload the server again.)
2. Which errors should never be retried? (A 400 or 401 response, validation errors; retry 5xx, network errors and 429 after `Retry-After`.)
3. Combine with `withTimeout` so a hung attempt counts as a failure.
