import { describe, expect, it, vi } from 'vitest';
import { memoize, stableKey } from './memoize';

describe('#13 · memoize', () => {
  describe('primitives', () => {
    it('rule 1: same args -> fn runs once', () => {
      const fn = vi.fn((a: number, b: number) => a + b);
      const m = memoize(fn);
      expect(m(1, 2)).toBe(3);
      expect(m(1, 2)).toBe(3);
      expect(fn).toHaveBeenCalledTimes(1);
    });

    it('rule 2: different args or different arg count -> fn runs again', () => {
      const fn = vi.fn((...a: unknown[]) => a.length);
      const m = memoize(fn);
      m(1);
      m(2);
      m(1, undefined);
      expect(fn).toHaveBeenCalledTimes(3);
    });

    it('rule 3: types are distinguished', () => {
      const fn = vi.fn((x: unknown) => typeof x);
      const m = memoize(fn);
      expect(m(1)).toBe('number');
      expect(m('1')).toBe('string');
      expect(m(null)).toBe('object');
      expect(m(undefined)).toBe('undefined');
      expect(m(true)).toBe('boolean');
      expect(m('true')).toBe('string');
      expect(fn).toHaveBeenCalledTimes(6);
    });

    it('rule 4: NaN hits NaN, 0 hits -0', () => {
      const fn = vi.fn((x: number) => x);
      const m = memoize(fn);
      m(NaN);
      m(NaN);
      m(0);
      m(-0);
      expect(fn).toHaveBeenCalledTimes(2);
    });
  });

  describe('objects and arrays (the Zeta twist)', () => {
    it('rule 5: plain objects by content, key order ignored', () => {
      const fn = vi.fn((o: { a: number; b: number }) => o.a + o.b);
      const m = memoize(fn);
      expect(m({ a: 1, b: 2 })).toBe(3);
      expect(m({ b: 2, a: 1 })).toBe(3);
      expect(fn).toHaveBeenCalledTimes(1);
      m({ a: 1, b: 3 });
      expect(fn).toHaveBeenCalledTimes(2);
    });

    it('rule 6: arrays by content, order matters', () => {
      const fn = vi.fn((a: number[]) => a.join('-'));
      const m = memoize(fn);
      m([1, 2]);
      m([1, 2]);
      m([2, 1]);
      expect(fn).toHaveBeenCalledTimes(2);
    });

    it('rule 7: nested objects and arrays', () => {
      const fn = vi.fn((x: unknown) => JSON.stringify(x).length);
      const m = memoize(fn);
      m({ ids: [1, 2], filter: { q: 'x', sort: { by: 'date', dir: 'desc' } } });
      m({ filter: { sort: { dir: 'desc', by: 'date' }, q: 'x' }, ids: [1, 2] });
      expect(fn).toHaveBeenCalledTimes(1);
      m({ ids: [1, 2], filter: { q: 'x', sort: { by: 'date', dir: 'asc' } } });
      expect(fn).toHaveBeenCalledTimes(2);
    });

    it('an array is not confused with an object that has numeric keys', () => {
      expect(stableKey([1, 2])).not.toBe(stableKey({ 0: 1, 1: 2 }));
    });

    it('a missing key is different from a key set to undefined', () => {
      expect(stableKey({ a: 1 })).not.toBe(stableKey({ a: 1, b: undefined }));
    });
  });

  describe('stableKey is injective (no collisions)', () => {
    const values: unknown[] = [
      1, '1', 'a', '"a"', 's:a', null, 'null', undefined, 'undefined', true, 'true', false, 0, '',
      [], {}, [[]], [{}], { a: 1 }, { a: '1' }, { 'a,b': 1 }, { a: 1, b: 2 }, ['a', 'b'], ['a,b'],
      [1, [2, 3]], [[1, 2], 3], { a: { b: 1 } }, { 'a.b': 1 }, NaN, Infinity, -Infinity,
    ];
    it('every value in a tricky list gets a different key', () => {
      const keys = values.map(stableKey);
      expect(new Set(keys).size).toBe(values.length);
    });
    it('is deterministic', () => {
      expect(stableKey({ z: [1, { y: 2, x: 1 }], a: null })).toBe(stableKey({ a: null, z: [1, { x: 1, y: 2 }] }));
    });
  });

  describe('this, clear, LRU, errors', () => {
    it('rule 8: passes `this` through', () => {
      const obj = {
        rate: 10,
        price: memoize(function (this: { rate: number }, qty: number) {
          return this.rate * qty;
        }),
      };
      expect(obj.price(3)).toBe(30);
    });

    it('rule 9: clear() empties the cache; cache.size counts entries', () => {
      const fn = vi.fn((x: number) => x * 2);
      const m = memoize(fn);
      m(1);
      m(2);
      expect(m.cache.size).toBe(2);
      m.clear();
      expect(m.cache.size).toBe(0);
      m(1);
      expect(fn).toHaveBeenCalledTimes(3);
    });

    it('rule 10: maxSize evicts the least recently used entry (a hit counts as use)', () => {
      const fn = vi.fn((x: number) => x);
      const m = memoize(fn, { maxSize: 2 });
      m(1); // cache: 1
      m(2); // cache: 1, 2
      m(1); // hit, 1 becomes most recent -> order 2, 1
      m(3); // full -> evict 2 -> cache: 1, 3
      expect(m.cache.size).toBe(2);
      expect(fn).toHaveBeenCalledTimes(3);
      m(1); // still cached
      expect(fn).toHaveBeenCalledTimes(3);
      m(2); // was evicted -> runs again
      expect(fn).toHaveBeenCalledTimes(4);
    });

    it('rule 11: a throwing call is not cached', () => {
      let fail = true;
      const fn = vi.fn((x: number) => {
        if (fail) throw new Error('boom');
        return x;
      });
      const m = memoize(fn);
      expect(() => m(5)).toThrow('boom');
      fail = false;
      expect(m(5)).toBe(5);
      expect(fn).toHaveBeenCalledTimes(2);
    });
  });
});
