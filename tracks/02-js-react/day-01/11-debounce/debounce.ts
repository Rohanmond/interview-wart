import { isMain, sleep } from '../../lib/harness';

export interface DebounceOptions {
  /** Call at the start of a burst. Default false. */
  leading?: boolean;
  /** Call at the end of a burst. Default true. */
  trailing?: boolean;
}

export interface Debounced<A extends unknown[]> {
  (...args: A): void;
  cancel(): void;
  flush(): void;
  pending(): boolean;
}

/** #11 · debounce — full spec and the exact rules in README.md. */
export function debounce<A extends unknown[]>(
  fn: (...args: A) => unknown,
  wait: number,
  options: DebounceOptions = {},
): Debounced<A> {
  // TODO(Rohan): implement. Keep `this` and the latest arguments.
  throw new Error('debounce: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run js run -- day-01/11-debounce/debounce.ts
if (isMain(import.meta.url)) {
  const start = Date.now();
  const log = (label: string) => console.log(`${Date.now() - start}ms -> ${label}`);
  const search = debounce((q: string) => log(`search("${q}")`), 300);

  search('r');
  await sleep(100);
  search('re');
  await sleep(100);
  search('rea'); // only this one should log, ~500ms after start
  await sleep(600);
  console.log('pending after it fired?', search.pending()); // false
}
