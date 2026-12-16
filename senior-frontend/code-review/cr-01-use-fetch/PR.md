# PR #412 · Add a reusable `useFetch` hook and use it on the profile page

**Author:** a teammate, 1 year into React. **Reviewer:** you (senior). **Time box:** 30 min.

> **Description from the author**
>
> Every page was writing its own `useEffect` + `fetch`, so I extracted a `useFetch` hook that returns `{ data, loading, error }`. The profile page now uses it, and it supports passing fetch options like headers. Tested locally: the profile loads fine. 🙌

## Files changed

- [`files/useFetch.ts`](files/useFetch.ts) (new)
- [`files/UserProfile.tsx`](files/UserProfile.tsx) (modified)

Context: `userId` comes from the URL. Users can click between profiles quickly from a sidebar list.

## What to find

There are **10 issues worth a comment**:

| Category | Count |
| --- | --- |
| Correctness bugs (wrong behaviour users will hit) | 4 |
| Robustness (error and edge-case handling) | 2 |
| Security | 1 |
| Accessibility | 1 |
| Types and design | 2 |

Write your review in `review.md` (copy [`../TEMPLATE.md`](../TEMPLATE.md)), then run `npm run ai -- cr-01` for grading.
