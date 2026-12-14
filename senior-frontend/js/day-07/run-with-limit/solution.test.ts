import { describe, expect, it, vi } from 'vitest';
import { deferred, flushMicrotasks } from '../../lib/harness';
import { runWithLimit } from './solution';

/** Tasks you finish by hand, with a log of which ones have started. */
function controlled(n: number) {
  const ds = Array.from({ length: n }, () => deferred<number>());
  const started: number[] = [];
  const tasks = ds.map((d, i) => () => {
    started.push(i);
    return d.promise;
  });
  return { ds, started, tasks };
}

describe('runWithLimit', () => {
  it('never runs more than `limit` tasks at once', async () => {
    const { ds, started, tasks } = controlled(5);
    const run = runWithLimit(tasks, 2);
    await flushMicrotasks();
    expect(started).toEqual([0, 1]);
    ds[0].resolve(0);
    await flushMicrotasks();
    expect(started).toEqual([0, 1, 2]);
    ds[1].resolve(1);
    ds[2].resolve(2);
    await flushMicrotasks();
    expect(started).toEqual([0, 1, 2, 3, 4]);
    ds[3].resolve(3);
    ds[4].resolve(4);
    expect(await run).toEqual([0, 1, 2, 3, 4]);
  });

  it('starts the next task as soon as ANY slot frees up (not in batches)', async () => {
    const { ds, started, tasks } = controlled(4);
    runWithLimit(tasks, 2);
    await flushMicrotasks();
    ds[1].resolve(1); // the 2nd finishes first; task 0 is still running
    await flushMicrotasks();
    expect(started).toEqual([0, 1, 2]);
  });

  it('returns results in input order, not finishing order', async () => {
    const { ds, tasks } = controlled(3);
    const run = runWithLimit(tasks, 3);
    ds[2].resolve(20);
    ds[0].resolve(0);
    ds[1].resolve(10);
    expect(await run).toEqual([0, 10, 20]);
  });

  it('rejects on the first failure and starts no new tasks', async () => {
    const { ds, started, tasks } = controlled(5);
    const run = runWithLimit(tasks, 2);
    const caught = run.catch((e) => e);
    await flushMicrotasks();
    ds[0].reject(new Error('task 0 failed'));
    await flushMicrotasks();
    expect(((await caught) as Error).message).toBe('task 0 failed');
    ds[1].resolve(1);
    await flushMicrotasks();
    expect(started).toEqual([0, 1]);
  });

  it('works when limit is larger than the number of tasks', async () => {
    const tasks = [1, 2, 3].map((v) => () => Promise.resolve(v));
    expect(await runWithLimit(tasks, 10)).toEqual([1, 2, 3]);
  });

  it('empty input resolves to []', async () => {
    expect(await runWithLimit([], 3)).toEqual([]);
  });

  it('rejects with RangeError for a limit below 1 or not an integer, without calling any task', async () => {
    const task = vi.fn(() => Promise.resolve(1));
    await expect(runWithLimit([task], 0)).rejects.toBeInstanceOf(RangeError);
    await expect(runWithLimit([task], 1.5)).rejects.toBeInstanceOf(RangeError);
    expect(task).not.toHaveBeenCalled();
  });

  it('handles 1,000 tasks with limit 7 and never exceeds 7 in flight', async () => {
    let inFlight = 0;
    let peak = 0;
    const tasks = Array.from({ length: 1000 }, (_, i) => async () => {
      inFlight++;
      peak = Math.max(peak, inFlight);
      await Promise.resolve();
      await Promise.resolve();
      inFlight--;
      return i;
    });
    const out = await runWithLimit(tasks, 7);
    expect(out).toHaveLength(1000);
    expect(out[999]).toBe(999);
    expect(peak).toBe(7);
  });
});
