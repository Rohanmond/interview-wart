# Infinite currying and a generic `curry`

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Zepto (`sum(1)(2)(3)()`), Paytm Money, Unacademy, Cars24 | 15 min for both | Several args per call, reusing a partial, `fn.length` |

## In plain words

**Currying = taking arguments one call at a time.** Each call returns a new function that **remembers** what it has received so far.

```
sum(1)        → a function remembering total 1
sum(1)(2)     → a function remembering total 3
sum(1)(2)(3)  → a function remembering total 6
sum(1)(2)(3)() → 6   ← a call with NO arguments means "give me the answer"
```

Generic `curry(fn)` does the same for any function: it keeps collecting arguments until it has as many as `fn` declares (`fn.length`), then calls `fn`.

```
const add3 = curry((a, b, c) => a + b + c);   // add3.length is 3
add3(1)(2)(3) === add3(1, 2)(3) === add3(1, 2, 3) === 6
```

## How to approach it

1. `sum`: write a helper `make(total)` that returns a function. Called with numbers, it returns `make(total + those numbers)`. Called with none, it returns `total`. Because each call makes a **new** function, partials can be reused safely.
2. `curry`: write `collect(argsSoFar)` that returns a function. Combine the old and new arguments; if there are enough, call `fn` (keeping `this`), otherwise return `collect(all)`.

## Contract

```ts
sum(1)(2)(3)()      // 6: call with no arguments to get the total
sum(1, 2)(3, 4)()   // 10: each call can take several numbers
sum()               // 0

curry(fn)           // returns a function that collects arguments until it has fn.length of them, then calls fn
```

## Rules

1. `sum`: each call with arguments returns a function. A call with **no** arguments returns the total.
2. A partial must be **reusable**: `const add5 = sum(5); add5(1)()` is 6, and `add5(2)()` is 7 afterwards.
3. `curry(fn)`: collects arguments across calls (one or several at a time). When it has at least `fn.length` of them, it calls `fn` with them, keeping `this`. Partials are reusable too.

## Run it

```bash
npm run sjs watch -- curry
```

## Follow-ups

1. Make `sum(1)(2)(3)` work **without** the final `()` when it is used as a number (`+sum(1)(2)`, or in a template string). Hint: `valueOf` / `Symbol.toPrimitive`.
2. Add placeholder support: `curry(fn)(_, 2)(1)`.
3. Where is currying actually useful in React code? (Event handlers per item: `onClick={select(id)}`, configured selectors.)
