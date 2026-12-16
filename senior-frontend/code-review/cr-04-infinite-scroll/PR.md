# PR #77 · Infinite scroll for the community feed (no framework)

**Author:** an intern. This page is a lightweight vanilla JS page (no React) for fast first load on low-end phones. **Time box:** 30 min.

> **Description from the author**
>
> Loads 20 posts at a time from `/api/posts?page=N`. When you scroll near the bottom, it loads the next page. I also fixed a layout jump by locking each post's height. Works on my machine!

`title`, `body` and `image` come from user-created posts.

## Files changed

- [`files/feed.ts`](files/feed.ts) (new)

## What to find

There are **11 issues worth a comment**:

| Category | Count |
| --- | --- |
| Correctness bugs | 4 |
| Security | 1 |
| Performance | 4 |
| Accessibility and UX | 2 |

Write your review in `review.md`, then run `npm run ai -- cr-04`.
