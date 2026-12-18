import { isMain } from '../../lib/harness';

/** Spec: README.md in this folder. No .flat() / .flatMap(). */
export function flattenArray(input: readonly unknown[], depth = Infinity): unknown[] {
  // TODO(Rohan)
  throw new Error('flattenArray: not implemented yet');
}

/** { a: { b: [1] } } → { 'a.b[0]': 1 } */
export function flattenObject(obj: Record<string, unknown>): Record<string, unknown> {
  // TODO(Rohan)
  throw new Error('flattenObject: not implemented yet');
}

/** The reverse of flattenObject. Tip: reuse set() from ../01-get-path/solution. */
export function unflatten(flat: Record<string, unknown>): Record<string, unknown> {
  // TODO(Rohan)
  throw new Error('unflatten: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run hl run -- js/02-flatten/solution.ts
if (isMain(import.meta.url)) {
  console.log(flattenArray([1, [2, [3, [4]]]])); // [1, 2, 3, 4]
  console.log(flattenArray([1, [2, [3, [4]]]], 1)); // [1, 2, [3, [4]]]
  const flat = flattenObject({ contact: { name: 'Priya', tags: ['vip', 'new'] }, value: 0 });
  console.log(flat); // { 'contact.name': 'Priya', 'contact.tags[0]': 'vip', 'contact.tags[1]': 'new', value: 0 }
  console.log(JSON.stringify(unflatten(flat)));
}
