import { isMain } from '../../lib/harness';

/**
 * LeetCode 560 · Subarray Sum Equals K — full problem statement in README.md.
 *
 * Count contiguous, non-empty subarrays whose sum is exactly k. O(n).
 */
export function subarraySum(nums: number[], k: number): number {
  // TODO(Rohan): write your solution here.
  throw new Error('subarraySum: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run dsa run -- day-02/0560-subarray-sum-equals-k/solution.ts
if (isMain(import.meta.url)) {
  console.log(subarraySum([1, 1, 1], 2)); // 2
  console.log(subarraySum([1, -1, 0], 0)); // 3
  console.log(subarraySum([3, 4, 7, 2, -3, 1, 4, 2], 7)); // 4
}
