# #16 · `myCall`, `myApply`, `myBind` polyfills

| Time box | Sprint day | Reported at |
| --- | --- | --- |
| 25 min | Day 3 · Sat 12 Dec | Rippling (`bind` polyfill after a `this` output question), Angel One (call/apply/bind outputs) |

## What to build

Add three methods to `Function.prototype` that behave like the built-ins **without using the built-ins**. You may not call `.call`, `.apply` or `.bind` anywhere in your file; a test scans for this.

```ts
declare global {
  interface Function {
    myCall(thisArg: unknown, ...args: unknown[]): any;
    myApply(thisArg: unknown, args?: ArrayLike<unknown> | null): any;
    myBind(thisArg: unknown, ...boundArgs: unknown[]): (...args: unknown[]) => any;
  }
}
```

### Exact behaviour (the tests check all of this)

| # | Rule |
| --- | --- |
| 1 | `fn.myCall(obj, a, b)` runs `fn` with `this === obj` and returns its result. |
| 2 | `fn.myApply(obj, [a, b])` is the same with an array (or array-like). `null` or `undefined` args means no arguments. |
| 3 | **No side effects on `thisArg`.** The classic trick is to attach `fn` to `thisArg` temporarily. You must use a **`Symbol`** key and remove it afterwards, even if `fn` throws. The tests check that `obj` has no extra keys or symbols afterwards. |
| 4 | `thisArg` that is `null` or `undefined` becomes `globalThis`. This matches the classic non-strict behaviour. Mention that real strict-mode `call` would pass `null` through. |
| 5 | A primitive `thisArg` is boxed: `"abc"` → `Object("abc")`, so `this.toUpperCase()` works. |
| 6 | `fn.myBind(obj, a)` returns a new function. Calling it runs `fn` with `this === obj` and args `a` followed by the new args (partial application). |
| 7 | A bound function **cannot be re-bound**: `fn.myBind(a).myBind(b)()` still uses `a`. |
| 8 | **`new` on a bound function** ignores the bound `this`, creates an instance of the **original** function (`instanceof` works, prototype methods work), and still applies the bound args. |

## Run it

```bash
npm run js run   -- day-03/16-call-apply-bind/call-apply-bind.ts
npm run js watch -- 16-call-apply-bind
```

## Follow-ups interviewers ask

1. Why does an arrow function ignore all three? Explain lexical `this`.
2. What is the `this` of a function bound with `myBind` and then called with `myCall(other)`?
3. Write `Array.prototype.myMap` using `myCall` for the callback's `thisArg`.

## Done when

- [ ] All tests pass, including "no built-in call/apply/bind".
- [ ] You can explain rule 8 (`new` + bind) on a whiteboard.
