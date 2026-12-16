# PR #601 · Reusable `Modal` component

**Author:** a teammate, mid-level. **Time box:** 30 min.

> **Description from the author**
>
> A shared modal for the whole app (confirm dialogs, forms, image previews). Pass `open`, `onClose` and `title`. Closes on Escape and when clicking the dark overlay, and stops the page behind from scrolling while it's open. Used first on the "Delete project" confirmation.

## Files changed

- [`files/Modal.tsx`](files/Modal.tsx) (new)
- [`files/DeleteProject.tsx`](files/DeleteProject.tsx) (modified)

## What to find

There are **10 issues worth a comment**:

| Category | Count |
| --- | --- |
| Correctness bugs | 4 |
| Accessibility | 4 |
| Design and types | 2 |

Write your review in `review.md`, then run `npm run ai -- cr-03`.
