import { describe, expect, it } from 'vitest';
import { randInt, seededRandom, timeIt } from '../../lib/harness';
import { trap } from './solution';

function oracle(h: number[]): number {
  let total = 0;
  for (let i = 0; i < h.length; i++) {
    const left = Math.max(...h.slice(0, i + 1));
    const right = Math.max(...h.slice(i));
    total += Math.min(left, right) - h[i];
  }
  return total;
}

describe('42 · Trapping Rain Water', () => {
  describe('examples from the README', () => {
    it('[0,1,0,2,1,0,1,3,2,1,2,1] -> 6', () => expect(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])).toBe(6));
    it('[4,2,0,3,2,5] -> 9', () => expect(trap([4, 2, 0, 3, 2, 5])).toBe(9));
    it('[1,2,3,4] -> 0', () => expect(trap([1, 2, 3, 4])).toBe(0));
    it('[5] -> 0', () => expect(trap([5])).toBe(0));
    it('[3,0,3] -> 3', () => expect(trap([3, 0, 3])).toBe(3));
  });

  describe('edge cases', () => {
    it('always falling -> 0', () => expect(trap([5, 4, 3, 2, 1])).toBe(0));
    it('valley (falling then rising)', () => expect(trap([5, 1, 1, 5])).toBe(8));
    it('all zeros -> 0', () => expect(trap([0, 0, 0])).toBe(0));
    it('two bars -> 0', () => expect(trap([9, 9])).toBe(0));
    it('plateau inside a basin', () => expect(trap([3, 1, 2, 2, 1, 3])).toBe(6));
  });

  describe('randomised (300 inputs) against brute force', () => {
    it('matches the O(n²) reference', () => {
      const rand = seededRandom(42);
      for (let t = 0; t < 300; t++) {
        const n = randInt(rand, 1, 40);
        const h = Array.from({ length: n }, () => randInt(rand, 0, 8));
        expect(trap(h)).toBe(oracle(h));
      }
    });
  });

  describe('performance (O(n) required)', () => {
    it('n = 100,000 random heights in under 200 ms', () => {
      const rand = seededRandom(1);
      const h = Array.from({ length: 100_000 }, () => randInt(rand, 0, 100_000));
      const ms = timeIt(() => trap(h));
      expect(ms).toBeLessThan(200);
    });
    it('worst case for naive scans: one tall wall at each end, n = 100,000', () => {
      const h = new Array(100_000).fill(0);
      h[0] = 100_000;
      h[h.length - 1] = 100_000;
      let out = 0;
      const ms = timeIt(() => {
        out = trap(h);
      });
      expect(out).toBe(100_000 * 99_998);
      expect(ms).toBeLessThan(200);
    });
  });
});
