import { isMain } from '../../lib/harness';

/** #14 Part A · curry — full spec in README.md. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function curry<R>(fn: (...args: any[]) => R): (...args: any[]) => any {
  // TODO(Rohan): implement.
  throw new Error('curry: not implemented yet');
}

/** #14 Part B · sum(1)(2)(3)() — full spec in README.md. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function sum(...args: number[]): any {
  // TODO(Rohan): implement.
  throw new Error('sum: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run js run -- day-02/14-curry/curry.ts
if (isMain(import.meta.url)) {
  const add3 = (a: number, b: number, c: number) => a + b + c;
  const c = curry(add3);
  console.log(c(1)(2)(3), c(1, 2)(3), c(1)(2, 3)); // 6 6 6
  console.log(sum(1)(2)(3)()); // 6
  console.log(sum(1, 2)(3, 4)()); // 10
}
