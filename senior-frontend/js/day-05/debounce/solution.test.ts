import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { debounce } from './solution';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

/** Call `d` at each time in `times` (ms from now), with the time as the argument. */
function callAt(d: (t: number) => unknown, times: number[]) {
  let now = 0;
  for (const t of times) {
    vi.advanceTimersByTime(t - now);
    now = t;
    d(t);
  }
  return now;
}

describe('debounce', () => {
  describe('trailing (default)', () => {
    it('calls once, with the latest args, wait ms after the last call', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100);
      callAt(d, [0, 50, 90]);
      vi.advanceTimersByTime(99);
      expect(fn).not.toHaveBeenCalled();
      vi.advanceTimersByTime(1);
      expect(fn).toHaveBeenCalledTimes(1);
      expect(fn).toHaveBeenLastCalledWith(90);
    });

    it('resets the timer on every call: calls at 0, 80, 160 fire at 260', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100);
      callAt(d, [0, 80, 160]);
      vi.advanceTimersByTime(99); // t = 259
      expect(fn).not.toHaveBeenCalled();
      vi.advanceTimersByTime(1); // t = 260
      expect(fn).toHaveBeenCalledTimes(1);
    });

    it('two bursts far apart give two calls', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100);
      callAt(d, [0, 10, 500, 510]);
      vi.advanceTimersByTime(100);
      expect(fn.mock.calls).toEqual([[10], [510]]);
    });

    it('keeps `this` from the call site', () => {
      const seen: unknown[] = [];
      const obj = {
        name: 'obj',
        run: debounce(function (this: { name: string }) {
          seen.push(this.name);
        }, 50),
      };
      obj.run();
      vi.advanceTimersByTime(50);
      expect(seen).toEqual(['obj']);
    });
  });

  describe('leading', () => {
    it('leading only: fires at the start of each burst and ignores the rest', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100, { leading: true, trailing: false });
      callAt(d, [0, 50, 140, 300]);
      vi.advanceTimersByTime(500);
      expect(fn.mock.calls).toEqual([[0], [300]]);
    });

    it('leading + trailing with ONE call: fires once, not twice', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100, { leading: true });
      d(1);
      vi.advanceTimersByTime(500);
      expect(fn).toHaveBeenCalledTimes(1);
    });

    it('leading + trailing with two calls: fires at the start and at the end', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100, { leading: true });
      callAt(d, [0, 50]);
      expect(fn.mock.calls).toEqual([[0]]);
      vi.advanceTimersByTime(100); // t = 150
      expect(fn.mock.calls).toEqual([[0], [50]]);
    });

    it('leading and trailing both false: never calls', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100, { leading: false, trailing: false });
      callAt(d, [0, 10, 20]);
      vi.advanceTimersByTime(1000);
      expect(fn).not.toHaveBeenCalled();
    });
  });

  describe('cancel, flush, pending, return value', () => {
    it('cancel drops the scheduled call', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100);
      d(1);
      expect(d.pending()).toBe(true);
      d.cancel();
      expect(d.pending()).toBe(false);
      vi.advanceTimersByTime(1000);
      expect(fn).not.toHaveBeenCalled();
    });

    it('after cancel, a new call starts a fresh burst (leading fires again)', () => {
      const fn = vi.fn();
      const d = debounce(fn, 100, { leading: true, trailing: false });
      d(1);
      d.cancel();
      d(2);
      expect(fn.mock.calls).toEqual([[1], [2]]);
    });

    it('flush runs the pending call now and returns its result', () => {
      const d = debounce((x: number) => x * 2, 100);
      d(21);
      expect(d.flush()).toBe(42);
      expect(d.pending()).toBe(false);
      vi.advanceTimersByTime(1000);
      expect(d.flush()).toBe(42); // nothing pending: returns the last result
    });

    it('flush with nothing pending does not call fn', () => {
      const fn = vi.fn(() => 'x');
      const d = debounce(fn, 100);
      expect(d.flush()).toBeUndefined();
      expect(fn).not.toHaveBeenCalled();
    });

    it('returns the result of the most recent invocation', () => {
      const d = debounce((x: number) => x + 1, 100);
      expect(d(1)).toBeUndefined(); // nothing has run yet
      vi.advanceTimersByTime(100);
      expect(d(5)).toBe(2); // returns the last result (from the call with 1)
    });
  });
});
