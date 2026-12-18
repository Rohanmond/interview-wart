# Virtual list maths: which rows are on screen?

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Opportunities JD: "a board that stays smooth with thousands of cards", "virtualization" (likely EM/design follow-up; not a reported question) | 20 min fixed, +25 variable | Overscan, clamping at both ends, **binary search** over prefix sums for rows of different heights |

## In plain words

A column with 5,000 deal cards can't render 5,000 DOM nodes and stay smooth. **Virtualisation** renders only the rows you can see, plus a few extra (**overscan**) so fast scrolling doesn't flash blank. A tall empty spacer keeps the scrollbar the right size.

```
 scroll container (viewportHeight = 300)
┌──────────────────────────┐ ← scrollTop = 450
│ row 9   (offsetY = 450)  │   itemHeight = 50
│ row 10                   │   visible rows: 9..14  (450/50 = 9; (450+300)/50 = 15, exclusive)
│ …                        │   with overscan 2: render rows 7..16
│ row 14                   │
└──────────────────────────┘
 inner spacer height = count × itemHeight (the "totalHeight")
 rendered rows sit at translateY(offsetY), where offsetY = start × itemHeight
```

This exercise is only the **maths**, as pure functions. The Vue kanban column (vue/02) can use it.

**Part 2, rows of different heights.** Real deal cards differ: some have tags, some don't. Keep a **prefix-sum** array: `offsets[i]` = total height of rows before `i`. Then "which row is at pixel 12,345?" becomes a **binary search** over `offsets`, which is O(log n) instead of walking all rows.

```
heights: [40, 60, 40, 80]
offsets: [0, 40, 100, 140]   total = 220
indexAt(120) → 2   (100 ≤ 120 < 140)
```

## How to approach it

1. **Fixed:** `first = floor(scrollTop / itemHeight)`, `lastExclusive = ceil((scrollTop + viewportHeight) / itemHeight)`. Subtract and add overscan, then clamp both to `[0, count]`.
2. **Variable:** build `offsets` once (length `n + 1`, so the last entry is the total). `indexAt(y)` is a binary search for the last `i` with `offsets[i] <= y`, clamped to `[0, n - 1]`. `setHeight(i, h)` adds `h - old` to every offset after `i`. That's O(n), which is fine here; a Fenwick tree makes it O(log n) as a stretch.
3. `range()` for variable heights: `start = indexAt(scrollTop)`, `end = indexAt(scrollTop + viewportHeight - 1) + 1`, then overscan and clamp. `offsetY = offsets[start]`.

## Contract

```ts
interface Range { start: number; end: number /* exclusive */; offsetY: number; totalHeight: number }

getFixedRange({ scrollTop, viewportHeight, itemHeight, count, overscan = 0 }) → Range

const index = createHeightIndex(heights: number[])
index.totalHeight() → number
index.offsetOf(i) → number          // top of row i; offsetOf(count) === totalHeight()
index.indexAt(y) → number           // row containing pixel y; clamped to [0, count - 1]; -1 when empty
index.setHeight(i, h) → void        // a row was measured
index.range(scrollTop, viewportHeight, overscan = 0) → Range
```

## Rules

1. Include partly visible rows at both edges.
2. Overscan adds rows before **and** after, and never goes outside `[0, count]`.
3. `count = 0` gives `{ start: 0, end: 0, offsetY: 0, totalHeight: 0 }`.
4. A `scrollTop` past the end (the list shrank) clamps; it doesn't return an empty or negative range.
5. A pixel exactly on a row's top edge belongs to that row.
6. `setHeight` updates every offset after that row, and the total.
7. 50,000 `indexAt` lookups over 100,000 rows are fast (the test allows 300 ms). A linear scan is too slow.

## Run it

```bash
npm run hl watch -- virtual-range
```

## Follow-ups

1. Rows you haven't measured yet: what height do you assume? (An estimate, then correct it with `setHeight` after `ResizeObserver` measures, and adjust `scrollTop` so the view doesn't jump: "scroll anchoring".)
2. Why is overscan worth it? (Fast flicks render before the next frame instead of showing blank space.)
3. In Vue, why would you hold 5,000 deals in a `shallowRef`? (Deep reactivity would wrap every card in a Proxy; you replace the array instead of mutating it.)
