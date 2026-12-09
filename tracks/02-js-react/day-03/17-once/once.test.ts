import { describe, expect, it, vi } from 'vitest';
import { once } from './once';

describe('#17 · once', () => {
  it('rule 1: first call runs fn with args and returns its result', () => {
    const fn = vi.fn((a: number, b: number) => a + b);
    const o = once(fn);
    expect(o(2, 3)).toBe(5);
    expect(fn).toHaveBeenCalledWith(2, 3);
  });

  it('rule 2: later calls return the first result and never call fn again', () => {
    const fn = vi.fn((x: number) => x * 10);
    const o = once(fn);
    o(1);
    expect(o(99)).toBe(10);
    expect(o(-5)).toBe(10);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('rule 3: an undefined first result is still remembered', () => {
    const fn = vi.fn(() => undefined);
    const o = once(fn);
    o();
    o();
    o();
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('rule 3: falsy results (0, "", false, null) are remembered', () => {
    for (const value of [0, '', false, null]) {
      const fn = vi.fn(() => value);
      const o = once(fn);
      o();
      expect(o()).toBe(value);
      expect(fn).toHaveBeenCalledTimes(1);
    }
  });

  it('rule 1: keeps `this`', () => {
    const counter = {
      label: 'c1',
      start: once(function (this: { label: string }) {
        return `${this.label} started`;
      }),
    };
    expect(counter.start()).toBe('c1 started');
  });

  it('rule 4: a throwing first call is retried next time', () => {
    let attempt = 0;
    const fn = vi.fn(() => {
      attempt++;
      if (attempt === 1) throw new Error('network down');
      return 'ok';
    });
    const o = once(fn);
    expect(() => o()).toThrow('network down');
    expect(o()).toBe('ok');
    expect(o()).toBe('ok');
    expect(fn).toHaveBeenCalledTimes(2);
  });
});
