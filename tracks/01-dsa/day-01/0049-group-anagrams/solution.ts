import { isMain } from '../../lib/harness';

/**
 * LeetCode 49 · Group Anagrams — full problem statement in README.md.
 *
 * Return the input strings grouped so each group holds mutual anagrams.
 */
export function groupAnagrams(strs: string[]): string[][] {
  // TODO(Rohan): write your solution here.
  throw new Error('groupAnagrams: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run dsa run -- day-01/0049-group-anagrams/solution.ts
if (isMain(import.meta.url)) {
  console.log(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']));
  console.log(groupAnagrams(['']));
  console.log(groupAnagrams(['a']));
}
