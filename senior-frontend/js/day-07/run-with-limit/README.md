# Run async tasks with a concurrency limit

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Zeta (twice in one loop), Uber ("Promise.all with limit = 2"), Rippling (`mapLimit`), PhysicsWallah | 25 min | Start the next task the moment a slot frees up (not in batches), keep order, stop on failure |

## In plain words

You have **many async jobs** (upload 200 photos) but must run **at most `limit` at a time** (say 3), because of the browser, the server or a rate limit. Think of a bank with 3 counters and a queue: when any counter frees up, the next person in line goes immediately.

```
limit = 2, tasks take: [300, 100, 200, 50] ms
slot 1:  [task 0 ──────────── 300 ms]
slot 2:  [task 1 ─ 100][task 2 ──── 200 ms][task 3 ─ 50]
         0             100                 300           350  ← done; results in INPUT order: [0, 1, 2, 3]
```

A batch approach (start 2, wait for **both**, start 2 more) is the common wrong answer: slot 2 would sit idle while task 0 runs.

## How to approach it

1. Keep: a `results` array, an index `next` for the next task to start, a count of finished tasks, and a `failed` flag.
2. Write `launch()`: if nothing has failed and tasks are left, take index `next++`, start that task, and when it finishes, save `results[i]` and call `launch()` again. That's what keeps each slot busy.
3. To begin, call `launch()` `limit` times (or fewer, if there are fewer tasks).
4. Resolve when finished = total. On the first rejection, set `failed`, reject, and stop launching.
5. Validate `limit` first; the empty list resolves to `[]`.

## Contract

```ts
runWithLimit(tasks: Array<() => Promise<T>>, limit: number): Promise<T[]>
```

## Rules

1. Each task is a **function** that starts work when called. Never call more than `limit` of them before earlier ones settle.
2. As soon as **any** running task finishes, start the next one. Running in fixed batches (`Promise.all` on chunks of `limit`) fails a test: one slow task would block the whole batch.
3. Resolve with the results in **input order**.
4. If a task rejects, reject with that error and start **no new tasks**. Tasks already running may finish; ignore their results.
5. `limit` must be an integer ≥ 1, otherwise reject with a `RangeError`. Empty `tasks` resolves to `[]`.

## Example

```ts
const tasks = [300, 100, 200, 50].map((ms, i) => () => sleep(ms).then(() => i));
await runWithLimit(tasks, 2); // [0, 1, 2, 3]
// timeline with limit 2: t=0 start 0,1 · t=100 1 done → start 2 · t=300 0 done, 2 done → start 3 · t=350 done
```

## Run it

```bash
npm run sjs watch -- run-with-limit
```

## Follow-ups

1. Make failures not stop the run: return `allSettled`-style results.
2. Add priorities (Day 21's priority pool) or a per-task timeout (use today's `withTimeout`).
3. Where does this show up on a real frontend? (Uploading 200 photos, prefetching images, batching API calls under a rate limit.)
