import { describe, expect, it } from 'vitest';
import { randInt, seededRandom, timeIt } from '../../lib/harness';
import { twoSum } from './solution';

/** Checks the returned pair is valid for this input (order does not matter). */
function expectValidPair(nums: number[], target: number, pair: [number, number]) {
  expect(Array.isArray(pair)).toBe(true);
  expect(pair).toHaveLength(2);
  const [i, j] = pair;
  expect(Number.isInteger(i) && Number.isInteger(j)).toBe(true);
  expect(i).not.toBe(j);
  expect(i).toBeGreaterThanOrEqual(0);
  expect(j).toBeGreaterThanOrEqual(0);
  expect(i).toBeLessThan(nums.length);
  expect(j).toBeLessThan(nums.length);
  expect(nums[i] + nums[j]).toBe(target);
}

describe('1 · Two Sum', () => {
  describe('examples from the README', () => {
    it('[2,7,11,15], target 9 -> [0,1]', () => {
      expect([...twoSum([2, 7, 11, 15], 9)].sort((a, b) => a - b)).toEqual([0, 1]);
    });
    it('[3,2,4], target 6 -> [1,2] (cannot reuse the single 3)', () => {
      expect([...twoSum([3, 2, 4], 6)].sort((a, b) => a - b)).toEqual([1, 2]);
    });
    it('[3,3], target 6 -> [0,1] (same value, different positions)', () => {
      expect([...twoSum([3, 3], 6)].sort((a, b) => a - b)).toEqual([0, 1]);
    });
    it('negatives: [-1,-2,-3,-4,-5], target -8 -> [2,4]', () => {
      expect([...twoSum([-1, -2, -3, -4, -5], -8)].sort((a, b) => a - b)).toEqual([2, 4]);
    });
  });

  describe('edge cases', () => {
    it('answer uses the first and last elements', () => {
      const nums = [10, 1, 2, 3, 4, 5, -3];
      expectValidPair(nums, 7, twoSum(nums, 7));
    });
    it('zeros: [0,4,3,0], target 0', () => {
      const nums = [0, 4, 3, 0];
      expect([...twoSum(nums, 0)].sort((a, b) => a - b)).toEqual([0, 3]);
    });
    it('values at the constraint limits', () => {
      const nums = [1_000_000_000, -1_000_000_000, 5];
      expectValidPair(nums, 0, twoSum(nums, 0));
    });
    it('duplicates that are NOT the answer do not confuse it', () => {
      const nums = [5, 5, 5, 1, 9];
      expectValidPair(nums, 10, twoSum(nums, 10));
    });
  });

  describe('randomised (200 inputs, seeded)', () => {
    it('always returns a valid pair', () => {
      const rand = seededRandom(1);
      for (let t = 0; t < 200; t++) {
        const n = randInt(rand, 2, 60);
        // distinct-ish values so exactly one pair is planted
        const used = new Set<number>();
        const nums: number[] = [];
        while (nums.length < n) {
          const v = randInt(rand, -1000, 1000) * 7919; // spread out to avoid accidental pairs
          if (!used.has(v)) {
            used.add(v);
            nums.push(v);
          }
        }
        const i = randInt(rand, 0, n - 1);
        let j = randInt(rand, 0, n - 1);
        if (j === i) j = (i + 1) % n;
        const target = nums[i] + nums[j];
        expectValidPair(nums, target, twoSum(nums, target));
      }
    });
  });

  describe('performance (needs better than O(n²))', () => {
    it('n = 100,000 finishes in under 1 second', () => {
      const n = 100_000;
      // Values 0, 2, 4, 6, ... (all even). The answer is planted at the very end:
      // the only odd numbers are 1 and 3, so 1 + 3 = 4 is the unique pair.
      const nums = Array.from({ length: n }, (_, k) => k * 2);
      nums[n - 1] = 1;
      nums[n - 2] = 3;
      nums[2] = 999_999_998; // replace the value 4 so that 0 + 4 is not a second answer
      const target = 4;
      const ms = timeIt(() => expectValidPair(nums, target, twoSum(nums, target)));
      expect(ms).toBeLessThan(1000);
    });
  });
});
