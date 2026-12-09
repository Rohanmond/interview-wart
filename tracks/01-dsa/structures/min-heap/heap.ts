import { isMain } from '../../lib/harness';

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

  /** Smallest item without removing it; undefined when empty. O(1). */
  peek(): T | undefined {
    // TODO(Rohan)
    throw new Error('peek: not implemented yet');
  }

  /** Add an item: append, then sift up. O(log n). */
  push(item: T): void {
    // TODO(Rohan)
    throw new Error('push: not implemented yet');
  }

  /** Remove and return the smallest item; undefined when empty. O(log n). */
  pop(): T | undefined {
    // TODO(Rohan): save the root, move the last item to the root, sift down.
    throw new Error('pop: not implemented yet');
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
    console.log('push', x, '->', h.toArray());
  }
  while (h.size) console.log('pop', h.pop(), '->', h.toArray());
}
