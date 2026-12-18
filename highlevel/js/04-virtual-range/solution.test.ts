import { describe, expect, it } from 'vitest';
import { createHeightIndex, getFixedRange } from './solution';

describe('getFixedRange', () => {
  const base = { viewportHeight: 300, itemHeight: 50, count: 5000 };

  it('returns the visible rows', () => {
    expect(getFixedRange({ ...base, scrollTop: 450 })).toEqual({ start: 9, end: 15, offsetY: 450, totalHeight: 250_000 });
  });

  it('includes partly visible rows at both edges', () => {
    expect(getFixedRange({ ...base, scrollTop: 475 })).toMatchObject({ start: 9, end: 16, offsetY: 450 });
  });

  it('adds overscan on both sides', () => {
    expect(getFixedRange({ ...base, scrollTop: 450, overscan: 2 })).toMatchObject({ start: 7, end: 17, offsetY: 350 });
  });

  it('clamps overscan at the top and bottom', () => {
    expect(getFixedRange({ ...base, scrollTop: 0, overscan: 3 })).toMatchObject({ start: 0, end: 9, offsetY: 0 });
    const bottom = getFixedRange({ ...base, scrollTop: 250_000 - 300, overscan: 3 });
    expect(bottom.end).toBe(5000);
    expect(bottom.start).toBe(4994 - 3);
  });

  it('handles an empty list', () => {
    expect(getFixedRange({ ...base, count: 0, scrollTop: 0, overscan: 5 })).toEqual({ start: 0, end: 0, offsetY: 0, totalHeight: 0 });
  });

  it('clamps when scrollTop is past the end (the list shrank)', () => {
    const r = getFixedRange({ ...base, count: 10, scrollTop: 10_000 });
    expect(r.end).toBe(10);
    expect(r.start).toBeGreaterThanOrEqual(0);
    expect(r.start).toBeLessThan(10);
    expect(r.totalHeight).toBe(500);
  });

  it('works when the viewport is taller than the list', () => {
    expect(getFixedRange({ ...base, count: 3, scrollTop: 0 })).toEqual({ start: 0, end: 3, offsetY: 0, totalHeight: 150 });
  });
});

describe('createHeightIndex', () => {
  it('computes offsets and the total', () => {
    const idx = createHeightIndex([40, 60, 40, 80]);
    expect([0, 1, 2, 3, 4].map((i) => idx.offsetOf(i))).toEqual([0, 40, 100, 140, 220]);
    expect(idx.totalHeight()).toBe(220);
  });

  it('finds the row at a pixel; top edges belong to the row', () => {
    const idx = createHeightIndex([40, 60, 40, 80]);
    expect(idx.indexAt(0)).toBe(0);
    expect(idx.indexAt(39)).toBe(0);
    expect(idx.indexAt(40)).toBe(1);
    expect(idx.indexAt(120)).toBe(2);
    expect(idx.indexAt(219)).toBe(3);
  });

  it('clamps indexAt outside the list; -1 when empty', () => {
    const idx = createHeightIndex([40, 60]);
    expect(idx.indexAt(-10)).toBe(0);
    expect(idx.indexAt(5000)).toBe(1);
    expect(createHeightIndex([]).indexAt(0)).toBe(-1);
  });

  it('setHeight shifts everything after the row', () => {
    const idx = createHeightIndex([40, 60, 40, 80]);
    idx.setHeight(1, 100);
    expect(idx.offsetOf(2)).toBe(140);
    expect(idx.totalHeight()).toBe(260);
    expect(idx.indexAt(139)).toBe(1);
    expect(idx.indexAt(140)).toBe(2);
  });

  it('range() uses the variable heights, with overscan and clamping', () => {
    const idx = createHeightIndex([40, 60, 40, 80, 50, 50]);
    // offsets: 0 40 100 140 220 270 | 320
    expect(idx.range(100, 100)).toEqual({ start: 2, end: 4, offsetY: 100, totalHeight: 320 });
    expect(idx.range(100, 100, 1)).toEqual({ start: 1, end: 5, offsetY: 40, totalHeight: 320 });
    expect(idx.range(0, 1000, 2)).toEqual({ start: 0, end: 6, offsetY: 0, totalHeight: 320 });
    expect(createHeightIndex([]).range(0, 300, 2)).toEqual({ start: 0, end: 0, offsetY: 0, totalHeight: 0 });
  });

  it('is fast: 50,000 lookups over 100,000 rows (binary search)', () => {
    const heights = Array.from({ length: 100_000 }, (_, i) => 40 + (i % 5) * 10);
    const idx = createHeightIndex(heights);
    const total = idx.totalHeight();
    const t0 = performance.now();
    let check = 0;
    for (let k = 0; k < 50_000; k++) {
      check += idx.indexAt((k * 7919 * 13) % total);
      if (performance.now() - t0 > 300) break; // bail out instead of hanging
    }
    expect(performance.now() - t0).toBeLessThan(300);
    expect(check).toBeGreaterThan(0);
  });
});
