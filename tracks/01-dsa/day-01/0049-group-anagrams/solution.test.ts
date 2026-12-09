import { describe, expect, it } from 'vitest';
import { randInt, seededRandom, timeIt } from '../../lib/harness';
import { groupAnagrams } from './solution';

/** Sorts strings inside each group, then sorts the groups, so any valid order compares equal. */
function normalise(groups: string[][]): string[][] {
  return groups
    .map((g) => [...g].sort())
    .sort((a, b) => (a.join(',') < b.join(',') ? -1 : a.join(',') > b.join(',') ? 1 : 0));
}

/** Slow but obviously-correct reference: compare sorted letters. */
function oracle(strs: string[]): string[][] {
  const map = new Map<string, string[]>();
  for (const s of strs) {
    const key = [...s].sort().join('');
    map.set(key, [...(map.get(key) ?? []), s]);
  }
  return [...map.values()];
}

describe('49 · Group Anagrams', () => {
  describe('examples from the README', () => {
    it('eat/tea/tan/ate/nat/bat', () => {
      expect(normalise(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']))).toEqual(
        normalise([['bat'], ['nat', 'tan'], ['ate', 'eat', 'tea']]),
      );
    });
    it('a single empty string', () => {
      expect(normalise(groupAnagrams(['']))).toEqual([['']]);
    });
    it('a single letter', () => {
      expect(normalise(groupAnagrams(['a']))).toEqual([['a']]);
    });
    it('mixed lengths', () => {
      expect(normalise(groupAnagrams(['ab', 'ba', 'abc', 'cab', 'bca', 'xyz']))).toEqual(
        normalise([['ab', 'ba'], ['abc', 'cab', 'bca'], ['xyz']]),
      );
    });
  });

  describe('edge cases', () => {
    it('duplicates stay together and are both kept', () => {
      expect(normalise(groupAnagrams(['a', 'a', 'b']))).toEqual(normalise([['a', 'a'], ['b']]));
    });
    it('same letters, different counts are NOT anagrams ("aab" vs "abb")', () => {
      expect(normalise(groupAnagrams(['aab', 'abb', 'bab']))).toEqual(normalise([['aab'], ['abb', 'bab']]));
    });
    it('several empty strings form one group', () => {
      expect(normalise(groupAnagrams(['', '', 'x']))).toEqual(normalise([['', ''], ['x']]));
    });
    it('every string is kept exactly once in the output', () => {
      const input = ['abc', 'bca', 'zz', 'zz', 'q'];
      const flat = groupAnagrams(input).flat().sort();
      expect(flat).toEqual([...input].sort());
    });
  });

  describe('randomised (100 inputs, seeded) against a reference', () => {
    it('matches the reference grouping', () => {
      const rand = seededRandom(49);
      for (let t = 0; t < 100; t++) {
        const n = randInt(rand, 1, 40);
        const strs = Array.from({ length: n }, () => {
          const len = randInt(rand, 0, 4);
          return Array.from({ length: len }, () => 'abc'[randInt(rand, 0, 2)]).join('');
        });
        expect(normalise(groupAnagrams(strs))).toEqual(normalise(oracle(strs)));
      }
    });
  });

  describe('performance', () => {
    it('10,000 strings of length 100 in under 1.5 seconds', () => {
      const rand = seededRandom(7);
      const base = Array.from({ length: 200 }, () =>
        Array.from({ length: 100 }, () => String.fromCharCode(97 + randInt(rand, 0, 25))).join(''),
      );
      const strs = Array.from({ length: 10_000 }, (_, k) => {
        const letters = [...base[k % 200]];
        // shuffle so each string is an anagram of its base word
        for (let i = letters.length - 1; i > 0; i--) {
          const j = randInt(rand, 0, i);
          [letters[i], letters[j]] = [letters[j], letters[i]];
        }
        return letters.join('');
      });
      let groups: string[][] = [];
      const ms = timeIt(() => {
        groups = groupAnagrams(strs);
      });
      expect(groups).toHaveLength(200);
      expect(ms).toBeLessThan(1500);
    });
  });
});
