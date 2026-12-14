import { describe, expect, it, vi } from 'vitest';
import { flushMicrotasks } from '../../lib/harness';
import { memoize } from './solution';

describe('memoize', () => {
  it('calls fn once per key (default key: first argument)', () => {
    const fn = vi.fn((n: number) => n * n);
    const m = memoize(fn);
    expect(m(4)).toBe(16);
    expect(m(4)).toBe(16);
    expect(m(5)).toBe(25);
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it('uses the resolver for the key and passes ALL args to fn', () => {
    const fn = vi.fn((a: number, b: number) => a + b);
    const m = memoize(fn, (a, b) => `${a},${b}`);
    expect(m(1, 2)).toBe(3);
    expect(m(1, 3)).toBe(4);
    expect(m(1, 2)).toBe(3);
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it('without a resolver, only the first argument is the key (lodash behaviour)', () => {
    const m = memoize((a: number, b: number) => a + b);
    expect(m(1, 2)).toBe(3);
    expect(m(1, 100)).toBe(3);
  });

  it('keeps `this` for fn and for the resolver', () => {
    const obj = {
      base: 10,
      add: memoize(
        function (this: { base: number }, n: number) {
          return this.base + n;
        },
        function (this: { base: number }, n: number) {
          return `${this.base}:${n}`;
        },
      ),
    };
    expect(obj.add(1)).toBe(11);
    expect(obj.add.cache.has('10:1')).toBe(true);
  });

  it('exposes the cache as a Map that can be cleared', () => {
    const fn = vi.fn((n: number) => n);
    const m = memoize(fn);
    m(1);
    expect(m.cache).toBeInstanceOf(Map);
    expect(m.cache.get(1)).toBe(1);
    m.cache.clear();
    m(1);
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it('caches undefined results', () => {
    const fn = vi.fn((_k: string) => undefined);
    const m = memoize(fn);
    m('a');
    m('a');
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('does not cache when fn throws', () => {
    let fail = true;
    const m = memoize((k: string) => {
      if (fail) throw new Error('boom');
      return k.toUpperCase();
    });
    expect(() => m('x')).toThrow('boom');
    expect(m.cache.has('x')).toBe(false);
    fail = false;
    expect(m('x')).toBe('X');
  });

  describe('async', () => {
    it('concurrent calls share one in-flight promise', async () => {
      const fn = vi.fn(async (id: string) => ({ id }));
      const m = memoize(fn);
      const [a, b] = [m('u1'), m('u1')];
      expect(a).toBe(b);
      expect(await a).toEqual({ id: 'u1' });
      expect(fn).toHaveBeenCalledTimes(1);
    });

    it('a rejected promise is evicted so the next call retries', async () => {
      let attempt = 0;
      const fn = vi.fn(async (_id: string) => {
        attempt++;
        if (attempt === 1) throw new Error('network');
        return 'ok';
      });
      const m = memoize(fn);
      await expect(m('u1')).rejects.toThrow('network');
      await flushMicrotasks();
      expect(m.cache.has('u1')).toBe(false);
      await expect(m('u1')).resolves.toBe('ok');
      expect(fn).toHaveBeenCalledTimes(2);
    });

    it('a resolved promise stays cached', async () => {
      const fn = vi.fn(async (_id: string) => 'ok');
      const m = memoize(fn);
      await m('u1');
      await flushMicrotasks();
      await m('u1');
      expect(fn).toHaveBeenCalledTimes(1);
    });
  });
});
