import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { debounce } from './debounce';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('#11 · debounce', () => {
  describe('default: trailing only', () => {
    it('rule 1: a burst produces one call, wait ms after the last call, with the latest args', () => {
      const fn = vi.fn();
      const d = debounce(fn, 300);
      d('a');
      vi.advanceTimersByTime(100);
      d('b');
      vi.advanceTimersByTime(100);
      d('c');
      expect(fn).not.toHaveBeenCalled();
      vi.advanceTimersByTime(299);
      expect(fn).not.toHaveBeenCalled();
      vi.advanceTimersByTime(1);
      expect(fn).toHaveBeenCalledTimes(1);
      expect(fn).toHaveBeenCalledWith('c');
    });

    it('rule 2: every call restarts the timer', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100);
      for (let i = 0; i < 10; i++) {
        d(i);
        vi.advanceTimersByTime(99);
      }
      expect(fn).not.toHaveBeenCalled();
      vi.advanceTimersByTime(1);
      expect(fn).toHaveBeenCalledTimes(1);
      expect(fn).toHaveBeenCalledWith(9);
    });

    it('passes every argument through, not just the first', () => {
      const fn = vi.fn();
      const d = debounce(fn, 50);
      d(1, 'two', { three: 3 });
      vi.advanceTimersByTime(50);
      expect(fn).toHaveBeenCalledWith(1, 'two', { three: 3 });
    });

    it('rule 3: keeps `this` of the latest call (works as a method)', () => {
      const seen: unknown[] = [];
      const obj = {
        name: 'search-box',
        handler: debounce(function (this: { name: string }) {
          seen.push(this?.name);
        }, 50),
      };
      obj.handler();
      vi.advanceTimersByTime(50);
      expect(seen).toEqual(['search-box']);
    });

    it('rule 4: two separate bursts produce two calls', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100);
      d('first');
      vi.advanceTimersByTime(150);
      d('second');
      vi.advanceTimersByTime(150);
      expect(fn.mock.calls).toEqual([['first'], ['second']]);
    });

    it('rule 10: returns undefined', () => {
      const d = debounce(() => 42, 10);
      expect(d()).toBeUndefined();
    });
  });

  describe('leading option', () => {
    it('rule 5: leading + trailing: call at the start, and again at the end only if called again', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100, { leading: true, trailing: true });
      d('a');
      expect(fn.mock.calls).toEqual([['a']]);
      vi.advanceTimersByTime(30);
      d('b');
      vi.advanceTimersByTime(30);
      d('c');
      vi.advanceTimersByTime(100);
      expect(fn.mock.calls).toEqual([['a'], ['c']]);
    });

    it('rule 5: leading + trailing with a single call runs fn exactly once', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100, { leading: true });
      d('only');
      vi.advanceTimersByTime(500);
      expect(fn).toHaveBeenCalledTimes(1);
    });

    it('rule 6: leading only never calls at the end of a burst', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100, { leading: true, trailing: false });
      d('a');
      d('b');
      d('c');
      vi.advanceTimersByTime(200);
      expect(fn.mock.calls).toEqual([['a']]);
      d('d'); // new burst
      expect(fn.mock.calls).toEqual([['a'], ['d']]);
    });

    it('leading: a call within wait of the previous one is part of the same burst', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100, { leading: true, trailing: false });
      d(1);
      vi.advanceTimersByTime(80);
      d(2); // restarts the window
      vi.advanceTimersByTime(80);
      d(3); // still the same burst (only 80ms since the last call)
      expect(fn.mock.calls).toEqual([[1]]);
    });
  });

  describe('cancel, flush, pending', () => {
    it('rule 7: cancel drops the pending call', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100);
      d('x');
      d.cancel();
      vi.advanceTimersByTime(500);
      expect(fn).not.toHaveBeenCalled();
      d('y');
      vi.advanceTimersByTime(100);
      expect(fn.mock.calls).toEqual([['y']]);
    });

    it('rule 8: flush runs the pending call immediately with the latest args', () => {
      const fn = vi.fn();
      const d = debounce(fn, 1000);
      d('a');
      d('b');
      d.flush();
      expect(fn.mock.calls).toEqual([['b']]);
      vi.advanceTimersByTime(2000);
      expect(fn).toHaveBeenCalledTimes(1); // the timer was cleared
    });

    it('rule 8: flush with nothing pending does nothing', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100);
      d.flush();
      expect(fn).not.toHaveBeenCalled();
    });

    it('rule 9: pending() tracks the timer', () => {
      const d = debounce(() => {}, 100);
      expect(d.pending()).toBe(false);
      d();
      expect(d.pending()).toBe(true);
      vi.advanceTimersByTime(100);
      expect(d.pending()).toBe(false);
      d();
      d.cancel();
      expect(d.pending()).toBe(false);
    });
  });
});
