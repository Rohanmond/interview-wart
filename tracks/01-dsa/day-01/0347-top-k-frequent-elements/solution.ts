import { isMain } from '../../lib/harness';

/**
 * LeetCode 347 · Top K Frequent Elements — full problem statement in README.md.
 *
 * Return the k values that occur most often (any order).
 */
export function topKFrequent(nums: number[], k: number): number[] {
  // TODO(Rohan): write your solution here.
  throw new Error('topKFrequent: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run dsa run -- day-01/0347-top-k-frequent-elements/solution.ts
if (isMain(import.meta.url)) {
  console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2)); // [1, 2]
  console.log(topKFrequent([1], 1)); // [1]
  console.log(topKFrequent([5, 3, 5, 3, 5, 9, 9, 9, 9], 2)); // [9, 5]
}
