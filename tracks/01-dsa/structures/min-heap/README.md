# Min-heap (build it once, reuse it all month)

| Level | Pattern | Time box | Used by |
| --- | --- | --- | --- |
| Medium | Binary heap in an array | 30 min | 347 Top K (today), 215 Kth Largest, 23 Merge K Lists, 295 Median Finder, Dijkstra, task schedulers |

JavaScript has no built-in heap or priority queue. In interviews you either write one in about 10 minutes or say "assume a `MinHeap` class" (ask first; many interviewers allow it after you describe the operations). Write it once here and get fast at it.

## What a heap is

A **min-heap** is a binary tree with one rule: **every parent is ≤ its children**. So the smallest item is always at the root. Siblings are *not* ordered, so a heap is not sorted. It only guarantees the minimum is at the top.

It is stored in a plain array, with no node objects and no pointers:

```
          1              index:  0  1  2  3  4  5
        /   \            array: [1, 3, 2, 7, 4, 5]
       3     2
      / \   /            for the item at index i:
     7   4 5               parent      = Math.floor((i - 1) / 2)
                           left child  = 2*i + 1
                           right child = 2*i + 2
```

The tree is always **complete** (filled left to right), so its height is `log₂ n`. That is why every operation is O(log n).

## The two moves

**push(x), sift up.** Put `x` at the end of the array, then swap it with its parent while it is smaller than the parent.

```
push 0 into [1,3,2,7,4,5]  ->  [1,3,2,7,4,5,0]   0 is at i=6, parent i=2 (value 2): swap
                               [1,3,0,7,4,5,2]   0 is at i=2, parent i=0 (value 1): swap
                               [0,3,1,7,4,5,2]   0 is at the root: stop
```

**pop(), sift down.** Save the root (the minimum). Move the **last** item to the root, then swap it with its **smaller** child while that child is smaller than it.

```
pop from [0,3,1,7,4,5,2]  ->  returns 0
  move last (2) to root:     [2,3,1,7,4,5]   children 3 and 1, smaller is 1 (i=2): swap
                             [1,3,2,7,4,5]   children of i=2: i=5 (value 5). 2 < 5: stop
```

Why the *smaller* child: after the swap, that child becomes the parent of its sibling, so it must be ≤ the sibling.

| Operation | Time |
| --- | --- |
| peek | O(1) |
| push | O(log n) |
| pop | O(log n) |
| build from n items by pushing | O(n log n) |

## Your task

Implement `MinHeap<T>` in `heap.ts`. It takes a **comparator** like `Array.prototype.sort`: `compare(a, b) < 0` means `a` should come out first. One class then covers numbers, `[value, freq]` pairs, a max-heap (`(a, b) => b - a`), and so on.

```ts
const h = new MinHeap<number>((a, b) => a - b);
h.push(5); h.push(1); h.push(3);
h.peek();  // 1
h.pop();   // 1
h.size;    // 2
h.pop(); h.pop(); h.pop();  // 3, 5, undefined
```

Rules the tests check:

- `pop()` and `peek()` on an empty heap return `undefined` (no throw).
- `toArray()` returns a copy of the internal array. The tests use it to check that **every parent ≤ its children** after random operations, so a sorted array or a "sort on every push" fake fails.
- 200,000 pushes followed by 200,000 pops must finish in under 1 second. That fails O(n) per operation.

## Run it

```bash
npm run dsa run -- structures/min-heap/heap.ts     # playground block at the bottom
npm run dsa watch -- min-heap                      # tests on every save
```

## Then use it: Top K Frequent with a heap

Keep a **min-heap of size k**, ordered by frequency. For each `[value, freq]`: push it, and if the size goes over k, pop. The pop removes the *least* frequent of the k+1, so what is left at the end is the k most frequent.

- Time: O(n) to count + O(m log k) for the heap (m distinct values). Better than O(n log n) when k is small.
- Space: O(m) for the counts + O(k) for the heap.

Why a **min**-heap for the top **largest**: the root is the weakest of your current top k, the one to throw out when something better arrives.

## Follow-ups interviewers ask

1. Build a heap from an existing array in **O(n)** (heapify: sift down from the last parent back to index 0). Why is it O(n) and not O(n log n)?
2. How would you support `remove(x)` or `update priority`? (Hint: you need a map from item to index.)
3. Where does a backend use heaps? Job schedulers (next job by run time), timers, rate-limiter windows, Dijkstra in routing, merging sorted log files.
