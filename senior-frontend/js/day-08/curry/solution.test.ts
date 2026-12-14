import { describe, expect, it } from 'vitest';
import { curry, sum } from './solution';

// The tests call the result loosely, the way interviewers write it.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const s = sum as any;

describe('sum (infinite currying)', () => {
  it('sum(1)(2)(3)() is 6', () => {
    expect(s(1)(2)(3)()).toBe(6);
  });
  it('accepts several numbers per call', () => {
    expect(s(1, 2)(3, 4)()).toBe(10);
  });
  it('sum() is 0', () => {
    expect(s()).toBe(0);
  });
  it('partials are reusable', () => {
    const add5 = s(5);
    expect(add5(1)()).toBe(6);
    expect(add5(2)()).toBe(7);
    expect(add5()).toBe(5);
  });
  it('handles a long chain', () => {
    let f = s(0);
    for (let i = 1; i <= 100; i++) f = f(i);
    expect(f()).toBe(5050);
  });
});

describe('curry', () => {
  const add3 = curry((a: number, b: number, c: number) => a + b + c);

  it('collects one argument at a time', () => {
    expect(add3(1)(2)(3)).toBe(6);
  });
  it('collects several at a time', () => {
    expect(add3(1, 2)(3)).toBe(6);
    expect(add3(1)(2, 3)).toBe(6);
    expect(add3(1, 2, 3)).toBe(6);
  });
  it('partials are reusable', () => {
    const plus10 = add3(4, 6);
    expect(plus10(1)).toBe(11);
    expect(plus10(2)).toBe(12);
  });
  it('calls fn as soon as it has enough args', () => {
    const seen: unknown[][] = [];
    const f = curry((a: number, b: number) => {
      seen.push([a, b]);
      return a * b;
    });
    expect(f(2, 3, 99)).toBe(6);
    expect(seen).toEqual([[2, 3]]);
  });
  it('keeps `this`', () => {
    const obj = {
      base: 100,
      add: curry(function (this: { base: number }, a: number, b: number) {
        return this.base + a + b;
      }),
    };
    expect(obj.add(1, 2)).toBe(103);
  });
  it('a function with zero params is called right away', () => {
    expect(curry(() => 'now')()).toBe('now');
  });
});
