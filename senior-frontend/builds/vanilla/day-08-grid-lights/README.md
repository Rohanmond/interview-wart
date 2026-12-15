# Day 8 (part 2) · Grid Lights (vanilla JS)

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Cars24 (machine coding), Uber ("grid light box"), a GreatFrontEnd classic | 30 min | Tracking click order, timed reverse playback, ignoring input while it plays |

## What you're building

A small grid of lights (3×3 with an empty centre by default):

```
[ ][ ][ ]          click cells in any order → they turn green
[ ]   [ ]          when ALL are green, they switch off one by one,
[ ][ ][ ]          in REVERSE order of clicking, every 300 ms
```

While they're switching off, clicks do nothing. Afterwards you can play again.

## How to approach it

1. Render the grid from `layout`: a `<button>` for `true`, an empty `<div>` for `false`.
2. Keep an array `order` of the buttons in the order they were clicked.
3. On click: ignore it if switching off is in progress or the cell is already on; otherwise turn it on and push it.
4. When `order.length` equals the number of cells: start a `setInterval` that pops the last button and turns it off; stop when `order` is empty.

## Contract

```ts
createGridLights(root: HTMLElement, {
  layout?: boolean[][];   // true = a cell, false = an empty gap. Default: 3×3 with the centre empty
  interval?: number;      // ms between switch-offs. Default 300
}) → { destroy(): void }
```

## Requirements

1. Render one `<button>` per `true` cell, row by row, with accessible name `Cell {row}-{col}` (1-based). Render `false` positions as an empty, non-interactive `<div>`.
2. Clicking an **off** cell turns it on: `aria-pressed="true"` and `data-on="true"`. Clicking a cell that is already on does nothing.
3. When **every** cell is on, switch them **off in reverse order of activation**, one every `interval` ms. The first switch-off happens `interval` ms after the last cell was turned on.
4. While switching off, clicks are **ignored**.
5. After the last one is off, the grid is playable again.
6. No `innerHTML`. `destroy()` clears the timer and removes everything.

## Run it

```bash
npm run sfe watch -- day-08-grid
```

## Follow-ups

1. Make the grid size configurable from a JSON layout and validate it.
2. Use `setInterval` or chained `setTimeout`s? What happens if the tab is in the background?
3. Rebuild it in React. Where does the click order live, and how do you avoid a stale closure in the interval?
