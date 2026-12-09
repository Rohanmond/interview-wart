import { isMain } from '../../lib/harness';

/**
 * LeetCode 167 · Two Sum II (sorted input) — full problem statement in README.md.
 *
 * Return 1-indexed [i, j], i < j, with numbers[i-1] + numbers[j-1] === target. O(1) extra space.
 */
export function twoSumSorted(numbers: number[], target: number): [number, number] {
  // TODO(Rohan): write your solution here.
  throw new Error('twoSumSorted: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run dsa run -- day-03/0167-two-sum-ii-sorted/solution.ts
if (isMain(import.meta.url)) {
  console.log(twoSumSorted([2, 7, 11, 15], 9)); // [1, 2]
  console.log(twoSumSorted([2, 3, 4], 6)); // [1, 3]
  console.log(twoSumSorted([-1, 0], -1)); // [1, 2]
}
