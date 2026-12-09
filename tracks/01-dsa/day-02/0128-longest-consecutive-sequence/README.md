# 128 · Longest Consecutive Sequence

| Level | Pattern | Time box | Sprint day | Reported at |
| --- | --- | --- | --- | --- |
| Medium | Hash set, start counting only at sequence starts | 25 min | Day 2 · Fri 11 Dec | NeetCode core |

## Problem

You are given an **unsorted** integer array `nums`. Return the length of the longest run of consecutive integers that can be formed from its values, such as `4, 5, 6, 7`.

- Positions do not matter. Only which values are present matters.
- Duplicate values count once. `[1, 2, 2, 3]` has the run `1, 2, 3`, length 3.
- An empty array has answer `0`.
- **Required:** O(n) time. Sorting (O(n log n)) is the baseline the interviewer asks you to beat.

## Examples

| Input `nums` | Output | Why |
| --- | --- | --- |
| `[100,4,200,1,3,2]` | `4` | `1,2,3,4` |
| `[0,3,7,2,5,8,4,6,0,1]` | `9` | `0` through `8` |
| `[]` | `0` | no values |
| `[1,0,1,2]` | `3` | `0,1,2`; the duplicate 1 counts once |
| `[-3,-2,-1,10]` | `3` | negatives work the same way |

## Constraints

- `0 <= nums.length <= 100_000`
- `-1_000_000_000 <= nums[i] <= 1_000_000_000`
- **Required:** O(n) average time.

## Function signature

```ts
export function longestConsecutive(nums: number[]): number
```

## Say this out loud before coding

1. The sorting approach and its complexity.
2. With a Set, how do you know a number is the **start** of a run?
3. Why is the whole algorithm O(n) even though it has a `while` loop inside a `for` loop? Count how many times each number is visited.

## Run it

```bash
npm run dsa run -- day-02/0128-longest-consecutive-sequence/solution.ts
npm run dsa test -- 0128-longest-consecutive-sequence
```

## Follow-ups interviewers ask

1. Return the run itself, not only its length.
2. Numbers arrive one by one, and you must report the longest run after each one. Hint: union-find, or a map from run ends to lengths.
3. Do it in O(1) extra space. You cannot get O(n) time then, so what is the trade-off?

## Done when

- [ ] All tests pass, including the worst-case performance test (one huge run, inserted in reverse order).
- [ ] You can explain the amortised O(n) argument.
