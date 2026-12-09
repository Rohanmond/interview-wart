# Day 1 theory · React 1–2 (Playbook §11.6)

Answer each question out loud in about 90 seconds: the definition, then a production example from your own work, then the trade-off. Then compare with "a strong answer covers". If you missed 2 or more points, mark the JS track **Redo** for today and repeat these questions on Sunday.

## Q1 · How does reconciliation work, and why do keys matter?

**A strong answer covers:**

- Rendering produces a new element tree. React diffs it against the previous one, a process called reconciliation, and applies the smallest set of DOM changes.
- There are two heuristics. **Different element type** (for example `<div>` → `<section>`, or `ComponentA` → `ComponentB`) means React tears down the whole subtree, unmounting it and losing its state. **Same type** means React keeps the instance and updates props.
- In lists, `key` tells React which item is which across renders. Stable keys preserve each item's state and DOM node. Index keys break when items are inserted, removed or reordered, because state sticks to the wrong row. Example: an input inside a list row keeps the old row's text.
- Changing a key on purpose forces a remount. A common trick to reset a form: `<Form key={userId} />`.
- From your own work: a widget grid with about 20 widget types, where stable widget IDs as keys let edit mode reorder widgets without losing their internal state.

## Q2 · When does a component re-render?

**A strong answer covers:**

- Four triggers: its own state changes (`setState` with a new value; React bails out if `Object.is(old, new)`), its **parent re-renders** (the default, even if props are equal), a context it reads changes, or an external store it subscribes to changes (Zustand via `useSyncExternalStore`).
- Props changing is not itself a trigger. The parent re-rendering is. `React.memo` adds the props check, and it is shallow: a new object or function each render defeats it. Walmart asked exactly this.
- Re-render ≠ DOM update. Re-rendering runs your function. React touches the DOM only if the output differs.
- Tools: React DevTools Profiler ("why did this render"), and moving state down or lifting content up (passing `children`) to cut re-renders without `memo`.
- From your own work: isolating view and edit mode on the Home dashboard so editing one widget does not re-render the rest.

**Self-check:** is it true that a child wrapped in `React.memo` never re-renders when its parent does? Give two cases where it still re-renders.
