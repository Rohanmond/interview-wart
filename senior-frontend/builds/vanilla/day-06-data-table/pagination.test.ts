import { describe, expect, it } from 'vitest';
import { getPageItems } from './pagination';

describe('getPageItems', () => {
  it.each([
    [1, 10, 1, [1, 2, '…', 10]],
    [5, 10, 1, [1, '…', 4, 5, 6, '…', 10]],
    [3, 10, 1, [1, 2, 3, 4, '…', 10]],
    [4, 10, 1, [1, 2, 3, 4, 5, '…', 10]],
    [7, 10, 1, [1, '…', 6, 7, 8, 9, 10]],
    [10, 10, 1, [1, '…', 9, 10]],
    [2, 3, 1, [1, 2, 3]],
    [1, 1, 1, [1]],
    [1, 2, 1, [1, 2]],
    [6, 20, 2, [1, '…', 4, 5, 6, 7, 8, '…', 20]],
    [5, 7, 0, [1, '…', 5, 6, 7]],
  ] as const)('current %i of %i (siblings %i)', (current, total, siblings, expected) => {
    expect(getPageItems(current, total, siblings)).toEqual(expected);
  });

  it('defaults siblings to 1', () => {
    expect(getPageItems(5, 10)).toEqual([1, '…', 4, 5, 6, '…', 10]);
  });

  it('never shows an ellipsis that hides only one page', () => {
    for (let total = 1; total <= 30; total++) {
      for (let current = 1; current <= total; current++) {
        const items = getPageItems(current, total);
        items.forEach((it, i) => {
          if (it === '…') {
            const before = items[i - 1] as number;
            const after = items[i + 1] as number;
            expect(after - before).toBeGreaterThan(2);
          }
        });
        expect(items[0]).toBe(1);
        expect(items[items.length - 1]).toBe(total);
        expect(items).toContain(current);
      }
    }
  });

  it('throws RangeError for impossible input', () => {
    expect(() => getPageItems(0, 10)).toThrow(RangeError);
    expect(() => getPageItems(11, 10)).toThrow(RangeError);
    expect(() => getPageItems(1, 0)).toThrow(RangeError);
  });
});
