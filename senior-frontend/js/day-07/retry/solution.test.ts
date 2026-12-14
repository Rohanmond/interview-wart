import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { retry } from './solution';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('retry', () => {
  it('resolves on the first try without waiting', async () => {
    const fn = vi.fn(async () => 'ok');
    await expect(retry(fn, { retries: 3, delayMs: 100 })).resolves.toBe('ok');
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith(1);
  });

  it('waits delayMs * factor^(n-1) between attempts: 100 then 200', async () => {
    const calledAt: number[] = [];
    const fn = vi.fn(async (attempt: number) => {
      calledAt.push(Date.now());
      if (attempt < 3) throw new Error(`fail ${attempt}`);
      return 'third time';
    });
    const t0 = Date.now();
    const p = retry(fn, { retries: 5, delayMs: 100 });
    await vi.advanceTimersByTimeAsync(99);
    expect(fn).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1); // t = 100
    expect(fn).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(199); // t = 299
    expect(fn).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(1); // t = 300
    await expect(p).resolves.toBe('third time');
    expect(calledAt.map((t) => t - t0)).toEqual([0, 100, 300]);
    expect(fn.mock.calls.map((c) => c[0])).toEqual([1, 2, 3]);
  });

  it('respects a custom factor', async () => {
    const fn = vi.fn(async (attempt: number) => {
      if (attempt < 3) throw new Error('x');
      return attempt;
    });
    const p = retry(fn, { retries: 3, delayMs: 10, factor: 3 }); // waits 10, 30
    await vi.advanceTimersByTimeAsync(39);
    expect(fn).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(1);
    await expect(p).resolves.toBe(3);
  });

  it('makes retries + 1 calls, then rejects with the LAST error', async () => {
    const fn = vi.fn(async (attempt: number) => {
      throw new Error(`fail ${attempt}`);
    });
    const p = retry(fn, { retries: 2, delayMs: 50 });
    const caught = p.catch((e) => e);
    await vi.advanceTimersByTimeAsync(1000);
    expect(((await caught) as Error).message).toBe('fail 3');
    expect(fn).toHaveBeenCalledTimes(3);
  });

  it('retries: 0 means one call only', async () => {
    const fn = vi.fn(async () => {
      throw new Error('once');
    });
    await expect(retry(fn, { retries: 0 })).rejects.toThrow('once');
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('stops at once when shouldRetry returns false', async () => {
    const fn = vi.fn(async (attempt: number) => {
      throw Object.assign(new Error(`status ${attempt === 1 ? 503 : 400}`), { status: attempt === 1 ? 503 : 400 });
    });
    const shouldRetry = vi.fn((e: unknown) => (e as { status: number }).status >= 500);
    const p = retry(fn, { retries: 5, delayMs: 10, shouldRetry });
    const caught = p.catch((e) => e);
    await vi.advanceTimersByTimeAsync(1000);
    expect(((await caught) as Error).message).toBe('status 400');
    expect(fn).toHaveBeenCalledTimes(2);
    expect(shouldRetry).toHaveBeenLastCalledWith(expect.any(Error), 2);
  });
});
