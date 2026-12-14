import { isMain } from '../../lib/harness';

export type Settled<T> = { status: 'fulfilled'; value: T } | { status: 'rejected'; reason: unknown };

/** Spec: README.md in this folder. Do not use Promise.all / allSettled / race / any. */
export function promiseAll<T>(values: Iterable<T | PromiseLike<T>>): Promise<T[]> {
  // TODO(Rohan)
  throw new Error('promiseAll: not implemented yet');
}

export function promiseAllSettled<T>(values: Iterable<T | PromiseLike<T>>): Promise<Settled<T>[]> {
  // TODO(Rohan)
  throw new Error('promiseAllSettled: not implemented yet');
}

export function promiseRace<T>(values: Iterable<T | PromiseLike<T>>): Promise<T> {
  // TODO(Rohan)
  throw new Error('promiseRace: not implemented yet');
}

export function promiseAny<T>(values: Iterable<T | PromiseLike<T>>): Promise<T> {
  // TODO(Rohan)
  throw new Error('promiseAny: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run sjs run -- day-06/promise-combinators/solution.ts
if (isMain(import.meta.url)) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const after = (ms: number, v: unknown, fail = false): Promise<any> =>
    new Promise((res, rej) => setTimeout(() => (fail ? rej(v) : res(v)), ms));
  promiseAll([after(30, 'a'), 'b', after(10, 'c')]).then((v) => console.log('all', v)); // [a, b, c]
  promiseAllSettled([after(10, 1), after(5, 'x', true)]).then((v) => console.log('allSettled', v));
  promiseRace([after(30, 'slow'), after(10, 'fast')]).then((v) => console.log('race', v)); // fast
  promiseAny([after(5, 'e1', true), after(20, 'ok')]).then((v) => console.log('any', v)); // ok
}
