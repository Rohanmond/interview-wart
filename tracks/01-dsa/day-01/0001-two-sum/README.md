# 1 · Two Sum

| Level | Pattern | Time box | Sprint day | Reported at |
| --- | --- | --- | --- | --- |
| Easy | Hash map (value → index) | 15 min | Day 1 · Thu 10 Dec | Walmart, Meesho |

## Problem

You are given an array of integers `nums` and an integer `target`.

Find the **two different positions** `i` and `j` (`i !== j`) such that `nums[i] + nums[j] === target`, and return them as a pair `[i, j]`.

- Exactly one valid pair exists in every input.
- You may not use the same position twice (but two different positions may hold the same value).
- The pair may be returned in either order: `[0, 1]` and `[1, 0]` are both accepted.

## Examples

| Input `nums` | `target` | Output | Why |
| --- | --- | --- | --- |
| `[2, 7, 11, 15]` | `9` | `[0, 1]` | `2 + 7 = 9` |
| `[3, 2, 4]` | `6` | `[1, 2]` | `2 + 4 = 6`; `3 + 3` is not allowed because there is only one `3` |
| `[3, 3]` | `6` | `[0, 1]` | two different positions with the same value |
| `[-1, -2, -3, -4, -5]` | `-8` | `[2, 4]` | negatives are allowed |

## Constraints

- `2 <= nums.length <= 100_000` (the test suite goes up to 100,000; LeetCode stops at 10,000)
- `-1_000_000_000 <= nums[i] <= 1_000_000_000`
- `-1_000_000_000 <= target <= 1_000_000_000`
- Exactly one answer exists.
- **Required:** better than O(n²) time. The performance test runs n = 100,000 and fails a nested loop.

## Function signature

```ts
export function twoSum(nums: number[], target: number): [number, number]
```

## Say this out loud before coding (2 minutes)

1. The brute-force approach and its time and space complexity.
2. The faster approach, which data structure it uses, and its time and space complexity.
3. Why you check for the complement **before** inserting the current number. Use `[3, 3]` and target `6` to explain.

## Run it

```bash
npm run dsa run -- day-01/0001-two-sum/solution.ts     # runs the playground block at the bottom (console.log away)
npm run dsa test -- 0001-two-sum                            # runs the tests once
npm run dsa watch -- 0001-two-sum                             # re-runs tests on every save
```

## Follow-ups interviewers ask

1. The array is **sorted**. Can you do it in O(1) extra space? That is LeetCode 167, on Day 3.
2. Return **all** pairs, not just one, without duplicate value pairs.
3. The data is a stream too big for memory. What changes?
4. How would the answer change if you needed the values, not the indices?

## Done when

- [ ] All tests pass, including the 100,000-element performance test.
- [ ] You can explain time and space complexity without looking.
- [ ] You solved it inside 15 minutes without hints. If not, set the tracker to **Redo**.
