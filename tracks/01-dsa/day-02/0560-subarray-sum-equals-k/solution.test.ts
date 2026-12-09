import { describe, expect, it } from 'vitest';
import { randInt, seededRandom, timeIt } from '../../lib/harness';
import { subarraySum } from './solution';

function oracle(nums: number[], k: number): number {
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    let sum = 0;
    for (let j = i; j < nums.length; j++) {
      sum += nums[j];
      if (sum === k) count++;
    }
  }
  return count;
}

describe('560 · Subarray Sum Equals K', () => {
  describe('examples from the README', () => {
    it('[1,1,1], k=2 -> 2', () => expect(subarraySum([1, 1, 1], 2)).toBe(2));
    it('[1,2,3], k=3 -> 2', () => expect(subarraySum([1, 2, 3], 3)).toBe(2));
    it('[1,-1,0], k=0 -> 3', () => expect(subarraySum([1, -1, 0], 0)).toBe(3));
    it('[3,4,7,2,-3,1,4,2], k=7 -> 4', () => expect(subarraySum([3, 4, 7, 2, -3, 1, 4, 2], 7)).toBe(4));
  });

  describe('edge cases', () => {
    it('single element equal to k', () => expect(subarraySum([5], 5)).toBe(1));
    it('single element not equal to k', () => expect(subarraySum([5], 4)).toBe(0));
    it('all zeros, k=0 -> n(n+1)/2 subarrays', () => expect(subarraySum([0, 0, 0, 0], 0)).toBe(10));
    it('negative k', () => expect(subarraySum([-1, -1, 1], -2)).toBe(1));
    it('the sliding-window trap: [1,-1,1], k=1 -> 3', () => expect(subarraySum([1, -1, 1], 1)).toBe(3));
  });

  describe('randomised (300 inputs) against brute force', () => {
    it('matches the O(n²) reference', () => {
      const rand = seededRandom(560);
      for (let t = 0; t < 300; t++) {
        const n = randInt(rand, 1, 40);
        const nums = Array.from({ length: n }, () => randInt(rand, -3, 3));
        const k = randInt(rand, -4, 4);
        expect(subarraySum(nums, k)).toBe(oracle(nums, k));
      }
    });
  });

  describe('performance (O(n) required)', () => {
    it('n = 100,000 in under 500 ms', () => {
      const rand = seededRandom(5);
      const nums = Array.from({ length: 100_000 }, () => randInt(rand, -1000, 1000));
      const ms = timeIt(() => subarraySum(nums, 17));
      expect(ms).toBeLessThan(500);
    });
    it('all zeros n = 100,000, k = 0 -> 5,000,050,000 (counts beyond 2^31 stay exact)', () => {
      const nums = new Array(100_000).fill(0);
      expect(subarraySum(nums, 0)).toBe(5_000_050_000);
    });
  });
});
