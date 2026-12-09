import { isMain } from '../../lib/harness';

/**
 * LeetCode 42 · Trapping Rain Water — full problem statement in README.md.
 *
 * Total units of water trapped between bars of width 1. O(n) time; aim for O(1) extra space.
 */
export function trap(height: number[]): number {
  // TODO(Rohan): write your solution here.
  throw new Error('trap: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run dsa run -- day-03/0042-trapping-rain-water/solution.ts
if (isMain(import.meta.url)) {
  console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])); // 6
  console.log(trap([4, 2, 0, 3, 2, 5])); // 9
}
