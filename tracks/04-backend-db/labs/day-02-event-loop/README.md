# Day 2 · Node event loop + libuv thread pool

| Learn (45 min) | Apply (45 min) | Self-check |
| --- | --- | --- |
| Event-loop phases, nextTick vs microtasks vs macrotasks, what runs on the thread pool, blocking | Predict the output of 10 snippets, then run the tests; explore thread-pool timings | "Why can `fs.readFile` slow down `crypto.pbkdf2`?" Answer in 90 s |

## 1 · Learn

Read in this order (about 40 min):

1. [Node.js: The event loop, timers and `process.nextTick()`](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)
2. [Node.js: Don't block the event loop (or the worker pool)](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)

The model to say in an interview:

```
   ┌──────────────► timers          setTimeout / setInterval callbacks whose time has come
   │                pending cbs     some system-level I/O callbacks (e.g. TCP errors)
   │                poll            wait for I/O; run I/O callbacks (fs, net)
   │                check           setImmediate callbacks
   └─────────────── close cbs       'close' events
   Between EVERY callback above:  1) drain process.nextTick queue   2) drain promise microtasks
```

- **Thread pool (libuv, default 4 threads):** `fs.*` (except watchers), `dns.lookup`, `crypto.pbkdf2`/`scrypt`/`randomBytes`, `zlib`. They share the 4 threads, which is why heavy hashing can delay file reads. **Not** on the pool: network sockets, which use OS async I/O (epoll/kqueue).
- **Blocking the loop:** any synchronous CPU work (a huge `JSON.parse`, sync crypto, a regex with catastrophic backtracking) stops **every** request. Fixes: chunk the work, move it to `worker_threads`, or move it out of the process into a queue (Day 15).

### The ESM twist (snippets 01 vs 01b, and 03 vs 03b)

Most interview questions assume **CommonJS**, where `process.nextTick` beats promise callbacks. In an **ES module**, top-level code itself runs inside a promise job, so promise callbacks queued at the top level run **before** nextTicks. This repo is ESM (`"type": "module"`). Snippets `01` and `01b` are identical code run both ways. Predict both and say this difference in the interview. It is a strong signal.

## 2 · Apply: predict, then verify

1. Read `snippets/*.ts` and `snippets/*.cjs` one at a time. **Do not run them.**
2. Fill every `'???'` in `predictions.ts` with the exact printed lines, plus a one-line `why`.
3. Run `npm run be test -- day-02-event-loop`. Each snippet runs in a **fresh Node process**, so you see the real behaviour.
4. For each one you missed, write the rule into `tracks/04-backend-db/NOTES.md`.

Then run the exploration script and answer the questions below in `NOTES.md`:

```bash
npm run be run -- labs/day-02-event-loop/threadpool-explore.ts
UV_THREADPOOL_SIZE=8 npm run be run -- labs/day-02-event-loop/threadpool-explore.ts
```

- How many hashes finish in the first wave with the default pool, and why? On a laptop with 4 or more cores you should see 4 finish together and the last 2 roughly one hash-time later.
- What changes with `UV_THREADPOOL_SIZE=8`, and why is it not free?
- Why do the "loop tick" lines keep printing while the hashes run?

## 3 · Self-check, out loud

1. Walk the phases of the loop and say where nextTick and promise microtasks run.
2. `setImmediate` vs `setTimeout(fn, 0)`: when is the order guaranteed (snippet 02) and when is it not (top-level code)?
3. How would you detect that a production Node service is blocking its event loop? Name the metric and the tool: event-loop lag, `perf_hooks.monitorEventLoopDelay`, clinic.js.
4. Your Simpplr editor used Web Workers for expression evaluation. What is the Node equivalent, and when would you use it?

## Hints

Stuck on a prediction? Paste your reasoning in chat and ask for hint 1, 2 or 3.
