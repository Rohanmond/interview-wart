# Debug 01 · The cart that doesn't update (React state bugs)

| Asked at | Time box | What it trains |
| --- | --- | --- |
| Walmart (OA: debug a React app), MakeMyTrip (HM round focused on debugging), Flipkart (code review) | 40 min | Finding *why* React doesn't re-render, then fixing the root cause, not the symptom |

## What it should do

A shopping cart:

```
Add Mouse  Add Keyboard  Add Monitor          ← catalogue buttons
┌──────────────────────────────────────────────┐
│ Mouse     ×2  [+]  note: [gift wrap    ] [Remove] │
│ Keyboard  ×1  [+]  note: [             ] [Remove] │
└──────────────────────────────────────────────┘
Total: ₹2,700
```

- **Add {name}** puts the product in the cart with quantity 1. If it's already there, its quantity goes up by 1.
- **+** increases that row's quantity.
- **Remove** takes the row out.
- Each row has a free-text **note** input.
- **Total** is always the sum of price × quantity.

## The problem

Users report: "Add doesn't do anything", "+ doesn't change the number", "the total is wrong", and "I removed an item and its note jumped to a different item". The code in [`Cart.tsx`](Cart.tsx) has **4 bugs**, plus one trap: the "perf" comparator on `CartRow` means a row keeps the handlers from the render it was memoised in. Every failing test points at one of the bugs.

## Rules

1. Fix bugs in `Cart.tsx` only. **Never edit the tests.**
2. Fix the **root cause**. Don't paper over it (no `key={Math.random()}`, no forcing re-renders).
3. For each bug, write one line below: *what* was wrong and *why* React behaved that way.

```bash
npm run sfe watch -- debug-01     # 6 tests; several fail at the start
npm run sfe dev                   # sidebar → Debug 01, to see it misbehave
```

## Root causes (fill in)

1.
2.
3.
4.

## Follow-ups interviewers ask

1. Why does `React.memo` make a mutation bug *worse*?
2. When is an index `key` actually fine?
3. How would you catch these bugs earlier? (Immutability lint rules, `Object.freeze` in dev, StrictMode, the `exhaustive-deps` rule, tests like these.)
