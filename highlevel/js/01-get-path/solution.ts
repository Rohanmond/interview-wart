import { isMain } from '../../lib/harness';

export type Path = string | ReadonlyArray<string | number>;

/** Spec: README.md in this folder. */
export function get(obj: unknown, path: Path, defaultValue?: unknown): unknown {
  // TODO(Rohan)
  throw new Error('get: not implemented yet');
}

/** Spec: README.md in this folder. Mutates obj and returns it. */
export function set<T extends object>(obj: T, path: Path, value: unknown): T {
  // TODO(Rohan)
  throw new Error('set: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run hl run -- js/01-get-path/solution.ts
if (isMain(import.meta.url)) {
  const deal = { contact: { name: 'Priya', phones: [{ number: '9876543210' }] }, customFields: { budget: 0 } };
  console.log(get(deal, 'contact.phones[0].number')); // '9876543210'
  console.log(get(deal, 'contact.emails[0]', 'n/a')); // 'n/a'
  console.log(get(deal, 'customFields.budget', 100)); // 0 (not 100!)
  console.log(JSON.stringify(set({}, 'a.b[0].c', 1))); // {"a":{"b":[{"c":1}]}}
}
