import { pathToFileURL } from 'node:url';

/** True when the file is run directly with `npm run sjs run -- <file>` (not when a test imports it). */
export function isMain(metaUrl: string): boolean {
  const entry = process.argv[1];
  return !!entry && metaUrl === pathToFileURL(entry).href;
}

/** Promise that resolves after ms milliseconds (real timers). */
export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Let every queued microtask (promise callback) run. Works with fake timers too. */
export const flushMicrotasks = async () => {
  for (let i = 0; i < 20; i++) await Promise.resolve();
};

/** A promise you resolve or reject from outside. Handy for controlling async tests. */
export function deferred<T = unknown>() {
  let resolve!: (v: T) => void;
  let reject!: (e: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}
