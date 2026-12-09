import { isMain } from '../../lib/harness';

/**
 * LeetCode 15 · 3Sum — full problem statement in README.md.
 *
 * All unique value-triplets from different positions that sum to 0. O(n²).
 */
export function threeSum(nums: number[]): number[][] {
  // TODO(Rohan): write your solution here.
  throw new Error('threeSum: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run dsa run -- day-03/0015-3sum/solution.ts
if (isMain(import.meta.url)) {
  console.log(threeSum([-1, 0, 1, 2, -1, -4])); // [[-1,-1,2],[-1,0,1]]
  console.log(threeSum([0, 1, 1])); // []
  console.log(threeSum([0, 0, 0, 0])); // [[0,0,0]]
}
