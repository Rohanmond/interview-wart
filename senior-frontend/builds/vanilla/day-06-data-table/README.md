# Day 6 · Data table with sorting + pagination with ellipsis (vanilla JS)

| Asked at | Time box | Framework |
| --- | --- | --- |
| Zeta (2.5 h data-table assignment), MakeMyTrip (pagination with ellipsis), smallcase (pagination) | 90 min | **None.** Plain TypeScript + DOM, like Flipkart's and CRED's no-framework rounds |

Two parts. Do part 1 first (a pure function, 15 min), then part 2.

## What you're building

A table you can **sort by clicking a column header**, showing **10 rows per page**, with a **page-number bar** underneath. No React: plain TypeScript and DOM calls.

```
| ID ▲ | Name        | City      |     ← click "ID": sorted ascending ▲ → descending ▼ → original order
| 1    | Aarav A.    | Bengaluru |
| 2    | Diya B.     | Delhi     |
  … 10 rows …
Showing 1–10 of 95
‹ Previous   [1]  2  …  10   Next ›    ← the page bar: Part 1 decides WHAT goes in it
```

## Part 1 · `getPageItems(current, total, siblings = 1)` in `pagination.ts`

### In plain words

With 10 pages you can't show 10 buttons, so the bar shows:
- **page 1** (always, to jump to the start)
- **the last page** (always, to jump to the end)
- **the current page and `siblings` pages on each side** (with siblings = 1: one before, one after)
- **`'…'`** wherever pages were skipped

`getPageItems` draws nothing. It returns the list of what the bar should contain, and Part 2 loops over it to create buttons.

```ts
getPageItems(5, 10)  →  [1, '…', 4, 5, 6, '…', 10]
```

### How to approach it (3 steps)

**Step 1. Collect** the pages that must be shown in a `Set`: `1`, `total`, and `current - siblings` … `current + siblings`, ignoring anything below 1 or above `total`.
For `(5, 10)`: `{1, 10, 4, 5, 6}`.

**Step 2. Sort** them: `[1, 4, 5, 6, 10]`.

**Step 3. Walk** the sorted list and look at the gap between each pair of neighbours `prev → next`:

| `next − prev` | Means | Add before `next` |
| --- | --- | --- |
| 1 | nothing skipped | nothing |
| 2 | exactly **one** page skipped | that page (`prev + 1`), because `…` would take the same space |
| more than 2 | several pages skipped | `'…'` |

For `(5, 10)`: 1→4 skips 2 and 3, so `'…'`; 4→5 and 5→6 have no gap; 6→10 skips 7–9, so `'…'`. Result: `[1, '…', 4, 5, 6, '…', 10]`.

For `(4, 10)`: collected `{1, 3, 4, 5, 10}`; 1→3 skips only page 2, so show `2`. Result: `[1, 2, 3, 4, 5, '…', 10]`.

### The rules, exactly

1. Always show page 1, the last page, and `current - siblings` … `current + siblings` (clipped to 1…total).
2. Sort them. Where two shown pages are more than 1 apart, put `'…'` between them, **unless exactly one page is missing**. Then show that page instead, because an ellipsis that hides one page wastes space.
3. Throw a `RangeError` if `total < 1` or `current` is not between 1 and `total`.

| current, total (siblings) | Result |
| --- | --- |
| 1, 10 | `[1, 2, '…', 10]` |
| 5, 10 | `[1, '…', 4, 5, 6, '…', 10]` |
| 3, 10 | `[1, 2, 3, 4, '…', 10]` |
| 4, 10 | `[1, 2, 3, 4, 5, '…', 10]` (only page 2 was missing, so it is shown) |
| 10, 10 | `[1, '…', 9, 10]` |
| 2, 3 | `[1, 2, 3]` |
| 6, 20 (siblings 2) | `[1, '…', 4, 5, 6, 7, 8, '…', 20]` |

## Part 2 · `createDataTable(root, options)` in `data-table.ts`

### How to approach it

1. **Keep state in 3 variables:** `page`, `sortKey`, `sortDir`. Everything on screen is derived from them plus `rows`.
2. **One `render()` function** rebuilds the table, summary and page bar from the state, then swaps them in with `container.replaceChildren(...)`. To change anything: update the state, then call `render()`.
3. **One click listener** on the container (event delegation). Put `data-sort="id"` on header buttons and `data-page="3"` on page buttons, and read them in the listener. This also survives re-renders.
4. To sort, copy the rows (`[...rows].sort(...)`) so `none` can return to the original order. Numbers compare with `a - b`, strings with `localeCompare`.
5. Build every element with `document.createElement` and set text with `textContent`, never HTML strings.

### The contract

```ts
createDataTable(root: HTMLElement, {
  columns: { key: string; label: string; sortable?: boolean }[];
  rows: Record<string, string | number>[];
  pageSize: number;
}) → { destroy(): void }
```

**Table**

1. Render a `<table>` with a `<thead>` row of `<th scope="col">` cells, then one `<tr>` per row on the current page.
2. Sortable headers contain a `<button>` whose text is the label. Every `<th>` of a sortable column has `aria-sort`: `"none"`, `"ascending"` or `"descending"`.
3. Clicking a header button cycles **none → ascending → descending → none**. `none` restores the original order. Sorting a different column resets the previous one to `none`.
4. Numbers sort numerically; strings sort with `localeCompare`. Sorting returns to **page 1**.
5. No rows: one row with a single cell, `No data`, that spans all columns.

**Pagination**

6. Below the table: `<nav aria-label="Pagination">` with a `Previous` button, one button per page from `getPageItems(current, totalPages)`, `'…'` as a plain `<span>`, and a `Next` button.
7. The current page's button has `aria-current="page"`. `Previous` is `disabled` on page 1, `Next` on the last page.
8. A summary line: `Showing 11–20 of 95` (en dash). With no rows: `Showing 0 of 0`, and no nav at all.

**Rules**

9. Do not use `innerHTML` (a test checks). Build nodes with `createElement` and `textContent`, which also protects you from XSS in cell data.
10. `destroy()` removes everything you added and your event listeners.

## Run it

```bash
npm run sfe dev                          # then click "Data table" in the sidebar
npm run sfe watch -- day-06              # both test files
```

## Follow-ups interviewers ask

1. 100,000 rows: what breaks first? (DOM size → paginate or virtualise; sorting cost → sort once, cache; server-side sorting and pagination with a cursor.)
2. Keep sort and page in the URL (`?sort=price:desc&page=3`) so a refresh or a shared link keeps state.
3. Make the header keyboard- and screen-reader-friendly. What does `aria-sort` announce?
4. Stable sort: two rows with equal values. Does `Array.prototype.sort` keep their order? (Yes, since ES2019.)

## Retro (fill in after the time box)

- Finished in: __ min. Tests passing: __ / __
- What slowed me down:
- What I'd structure differently:
