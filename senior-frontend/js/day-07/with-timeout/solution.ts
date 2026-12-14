import { isMain, sleep } from '../../lib/harness';

export class TimeoutError extends Error {
  constructor(ms: number) {
    super(`Timed out after ${ms} ms`);
    this.name = 'TimeoutError';
  }
}

/** Spec: README.md in this folder. */
export function withTimeout<T>(task: Promise<T> | ((signal: AbortSignal) => Promise<T>), ms: number): Promise<T> {
  // TODO(Rohan)
  throw new Error('withTimeout: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run sjs run -- day-07/with-timeout/solution.ts
if (isMain(import.meta.url)) {
  withTimeout(sleep(50).then(() => 'fast'), 100).then(console.log); // fast
  withTimeout(
    (signal) =>
      new Promise((res, rej) => {
        const id = setTimeout(() => res('slow'), 1000);
        signal.addEventListener('abort', () => {
          clearTimeout(id);
          console.log('aborted the slow work');
          rej(signal.reason);
        });
      }),
    100,
  ).catch((e) => console.log((e as Error).name, (e as Error).message)); // TimeoutError Timed out after 100 ms
}
