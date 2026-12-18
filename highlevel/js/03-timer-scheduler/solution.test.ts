import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTimerScheduler } from './solution';

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('createTimerScheduler', () => {
  it('fires a timer once, after its duration', () => {
    const s = createTimerScheduler();
    const done = vi.fn();
    s.add(1000, done);
    vi.advanceTimersByTime(999);
    expect(done).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(done).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(5000);
    expect(done).toHaveBeenCalledTimes(1);
  });

  it('fires in end-time order; ties in the order they were added', () => {
    const s = createTimerScheduler();
    const order: string[] = [];
    s.add(300, () => order.push('c'));
    s.add(100, () => order.push('a'));
    s.add(200, () => order.push('b1'));
    s.add(200, () => order.push('b2'));
    vi.advanceTimersByTime(300);
    expect(order).toEqual(['a', 'b1', 'b2', 'c']);
  });

  it('keeps at most ONE real timeout pending, however many timers exist', () => {
    const s = createTimerScheduler();
    for (let i = 0; i < 1000; i++) s.add(100 + i, () => {});
    expect(vi.getTimerCount()).toBeLessThanOrEqual(1);
    vi.advanceTimersByTime(500);
    expect(vi.getTimerCount()).toBeLessThanOrEqual(1);
    expect(s.size).toBe(1000 - 401);
  });

  it('cancel stops a timer; cancelling the soonest still lets the next fire on time', () => {
    const s = createTimerScheduler();
    const a = vi.fn();
    const b = vi.fn();
    const idA = s.add(100, a);
    s.add(200, b);
    expect(s.cancel(idA)).toBe(true);
    expect(s.cancel(idA)).toBe(false);
    vi.advanceTimersByTime(199);
    expect(b).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(a).not.toHaveBeenCalled();
    expect(b).toHaveBeenCalledTimes(1);
    expect(s.size).toBe(0);
  });

  it('remaining counts down, then becomes undefined', () => {
    const s = createTimerScheduler();
    const id = s.add(1000, () => {});
    vi.advanceTimersByTime(400);
    expect(s.remaining(id)).toBe(600);
    vi.advanceTimersByTime(600);
    expect(s.remaining(id)).toBeUndefined();
    expect(s.remaining(12345)).toBeUndefined();
  });

  it('pause freezes a timer and resume continues from where it stopped', () => {
    const s = createTimerScheduler();
    const done = vi.fn();
    const id = s.add(1000, done);
    vi.advanceTimersByTime(300);
    s.pause(id);
    vi.advanceTimersByTime(5000);
    expect(done).not.toHaveBeenCalled();
    expect(s.remaining(id)).toBe(700);
    expect(s.size).toBe(1);
    s.resume(id);
    vi.advanceTimersByTime(699);
    expect(done).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(done).toHaveBeenCalledTimes(1);
  });

  it('a paused timer does not hold up the others', () => {
    const s = createTimerScheduler();
    const a = vi.fn();
    const b = vi.fn();
    const idA = s.add(100, a);
    s.add(200, b);
    s.pause(idA);
    vi.advanceTimersByTime(200);
    expect(b).toHaveBeenCalledTimes(1);
    expect(a).not.toHaveBeenCalled();
  });

  it('a callback can add a new timer', () => {
    const s = createTimerScheduler();
    const ticks: number[] = [];
    const tick = () => {
      ticks.push(Date.now());
      if (ticks.length < 3) s.add(100, tick);
    };
    const t0 = Date.now();
    s.add(100, tick);
    vi.advanceTimersByTime(1000);
    expect(ticks.map((t) => t - t0)).toEqual([100, 200, 300]);
  });

  it('a throwing callback does not stop the others', () => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    const s = createTimerScheduler();
    const after = vi.fn();
    s.add(100, () => {
      throw new Error('boom');
    });
    s.add(100, after);
    vi.advanceTimersByTime(100);
    expect(after).toHaveBeenCalledTimes(1);
    expect(err).toHaveBeenCalled();
  });

  it('handles 100,000 timers quickly (needs a heap, not a sorted array)', () => {
    const s = createTimerScheduler();
    let fired = 0;
    let seed = 1;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const t0 = performance.now();
    for (let i = 0; i < 100_000; i++) {
      s.add(1 + Math.floor(rand() * 10_000), () => fired++);
      if (performance.now() - t0 > 1500) break; // bail out instead of hanging
    }
    expect(s.size).toBe(100_000);
    vi.advanceTimersByTime(10_001);
    expect(fired).toBe(100_000);
    expect(performance.now() - t0).toBeLessThan(1500);
  });
});
