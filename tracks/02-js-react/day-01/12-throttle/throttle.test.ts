import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { throttle } from './throttle';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('#12 · throttle', () => {
  describe('defaults (leading + trailing)', () => {
    it('rule 1: the first call runs immediately', () => {
      const fn = vi.fn();
      const t = throttle(fn, 100);
      t('a');
      expect(fn.mock.calls).toEqual([['a']]);
    });

    it('rule 2: calls during the window collapse into one trailing call with the latest args', () => {
      const fn = vi.fn();
      const t = throttle(fn, 100);
      t('a');
      vi.advanceTimersByTime(20);
      t('b');
      vi.advanceTimersByTime(50);
      t('c');
      expect(fn.mock.calls).toEqual([['a']]);
      vi.advanceTimersByTime(30); // t = 100, end of window 1
      expect(fn.mock.calls).toEqual([['a'], ['c']]);
    });

    it('rule 3: a trailing run opens a new window', () => {
      const fn = vi.fn();
      const t = throttle(fn, 100);
      t(1); // runs at 0
      vi.advanceTimersByTime(50);
      t(2); // trailing at 100
      vi.advanceTimersByTime(60); // t = 110, inside window 2 (100..200)
      t(3);
      expect(fn.mock.calls).toEqual([[1], [2]]);
      vi.advanceTimersByTime(90); // t = 200
      expect(fn.mock.calls).toEqual([[1], [2], [3]]);
    });

    it('rule 4: after an empty window it goes idle and the next call runs immediately', () => {
      const fn = vi.fn();
      const t = throttle(fn, 100);
      t('a');
      vi.advanceTimersByTime(250);
      t('d');
      expect(fn.mock.calls).toEqual([['a'], ['d']]);
    });

    it('the README timeline: a(0), c(100), d(250)', () => {
      const fn = vi.fn();
      const t = throttle(fn, 100);
      t('a');
      vi.advanceTimersByTime(20);
      t('b');
      vi.advanceTimersByTime(50);
      t('c');
      vi.advanceTimersByTime(180); // t = 250
      t('d');
      expect(fn.mock.calls).toEqual([['a'], ['c'], ['d']]);
    });

    it('rate limit holds under a long burst: at most one call per window', () => {
      const fn = vi.fn();
      const t = throttle(fn, 100);
      for (let i = 0; i < 100; i++) {
        t(i);
        vi.advanceTimersByTime(10); // 1 second of calls every 10ms
      }
      vi.advanceTimersByTime(200);
      // 0, 100, 200, ..., 1000 -> 11 calls
      expect(fn).toHaveBeenCalledTimes(11);
      expect(fn.mock.calls.at(-1)).toEqual([99]);
    });

    it('keeps `this`', () => {
      const seen: unknown[] = [];
      const obj = {
        id: 'grid',
        onScroll: throttle(function (this: { id: string }) {
          seen.push(this?.id);
        }, 100),
      };
      obj.onScroll();
      expect(seen).toEqual(['grid']);
    });
  });

  describe('options', () => {
    it('rule 5: leading:false waits for the end of the window', () => {
      const fn = vi.fn();
      const t = throttle(fn, 100, { leading: false });
      t('a');
      expect(fn).not.toHaveBeenCalled();
      vi.advanceTimersByTime(100);
      expect(fn.mock.calls).toEqual([['a']]);
    });

    it('rule 6: trailing:false drops calls made during the window', () => {
      const fn = vi.fn();
      const t = throttle(fn, 100, { trailing: false });
      t('a');
      t('b');
      vi.advanceTimersByTime(50);
      t('c');
      vi.advanceTimersByTime(200);
      expect(fn.mock.calls).toEqual([['a']]);
      t('d');
      expect(fn.mock.calls).toEqual([['a'], ['d']]);
    });
  });

  describe('cancel', () => {
    it('rule 7: cancel drops the pending trailing call and resets', () => {
      const fn = vi.fn();
      const t = throttle(fn, 100);
      t('a');
      t('b');
      t.cancel();
      vi.advanceTimersByTime(200);
      expect(fn.mock.calls).toEqual([['a']]);
      t('c'); // behaves like a first call
      expect(fn.mock.calls).toEqual([['a'], ['c']]);
    });
  });
});
