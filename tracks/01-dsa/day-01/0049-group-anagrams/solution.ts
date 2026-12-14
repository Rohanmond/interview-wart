import { isMain } from "../../lib/harness";

/**
 * LeetCode 49 · Group Anagrams — full problem statement in README.md.
 *
 * Return the input strings grouped so each group holds mutual anagrams.
 */

function mapAnagramUtil(str: string) {
  const strArr = Array.from({ length: 26 }, () => 0);
  for (const ch of str.toLowerCase()) {
    const code = ch.charCodeAt(0) - 97;
    strArr[code] += 1;
  }
  let mapStr = "";
  for (let i = 0; i < strArr.length; i++) {
    if (strArr[i]) {
      mapStr += `${String.fromCharCode(i + 97)}${strArr[i]}`;
    }
  }
  return mapStr;
}

export function groupAnagrams(strs: string[]): string[][] {
  const anagramMap = new Map();
  for (const str of strs) {
    const key = mapAnagramUtil(str);
    if (anagramMap.has(key)) {
      const values = anagramMap.get(key);
      values.push(str);
      anagramMap.set(key, values);
    } else {
      anagramMap.set(key, [str]);
    }
  }
  const anagramArr = [];
  for (const value of anagramMap.values()) {
    anagramArr.push(value);
  }
  return anagramArr;
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run dsa run -- day-01/0049-group-anagrams/solution.ts
if (isMain(import.meta.url)) {
  console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
  console.log(groupAnagrams([""]));
  console.log(groupAnagrams(["a"]));
}
