import { isMain } from "../../lib/harness";

/**
 * Binary min-heap stored in an array. Lesson and rules: README.md (same folder).
 * compare(a, b) < 0 means a comes out before b (same contract as Array.prototype.sort).
 */
export class MinHeap<T> {
  private items: T[] = [];

  constructor(private readonly compare: (a: T, b: T) => number) {}

  get size(): number {
    return this.items.length;
  }

  heapifyUp() {
    if (this.items.length <= 1) return;
    let i = this.items.length - 1;
    const items = this.items;

    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);

      if (this.compare(items[parent], items[i]) <= 0) break;
      [items[parent], items[i]] = [items[i], items[parent]];
      i = parent;
    }
  }

  heapifyDown() {
    const items = this.items;
    if (this.items.length <= 1) return;

    let i = 0;
    const n = items.length;

    while (i < n) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;

      let smallest = i;

      if (left < n && this.compare(items[left], items[smallest]) < 0) {
        smallest = left;
      }

      if (right < n && this.compare(items[right], items[smallest]) < 0) {
        smallest = right;
      }

      if (smallest === i) break;

      [items[i], items[smallest]] = [items[smallest], items[i]];

      i = smallest;
    }
  }

  /** Smallest item without removing it; undefined when empty. O(1). */
  peek(): T | undefined {
    if (this.items.length === 0) return undefined;
    return this.items[0];
  }

  /** Add an item: append, then sift up. O(log n). */
  push(item: T): void {
    this.items.push(item);

    this.heapifyUp();
  }

  /** Remove and return the smallest item; undefined when empty. O(log n). */
  pop(): T | undefined {
    const topItem = this.items[0];
    const items = this.items;
    const n = items.length;
    [items[0], items[n - 1]] = [items[n - 1], items[0]];

    items.pop();

    this.heapifyDown();

    return topItem;
  }

  /** A copy of the internal array (the tests check the heap rule on it). */
  toArray(): T[] {
    return [...this.items];
  }

  // Suggested helpers (private, your design):
  // private siftUp(i: number): void
  // private siftDown(i: number): void
  // private swap(i: number, j: number): void
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run dsa run -- structures/min-heap/heap.ts
if (isMain(import.meta.url)) {
  const h = new MinHeap<number>((a, b) => a - b);
  for (const x of [5, 1, 3, 7, 4, 2]) {
    h.push(x);
    console.log("push", x, "->", h.toArray());
  }
  while (h.size) console.log("pop", h.pop(), "->", h.toArray());
}
