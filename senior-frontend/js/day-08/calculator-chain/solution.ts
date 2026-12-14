import { isMain } from '../../lib/harness';

export interface Calculator {
  add(n: number): Calculator;
  subtract(n: number): Calculator;
  multiply(n: number): Calculator;
  divide(n: number): Calculator;
  getResult(): number;
}

/** Spec: README.md in this folder. */
export function calc(initial = 0): Calculator {
  // TODO(Rohan)
  throw new Error('calc: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run sjs run -- day-08/calculator-chain/solution.ts
if (isMain(import.meta.url)) {
  console.log(calc().add(10).subtract(5).multiply(20).divide(2).getResult()); // 50
}
