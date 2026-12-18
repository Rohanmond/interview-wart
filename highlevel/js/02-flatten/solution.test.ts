import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { flattenArray, flattenObject, unflatten } from './solution';

describe('flattenArray', () => {
  it('flattens every level by default', () => {
    expect(flattenArray([1, [2, [3, [4, [5]]]], 6])).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('respects depth', () => {
    expect(flattenArray([1, [2, [3, [4]]]], 1)).toEqual([1, 2, [3, [4]]]);
    expect(flattenArray([1, [2, [3, [4]]]], 2)).toEqual([1, 2, 3, [4]]);
  });

  it('depth 0 returns a shallow copy', () => {
    const input = [1, [2]];
    const out = flattenArray(input, 0);
    expect(out).toEqual([1, [2]]);
    expect(out).not.toBe(input);
  });

  it('keeps non-array values as they are (objects, null, empty arrays vanish)', () => {
    const o = { a: 1 };
    expect(flattenArray([o, null, [], [[undefined]], 'ab'])).toEqual([o, null, undefined, 'ab']);
  });

  it('does not mutate the input', () => {
    const input = [1, [2, [3]]];
    flattenArray(input);
    expect(input).toEqual([1, [2, [3]]]);
  });

  it('does not use the built-in .flat or .flatMap', () => {
    const src = readFileSync(new URL('./solution.ts', import.meta.url), 'utf8').replace(/\/\/.*|\/\*[\s\S]*?\*\//g, '');
    expect(src).not.toMatch(/\.flat(Map)?\s*\(/);
  });
});

describe('flattenObject', () => {
  it('uses dot paths for objects and [i] for arrays', () => {
    expect(flattenObject({ contact: { name: 'Priya', tags: ['vip', 'new'] }, value: 0 })).toEqual({
      'contact.name': 'Priya',
      'contact.tags[0]': 'vip',
      'contact.tags[1]': 'new',
      value: 0,
    });
  });

  it('handles arrays of objects and nested arrays', () => {
    expect(flattenObject({ rows: [{ id: 1 }, [2, 3]] })).toEqual({ 'rows[0].id': 1, 'rows[1][0]': 2, 'rows[1][1]': 3 });
  });

  it('keeps falsy leaves, dates and empty containers', () => {
    const d = new Date(0);
    expect(flattenObject({ a: null, b: false, c: '', d, e: {}, f: [] })).toEqual({ a: null, b: false, c: '', d, e: {}, f: [] });
  });
});

describe('unflatten', () => {
  it('rebuilds objects and arrays', () => {
    expect(unflatten({ 'contact.name': 'Priya', 'contact.tags[0]': 'vip', 'contact.tags[1]': 'new', value: 0 })).toEqual({
      contact: { name: 'Priya', tags: ['vip', 'new'] },
      value: 0,
    });
  });

  it('round-trips', () => {
    const x = { a: { b: [{ c: 1 }, [2, { d: null }]], e: {}, f: [] }, g: 'x' };
    const back = unflatten(flattenObject(x));
    expect(back).toEqual(x);
    expect(Array.isArray((back as any).a.b)).toBe(true);
  });
});

describe('stretch: no recursion', () => {
  it('flattens 20,000 levels of nesting without blowing the stack', () => {
    let deep: unknown[] = [0];
    for (let i = 1; i < 20_000; i++) deep = [deep, i];
    const out = flattenArray(deep);
    expect(out).toHaveLength(20_000);
    expect(out[0]).toBe(0);
    expect(out[19_999]).toBe(19_999);
  });
});
