import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { flushMicrotasks } from '../../lib/harness';
import { promiseAll, promiseAllSettled, promiseAny, promiseRace } from './solution';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const after = (ms: number, v: unknown, fail = false): Promise<any> =>
  new Promise((res, rej) => setTimeout(() => (fail ? rej(v) : res(v)), ms));

describe('promise combinators', () => {
  it('rule: does not call the built-in combinators', () => {
    const src = readFileSync(new URL('./solution.ts', import.meta.url), 'utf8')
      .split('// ───')[0]
      .replace(/\/\/.*$/gm, '')
      .replace(/\/\*[\s\S]*?\*\//g, '');
    expect(src).not.toMatch(/Promise\s*\.\s*(all|allSettled|race|any)\b/);
  });

  describe('promiseAll', () => {
    it('keeps input order, not finishing order, and accepts plain values', async () => {
      expect(await promiseAll([after(30, 'a'), 'b', after(5, 'c')])).toEqual(['a', 'b', 'c']);
    });
    it('empty input resolves to []', async () => {
      expect(await promiseAll([])).toEqual([]);
    });
    it('rejects with the first rejection without waiting for the rest', async () => {
      const start = Date.now();
      await expect(promiseAll([after(500, 'slow'), after(10, new Error('fast fail'), true)])).rejects.toThrow(
        'fast fail',
      );
      expect(Date.now() - start).toBeLessThan(300);
    });
    it('accepts any iterable (a Set) and thenables', async () => {
      const thenable = { then: (f: (v: number) => void) => f(3) } as unknown as PromiseLike<number>;
      expect(await promiseAll(new Set<number | PromiseLike<number>>([1, after(5, 2), thenable]))).toEqual([1, 2, 3]);
    });
  });

  describe('promiseAllSettled', () => {
    it('reports every outcome in input order and never rejects', async () => {
      const err = new Error('x');
      expect(await promiseAllSettled([after(20, 1), after(5, err, true), 3])).toEqual([
        { status: 'fulfilled', value: 1 },
        { status: 'rejected', reason: err },
        { status: 'fulfilled', value: 3 },
      ]);
    });
    it('empty input resolves to []', async () => {
      expect(await promiseAllSettled([])).toEqual([]);
    });
  });

  describe('promiseRace', () => {
    it('settles with the first to settle (fulfil)', async () => {
      expect(await promiseRace([after(30, 'slow'), after(5, 'fast')])).toBe('fast');
    });
    it('settles with the first to settle (reject)', async () => {
      await expect(promiseRace([after(30, 'slow'), after(5, new Error('fast no'), true)])).rejects.toThrow('fast no');
    });
    it('empty input stays pending', async () => {
      let settled = false;
      promiseRace([]).then(
        () => (settled = true),
        () => (settled = true),
      );
      await after(20, null);
      await flushMicrotasks();
      expect(settled).toBe(false);
    });
  });

  describe('promiseAny', () => {
    it('resolves with the first fulfilment, ignoring earlier rejections', async () => {
      expect(await promiseAny([after(5, 'e1', true), after(20, 'ok'), after(40, 'later')])).toBe('ok');
    });
    it('rejects with AggregateError holding the errors in INPUT order', async () => {
      const err = await promiseAny([after(30, 'first', true), after(5, 'second', true)]).catch((e) => e);
      expect(err).toBeInstanceOf(AggregateError);
      expect((err as AggregateError).errors).toEqual(['first', 'second']);
    });
    it('empty input rejects with AggregateError', async () => {
      await expect(promiseAny([])).rejects.toBeInstanceOf(AggregateError);
    });
  });
});
