import { isMain } from '../../lib/harness';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyFn = (...args: any[]) => any;

/** Spec: README.md in this folder. */
export function myNew(Ctor: AnyFn, ...args: unknown[]): unknown {
  // TODO(Rohan)
  throw new Error('myNew: not implemented yet');
}

export function myInstanceOf(value: unknown, Ctor: unknown): boolean {
  // TODO(Rohan)
  throw new Error('myInstanceOf: not implemented yet');
}

export function objectCreate(proto: object | null, props?: PropertyDescriptorMap): object {
  // TODO(Rohan)
  throw new Error('objectCreate: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run sjs run -- day-08/new-instanceof-create/solution.ts
if (isMain(import.meta.url)) {
  function Person(this: { name: string }, name: string) {
    this.name = name;
  }
  Person.prototype.hi = function (this: { name: string }) {
    return `hi ${this.name}`;
  };
  const p = myNew(Person, 'Rohan') as { hi(): string };
  console.log(p.hi(), myInstanceOf(p, Person), myInstanceOf(p, Array)); // hi Rohan true false
}
