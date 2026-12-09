# #14 · `curry(fn)` and infinite `sum(1)(2)(3)()`

| Time box | Sprint day | Reported at |
| --- | --- | --- |
| 20 min | Day 2 · Fri 11 Dec | Angel One (`sum(1)(2)(3)(4)`), Paytm Money (`func(1)(2)(3)…()`) |

There are two related tasks in one file.

## Part A · `curry(fn)`

Return a curried version of `fn` that keeps collecting arguments until it has **at least `fn.length`** of them, then calls `fn`.

```ts
export function curry<R>(fn: (...args: any[]) => R): (...args: any[]) => any;
```

| # | Rule |
| --- | --- |
| A1 | `curry(add3)(1)(2)(3)`, `curry(add3)(1, 2)(3)`, `curry(add3)(1)(2, 3)` and `curry(add3)(1, 2, 3)` all return the same value. |
| A2 | The arity is `fn.length`. Once it is reached, `fn` is called immediately. |
| A3 | Extra arguments beyond the arity are passed through: `curry(add3)(1, 2, 3, 4)` calls `add3(1, 2, 3, 4)`. |
| A4 | Each partial application is **independent and reusable**: `const add1 = c(1); add1(2)(3); add1(10)(20)` must not share state. |
| A5 | Calling a partial with **no** arguments returns a function that still waits. It does not count as an argument. |
| A6 | A function with arity 0 is called on the first call. |

## Part B · `sum` with unknown length

`sum` accepts any number of arguments per call, in any number of calls. A call with **no arguments** ends the chain and returns the total.

```ts
export function sum(...args: number[]): any; // returns a function, or the number when called with ()
```

| # | Rule |
| --- | --- |
| B1 | `sum(1)(2)(3)()` → `6` |
| B2 | `sum(1, 2)(3, 4)()` → `10` |
| B3 | `sum()` → `0` |
| B4 | Partials are independent: `const s = sum(5); s(1)()` → `6` and `s(2)()` → `7` |

## Run it

```bash
npm run js run   -- day-02/14-curry/curry.ts
npm run js watch -- 14-curry
```

## Follow-ups interviewers ask

1. Support placeholders: `curry(f)(_, 2)(1)` fills position 0 later (lodash `_.curry.placeholder`).
2. Make `sum(1)(2)(3)` usable **as a number** without the final `()`, for example `+sum(1)(2)` or `` `${sum(1)(2)}` ``. Explain `valueOf` and `Symbol.toPrimitive`.
3. Why does `fn.length` not count default or rest parameters? What does that mean for curry?
4. Where have you used currying or partial application in React? Event handler factories are the usual example.

## Done when

- [ ] All tests pass.
- [ ] You can explain how the closure carries the collected arguments.
