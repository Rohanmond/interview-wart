import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { myInstanceOf, myNew, objectCreate } from './solution';

function Person(this: { name: string }, name: string) {
  this.name = name;
}
Person.prototype.greet = function (this: { name: string }) {
  return `hi ${this.name}`;
};

describe('myNew', () => {
  it('rule: no new/instanceof/Reflect.construct/Object.create in the solution', () => {
    const src = readFileSync(new URL('./solution.ts', import.meta.url), 'utf8')
      .split('// ───')[0]
      .replace(/\/\/.*$/gm, '')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/throw new Error/g, '')
      .replace(/new TypeError/g, '');
    expect(src).not.toMatch(/\bnew\s+[A-Za-z_]|\binstanceof\b|Reflect\.construct|Object\.create\b/);
  });

  it('creates an object linked to Ctor.prototype with fields set', () => {
    const p = myNew(Person, 'Rohan') as { name: string; greet(): string };
    expect(p.name).toBe('Rohan');
    expect(p.greet()).toBe('hi Rohan');
    expect(Object.getPrototypeOf(p)).toBe(Person.prototype);
  });

  it('returns the object a constructor returns explicitly', () => {
    const custom = { custom: true };
    function Weird() {
      return custom;
    }
    expect(myNew(Weird)).toBe(custom);
  });

  it('ignores a primitive return value', () => {
    function Prim(this: { x: number }) {
      this.x = 1;
      return 42;
    }
    expect(myNew(Prim)).toEqual({ x: 1 });
  });

  it('returns a function a constructor returns', () => {
    const f = () => 'f';
    function Factory() {
      return f;
    }
    expect(myNew(Factory)).toBe(f);
  });
});

describe('myInstanceOf', () => {
  class Animal {}
  class Dog extends Animal {}

  it('walks the whole prototype chain', () => {
    const d = new Dog();
    expect(myInstanceOf(d, Dog)).toBe(true);
    expect(myInstanceOf(d, Animal)).toBe(true);
    expect(myInstanceOf(d, Object)).toBe(true);
    expect(myInstanceOf(d, Array)).toBe(false);
  });

  it('primitives are never instances', () => {
    expect(myInstanceOf(1, Number)).toBe(false);
    expect(myInstanceOf('s', String)).toBe(false);
    expect(myInstanceOf(null, Object)).toBe(false);
    expect(myInstanceOf(undefined, Object)).toBe(false);
  });

  it('works for functions and arrays', () => {
    expect(myInstanceOf(() => 1, Function)).toBe(true);
    expect(myInstanceOf([], Array)).toBe(true);
  });

  it('objects with a null prototype are not instances of Object', () => {
    expect(myInstanceOf(Object.create(null), Object)).toBe(false);
  });

  it('throws TypeError when the right side is not callable', () => {
    expect(() => myInstanceOf({}, {})).toThrow(TypeError);
  });
});

describe('objectCreate', () => {
  it('links the prototype', () => {
    const proto = { hello: () => 'hello' };
    const o = objectCreate(proto) as { hello(): string };
    expect(Object.getPrototypeOf(o)).toBe(proto);
    expect(o.hello()).toBe('hello');
    expect(Object.keys(o)).toEqual([]);
  });

  it('supports a null prototype', () => {
    const o = objectCreate(null);
    expect(Object.getPrototypeOf(o)).toBeNull();
    expect('toString' in o).toBe(false);
  });

  it('applies property descriptors', () => {
    const o = objectCreate({}, { id: { value: 7, enumerable: true }, secret: { value: 's' } }) as {
      id: number;
      secret: string;
    };
    expect(o.id).toBe(7);
    expect(o.secret).toBe('s');
    expect(Object.keys(o)).toEqual(['id']);
  });

  it('throws TypeError for a primitive prototype', () => {
    expect(() => objectCreate(5 as unknown as object)).toThrow(TypeError);
  });
});
