# Promise polyfill: `then`, `catch`, `finally`, `resolve`, `reject`

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Dream11, Zeta, Adobe (a candidate was rejected on it), Walmart | 40 min | Chaining, adopting thenables, async callbacks, `finally` semantics |

Write `MyPromise` without using the built-in `Promise` anywhere in your class. (`queueMicrotask` is allowed for scheduling.) The tests check behaviour from the Promises/A+ spec that interviewers push on.

## In plain words

A **promise is a box that will hold a value (or an error) later.** You can attach callbacks with `then` at any time; they run once the box is filled, never right away.

```
           resolve(v)
pending ─────────────▶ fulfilled (value v)    ← settles once; later resolve/reject calls are ignored
   │
   └────────────────▶ rejected  (reason e)
           reject(e)
```

`then` doesn't just register a callback; it **returns a new promise** for the callback's result. That's what makes chains work:

```
fetchUser()              // promise A
  .then(u => u.id)       // promise B: fulfils with A's value mapped by the callback
  .then(id => getPosts(id))  // promise C: the callback returned a PROMISE, so C waits for it (adoption)
  .catch(handleError)    // promise D: catches a rejection from any step above
```

## How to approach it

Build it in this order. Each step unlocks more tests:

1. **Constructor:** fields `state`, `value`, and a list of callbacks waiting for settlement. `resolve` and `reject` change the state only if it's still pending. Run the executor inside `try/catch` (a throw means reject).
2. **`then`, basic:** return a new `MyPromise`. If this promise is still pending, push a handler to the list; if it has settled, schedule the handler with `queueMicrotask`. The handler calls the right callback and resolves or rejects the new promise with its result.
3. **Pass-through:** a missing callback passes the value or reason straight to the next promise.
4. **Adoption:** when resolving with something that has a `.then` method, don't store it. Call its `then` with your own resolve and reject instead (only the first call counts). Resolving with itself is a `TypeError`.
5. **`catch`** is `then(undefined, onRejected)`. **`finally`** is a `then` whose two callbacks run `onFinally` and then pass the original value or reason through.
6. **`resolve` / `reject`** (static): small wrappers.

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
