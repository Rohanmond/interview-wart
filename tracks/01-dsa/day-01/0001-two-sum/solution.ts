import { isMain } from "../../lib/harness";

/**
 * LeetCode 1 · Two Sum — full problem statement in README.md (same folder).
 *
 * Return the two positions [i, j] with nums[i] + nums[j] === target.
 */
export function twoSum(nums: number[], target: number): [number, number] {
  const indexMap = new Map();
  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    const rem = target - num;
    if (indexMap.has(rem)) {
      return [indexMap.get(rem), i];
    }

    indexMap.set(num, i);
  }

  return [-1, -1];
}

// ───────────────────────────── Playground ─────────────────────────────
// Runs only with:  npm run dsa run -- day-01/0001-two-sum/solution.ts
// Add as many console.logs as you like; the tests never execute this block.
if (isMain(import.meta.url)) {
  console.log(twoSum([2, 7, 11, 15], 9)); // expected [0, 1]
  console.log(twoSum([3, 2, 4], 6)); // expected [1, 2]
  console.log(twoSum([3, 3], 6)); // expected [0, 1]
}
