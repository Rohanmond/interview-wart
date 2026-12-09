# #18 · `this` output puzzles (12 snippets)

| Time box | Sprint day | Reported at |
| --- | --- | --- |
| 30 min | Day 3 · Sat 12 Dec | Angel One (3–4 output questions on `this`/call/apply/bind), Meesho, Upstox, Rippling |

## How this exercise works

Output questions are graded on the **reason**, not just the value. This folder is set up so you commit to an answer before you see it.

1. Open `snippets.ts`. **Do not run it.** Read one puzzle at a time.
2. In `predictions.ts`, replace every `'???'` with what you think the array contains. Write a one-line **why** above it.
3. Run the tests. Each wrong puzzle shows your prediction next to the real output.
4. For each one you got wrong, write the rule you missed into `tracks/02-js-react/NOTES.md`.

```bash
npm run js test -- 18-this-puzzles
```

## The rules you need (in priority order)

1. **`new`** → `this` is the brand-new object. This beats `bind`.
2. **Explicit** `call` / `apply` / `bind` → `this` is the given object. A function that is already bound cannot be re-bound.
3. **Implicit**: called as `obj.method()` → `this` is `obj`. Only the **call site** matters, not where the function was defined.
4. **Default**: a plain call `fn()` → `undefined` in strict mode (ES modules and classes are always strict), `globalThis` in sloppy scripts.
5. **Arrow functions** have no own `this`. They use the `this` of the enclosing function **at the moment the arrow was created**, and call, apply and bind cannot change it.

## Done when

- [ ] Every puzzle passes.
- [ ] For each puzzle you can name which of the 5 rules decides it.
