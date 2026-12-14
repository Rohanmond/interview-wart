import { isMain } from '../../lib/harness';

export type Sum = (...nums: number[]) => Sum | number;

/** Spec: README.md in this folder. */
export function sum(...nums: number[]): Sum | number {
  // TODO(Rohan)
  throw new Error('sum: not implemented yet');
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function curry(fn: (...args: any[]) => any): (...args: any[]) => any {
  // TODO(Rohan)
  throw new Error('curry: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run sjs run -- day-08/curry/solution.ts
if (isMain(import.meta.url)) {
  console.log((((sum(1) as Sum)(2) as Sum)(3) as Sum)()); // 6
  const add3 = curry((a: number, b: number, c: number) => a + b + c);
  console.log(add3(1)(2)(3), add3(1, 2)(3), add3(1)(2, 3)); // 6 6 6
}
