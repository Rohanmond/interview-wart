import { isMain } from '../../lib/harness';

export interface Clock {
  now(): number;
  setTimeout(fn: () => void, ms: number): unknown;
  clearTimeout(handle: unknown): void;
}

export interface TimerScheduler {
  add(durationMs: number, onDone: () => void): number;
  cancel(id: number): boolean;
  pause(id: number): void;
  resume(id: number): void;
  remaining(id: number): number | undefined;
  readonly size: number;
}

// Read the globals at call time (not import time) so fake timers in tests work.
const realClock: Clock = {
  now: () => Date.now(),
  setTimeout: (fn, ms) => setTimeout(fn, ms),
  clearTimeout: (h) => clearTimeout(h as ReturnType<typeof setTimeout>),
};

/** Spec: README.md in this folder. ONE real timeout for every timer; a min-heap orders them. */
export function createTimerScheduler(clock: Clock = realClock): TimerScheduler {
  // TODO(Rohan): you can copy your MinHeap from tracks/01-dsa/structures/min-heap into this file.
  throw new Error('createTimerScheduler: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run hl run -- js/03-timer-scheduler/solution.ts
if (isMain(import.meta.url)) {
  const s = createTimerScheduler();
  const start = Date.now();
  const log = (name: string) => () => console.log(`${Date.now() - start}ms ${name}`);
  s.add(300, log('C (300)'));
  s.add(100, log('A (100)'));
  const b = s.add(200, log('B (200), paused for 200ms so fires ~400'));
  setTimeout(() => s.pause(b), 50);
  setTimeout(() => s.resume(b), 250);
  const t0 = performance.now();
  for (let i = 0; i < 100_000; i++) s.add(1000 + (i % 500), () => {});
  console.log(`added 100k timers in ${(performance.now() - t0).toFixed(0)}ms, size=${s.size}`);
}
