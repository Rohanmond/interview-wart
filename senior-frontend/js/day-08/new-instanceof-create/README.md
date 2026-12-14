# `new`, `instanceof` and `Object.create` from scratch

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Atlassian, Flipkart, Cars24 (`this` and prototypes), Meesho | 20 min for all three | Constructors that return objects, `null` prototypes, primitives |

`call` / `apply` / `bind` are already in `tracks/02-js-react/day-03/16-call-apply-bind`. Redo them there today if they are not fresh.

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
