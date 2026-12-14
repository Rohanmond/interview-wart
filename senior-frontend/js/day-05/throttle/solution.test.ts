import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { throttle } from './solution';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

function callAt(t: (n: number) => unknown, times: number[]) {
  let now = 0;
  for (const at of times) {
    vi.advanceTimersByTime(at - now);
    now = at;
    t(at);
  }
}

describe('throttle', () => {
  it('runs the first call immediately and the latest one at the end of the window', () => {
    const fn = vi.fn();
    const t = throttle(fn, 100);
    callAt(t, [0, 10, 20]);
    expect(fn.mock.calls).toEqual([[0]]);
    vi.advanceTimersByTime(80); // t = 100
    expect(fn.mock.calls).toEqual([[0], [20]]);
  });

  it('a steady stream every 10 ms from 0 to 340 runs 5 times, at most once per window', () => {
    const fn = vi.fn();
    const t = throttle(fn, 100);
    callAt(
      t,
      Array.from({ length: 35 }, (_, i) => i * 10),
    );
    vi.advanceTimersByTime(1000);
    expect(fn).toHaveBeenCalledTimes(5);
    expect(fn).toHaveBeenLastCalledWith(340);
  });

  it('a single call runs once (no duplicate trailing call)', () => {
    const fn = vi.fn();
    const t = throttle(fn, 100);
    t(1);
    vi.advanceTimersByTime(1000);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('trailing: false drops calls inside the window; the next call after it runs at once', () => {
    const fn = vi.fn();
    const t = throttle(fn, 100, { trailing: false });
    callAt(t, [0, 10, 20, 150]);
    vi.advanceTimersByTime(1000);
    expect(fn.mock.calls).toEqual([[0], [150]]);
  });

  it('leading: false waits for the end of the window', () => {
    const fn = vi.fn();
    const t = throttle(fn, 100, { leading: false });
    callAt(t, [0, 10]);
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(90); // t = 100
    expect(fn.mock.calls).toEqual([[10]]);
  });

  it('cancel drops the scheduled trailing call and resets the window', () => {
    const fn = vi.fn();
    const t = throttle(fn, 100);
    callAt(t, [0, 10]);
    t.cancel();
    vi.advanceTimersByTime(1000);
    expect(fn.mock.calls).toEqual([[0]]);
    t(99); // new window: runs immediately
    expect(fn.mock.calls).toEqual([[0], [99]]);
  });

  it('keeps `this` and returns the latest result', () => {
    const counter = {
      n: 10,
      inc: throttle(function (this: { n: number }, by: number) {
        this.n += by;
        return this.n;
      }, 100),
    };
    expect(counter.inc(1)).toBe(11);
    expect(counter.inc(5)).toBe(11); // throttled: returns the last result
    vi.advanceTimersByTime(100);
    expect(counter.n).toBe(16); // the trailing call used this === counter
  });
});
