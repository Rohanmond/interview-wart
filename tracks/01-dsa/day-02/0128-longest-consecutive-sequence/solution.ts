import { isMain } from '../../lib/harness';

/**
 * LeetCode 128 · Longest Consecutive Sequence — full problem statement in README.md.
 *
 * Length of the longest run of consecutive integer values (positions do not matter). O(n).
 */
export function longestConsecutive(nums: number[]): number {
  // TODO(Rohan): write your solution here.
  throw new Error('longestConsecutive: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run dsa run -- day-02/0128-longest-consecutive-sequence/solution.ts
if (isMain(import.meta.url)) {
  console.log(longestConsecutive([100, 4, 200, 1, 3, 2])); // 4
  console.log(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1])); // 9
  console.log(longestConsecutive([])); // 0
}
