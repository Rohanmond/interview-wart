import { isMain } from '../../lib/harness';

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Function {
    myCall(thisArg: unknown, ...args: unknown[]): any;
    myApply(thisArg: unknown, args?: ArrayLike<unknown> | null): any;
    myBind(thisArg: unknown, ...boundArgs: unknown[]): (...args: unknown[]) => any;
  }
}

/** #16 · full spec in README.md. Do not use the built-in versions of these three methods anywhere in this file. */
Function.prototype.myCall = function (thisArg: unknown, ...args: unknown[]) {
  // TODO(Rohan): implement (Symbol key on the boxed thisArg, then clean up).
  throw new Error('myCall: not implemented yet');
};

Function.prototype.myApply = function (thisArg: unknown, args?: ArrayLike<unknown> | null) {
  // TODO(Rohan): implement (you may reuse myCall).
  throw new Error('myApply: not implemented yet');
};

Function.prototype.myBind = function (thisArg: unknown, ...boundArgs: unknown[]) {
  // TODO(Rohan): implement, including `new` on the bound function.
  throw new Error('myBind: not implemented yet');
};

export {};

// ───────────────────────────── Playground ─────────────────────────────
// npm run js run -- day-03/16-call-apply-bind/call-apply-bind.ts
if (isMain(import.meta.url)) {
  function greet(this: { name: string }, greeting: string, punct: string) {
    return `${greeting}, ${this.name}${punct}`;
  }
  const rohan = { name: 'Rohan' };
  console.log(greet.myCall(rohan, 'Hi', '!'));
  console.log(greet.myApply(rohan, ['Hello', '.']));
  const hey = greet.myBind(rohan, 'Hey');
  console.log(hey('?'));
  console.log('keys left on rohan:', Object.keys(rohan), Object.getOwnPropertySymbols(rohan));
}
