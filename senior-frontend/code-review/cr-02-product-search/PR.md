# PR #538 · Product search with match highlighting

**Author:** a teammate who usually works on the backend. **Time box:** 30 min.

> **Description from the author**
>
> Adds a search box above the product list. As you type, the list filters and the matching part of each name is highlighted. Clicking a row opens the product page. Also tracks each search for analytics. The `products` prop comes from the category page and can change when the user switches category (there can be ~2,000 products in a category). Product names are entered by sellers in the seller portal.

## Files changed

- [`files/ProductSearch.tsx`](files/ProductSearch.tsx) (new)

## What to find

There are **10 issues worth a comment**:

| Category | Count |
| --- | --- |
| Correctness bugs | 3 |
| Security | 1 |
| Accessibility | 3 |
| Performance | 2 |
| Polish | 1 |

Write your review in `review.md`, then run `npm run ai -- cr-02`.
