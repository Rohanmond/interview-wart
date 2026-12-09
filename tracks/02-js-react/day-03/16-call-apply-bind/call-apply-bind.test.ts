import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import './call-apply-bind';

/* eslint-disable @typescript-eslint/no-explicit-any */
function whoAmI(this: any, a?: unknown, b?: unknown) {
  return { self: this, args: [a, b] };
}

describe('#16 · myCall / myApply / myBind', () => {
  describe('myCall', () => {
    it('rule 1: sets this, passes args, returns the result', () => {
      const obj = { n: 1 };
      const out = whoAmI.myCall(obj, 'x', 'y');
      expect(out.self).toBe(obj);
      expect(out.args).toEqual(['x', 'y']);
    });

    it('rule 3: leaves no keys or symbols behind on thisArg', () => {
      const obj = { n: 1 };
      whoAmI.myCall(obj);
      expect(Object.keys(obj)).toEqual(['n']);
      expect(Object.getOwnPropertySymbols(obj)).toEqual([]);
    });

    it('rule 3: cleans up even when fn throws', () => {
      const obj = { n: 1 };
      const boom = function () {
        throw new Error('boom');
      };
      expect(() => boom.myCall(obj)).toThrow('boom');
      expect(Object.getOwnPropertySymbols(obj)).toEqual([]);
      expect(Object.keys(obj)).toEqual(['n']);
    });

    it('rule 3: does not clobber an existing property with a common name like "fn"', () => {
      const obj = { fn: 'keep me' };
      whoAmI.myCall(obj);
      expect(obj.fn).toBe('keep me');
    });

    it('rule 4: null/undefined thisArg -> globalThis', () => {
      expect(whoAmI.myCall(null).self).toBe(globalThis);
      expect(whoAmI.myCall(undefined).self).toBe(globalThis);
    });

    it('rule 5: primitive thisArg is boxed', () => {
      const upper = function (this: string) {
        return this.toUpperCase();
      };
      expect(upper.myCall('abc')).toBe('ABC');
      const fixed = function (this: number) {
        return this.toFixed(1);
      };
      expect(fixed.myCall(3)).toBe('3.0');
    });

    it('works on frozen objects (cannot add a property directly)', () => {
      const frozen = Object.freeze({ v: 7 });
      const getV = function (this: { v: number }) {
        return this.v;
      };
      // A Symbol on a frozen object cannot be added either. A robust polyfill wraps the object:
      // accept either the right answer or a TypeError, but never a wrong value.
      let result: unknown;
      try {
        result = getV.myCall(frozen);
      } catch (e) {
        result = e instanceof TypeError ? 'TypeError' : e;
      }
      expect([7, 'TypeError']).toContain(result);
    });
  });

  describe('myApply', () => {
    it('rule 2: array of args', () => {
      const obj = {};
      const out = whoAmI.myApply(obj, [1, 2]);
      expect(out.self).toBe(obj);
      expect(out.args).toEqual([1, 2]);
    });

    it('rule 2: null/undefined args -> no args', () => {
      expect(whoAmI.myApply({}, null).args).toEqual([undefined, undefined]);
      expect(whoAmI.myApply({}).args).toEqual([undefined, undefined]);
    });

    it('rule 2: array-like args', () => {
      const arrayLike = { 0: 'a', 1: 'b', length: 2 };
      expect(whoAmI.myApply({}, arrayLike).args).toEqual(['a', 'b']);
    });

    it('Math.max via myApply', () => {
      expect(Math.max.myApply(null, [3, 9, 2])).toBe(9);
    });
  });

  describe('myBind', () => {
    it('rule 6: binds this and partially applies args', () => {
      const obj = { n: 1 };
      const bound = whoAmI.myBind(obj, 'first');
      const out = bound('second');
      expect(out.self).toBe(obj);
      expect(out.args).toEqual(['first', 'second']);
    });

    it('rule 6: the bound function can be called many times', () => {
      const add = function (this: { base: number }, x: number) {
        return this.base + x;
      };
      const add10 = add.myBind({ base: 10 });
      expect(add10(1)).toBe(11);
      expect(add10(5)).toBe(15);
    });

    it('rule 7: cannot be re-bound', () => {
      const a = { id: 'a' };
      const b = { id: 'b' };
      expect(whoAmI.myBind(a).myBind(b)().self).toBe(a);
    });

    it('rule 7: myCall on a bound function keeps the bound this', () => {
      const a = { id: 'a' };
      expect(whoAmI.myBind(a).myCall({ id: 'other' }).self).toBe(a);
    });

    it('rule 8: `new` ignores the bound this and keeps bound args', () => {
      function Car(this: any, brand: string, model: string) {
        this.brand = brand;
        this.model = model;
      }
      Car.prototype.label = function () {
        return `${this.brand} ${this.model}`;
      };
      const ignored = { brand: 'WRONG' };
      const BoundBajaj = (Car as any).myBind(ignored, 'Bajaj');
      const pulsar = new BoundBajaj('Pulsar');
      expect(pulsar.brand).toBe('Bajaj');
      expect(pulsar.model).toBe('Pulsar');
      expect(pulsar).toBeInstanceOf(Car);
      expect(pulsar.label()).toBe('Bajaj Pulsar');
      expect(ignored.brand).toBe('WRONG');
    });
  });

  describe('rules', () => {
    it('the file does not use the built-in .call / .apply / .bind', () => {
      const src = readFileSync(fileURLToPath(new URL('./call-apply-bind.ts', import.meta.url)), 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/.*$/gm, '');
      expect(/\.(call|apply|bind)\s*\(/.test(src)).toBe(false);
      expect(/Reflect\.apply/.test(src)).toBe(false);
    });
  });
});
