# Day 2 theory · React 3–4 (Playbook §11.6)

## Q3 · `useMemo` vs `useCallback`: when do they make things worse?

**A strong answer covers:**

- `useMemo(() => compute(a), [a])` caches a **value**. `useCallback(fn, [a])` caches a **function reference**, which is the same as `useMemo(() => fn, [a])`.
- They only pay off in two cases: (1) the computation is genuinely expensive, or (2) **referential stability matters**, because the value or function is passed to a `React.memo` child or used in another hook's dependency array.
- They make things worse when the work is cheap. You pay for the dependency comparison and the retained memory, plus readability. Also when a dependency changes every render anyway, such as an inline object, so the cache never hits.
- Gotcha: memoisation is a performance hint, not a guarantee. React may throw the cache away. Never use it to keep a value "the same" for correctness.
- React Compiler (React 19 era) auto-memoises. Mention that it reduces the need for hand-written `useMemo`.
- From your own work: widget configs passed into lazily loaded widget components.

## Q4 · `useState` vs `useRef`, and stale closures

**A strong answer covers:**

- `useState` stores a value that **triggers a re-render** when set. `useRef` stores a mutable `.current` that **survives renders without triggering one**. Use refs for DOM nodes, timers, the latest value for callbacks, and previous values.
- Stale closure: a callback created in render N captures render N's state. If it runs later, for example in `setInterval` or a WebSocket handler, it sees the old value.
- Three fixes: the functional updater `setCount(c => c + 1)`; listing the value in the effect's dependencies, which re-subscribes; or storing the latest value in a ref (`latestRef.current = value`) and reading it inside the long-lived callback (the "useEvent" pattern).
- Razorpay asked: "Why not keep everything in refs?" Because the UI would not update. State is for what the user sees.
- From your own work: the edit-session heartbeat. The interval callback needs the latest dirty/autosave state without recreating the interval every keystroke.

**Self-check:** write a `useInterval(callback, delay)` hook in your head that never calls a stale callback.
