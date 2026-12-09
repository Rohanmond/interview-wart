import { describe, expect, it, vi } from 'vitest';
import { curry, sum } from './curry';

const add3 = (a: number, b: number, c: number) => a + b + c;

describe('#14 · curry', () => {
  it('A1: every grouping gives the same result', () => {
    const c = curry(add3);
    expect(c(1)(2)(3)).toBe(6);
    expect(c(1, 2)(3)).toBe(6);
    expect(c(1)(2, 3)).toBe(6);
    expect(c(1, 2, 3)).toBe(6);
  });

  it('A2: calls fn as soon as fn.length arguments are collected', () => {
    const fn = vi.fn((a: number, b: number) => a * b);
    const c = curry(fn);
    const partial = c(4);
    expect(fn).not.toHaveBeenCalled();
    expect(partial(5)).toBe(20);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('A3: extra arguments are passed through', () => {
    const fn = vi.fn((a: number, b: number) => a + b);
    curry(fn)(1, 2, 3, 4);
    expect(fn).toHaveBeenCalledWith(1, 2, 3, 4);
  });

  it('A4: partials are independent and reusable', () => {
    const c = curry(add3);
    const add1 = c(1);
    expect(add1(2)(3)).toBe(6);
    expect(add1(10)(20)).toBe(31);
    const add1and2 = add1(2);
    expect(add1and2(100)).toBe(103);
    expect(add1and2(200)).toBe(203);
  });

  it('A5: calling with no arguments keeps waiting', () => {
    const c = curry(add3);
    expect(typeof c()).toBe('function');
    expect(c()(1)()(2)(3)).toBe(6);
  });

  it('A6: arity 0 is called right away', () => {
    const fn = vi.fn(() => 'done');
    expect(curry(fn)()).toBe('done');
  });

  it('works with different arities', () => {
    const join4 = (a: string, b: string, c: string, d: string) => a + b + c + d;
    expect(curry(join4)('r')('o', 'h')('an')).toBe('rohan');
  });
});

describe('#14 · sum(1)(2)(3)()', () => {
  it('B1: sum(1)(2)(3)() -> 6', () => expect(sum(1)(2)(3)()).toBe(6));
  it('B2: several args per call', () => expect(sum(1, 2)(3, 4)()).toBe(10));
  it('B3: sum() -> 0', () => expect(sum()).toBe(0));
  it('B4: partials are independent', () => {
    const s = sum(5);
    expect(s(1)()).toBe(6);
    expect(s(2)()).toBe(7);
    expect(s(2)(3)()).toBe(10);
  });
  it('handles long chains', () => {
    let chain = sum(0);
    for (let i = 1; i <= 100; i++) chain = chain(i);
    expect(chain()).toBe(5050);
  });
});
