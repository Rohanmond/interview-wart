# 167 · Two Sum II: Input Array Is Sorted

| Level | Pattern | Time box | Sprint day | Reported at |
| --- | --- | --- | --- | --- |
| Medium | Two pointers converging from both ends | 15 min | Day 3 · Sat 12 Dec | Follow-up to Two Sum in most rounds |

## Problem

You are given an array `numbers` sorted in **non-decreasing** order and an integer `target`. Find the two numbers that add up to `target` and return their positions as a **1-indexed** pair `[index1, index2]` with `index1 < index2`.

- Exactly one answer exists.
- You may not use the same position twice.
- **Required:** O(1) extra space. No hash map. The test suite checks this by scanning your source for `Map`, `Set` and object lookups.

## Examples

| Input `numbers` | `target` | Output | Why |
| --- | --- | --- | --- |
| `[2,7,11,15]` | `9` | `[1,2]` | 2 + 7, positions 1 and 2 (1-indexed) |
| `[2,3,4]` | `6` | `[1,3]` | 2 + 4 |
| `[-1,0]` | `-1` | `[1,2]` | -1 + 0 |
| `[1,2,2,9]` | `4` | `[2,3]` | the two 2s |

## Constraints

- `2 <= numbers.length <= 100_000`
- `-1000 <= numbers[i] <= 1000`
- `numbers` is sorted non-decreasing.
- `-1000 <= target <= 1000`
- Exactly one answer. Output is **1-indexed**, smaller index first.

## Function signature

```ts
export function twoSumSorted(numbers: number[], target: number): [number, number]
```

## Say this out loud before coding

1. Start the pointers at both ends. Which pointer moves when the sum is too small, and why can't the answer be on the side you just skipped?
2. Complexity in time and space.
3. Why the off-by-one: what do you return for 0-indexed positions `0` and `1`?

## Run it

```bash
npm run dsa run -- day-03/0167-two-sum-ii-sorted/solution.ts
npm run dsa test -- 0167-two-sum-ii-sorted
```

## Follow-ups interviewers ask

1. Return all unique value pairs. This is the inner loop of 3Sum, the next problem.
2. The array is sorted but rotated. What changes?
3. Count pairs with sum < target, in O(n).

## Done when

- [ ] All tests pass, including the O(1)-space source check.
