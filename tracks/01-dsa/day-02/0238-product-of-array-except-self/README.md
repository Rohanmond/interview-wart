# 238 · Product of Array Except Self

| Level | Pattern | Time box | Sprint day | Reported at |
| --- | --- | --- | --- | --- |
| Medium | Prefix × suffix products | 25 min | Day 2 · Fri 11 Dec | Intuit (SDE-II phone round) |

## Problem

You are given an integer array `nums` of length n. Return an array `answer` of length n where `answer[i]` is the product of **every element except `nums[i]`**.

- **Division is not allowed.** Do not use `/` or `Math.pow(x, -1)`. The interviewer will stop you.
- It must run in **O(n)** time.

## Examples

| Input `nums` | Output | Why |
| --- | --- | --- |
| `[1,2,3,4]` | `[24,12,8,6]` | answer[0] = 2·3·4, answer[1] = 1·3·4, … |
| `[-1,1,0,-3,3]` | `[0,0,9,0,0]` | only position 2 skips the zero |
| `[2,3]` | `[3,2]` | smallest size |
| `[0,0,5]` | `[0,0,0]` | two zeros make every product zero |

## Constraints

- `2 <= nums.length <= 100_000`
- `-30 <= nums[i] <= 30`
- Every prefix and suffix product fits in a 32-bit integer, so JavaScript numbers are exact here.
- No division. The test suite scans your source code for `/` used as division.
- **Follow-up asked at Intuit:** O(1) extra space, not counting the output array.

## Function signature

```ts
export function productExceptSelf(nums: number[]): number[]
```

## Say this out loud before coding

1. What is the "product of everything to my left" and "everything to my right", and how do they combine?
2. Walk `[1,2,3,4]` through two passes by hand: left-to-right, then right-to-left.
3. How do you avoid a second extra array to hit O(1) extra space?
4. Why would the division trick break with a zero in the input?

## Run it

```bash
npm run dsa run -- day-02/0238-product-of-array-except-self/solution.ts
npm run dsa test -- 0238-product-of-array-except-self
```

## Follow-ups interviewers ask

1. Do it with O(1) extra space (output array excluded).
2. If division *were* allowed, how would you handle zero, one zero, and two or more zeros?
3. Return the products modulo 1e9+7 for large values.

## Done when

- [ ] All tests pass, including the no-division source check.
- [ ] You did the O(1)-extra-space version.
