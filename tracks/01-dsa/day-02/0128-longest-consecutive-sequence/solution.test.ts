import { describe, expect, it } from 'vitest';
import { randInt, seededRandom, timeIt } from '../../lib/harness';
import { longestConsecutive } from './solution';

function oracle(nums: number[]): number {
  const s = [...new Set(nums)].sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  for (let i = 0; i < s.length; i++) {
    run = i > 0 && s[i] === s[i - 1] + 1 ? run + 1 : 1;
    best = Math.max(best, run);
  }
  return best;
}

describe('128 · Longest Consecutive Sequence', () => {
  describe('examples from the README', () => {
    it('[100,4,200,1,3,2] -> 4', () => expect(longestConsecutive([100, 4, 200, 1, 3, 2])).toBe(4));
    it('[0,3,7,2,5,8,4,6,0,1] -> 9', () => expect(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1])).toBe(9));
    it('[] -> 0', () => expect(longestConsecutive([])).toBe(0));
    it('[1,0,1,2] -> 3 (duplicates count once)', () => expect(longestConsecutive([1, 0, 1, 2])).toBe(3));
    it('[-3,-2,-1,10] -> 3', () => expect(longestConsecutive([-3, -2, -1, 10])).toBe(3));
  });

  describe('edge cases', () => {
    it('single element -> 1', () => expect(longestConsecutive([42])).toBe(1));
    it('all the same value -> 1', () => expect(longestConsecutive([5, 5, 5, 5])).toBe(1));
    it('two runs of equal length', () => expect(longestConsecutive([1, 2, 3, 10, 11, 12])).toBe(3));
    it('run crossing zero', () => expect(longestConsecutive([-1, 1, 0, -2, 2])).toBe(5));
    it('values at the limits do not overflow', () =>
      expect(longestConsecutive([1_000_000_000, 999_999_999, -1_000_000_000])).toBe(2));
  });

  describe('randomised (300 inputs) against a sort-based reference', () => {
    it('matches the reference', () => {
      const rand = seededRandom(128);
      for (let t = 0; t < 300; t++) {
        const n = randInt(rand, 0, 50);
        const nums = Array.from({ length: n }, () => randInt(rand, -30, 30));
        expect(longestConsecutive(nums)).toBe(oracle(nums));
      }
    });
  });

  describe('performance (O(n) required)', () => {
    it('one run of 100,000 values given in reverse order, under 300 ms', () => {
      const nums = Array.from({ length: 100_000 }, (_, i) => 100_000 - i);
      let out = 0;
      const ms = timeIt(() => {
        out = longestConsecutive(nums);
      });
      expect(out).toBe(100_000);
      expect(ms).toBeLessThan(300);
    });
    it('100,000 values, each run started twice (duplicates), under 300 ms', () => {
      const nums = Array.from({ length: 100_000 }, (_, i) => i >> 1);
      let out = 0;
      const ms = timeIt(() => {
        out = longestConsecutive(nums);
      });
      expect(out).toBe(50_000);
      expect(ms).toBeLessThan(300);
    });
  });
});
