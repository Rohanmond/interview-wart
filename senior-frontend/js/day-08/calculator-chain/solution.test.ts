import { describe, expect, it } from 'vitest';
import { calc } from './solution';

describe('calc', () => {
  it("MakeMyTrip's example: calc().add(10).subtract(5).multiply(20).divide(2) is 50", () => {
    expect(calc().add(10).subtract(5).multiply(20).divide(2).getResult()).toBe(50);
  });
  it('starts from the initial value (default 0)', () => {
    expect(calc().getResult()).toBe(0);
    expect(calc(5).add(10).subtract(5).multiply(2).divide(2).getResult()).toBe(10);
  });
  it('is immutable: a shared partial is never changed', () => {
    const a = calc(1).add(1);
    const b = a.add(5);
    const c = a.multiply(10);
    expect(a.getResult()).toBe(2);
    expect(b.getResult()).toBe(7);
    expect(c.getResult()).toBe(20);
    expect(b).not.toBe(a);
  });
  it('divide(0) throws RangeError immediately', () => {
    expect(() => calc(1).divide(0)).toThrow(RangeError);
  });
  it('non-numbers throw TypeError', () => {
    expect(() => calc().add('1' as unknown as number)).toThrow(TypeError);
    expect(() => calc().multiply(NaN)).toThrow(TypeError);
    expect(() => calc().subtract(Infinity)).toThrow(TypeError);
  });
});
