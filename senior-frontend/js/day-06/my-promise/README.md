# Promise polyfill: `then`, `catch`, `finally`, `resolve`, `reject`

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Dream11, Zeta, Adobe (a candidate was rejected on it), Walmart | 40 min | Chaining, adopting thenables, async callbacks, `finally` semantics |

Write `MyPromise` without using the built-in `Promise` anywhere in your class. (`queueMicrotask` is allowed for scheduling.) The tests check behaviour from the Promises/A+ spec that interviewers push on.

## Contract

```ts
new MyPromise<T>((resolve, reject) => { ... })
p.then(onFulfilled?, onRejected?) → MyPromise
p.catch(onRejected)               → MyPromise
p.finally(onFinally)              → MyPromise
MyPromise.resolve(value)          → MyPromise   // returns `value` itself if it is already a MyPromise
MyPromise.reject(reason)          → MyPromise
```

## Rules

1. Three states: pending, fulfilled, rejected. It settles **once**; later `resolve`/`reject` calls are ignored.
2. If the executor **throws**, the promise rejects with that error (unless it already settled).
3. Callbacks never run synchronously. They run as **microtasks**, in the order `then` was called, even if the promise had already settled.
4. `then` returns a new promise:
   - a handler's return value fulfils it;
   - a handler that throws rejects it;
   - a handler that is not a function is skipped, and the value or reason **passes through**.
5. **Adoption:** if a handler returns, or `resolve` receives, a **thenable** (any object or function with a `then` method, including a native `Promise`), the new promise follows it. Call its `then` only once, and ignore anything after the first `resolve`/`reject` it calls.
6. Resolving a promise with **itself** rejects it with a `TypeError`.
7. `finally(cb)`: `cb` gets **no arguments**. The original value or reason passes through. If `cb` throws or returns a rejected promise, that rejection wins. If `cb` returns a promise, wait for it first.

## Run it

```bash
npm run sjs watch -- my-promise
npm run sjs run -- day-06/my-promise/solution.ts
```

## Follow-ups

1. Why must callbacks be async even for an already-resolved promise? (Predictable ordering: Zalgo.)
2. Microtask vs macrotask: what does `setTimeout(() => log(1)); MyPromise.resolve().then(() => log(2)); log(3)` print?
3. Add `MyPromise.all` using your class. (Day 6's second file does it for native promises.)
