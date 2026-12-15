import { isMain } from "../../lib/harness";

export interface Memoized<A extends unknown[], R> {
  (this: unknown, ...args: A): R;
  cache: Map<unknown, R>;
}

/** Spec: README.md in this folder. */
export function memoize<A extends unknown[], R>(
  fn: (...args: A) => R,
  resolver?: (...args: A) => unknown,
): Memoized<A, R> {
  const cacheMap = new Map();

  const getMapKey = (args: A) => {
    return args.join("`");
  };

  function memoized(this: unknown, ...args: A) {
    const context = this;

    const resolvedKey = resolver ? resolver.apply(context, args) : args[0];

    if (cacheMap.has(resolvedKey)) {
      return cacheMap.get(resolvedKey);
    } else {
      const value = fn.apply(context, args);
      cacheMap.set(resolvedKey, value);

      if (value instanceof Promise) {
        // is it async?
        value.catch(() => {
          // ← this function does NOT run now.
          cacheMap.delete(resolvedKey); //    It runs LATER, only if P rejects.
        });
      }

      return value;
    }
  }

  memoized.cache = cacheMap;

  return memoized;
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run sjs run -- day-05/memoize/solution.ts
if (isMain(import.meta.url)) {
  const slowSquare = memoize((n: number) => {
    console.log("computing", n);
    return n * n;
  });
  console.log(slowSquare(4), slowSquare(4), slowSquare.cache); // "computing 4" printed once
}
