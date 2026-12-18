# Flatten an array, flatten an object, unflatten it back

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| HighLevel Senior SE: "flattening the array using recursion", plus browser/frontend theory after (Glassdoor). Flatten-object is a common follow-up. | 10 min array, 15 min object, +10 unflatten | Depth limit, no built-in `.flat()`, a **non-recursive** version for very deep input, keeping empty `{}`/`[]` |

## In plain words

**Part 1, arrays.** Take nested arrays and pull everything up to one level. An optional `depth` says how many levels to open.

```
flattenArray([1, [2, [3, [4]]]])       → [1, 2, 3, 4]
flattenArray([1, [2, [3, [4]]]], 1)    → [1, 2, [3, [4]]]     (only one level opened)
```

**Part 2, objects.** Turn a nested object into one flat object whose keys are **paths**. This is how you'd send a form diff, or index custom fields. The path format is the same as `get()` in exercise 01.

```
{ contact: { name: 'Priya', tags: ['vip', 'new'] }, value: 0 }
            ↓ flattenObject
{ 'contact.name': 'Priya', 'contact.tags[0]': 'vip', 'contact.tags[1]': 'new', value: 0 }
```

**Part 3, unflatten.** The reverse. Tip: your `set()` from exercise 01 does most of the work.

## How to approach it

1. **Array:** loop over items. If an item is an array **and** `depth > 0`, recurse with `depth - 1` and push every result. Otherwise push the item.
2. **Object:** a helper `walk(value, path)`. If `value` is a plain object or array with entries, call `walk` on each child with the longer path (`path.key` for objects, `path[i]` for arrays). Otherwise it's a leaf: `out[path] = value`.
3. **Empty containers** (`{}`, `[]`) are leaves. Keep them, or unflatten can't rebuild them.
4. **Stretch, no recursion:** use your own stack (an array of `[array, index]` frames) instead of the call stack. Deep input such as 20,000 levels crashes a recursive version with "Maximum call stack size exceeded".

## Contract

```ts
flattenArray(input: readonly unknown[], depth = Infinity) → unknown[]
flattenObject(obj: Record<string, unknown>) → Record<string, unknown>
unflatten(flat: Record<string, unknown>) → Record<string, unknown>
```

## Rules

1. Don't use `Array.prototype.flat` or `flatMap`. A test scans your source for them.
2. `flattenArray` never mutates its input. `depth = 0` returns a shallow copy.
3. `flattenObject` keys: `a.b` for object keys, `a[0]` for array indexes, nested as deep as needed.
4. Leaves keep their value as is, including `null`, `0`, `''`, `false`, `Date` objects, and empty `{}` / `[]`.
5. `unflatten(flattenObject(x))` deep-equals `x`. Arrays come back as arrays.
6. Stretch: `flattenArray` handles 20,000 levels of nesting.

## Run it

```bash
npm run hl watch -- flatten
```

## Follow-ups

1. What's the time complexity? (O(total number of items, including nested arrays).)
2. Why do you need `Array.isArray` and not `typeof x === 'object'`? (Arrays, `null` and `Date` are all `'object'`.)
3. Where would a frontend use `flattenObject`? (Form dirty-tracking and diffs, building query strings, error maps keyed by field path.)
