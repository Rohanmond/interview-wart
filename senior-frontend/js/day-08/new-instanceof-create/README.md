# `new`, `instanceof` and `Object.create` from scratch

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Atlassian, Flipkart, Cars24 (`this` and prototypes), Meesho | 20 min for all three | Constructors that return objects, `null` prototypes, primitives |

`call` / `apply` / `bind` are already in `tracks/02-js-react/day-03/16-call-apply-bind`. Redo them there today if they are not fresh.

## In plain words

Three pieces of JavaScript's object model, each rebuilt by hand:

**`new Ctor(args)` does 4 things:**
1. creates an empty object;
2. links it to `Ctor.prototype` (so methods defined there work on it);
3. calls `Ctor` with `this` = that object;
4. returns the object, **unless** `Ctor` itself returned an object or a function; then it returns that instead.

**`x instanceof Ctor`** walks up `x`'s prototype chain asking "is this `Ctor.prototype`?":

```
dog ──▶ Dog.prototype ──▶ Animal.prototype ──▶ Object.prototype ──▶ null
dog instanceof Animal → true (found on the way up)    dog instanceof Array → false (reached null)
```

**`Object.create(proto)`** makes an empty object whose prototype is `proto` (which can be `null`, for a "pure dictionary" with no inherited keys).

## How to approach it

1. `myNew`: create `{}`, set its prototype with `Object.setPrototypeOf`, call `Ctor.apply(obj, args)`, then check the return value's type.
2. `myInstanceOf`: guard first (primitives → `false`; a non-function `Ctor` → `TypeError`), then loop `p = Object.getPrototypeOf(p)` until you find `Ctor.prototype` or hit `null`.
3. `objectCreate`: validate `proto`, then create, link, and `Object.defineProperties` if `props` was given.

## Contract

```ts
myNew(Ctor, ...args)        // what `new Ctor(...args)` does
myInstanceOf(value, Ctor)   // what `value instanceof Ctor` does (ignore Symbol.hasInstance)
objectCreate(proto, props?) // what Object.create(proto, props) does
```

## Rules

1. `myNew`: make an object whose prototype is `Ctor.prototype`, call `Ctor` with that object as `this`. If `Ctor` returns an **object or function**, return that instead; otherwise return the new object.
2. `myInstanceOf`: walk the prototype chain of `value` (with `Object.getPrototypeOf`) looking for `Ctor.prototype`. Primitives give `false`. If `Ctor` is not a function, throw a `TypeError`.
3. `objectCreate`: `proto` must be an object or `null`, otherwise throw `TypeError`. `props` works like the second argument of `Object.defineProperties`.
4. Do not use `new Ctor`, `instanceof`, `Reflect.construct` or `Object.create` (a test checks). `Object.setPrototypeOf` and `Object.getPrototypeOf` are allowed.

## Run it

```bash
npm run sjs watch -- new-instanceof-create
```

## Follow-ups

1. What do `class` constructors do differently if you call them without `new`? Can `myNew` handle a `class`? (No: class constructors throw without `new`. Say why.)
2. Why is `Object.create(null)` useful for dictionaries?
3. Draw the prototype chain for `class Dog extends Animal {}` and `new Dog()`.
