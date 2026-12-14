import { isMain } from '../../lib/harness';

type Resolve<T> = (value: T | PromiseLike<T>) => void;
type Reject = (reason?: unknown) => void;

/** Spec: README.md in this folder. Do not use the built-in Promise inside this class. */
export class MyPromise<T> {
  constructor(executor: (resolve: Resolve<T>, reject: Reject) => void) {
    // TODO(Rohan)
    throw new Error('MyPromise: not implemented yet');
  }

  then<R1 = T, R2 = never>(
    onFulfilled?: ((value: T) => R1 | PromiseLike<R1>) | null,
    onRejected?: ((reason: unknown) => R2 | PromiseLike<R2>) | null,
  ): MyPromise<R1 | R2> {
    // TODO(Rohan)
    throw new Error('then: not implemented yet');
  }

  catch<R = never>(onRejected?: ((reason: unknown) => R | PromiseLike<R>) | null): MyPromise<T | R> {
    // TODO(Rohan)
    throw new Error('catch: not implemented yet');
  }

  finally(onFinally?: (() => unknown) | null): MyPromise<T> {
    // TODO(Rohan)
    throw new Error('finally: not implemented yet');
  }

  static resolve<U>(value: U | PromiseLike<U>): MyPromise<U> {
    // TODO(Rohan)
    throw new Error('MyPromise.resolve: not implemented yet');
  }

  static reject<U = never>(reason?: unknown): MyPromise<U> {
    // TODO(Rohan)
    throw new Error('MyPromise.reject: not implemented yet');
  }
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run sjs run -- day-06/my-promise/solution.ts
if (isMain(import.meta.url)) {
  console.log('sync start');
  new MyPromise<number>((res) => setTimeout(() => res(1), 50))
    .then((v) => v + 1)
    .then((v) => {
      throw new Error(`boom at ${v}`);
    })
    .catch((e) => (e as Error).message)
    .finally(() => console.log('finally runs'))
    .then((msg) => console.log('result:', msg)); // result: boom at 2
  console.log('sync end');
}
