# CR-01 · attempt 1 (Wed 16 Dec 2026) · score 2.5 / 10

Kept for comparison. **Don't reread this before the redo on Day 13**; start the redo from a blank `review.md`.

## My comments (as written)

- `useState<any>`: use a generic (or `unknown`) for the data type. `error` should be typed as `Error`.
- `loading` should be typed `boolean`.
- If `useFetch` unmounts there's no AbortController, and no check that the data is the latest.
- `UserProfile` doesn't read `error` and never shows any errors.

## Feedback to remember (process, not answers)

1. Trace **render 1** (initial state values) and **render 2+** (what changes on every render), not just the lines.
2. Check every dependency array for **objects and functions created inline** in the parent.
3. Write each comment as `file:line · severity · what → why → fix`, and lead with the user-facing impact.
4. Don't add comments that aren't issues (`useState(false)` already infers `boolean`).
