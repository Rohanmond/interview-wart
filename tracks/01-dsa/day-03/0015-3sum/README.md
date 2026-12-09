# 15 · 3Sum

| Level | Pattern | Time box | Sprint day | Reported at |
| --- | --- | --- | --- | --- |
| Medium | Sort, fix one, two pointers on the rest, skip duplicates | 25 min | Day 3 · Sat 12 Dec | Amazon FE (BST triplet variant), most product companies |

## Problem

You are given an integer array `nums`. Return **all unique triplets** `[a, b, c]` of values taken from three **different positions** such that `a + b + c === 0`.

- "Unique" is about values. `[-1, 0, 1]` and `[0, 1, -1]` are the same triplet and must appear only once.
- The order of triplets in the output, and the order inside each triplet, do not matter.
- If no triplet exists, return `[]`.

## Examples

| Input `nums` | Output (any order) | Why |
| --- | --- | --- |
| `[-1,0,1,2,-1,-4]` | `[[-1,-1,2],[-1,0,1]]` | `[-1,0,1]` can be built two ways but is listed once |
| `[0,1,1]` | `[]` | no triplet sums to 0 |
| `[0,0,0]` | `[[0,0,0]]` | three different positions, all zero |
| `[0,0,0,0]` | `[[0,0,0]]` | still listed once |
| `[-2,0,1,1,2]` | `[[-2,0,2],[-2,1,1]]` | |

## Constraints

- `3 <= nums.length <= 3000`
- `-100_000 <= nums[i] <= 100_000`
- **Required:** O(n²) time. O(n³) fails the n = 3000 performance test.
- Do not use a Set of stringified triplets to remove duplicates. Interviewers treat that as a hack, and you should be able to skip duplicates with the pointers. It is not checked automatically, so be honest.

## Function signature

```ts
export function threeSum(nums: number[]): number[][]
```

## Say this out loud before coding

1. Why sort first? What does sorting cost compared with the rest?
2. After fixing `nums[i]`, which known problem is the remainder? (Day 3, problem 1.)
3. The **three** places where duplicates must be skipped, and why each one is needed.
4. When can you `break` early?

## Run it

```bash
npm run dsa run -- day-03/0015-3sum/solution.ts
npm run dsa test -- 0015-3sum
```

## Follow-ups interviewers ask

1. 3Sum Closest (LeetCode 16): return the sum closest to a target.
2. 4Sum (LeetCode 18): generalise to k-Sum recursively.
3. Amazon variant: does a triplet with sum 0 exist among the nodes of a **BST**? (Inorder traversal gives a sorted array, then the same technique.)

## Done when

- [ ] All tests pass, including n = 3000.
- [ ] No Set-of-strings dedupe.
