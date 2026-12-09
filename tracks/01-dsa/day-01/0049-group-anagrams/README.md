# 49 · Group Anagrams

| Level | Pattern | Time box | Sprint day | Reported at |
| --- | --- | --- | --- | --- |
| Medium | Hash map with a canonical key | 25 min | Day 1 · Thu 10 Dec | NeetCode core |

## Problem

You are given an array of strings `strs`. Group the strings that are **anagrams** of each other and return the groups.

Two strings are anagrams when they contain exactly the same letters with the same counts, in any order. `"eat"`, `"tea"` and `"ate"` are anagrams. `"tan"` and `"nat"` are anagrams. `"bat"` has no partner.

- Return every group, including groups of size 1.
- The order of the groups does not matter, and the order of strings inside a group does not matter.
- If the input holds the same string twice (`["a", "a"]`), both copies go in the same group.

## Examples

| Input `strs` | One valid output |
| --- | --- |
| `["eat","tea","tan","ate","nat","bat"]` | `[["bat"],["nat","tan"],["ate","eat","tea"]]` |
| `[""]` | `[[""]]` |
| `["a"]` | `[["a"]]` |
| `["ab","ba","abc","cab","bca","xyz"]` | `[["ab","ba"],["abc","cab","bca"],["xyz"]]` |

## Constraints

- `1 <= strs.length <= 10_000`
- `0 <= strs[i].length <= 100`
- `strs[i]` contains only lowercase English letters `a`–`z`.
- The performance test uses 10,000 strings of length 100. Comparing every pair (O(n²·k)) fails it.

## Function signature

```ts
export function groupAnagrams(strs: string[]): string[][]
```

## Say this out loud before coding

1. What key makes all anagrams look identical? Give two options and the cost of building each key for a string of length k.
2. Which key is faster when k is large, and why?
3. Overall time and space complexity for n strings of length k.

## Run it

```bash
npm run dsa run -- day-01/0049-group-anagrams/solution.ts
npm run dsa test -- 0049-group-anagrams
```

## Follow-ups interviewers ask

1. The strings can contain any Unicode characters, not just `a`–`z`. Which key still works?
2. Return only the groups with more than one string, largest group first.
3. Do it as a stream: words arrive one at a time and you must report a word's group as it arrives.

## Done when

- [ ] All tests pass, including the 10,000 × 100 performance test.
- [ ] You can say why the 26-count key is O(k) and the sorted key is O(k log k).
