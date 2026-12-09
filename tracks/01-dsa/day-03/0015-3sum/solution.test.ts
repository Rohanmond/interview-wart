import { describe, expect, it } from 'vitest';
import { randInt, seededRandom, timeIt } from '../../lib/harness';
import { threeSum } from './solution';

/** Sort inside each triplet, then sort the list, so any valid output order compares equal. */
function normalise(triplets: number[][]): number[][] {
  return triplets
    .map((t) => [...t].sort((a, b) => a - b))
    .sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
}

function oracle(nums: number[]): number[][] {
  const seen = new Set<string>();
  const out: number[][] = [];
  for (let i = 0; i < nums.length; i++)
    for (let j = i + 1; j < nums.length; j++)
      for (let k = j + 1; k < nums.length; k++)
        if (nums[i] + nums[j] + nums[k] === 0) {
          const t = [nums[i], nums[j], nums[k]].sort((a, b) => a - b);
          const key = t.join(',');
          if (!seen.has(key)) {
            seen.add(key);
            out.push(t);
          }
        }
  return out;
}

describe('15 · 3Sum', () => {
  describe('examples from the README', () => {
    it('[-1,0,1,2,-1,-4]', () =>
      expect(normalise(threeSum([-1, 0, 1, 2, -1, -4]))).toEqual([
        [-1, -1, 2],
        [-1, 0, 1],
      ]));
    it('[0,1,1] -> []', () => expect(threeSum([0, 1, 1])).toEqual([]));
    it('[0,0,0] -> [[0,0,0]]', () => expect(normalise(threeSum([0, 0, 0]))).toEqual([[0, 0, 0]]));
    it('[0,0,0,0] -> [[0,0,0]] (listed once)', () => expect(normalise(threeSum([0, 0, 0, 0]))).toEqual([[0, 0, 0]]));
    it('[-2,0,1,1,2]', () =>
      expect(normalise(threeSum([-2, 0, 1, 1, 2]))).toEqual([
        [-2, 0, 2],
        [-2, 1, 1],
      ]));
  });

  describe('edge cases', () => {
    it('all positive -> []', () => expect(threeSum([1, 2, 3, 4])).toEqual([]));
    it('all negative -> []', () => expect(threeSum([-1, -2, -3])).toEqual([]));
    it('many duplicates on every side', () =>
      expect(normalise(threeSum([-4, -4, -1, -1, -1, 0, 0, 2, 2, 2, 5, 5]))).toEqual(
        normalise(oracle([-4, -4, -1, -1, -1, 0, 0, 2, 2, 2, 5, 5])),
      ));
    it('no triplet appears twice in the output', () => {
      const out = normalise(threeSum([-1, -1, -1, 0, 0, 1, 1, 1, 2, -2]));
      const keys = out.map((t) => t.join(','));
      expect(new Set(keys).size).toBe(keys.length);
    });
  });

  describe('randomised (200 inputs) against brute force', () => {
    it('matches the O(n³) reference', () => {
      const rand = seededRandom(15);
      for (let t = 0; t < 200; t++) {
        const n = randInt(rand, 3, 30);
        const nums = Array.from({ length: n }, () => randInt(rand, -6, 6));
        expect(normalise(threeSum(nums))).toEqual(normalise(oracle(nums)));
      }
    });
  });

  describe('performance (O(n²) required)', () => {
    it('n = 3000 in under 1.5 seconds', () => {
      const rand = seededRandom(3);
      const nums = Array.from({ length: 3000 }, () => randInt(rand, -100_000, 100_000));
      const ms = timeIt(() => threeSum(nums));
      expect(ms).toBeLessThan(1500);
    });
  });
});
