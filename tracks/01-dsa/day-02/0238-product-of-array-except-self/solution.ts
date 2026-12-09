import { isMain } from '../../lib/harness';

/**
 * LeetCode 238 · Product of Array Except Self — full problem statement in README.md.
 *
 * answer[i] = product of all nums[j] where j !== i. No division. O(n).
 */
export function productExceptSelf(nums: number[]): number[] {
  // TODO(Rohan): write your solution here.
  throw new Error('productExceptSelf: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run dsa run -- day-02/0238-product-of-array-except-self/solution.ts
if (isMain(import.meta.url)) {
  console.log(productExceptSelf([1, 2, 3, 4])); // [24, 12, 8, 6]
  console.log(productExceptSelf([-1, 1, 0, -3, 3])); // [0, 0, 9, 0, 0]
}
