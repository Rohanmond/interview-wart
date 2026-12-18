import { describe, expect, it } from 'vitest';
import { get, set } from './solution';

const deal = {
  name: 'Website redesign',
  contact: { name: 'Priya', phones: [{ number: '98' }, { number: '97' }] },
  matrix: [[1, 2], [3, 4]],
  customFields: { budget: 0, notes: '', nda: false, owner: null },
};

describe('get', () => {
  it('reads dotted paths', () => {
    expect(get(deal, 'contact.name')).toBe('Priya');
  });

  it('reads brackets, including nested ones', () => {
    expect(get(deal, 'contact.phones[1].number')).toBe('97');
    expect(get(deal, 'matrix[1][0]')).toBe(3);
  });

  it('accepts an array path', () => {
    expect(get(deal, ['contact', 'phones', 0, 'number'])).toBe('98');
  });

  it('returns undefined, or the default, for a missing path', () => {
    expect(get(deal, 'contact.email')).toBeUndefined();
    expect(get(deal, 'contact.email', 'n/a')).toBe('n/a');
    expect(get(deal, 'contact.phones[5].number', 'n/a')).toBe('n/a');
  });

  it('does not throw when it hits null or undefined midway', () => {
    expect(get(deal, 'customFields.owner.name', 'none')).toBe('none');
    expect(get(undefined, 'a.b', 'none')).toBe('none');
    expect(get(null, 'a', 'none')).toBe('none');
  });

  it('keeps falsy values that exist (0, "", false, null)', () => {
    expect(get(deal, 'customFields.budget', 100)).toBe(0);
    expect(get(deal, 'customFields.notes', 'x')).toBe('');
    expect(get(deal, 'customFields.nda', true)).toBe(false);
    expect(get(deal, 'customFields.owner', 'x')).toBeNull();
  });

  it('does not mutate the input', () => {
    const before = JSON.stringify(deal);
    get(deal, 'contact.phones[9].x', 1);
    expect(JSON.stringify(deal)).toBe(before);
  });
});

describe('set', () => {
  it('creates nested objects', () => {
    expect(set({}, 'a.b.c', 1)).toEqual({ a: { b: { c: 1 } } });
  });

  it('creates arrays when the next key is an index', () => {
    const out = set({}, 'a.b[0].c', 1) as any;
    expect(Array.isArray(out.a.b)).toBe(true);
    expect(out).toEqual({ a: { b: [{ c: 1 }] } });
  });

  it('accepts an array path', () => {
    expect(set({}, ['x', 0], 'y')).toEqual({ x: ['y'] });
  });

  it('overwrites and keeps siblings', () => {
    const obj = { a: { b: 1, keep: true } };
    set(obj, 'a.b', 2);
    expect(obj).toEqual({ a: { b: 2, keep: true } });
  });

  it('replaces a primitive in the way with a container', () => {
    expect(set({ a: 5 }, 'a.b', 1)).toEqual({ a: { b: 1 } });
  });

  it('returns the same object it was given', () => {
    const obj = {};
    expect(set(obj, 'a', 1)).toBe(obj);
  });

  it('round-trips with get', () => {
    const obj = {};
    set(obj, 'customFields.services[2]', 'SMS');
    expect(get(obj, 'customFields.services[2]')).toBe('SMS');
  });
});

describe('stretch: quoted keys', () => {
  it('reads keys that contain dots', () => {
    expect(get({ 'x.y': { z: 1 } }, '["x.y"].z')).toBe(1);
    expect(get({ 'x.y': { z: 1 } }, "['x.y'].z")).toBe(1);
  });
});
