import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { flushMicrotasks } from '../../lib/harness';
import { MyPromise } from './solution';

/** Await a MyPromise from a test (uses its own then). */
const settle = <T,>(p: MyPromise<T>) =>
  new Promise<{ ok: boolean; v: unknown }>((done) => {
    p.then(
      (v) => done({ ok: true, v }),
      (e) => done({ ok: false, v: e }),
    );
  });

describe('MyPromise', () => {
  it('rule: the class does not use the built-in Promise', () => {
    const src = readFileSync(new URL('./solution.ts', import.meta.url), 'utf8')
      .split('// ───')[0] // ignore the playground
      .replace(/\/\/.*$/gm, '')
      .replace(/\/\*[\s\S]*?\*\//g, '');
    expect(src).not.toMatch(/\bPromise\s*\.|new\s+Promise\b|\basync\b|\bawait\b/);
  });

  it('fulfils with the resolved value', async () => {
    expect(await settle(new MyPromise((res) => res(42)))).toEqual({ ok: true, v: 42 });
  });

  it('rejects when the executor throws', async () => {
    const err = new Error('bad');
    expect(
      await settle(
        new MyPromise(() => {
          throw err;
        }),
      ),
    ).toEqual({ ok: false, v: err });
  });

  it('settles only once', async () => {
    const p = new MyPromise((res, rej) => {
      res(1);
      rej(new Error('ignored'));
      res(2);
    });
    expect(await settle(p)).toEqual({ ok: true, v: 1 });
  });

  it('a throw after resolve is ignored', async () => {
    const p = new MyPromise((res) => {
      res('first');
      throw new Error('late');
    });
    expect(await settle(p)).toEqual({ ok: true, v: 'first' });
  });

  it('callbacks run asynchronously, even on an already-settled promise', async () => {
    const log: string[] = [];
    const p = new MyPromise((res) => res('x'));
    p.then(() => log.push('then'));
    log.push('sync');
    expect(log).toEqual(['sync']);
    await flushMicrotasks();
    expect(log).toEqual(['sync', 'then']);
  });

  it('runs callbacks as microtasks: before a setTimeout(0)', async () => {
    const log: string[] = [];
    setTimeout(() => log.push('timeout'), 0);
    new MyPromise((res) => res(1)).then(() => log.push('micro'));
    await new Promise((r) => setTimeout(r, 5));
    expect(log).toEqual(['micro', 'timeout']);
  });

  it('runs several then callbacks in registration order', async () => {
    const log: number[] = [];
    let resolve!: (v: number) => void;
    const p = new MyPromise<number>((res) => (resolve = res));
    p.then(() => log.push(1));
    p.then(() => log.push(2));
    p.then(() => log.push(3));
    resolve(0);
    await flushMicrotasks();
    expect(log).toEqual([1, 2, 3]);
  });

  it('chains values and turns a throw into a rejection', async () => {
    const p = new MyPromise<number>((res) => res(1))
      .then((v) => v + 1)
      .then((v) => {
        throw new Error(`at ${v}`);
      })
      .then(() => 'skipped')
      .catch((e) => (e as Error).message);
    expect(await settle(p)).toEqual({ ok: true, v: 'at 2' });
  });

  it('non-function handlers pass the value or the reason through', async () => {
    expect(await settle(new MyPromise((res) => res(7)).then(null).then(undefined, undefined))).toEqual({
      ok: true,
      v: 7,
    });
    const err = new Error('e');
    expect(await settle(new MyPromise((_, rej) => rej(err)).then((v) => v))).toEqual({ ok: false, v: err });
  });

  it('adopts a thenable returned from a handler (including a native Promise)', async () => {
    const p = new MyPromise((res) => res(1))
      .then(() => new MyPromise((res) => setTimeout(() => res('mine'), 10)))
      .then((v) => Promise.resolve(`${v}+native`));
    expect(await settle(p)).toEqual({ ok: true, v: 'mine+native' });
  });

  it('adopts a thenable passed to resolve() in the executor', async () => {
    const thenable = { then: (onF: (v: string) => void) => onF('from thenable') };
    expect(await settle(new MyPromise((res) => res(thenable as PromiseLike<string>)))).toEqual({
      ok: true,
      v: 'from thenable',
    });
  });

  it('ignores a thenable calling back more than once', async () => {
    const naughty = {
      then(onF: (v: number) => void, onR: (e: unknown) => void) {
        onF(1);
        onR(new Error('no'));
        onF(2);
      },
    };
    expect(await settle(MyPromise.resolve(1).then(() => naughty as PromiseLike<number>))).toEqual({
      ok: true,
      v: 1,
    });
  });

  it('rejects with TypeError when a promise resolves to itself', async () => {
    const p: MyPromise<unknown> = MyPromise.resolve(1).then(() => p);
    const r = await settle(p);
    expect(r.ok).toBe(false);
    expect(r.v).toBeInstanceOf(TypeError);
  });

  describe('finally', () => {
    it('gets no arguments and passes the value through', async () => {
      const args: unknown[][] = [];
      const p = MyPromise.resolve('v').finally((...a: unknown[]) => {
        args.push(a);
        return 'ignored';
      });
      expect(await settle(p)).toEqual({ ok: true, v: 'v' });
      expect(args).toEqual([[]]);
    });

    it('passes a rejection through', async () => {
      const err = new Error('orig');
      expect(await settle(MyPromise.reject(err).finally(() => 'x'))).toEqual({ ok: false, v: err });
    });

    it('a throw inside finally wins', async () => {
      const err = new Error('from finally');
      const p = MyPromise.resolve('v').finally(() => {
        throw err;
      });
      expect(await settle(p)).toEqual({ ok: false, v: err });
    });

    it('waits for a promise returned by the callback', async () => {
      const log: string[] = [];
      const p = MyPromise.resolve('v')
        .finally(() => new MyPromise((res) => setTimeout(() => res(log.push('cleanup done')), 10)))
        .then((v) => log.push(`then ${v}`));
      await settle(p);
      expect(log).toEqual(['cleanup done', 'then v']);
    });
  });

  it('MyPromise.resolve returns the same instance for a MyPromise, and MyPromise.reject rejects', async () => {
    const p = new MyPromise((res) => res(1));
    expect(MyPromise.resolve(p)).toBe(p);
    expect(await settle(MyPromise.reject('nope'))).toEqual({ ok: false, v: 'nope' });
  });
});
