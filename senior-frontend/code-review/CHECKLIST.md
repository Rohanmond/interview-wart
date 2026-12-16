# Frontend code review checklist

Go through it in this order. The higher items block a merge; the lower ones rarely do.

## 1. Correctness (blockers)
- **Async:** race conditions between requests (an old response overwriting a new one)? Cancelled on unmount or when inputs change (`AbortController`, an `ignore` flag)? Errors handled, and `res.ok` checked?
- **React state:** state mutated in place (`push`, `obj.x = …`) instead of new objects? Derived state stored in `useState` + `useEffect` instead of computed? Missing or wrong effect dependencies (stale values, or an infinite loop from an object or function created every render)?
- **Effects:** every listener, timer and subscription cleaned up? Anything set on `document`/`body` restored?
- **Lists:** stable `key`s (ids, not indexes, when items can be added, removed, filtered or reordered)?
- **Edge cases:** empty, loading, error, null data on the first render, very long text, zero results, double clicks.

## 2. Security
- `innerHTML` / `dangerouslySetInnerHTML` with data from users or the API → XSS. Use text, or sanitise.
- User input turned into a `RegExp`, a URL or HTML without escaping.
- Tokens in `localStorage`; secrets in client code; open redirects (`location.href = userInput`).

## 3. Accessibility
- Clickable `div`/`span` → `button` or `a`. Keyboard works (Tab, Enter, Escape).
- Inputs have labels; images have `alt`; dialogs have `role="dialog"`, a label, focus moved in, trapped and restored.
- Dynamic changes announced (`aria-live`) where it matters.

## 4. Performance
- Work on every keystroke or scroll event (debounce or throttle it; `IntersectionObserver` instead of scroll maths).
- Layout thrashing: reading layout (`offsetHeight`) and writing styles in the same loop.
- `innerHTML +=` in a loop; re-rendering huge lists (virtualise); missing `loading="lazy"`, image sizes (CLS).
- Expensive work on every render that could be memoised, but only when it's actually expensive.

## 5. Maintainability and types
- `any`, untyped props, unclear names, functions doing three jobs, copy-pasted logic that a shared hook or library (React Query) already does.
- Hard-coded strings, colours, magic numbers; no tests for the tricky parts.

## 6. Style (nits)
- Formatting, naming preferences, small refactors. Label them `nit:` so the author knows they're optional.

## How to write a comment

**[severity] What's wrong → why it matters → a suggested fix.** Be specific, kind and brief.

> **blocker:** `options` is a new object on every render, and it's in the effect's deps, so the effect re-runs after every `setData` → infinite request loop. Suggest: depend on `url` only, or have callers memoise `options`.

Severity labels: **blocker** (must fix before merge) · **major** (should fix in this PR) · **minor** (fix now or in a follow-up) · **nit** (optional) · **question** (you're not sure; ask).
