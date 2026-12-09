# Day 3 theory · React 5–6 (Playbook §11.6)

## Q5 · `useEffect`: dependency pitfalls and cleanup order

**A strong answer covers:**

- Effects run **after** paint. `useLayoutEffect` runs after the DOM update and before paint, for measuring.
- The dependency array is compared with `Object.is` per item. Objects and functions created during render are new every time, so the effect re-runs every render. Fix by moving them inside the effect, memoising them, or depending on primitives.
- Missing dependencies cause stale values. Do not silence the lint rule. Restructure the code instead.
- Cleanup order on re-run: React runs the **previous** effect's cleanup with the **previous** values, then the new effect. On unmount, only cleanup runs.
- Strict Mode in development mounts, unmounts and mounts again to surface missing cleanups. Effects must be idempotent.
- Typical cleanups: clear timers, abort fetches (AbortController), unsubscribe sockets or stores, remove listeners.
- From your own work: the dashboard edit-session heartbeat. The interval and the "release lock on idle" logic both need cleanup on unmount and on tab close.

## Q6 · Automatic batching in React 18

**A strong answer covers:**

- Batching means several `setState` calls in one tick cause **one** re-render.
- In React 17 and earlier, batching happened only inside React event handlers. Updates in `setTimeout`, promises or native listeners each re-rendered.
- React 18 with `createRoot` batches **everywhere**: timeouts, promises, native events.
- Opt out with `flushSync(() => setX(1))` when you must read the DOM right after an update. That is rare, for example scroll-into-view after adding a row.
- A consequence: reading state right after `setState` still gives the old value. State is a snapshot per render, and the functional updater sees the latest value.
- Meesho asked exactly "before and after v18".

**Self-check:** inside an `onClick`, you call `setCount(count + 1)` three times. What is the count after one click? What if you use `setCount(c => c + 1)` three times?
