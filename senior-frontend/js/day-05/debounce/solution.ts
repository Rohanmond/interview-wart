import { isMain } from "../../lib/harness";

export interface DebounceOptions {
  leading?: boolean;
  trailing?: boolean;
}

export interface Debounced<A extends unknown[], R> {
  (this: unknown, ...args: A): R | undefined;
  cancel(): void;
  flush(): R | undefined;
  pending(): boolean;
}

/** Spec: README.md in this folder. */
export function debounce<A extends unknown[], R>(
  fn: (...args: A) => R,
  wait: number,
  options: DebounceOptions = {},
): Debounced<A, R> {
  let latestArgs: A | null = null;
  let context: unknown = null;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let lastResult: R | undefined = undefined;
  let isOnlyLeading = false;
  const { leading, trailing = true } = options;

  const run = (shouldRun: boolean) => {
    const currContext = context;
    const currArgs = latestArgs;

    if (timer) clearTimeout(timer);

    timer = null;
    context = null;
    latestArgs = null;

    if (shouldRun && currArgs) {
      lastResult = fn.apply(currContext, currArgs);
    }
  };
  function debounced(this: unknown, ...args: A) {
    context = this;
    latestArgs = args;
    if (leading) {
      if (!timer) run(true);
      isOnlyLeading = true;
    }
    if (!!timer) {
      clearTimeout(timer);
      isOnlyLeading = false;
    }

    timer = setTimeout(() => {
      run(!isOnlyLeading && trailing);
    }, wait);

    return lastResult;
  }

  debounced.cancel = function () {
    run(false);
  };

  debounced.flush = function () {
    if (!timer) return lastResult;
    run(!isOnlyLeading && trailing);

    return lastResult;
  };

  debounced.pending = function () {
    return !!timer;
  };

  return debounced;
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run sjs run -- day-05/debounce/solution.ts
if (isMain(import.meta.url)) {
  const start = Date.now();
  const log = debounce(
    (msg: string) => console.log(`${Date.now() - start}ms`, msg),
    100,
    { leading: true },
  );
  log("a");
  setTimeout(() => log("b"), 50);
  // setTimeout(() => log("c"), 140);
  // setTimeout(() => log("d"), 300);
}
