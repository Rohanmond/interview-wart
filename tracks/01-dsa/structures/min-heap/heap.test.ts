import { describe, expect, it } from 'vitest';
import { randInt, seededRandom } from '../../lib/harness';
import { MinHeap } from './heap';

const num = (a: number, b: number) => a - b;

/** Every parent must be <= both children (by the comparator). */
function assertHeapRule<T>(arr: T[], cmp: (a: T, b: T) => number) {
  for (let i = 0; i < arr.length; i++) {
    for (const c of [2 * i + 1, 2 * i + 2]) {
      if (c < arr.length && cmp(arr[i], arr[c]) > 0) {
        throw new Error(`heap rule broken: parent [${i}]=${String(arr[i])} > child [${c}]=${String(arr[c])} in [${arr.join(',')}]`);
      }
    }
  }
}

describe('MinHeap', () => {
  describe('basics', () => {
    it('empty heap: size 0, peek and pop return undefined', () => {
      const h = new MinHeap<number>(num);
      expect(h.size).toBe(0);
      expect(h.peek()).toBeUndefined();
      expect(h.pop()).toBeUndefined();
    });
    it('peek shows the minimum without removing it', () => {
      const h = new MinHeap<number>(num);
      [5, 1, 3].forEach((x) => h.push(x));
      expect(h.peek()).toBe(1);
      expect(h.size).toBe(3);
    });
    it('pops in ascending order: [5,1,3,7,4,2] -> 1,2,3,4,5,7', () => {
      const h = new MinHeap<number>(num);
      [5, 1, 3, 7, 4, 2].forEach((x) => h.push(x));
      const out: number[] = [];
      while (h.size) out.push(h.pop()!);
      expect(out).toEqual([1, 2, 3, 4, 5, 7]);
    });
    it('keeps duplicates', () => {
      const h = new MinHeap<number>(num);
      [2, 2, 1, 1].forEach((x) => h.push(x));
      expect([h.pop(), h.pop(), h.pop(), h.pop(), h.pop()]).toEqual([1, 1, 2, 2, undefined]);
    });
    it('the README push example: push 0 into [1,3,2,7,4,5] sifts it to the root', () => {
      const h = new MinHeap<number>(num);
      [1, 3, 2, 7, 4, 5].forEach((x) => h.push(x));
      expect(h.toArray()).toEqual([1, 3, 2, 7, 4, 5]);
      h.push(0);
      expect(h.toArray()).toEqual([0, 3, 1, 7, 4, 5, 2]);
    });
    it('the README pop example: swaps with the SMALLER child', () => {
      const h = new MinHeap<number>(num);
      [1, 3, 2, 7, 4, 5, 0].forEach((x) => h.push(x));
      expect(h.pop()).toBe(0);
      expect(h.toArray()).toEqual([1, 3, 2, 7, 4, 5]);
    });
  });

  describe('comparators', () => {
    it('max-heap with (a, b) => b - a', () => {
      const h = new MinHeap<number>((a, b) => b - a);
      [3, 9, 1, 7].forEach((x) => h.push(x));
      expect([h.pop(), h.pop()]).toEqual([9, 7]);
    });
    it('[value, freq] pairs ordered by freq (what Top K needs)', () => {
      const h = new MinHeap<[number, number]>((a, b) => a[1] - b[1]);
      h.push([10, 3]);
      h.push([20, 1]);
      h.push([30, 2]);
      expect(h.pop()).toEqual([20, 1]);
      expect(h.peek()).toEqual([30, 2]);
    });
  });

  describe('randomised (seeded) against a sort-based reference', () => {
    it('mixed pushes and pops keep the heap rule and pop the true minimum', () => {
      const rand = seededRandom(7);
      const h = new MinHeap<number>(num);
      const ref: number[] = [];
      for (let step = 0; step < 3000; step++) {
        if (ref.length === 0 || rand() < 0.6) {
          const x = randInt(rand, -50, 50);
          h.push(x);
          ref.push(x);
        } else {
          ref.sort(num);
          expect(h.pop()).toBe(ref.shift());
        }
        expect(h.size).toBe(ref.length);
        if (step % 50 === 0) assertHeapRule(h.toArray(), num);
      }
      assertHeapRule(h.toArray(), num);
    });
    it('is a real heap, not a sorted array: [1..7] pushed in reverse is not stored sorted', () => {
      const h = new MinHeap<number>(num);
      [7, 6, 5, 4, 3, 2, 1].forEach((x) => h.push(x));
      const arr = h.toArray();
      assertHeapRule(arr, num);
      expect(arr).toEqual([1, 4, 2, 7, 5, 6, 3]); // what sift-up produces
    });
  });

  describe('performance', () => {
    it('200,000 pushes + 200,000 pops in under 1 second (O(log n) each)', () => {
      // Checks the clock every 1,000 operations and stops early, so a slow
      // (O(n) per operation) heap fails in about a second instead of hanging.
      const N = 200_000;
      const BUDGET_MS = 1000;
      const rand = seededRandom(3);
      const h = new MinHeap<number>(num);
      const start = performance.now();
      const over = () => performance.now() - start > BUDGET_MS;
      let pushed = 0;
      for (; pushed < N; pushed++) {
        h.push(rand());
        if (pushed % 1000 === 0 && over()) break;
      }
      let popped = 0;
      let last = -Infinity;
      let ordered = true;
      while (pushed === N && h.size) {
        const x = h.pop()!;
        if (x < last) ordered = false;
        last = x;
        if (++popped % 1000 === 0 && over()) break;
      }
      const ms = performance.now() - start;
      expect(ordered).toBe(true);
      expect({ pushed, popped }, `only got through this many operations in ${Math.round(ms)} ms`).toEqual({ pushed: N, popped: N });
      expect(ms).toBeLessThan(BUDGET_MS);
    });
  });
});
