# 560 · Subarray Sum Equals K

| Level | Pattern | Time box | Sprint day | Reported at |
| --- | --- | --- | --- | --- |
| Medium | Prefix sum + count map | 25 min | Day 2 · Fri 11 Dec | NeetCode core; the base for Navi's "fair array" problem |

## Problem

You are given an integer array `nums` and an integer `k`. Return the **number of contiguous subarrays** whose elements add up to exactly `k`.

- A subarray is a non-empty run of consecutive positions `nums[i..j]`.
- Two subarrays at different positions are counted separately, even if they hold the same values.
- `nums` can contain **negative numbers and zeros**, so a sliding window does **not** work. Say why before coding.

## Examples

| Input `nums` | `k` | Output | Subarrays counted |
| --- | --- | --- | --- |
| `[1,1,1]` | `2` | `2` | `[1,1]` at 0–1 and at 1–2 |
| `[1,2,3]` | `3` | `2` | `[1,2]`, `[3]` |
| `[1,-1,0]` | `0` | `3` | `[1,-1]`, `[0]`, `[1,-1,0]` |
| `[3,4,7,2,-3,1,4,2]` | `7` | `4` | `[3,4]`, `[7]`, `[7,2,-3,1]`, `[1,4,2]` |

## Constraints

- `1 <= nums.length <= 100_000` (LeetCode stops at 20,000; the suite goes to 100,000)
- `-1000 <= nums[i] <= 1000`
- `-10_000_000 <= k <= 10_000_000`
- **Required:** O(n) time. The O(n²) "try every start" solution fails the performance test.

## Function signature

```ts
export function subarraySum(nums: number[], k: number): number
```

## Say this out loud before coding

1. Why does a two-pointer sliding window fail once negatives are allowed? Use `[1,-1,1]` with `k = 1`.
2. Define `prefix[j]` = sum of `nums[0..j]`. What equation holds when `nums[i+1..j]` sums to `k`?
3. Why must the map start with `{0: 1}`?

## Run it

```bash
npm run dsa run -- day-02/0560-subarray-sum-equals-k/solution.ts
npm run dsa test -- 0560-subarray-sum-equals-k
```

## Follow-ups interviewers ask

1. Return the longest such subarray instead of the count (LeetCode 325).
2. Count subarrays whose sum is divisible by k (LeetCode 974).
3. Navi's variant (LeetCode 1664): count removals that make the even-index sum equal the odd-index sum.

## Done when

- [ ] All tests pass, including n = 100,000.
- [ ] You can explain the `{0: 1}` seed with an example.
