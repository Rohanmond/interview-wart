# `get(obj, path)` and `set(obj, path, value)`

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| HighLevel SDE-3, screen-share JS round (Glassdoor): a "JSON parser function" that reads a value out of a given object by a given path | 15 min for `get`, +10 for `set` | `null` vs missing, `0`/`''`/`false` values, creating arrays vs objects in `set` |

## In plain words

You get a deeply nested object and a **path string** that says where to look. Return what's there, or a default if nothing is there.

```
const deal = { contact: { phones: [ { number: '98…' } ] } };

get(deal, 'contact.phones[0].number')   → '98…'
get(deal, 'contact.emails[0]', 'n/a')   → 'n/a'     (emails doesn't exist)
get(deal, ['contact', 'phones', 0])     → { number: '98…' }   (array form works too)
```

This is the same thing a **schema-driven UI** does (the Opportunities JD: "render customer-defined custom fields"). A field definition says `path: 'customFields.budget'`, and the renderer reads and writes it with `get` and `set`.

`set` is the mirror: walk the path and **create** whatever is missing on the way.

```
set({}, 'a.b[0].c', 1)  → { a: { b: [ { c: 1 } ] } }
                                   ↑ an array, because the next key (0) is an index
```

## How to approach it

1. **Turn the path into keys first.** `'a.b[0].c'` → `['a', 'b', '0', 'c']`. A small regex is enough: replace `[x]` with `.x`, then split on `.`, then drop empty strings. If the path is already an array, use it.
2. **`get`:** walk the keys with a loop. Before each step, if the current value is `null` or `undefined`, stop and return the default. At the end, return the default **only if the value is `undefined`**.
3. **`set`:** walk all keys except the last. At each step, if the next container is missing (or isn't an object), create one: `[]` if the *following* key looks like an index (`/^\d+$/`), else `{}`. Then assign the last key.

## Contract

```ts
type Path = string | ReadonlyArray<string | number>;
get(obj, path, defaultValue?) → unknown
set(obj, path, value) → obj        // mutates obj and returns the same object
```

## Rules

1. `get` supports dots, brackets (`a[0][1]`) and array paths.
2. `get` returns `defaultValue` when the path doesn't resolve, including when it hits `null`/`undefined` midway. It never throws.
3. A resolved value of `null`, `0`, `''` or `false` is returned as is, **not** replaced by the default.
4. `get` never mutates the input.
5. `set` creates missing objects, and creates **arrays** when the next key is a whole number.
6. `set` overwrites existing values and returns the same object it was given.
7. Stretch: quoted keys inside brackets, `get(obj, '["x.y"].z')`, so keys containing dots still work.

## Run it

```bash
npm run hl watch -- get-path
npm run hl run -- js/01-get-path/solution.ts     # playground
```

## Follow-ups

1. What does lodash do for `get(obj, 'a.0')` vs `get(obj, 'a[0]')`? (Same; both become the key `'0'`.)
2. Why is `obj?.a?.b` not enough here? (The path is **data** that arrives at runtime, such as a custom-field config from the API.)
3. How would you make `set` immutable, for a Pinia store or React state? (Copy each container along the path: `{ ...obj }` / `[...arr]`; leave siblings shared.)
