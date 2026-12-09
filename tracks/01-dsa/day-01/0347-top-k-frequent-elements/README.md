# 347 · Top K Frequent Elements

| Level | Pattern | Time box | Sprint day | Reported at |
| --- | --- | --- | --- | --- |
| Medium | Counting + bucket sort (or a size-k heap) | 25 min | Day 1 · Thu 10 Dec | PayPal (top-K + hashing round) |

## Problem

You are given an integer array `nums` and an integer `k`. Return the `k` values that appear **most often** in `nums`.

- The answer is guaranteed to be unique. There is never a tie at the k-th place that would make two different answers valid.
- Return the values in any order.

## Examples

| Input `nums` | `k` | Output | Why |
| --- | --- | --- | --- |
| `[1,1,1,2,2,3]` | `2` | `[1,2]` | 1 appears 3 times, 2 appears twice, 3 once |
| `[1]` | `1` | `[1]` | only one value |
| `[4,4,-1,-1,-1,7]` | `1` | `[-1]` | negatives count like any value |
| `[5,3,5,3,5,9,9,9,9]` | `2` | `[9,5]` | 9 ×4, 5 ×3, 3 ×2 |

## Constraints

- `1 <= nums.length <= 100_000`
- `-10_000 <= nums[i] <= 10_000`
- `1 <= k <=` number of distinct values in `nums`
- The answer is unique.
- **Follow-up that interviewers enforce:** your algorithm must be better than O(n log n), where n is the array size. Sorting all n elements is the baseline, not the answer.

## Function signature

```ts
export function topKFrequent(nums: number[], k: number): number[]
```

## Say this out loud before coding

1. Step 1 is counting. Which structure, and what does it cost?
2. Option A: a min-heap of size k. What is the complexity?
3. Option B: bucket sort by frequency. Why is it O(n), and what is the maximum possible frequency?
4. JavaScript has no built-in heap. Which option would you pick in a 45-minute interview, and why?

## Run it

```bash
npm run dsa run -- day-01/0347-top-k-frequent-elements/solution.ts
npm run dsa test -- 0347-top-k-frequent-elements
```

## Follow-ups interviewers ask

1. The data is a never-ending stream of events. Keep the top k at any moment. Count-min sketch + heap is the HLD version, used for "popular K feeds" at Atlassian.
2. Return them sorted by frequency, highest first.
3. Ties are allowed. How do you break them deterministically?

## Done when

- [ ] All tests pass.
- [ ] You can write the bucket-sort version without notes and explain why it is O(n).
