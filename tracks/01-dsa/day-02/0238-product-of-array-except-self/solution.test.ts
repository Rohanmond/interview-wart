import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { randInt, seededRandom, timeIt } from '../../lib/harness';
import { productExceptSelf } from './solution';

/** -0 and 0 are different to toEqual; the problem treats them as the same number. */
const clean = (a: number[]) => a.map((x) => x + 0);

function oracle(nums: number[]): number[] {
  return nums.map((_, i) => nums.reduce((acc, v, j) => (j === i ? acc : acc * v), 1));
}

describe('238 · Product of Array Except Self', () => {
  describe('examples from the README', () => {
    it('[1,2,3,4] -> [24,12,8,6]', () => {
      expect(clean(productExceptSelf([1, 2, 3, 4]))).toEqual([24, 12, 8, 6]);
    });
    it('[-1,1,0,-3,3] -> [0,0,9,0,0]', () => {
      expect(clean(productExceptSelf([-1, 1, 0, -3, 3]))).toEqual([0, 0, 9, 0, 0]);
    });
    it('[2,3] -> [3,2]', () => {
      expect(clean(productExceptSelf([2, 3]))).toEqual([3, 2]);
    });
    it('[0,0,5] -> [0,0,0]', () => {
      expect(clean(productExceptSelf([0, 0, 5]))).toEqual([0, 0, 0]);
    });
  });

  describe('edge cases', () => {
    it('all ones', () => {
      expect(clean(productExceptSelf([1, 1, 1, 1]))).toEqual([1, 1, 1, 1]);
    });
    it('all negatives', () => {
      expect(clean(productExceptSelf([-2, -3, -4]))).toEqual([12, 8, 6]);
    });
    it('does not mutate the input array', () => {
      const input = [3, 4, 5];
      productExceptSelf(input);
      expect(input).toEqual([3, 4, 5]);
    });
  });

  describe('randomised (300 inputs) against a reference', () => {
    it('matches brute force', () => {
      const rand = seededRandom(238);
      for (let t = 0; t < 300; t++) {
        const n = randInt(rand, 2, 8);
        const nums = Array.from({ length: n }, () => randInt(rand, -5, 5));
        expect(clean(productExceptSelf(nums))).toEqual(clean(oracle(nums)));
      }
    });
  });

  describe('rules', () => {
    it('the solution does not use division', () => {
      const src = readFileSync(fileURLToPath(new URL('./solution.ts', import.meta.url)), 'utf8');
      const code = src
        .replace(/\/\*[\s\S]*?\*\//g, '') // block comments
        .replace(/\/\/.*$/gm, '') // line comments
        .replace(/(['"`])(?:\\.|(?!\1).)*\1/g, '""') // strings
        .replace(/from\s+""/g, ''); // import paths
      expect(code.includes('/')).toBe(false);
    });
  });

  describe('performance', () => {
    it('n = 100,000 in under 300 ms', () => {
      const nums: number[] = Array.from({ length: 100_000 }, (_, i) => (i % 7 === 0 ? -1 : 1));
      nums[50_000] = 2;
      let out: number[] = [];
      const ms = timeIt(() => {
        out = productExceptSelf(nums);
      });
      expect(out).toHaveLength(100_000);
      expect(Math.abs(out[0])).toBe(2);
      expect(Math.abs(out[50_000])).toBe(1);
      expect(ms).toBeLessThan(300);
    });
  });
});
