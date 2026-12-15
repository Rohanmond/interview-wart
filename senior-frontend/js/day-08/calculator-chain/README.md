# Chainable calculator

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| MakeMyTrip (`calc().add(10).subtract(5).multiply(20).divide(2).getResult()`), LinkedIn (chainable tuple parser) | 15 min | Immutability: every step returns a NEW calculator, so a shared partial can't be corrupted |

## In plain words

**Method chaining:** every method returns an object that has the same methods, so calls can be strung together: `calc(5).add(10).multiply(2).getResult()`.

The senior twist is **immutability.** Each step returns a **new** calculator and never changes the old one, so a partial result can be shared without surprises:

```
const base = calc(1).add(1);   // holds 2
base.add(5).getResult()        // 7   (a new calculator)
base.getResult()               // still 2 ✓ (a mutable version would say 7 here ✗)
```

## How to approach it

1. `calc(value)` returns a plain object with 5 methods. The current number lives in the closure, not in a field that can be changed.
2. Each math method returns `calc(newValue)`: a brand-new calculator.
3. Validate the input first (finite number, no division by zero), before computing.

## Contract

```ts
calc(initial = 0)
  .add(n).subtract(n).multiply(n).divide(n)  // each returns a NEW calculator
  .getResult()                               // the current number
```

## Rules

1. Methods chain in the order called: `calc(5).add(10).subtract(5).multiply(2).divide(2).getResult()` is 10.
2. **Immutable:** `const a = calc(1).add(1)` then `a.add(5).getResult()` is 7, and `a.getResult()` is still 2.
3. `divide(0)` throws a `RangeError` immediately.
4. Arguments must be finite numbers; anything else throws a `TypeError`.

## Run it

```bash
npm run sjs watch -- calculator-chain
```

## Follow-ups

1. Add `undo()` (LinkedIn's calculator round): keep a history and step back. With immutable steps this is nearly free. Why?
2. Make the chain lazy and async: `calc().add(fetchNumber()).getResult()` returns a promise. How would you queue the steps?
3. Which real libraries use method chaining? (jQuery, Lodash `_.chain`, query builders, Zod.) What does immutability buy them?
