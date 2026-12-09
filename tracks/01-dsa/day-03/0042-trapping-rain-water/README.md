# 42 · Trapping Rain Water

| Level | Pattern | Time box | Sprint day | Reported at |
| --- | --- | --- | --- | --- |
| Hard | Two pointers with running left/right max | 40 min | Day 3 · Sat 12 Dec | Walmart (SDE-III DSA round, given as the bonus question) |

## Problem

You are given `height`, an array of non-negative integers. Each value is the height of a bar of **width 1**, placed side by side. When it rains, water collects in the dips between bars. Return the **total units of water** trapped.

Water above position `i` rises to `min(highest bar to the left of i, highest bar to the right of i) − height[i]`, or 0 if that is negative. Water cannot sit above the first or last bar, because it runs off the edges.

```
Example 1, height = [0,1,0,2,1,0,1,3,2,1,2,1]     (~ = water)

                  █
          █ ~ ~ ~ █ █ ~ █
      █ ~ █ █ ~ █ █ █ █ █ █
    ───────────────────────
    0 1 0 2 1 0 1 3 2 1 2 1      -> 6 units
```

## Examples

| Input `height` | Output |
| --- | --- |
| `[0,1,0,2,1,0,1,3,2,1,2,1]` | `6` |
| `[4,2,0,3,2,5]` | `9` |
| `[1,2,3,4]` | `0` (always rising, nothing trapped) |
| `[5]` | `0` |
| `[3,0,3]` | `3` |

## Constraints

- `1 <= height.length <= 100_000` (LeetCode stops at 20,000)
- `0 <= height[i] <= 100_000`
- **Required:** O(n) time. Write the O(n)-time, O(n)-space version (prefix max arrays) first, then the O(1)-space two-pointer version. Walmart asked for the second one.

## Function signature

```ts
export function trap(height: number[]): number
```

## Say this out loud before coding

1. The formula for water at one position, as in the problem statement.
2. The brute force (for each i, scan left and right) and its complexity.
3. The prefix-max / suffix-max version: complexity in time and space.
4. Two pointers: why is it safe to settle the side with the **smaller** running max? This is the core insight. Practise saying it in one sentence.

## Run it

```bash
npm run dsa run -- day-03/0042-trapping-rain-water/solution.ts
npm run dsa test -- 0042-trapping-rain-water
```

## Follow-ups interviewers ask

1. Solve it with a monotonic stack. That counts water in horizontal layers. It gets the same answer and is good practice for Day 8 (Largest Rectangle).
2. Trapping Rain Water II (LeetCode 407): a 2-D grid, solved with a min-heap from the borders.
3. Return the water level at each position, not just the total.

## Done when

- [ ] All tests pass, including n = 100,000.
- [ ] You wrote the O(1)-space two-pointer version and can justify it.
