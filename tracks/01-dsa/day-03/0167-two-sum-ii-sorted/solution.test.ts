import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { randInt, seededRandom, timeIt } from '../../lib/harness';
import { twoSumSorted } from './solution';

function expectValid(numbers: number[], target: number, out: [number, number]) {
  expect(out).toHaveLength(2);
  const [a, b] = out;
  expect(a).toBeGreaterThanOrEqual(1);
  expect(b).toBeLessThanOrEqual(numbers.length);
  expect(a).toBeLessThan(b);
  expect(numbers[a - 1] + numbers[b - 1]).toBe(target);
}

describe('167 · Two Sum II (sorted)', () => {
  describe('examples from the README', () => {
    it('[2,7,11,15], 9 -> [1,2]', () => expect(twoSumSorted([2, 7, 11, 15], 9)).toEqual([1, 2]));
    it('[2,3,4], 6 -> [1,3]', () => expect(twoSumSorted([2, 3, 4], 6)).toEqual([1, 3]));
    it('[-1,0], -1 -> [1,2]', () => expect(twoSumSorted([-1, 0], -1)).toEqual([1, 2]));
    it('[1,2,2,9], 4 -> [2,3]', () => expect(twoSumSorted([1, 2, 2, 9], 4)).toEqual([2, 3]));
  });

  describe('edge cases', () => {
    it('answer is the two ends', () => expectValid([-5, 1, 2, 3, 10], 5, twoSumSorted([-5, 1, 2, 3, 10], 5)));
    it('answer is in the middle', () => expectValid([1, 3, 4, 5, 20], 9, twoSumSorted([1, 3, 4, 5, 20], 9)));
    it('returns 1-indexed positions, not 0-indexed', () => {
      const out = twoSumSorted([0, 0], 0);
      expect(out).toEqual([1, 2]);
    });
  });

  describe('randomised (300 inputs)', () => {
    it('always valid', () => {
      const rand = seededRandom(167);
      for (let t = 0; t < 300; t++) {
        // strictly increasing odd numbers, then plant one pair summing to an even target
        const n = randInt(rand, 2, 40);
        const set = new Set<number>();
        while (set.size < n) set.add(randInt(rand, -400, 400) * 2 + 1);
        const numbers = [...set].sort((x, y) => x - y);
        const i = randInt(rand, 0, n - 2);
        const j = randInt(rand, i + 1, n - 1);
        const target = numbers[i] + numbers[j];
        // sums of two odd numbers are even, so other pairs may collide; check validity, not exact indices
        expectValid(numbers, target, twoSumSorted(numbers, target));
      }
    });
  });

  describe('rules', () => {
    it('uses O(1) extra space: no Map, Set, or object/array lookup tables', () => {
      const src = readFileSync(fileURLToPath(new URL('./solution.ts', import.meta.url)), 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/.*$/gm, '');
      expect(/new\s+(Map|Set)\b/.test(src)).toBe(false);
      expect(/=\s*\{\s*\}/.test(src)).toBe(false);
      expect(/new\s+Array\b|=\s*\[\s*\]/.test(src)).toBe(false);
    });
  });

  describe('performance', () => {
    it('n = 100,000 in under 100 ms', () => {
      const numbers = Array.from({ length: 100_000 }, (_, i) => Math.floor(i / 100) - 500); // sorted, -500..499
      numbers[0] = -1000;
      numbers[numbers.length - 1] = 1000;
      const target = 0; // -1000 + 1000 plus many middle pairs; any valid pair is accepted
      let out: [number, number] = [0, 0];
      const ms = timeIt(() => {
        out = twoSumSorted(numbers, target);
      });
      expectValid(numbers, target, out);
      expect(ms).toBeLessThan(100);
    });
  });
});
