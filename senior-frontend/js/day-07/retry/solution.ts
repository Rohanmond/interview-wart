import { isMain } from '../../lib/harness';

export interface RetryOptions {
  retries: number;
  delayMs?: number;
  factor?: number;
  shouldRetry?: (error: unknown, attempt: number) => boolean;
}

/** Spec: README.md in this folder. */
export function retry<T>(fn: (attempt: number) => Promise<T>, options: RetryOptions): Promise<T> {
  // TODO(Rohan)
  throw new Error('retry: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run sjs run -- day-07/retry/solution.ts
if (isMain(import.meta.url)) {
  const start = Date.now();
  retry(
    async (attempt) => {
      console.log(`${Date.now() - start}ms attempt ${attempt}`);
      if (attempt < 3) throw new Error('flaky');
      return 'ok';
    },
    { retries: 4, delayMs: 100 },
  ).then((v) => console.log('result', v)); // attempts at ~0, ~100, ~300ms
}
