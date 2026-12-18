import { isMain } from '../../lib/harness';

export interface Range {
  start: number;
  /** Exclusive. Render rows start .. end - 1. */
  end: number;
  /** translateY for the first rendered row. */
  offsetY: number;
  totalHeight: number;
}

export interface FixedRangeInput {
  scrollTop: number;
  viewportHeight: number;
  itemHeight: number;
  count: number;
  overscan?: number;
}

/** Spec: README.md in this folder. */
export function getFixedRange(input: FixedRangeInput): Range {
  // TODO(Rohan)
  throw new Error('getFixedRange: not implemented yet');
}

export interface HeightIndex {
  totalHeight(): number;
  offsetOf(i: number): number;
  indexAt(y: number): number;
  setHeight(i: number, h: number): void;
  range(scrollTop: number, viewportHeight: number, overscan?: number): Range;
}

/** Prefix sums + binary search. */
export function createHeightIndex(heights: number[]): HeightIndex {
  // TODO(Rohan)
  throw new Error('createHeightIndex: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run hl run -- js/04-virtual-range/solution.ts
if (isMain(import.meta.url)) {
  console.log(getFixedRange({ scrollTop: 450, viewportHeight: 300, itemHeight: 50, count: 5000, overscan: 2 }));
  // { start: 7, end: 17, offsetY: 350, totalHeight: 250000 }
  const idx = createHeightIndex([40, 60, 40, 80]);
  console.log(idx.indexAt(120), idx.offsetOf(2), idx.totalHeight()); // 2 100 220
}
