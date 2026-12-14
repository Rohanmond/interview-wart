import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TimeoutError, withTimeout } from './solution';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const after = <T,>(ms: number, v: T, fail = false) =>
  new Promise<T>((res, rej) => setTimeout(() => (fail ? rej(v) : res(v)), ms));

describe('withTimeout', () => {
  it('resolves with the value when the task is fast enough', async () => {
    const p = withTimeout(after(50, 'fast'), 100);
    await vi.advanceTimersByTimeAsync(50);
    await expect(p).resolves.toBe('fast');
  });

  it('passes the task error through when it fails in time', async () => {
    const p = withTimeout(after(10, new Error('api 500'), true), 100);
    const caught = p.catch((e) => e);
    await vi.advanceTimersByTimeAsync(10);
    expect(((await caught) as Error).message).toBe('api 500');
  });

  it('rejects with TimeoutError when the task is too slow', async () => {
    const p = withTimeout(after(500, 'slow'), 100);
    const caught = p.catch((e) => e);
    await vi.advanceTimersByTimeAsync(100);
    const err = await caught;
    expect(err).toBeInstanceOf(TimeoutError);
    expect((err as Error).message).toContain('100');
  });

  it('aborts the signal handed to a task function on timeout', async () => {
    let seen: AbortSignal | undefined;
    const p = withTimeout((signal) => {
      seen = signal;
      return after(500, 'slow');
    }, 100);
    const caught = p.catch((e) => e);
    expect(seen?.aborted).toBe(false);
    await vi.advanceTimersByTimeAsync(100);
    expect(await caught).toBeInstanceOf(TimeoutError);
    expect(seen?.aborted).toBe(true);
  });

  it('does not abort when the task finishes in time', async () => {
    let seen: AbortSignal | undefined;
    const p = withTimeout((signal) => {
      seen = signal;
      return after(10, 'ok');
    }, 100);
    await vi.advanceTimersByTimeAsync(10);
    await expect(p).resolves.toBe('ok');
    await vi.advanceTimersByTimeAsync(200);
    expect(seen?.aborted).toBe(false);
  });

  it('clears its timer when the task settles first (no leaked timers)', async () => {
    const p = withTimeout(Promise.resolve('instant'), 10_000);
    await expect(p).resolves.toBe('instant');
    expect(vi.getTimerCount()).toBe(0);
  });

  it('ignores a late result after the timeout', async () => {
    const p = withTimeout(after(200, 'late'), 100);
    const caught = p.catch((e) => e);
    await vi.advanceTimersByTimeAsync(300);
    expect(await caught).toBeInstanceOf(TimeoutError);
  });
});
