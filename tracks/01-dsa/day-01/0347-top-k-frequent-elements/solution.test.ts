import { describe, expect, it } from 'vitest';
import { randInt, seededRandom, timeIt } from '../../lib/harness';
import { topKFrequent } from './solution';

const sorted = (a: number[]) => [...a].sort((x, y) => x - y);

describe('347 · Top K Frequent Elements', () => {
  describe('examples from the README', () => {
    it('[1,1,1,2,2,3], k=2 -> [1,2]', () => {
      expect(sorted(topKFrequent([1, 1, 1, 2, 2, 3], 2))).toEqual([1, 2]);
    });
    it('[1], k=1 -> [1]', () => {
      expect(topKFrequent([1], 1)).toEqual([1]);
    });
    it('negatives: [4,4,-1,-1,-1,7], k=1 -> [-1]', () => {
      expect(topKFrequent([4, 4, -1, -1, -1, 7], 1)).toEqual([-1]);
    });
    it('[5,3,5,3,5,9,9,9,9], k=2 -> [5,9]', () => {
      expect(sorted(topKFrequent([5, 3, 5, 3, 5, 9, 9, 9, 9], 2))).toEqual([5, 9]);
    });
  });

  describe('edge cases', () => {
    it('k equals the number of distinct values -> every distinct value', () => {
      expect(sorted(topKFrequent([3, 1, 2, 1, 3, 3], 3))).toEqual([1, 2, 3]);
    });
    it('returns exactly k values, no duplicates', () => {
      const out = topKFrequent([7, 7, 7, 8, 8, 9, 10], 2);
      expect(out).toHaveLength(2);
      expect(new Set(out).size).toBe(2);
    });
    it('values at the limits (-10000 and 10000)', () => {
      expect(sorted(topKFrequent([10_000, 10_000, -10_000, -10_000, -10_000, 0], 2))).toEqual([-10_000, 10_000]);
    });
  });

  describe('randomised (150 inputs with a unique answer)', () => {
    it('matches a sort-based reference', () => {
      const rand = seededRandom(347);
      for (let t = 0; t < 150; t++) {
        // build distinct frequencies so the answer is unique
        const distinct = randInt(rand, 1, 12);
        const values = new Set<number>();
        while (values.size < distinct) values.add(randInt(rand, -50, 50));
        const vals = [...values];
        const nums: number[] = [];
        vals.forEach((v, idx) => {
          for (let c = 0; c < idx + 1; c++) nums.push(v); // frequencies 1..distinct, all different
        });
        for (let i = nums.length - 1; i > 0; i--) {
          const j = randInt(rand, 0, i);
          [nums[i], nums[j]] = [nums[j], nums[i]];
        }
        const k = randInt(rand, 1, distinct);
        const expected = vals.slice(distinct - k); // the k highest frequencies
        expect(sorted(topKFrequent(nums, k))).toEqual(sorted(expected));
      }
    });
  });

  describe('performance', () => {
    it('n = 100,000 with 20,001 distinct values in under 1 second', () => {
      const rand = seededRandom(9);
      const nums = Array.from({ length: 100_000 }, () => randInt(rand, -10_000, 10_000));
      for (let i = 0; i < 500; i++) nums.push(4242); // make 4242 the clear winner
      for (let i = 0; i < 400; i++) nums.push(-777); // and -777 a clear second
      let out: number[] = [];
      const ms = timeIt(() => {
        out = topKFrequent(nums, 2);
      });
      expect(sorted(out)).toEqual([-777, 4242]);
      expect(ms).toBeLessThan(1000);
    });
  });
});
