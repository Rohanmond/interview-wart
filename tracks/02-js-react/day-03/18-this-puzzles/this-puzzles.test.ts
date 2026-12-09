import { describe, expect, it } from 'vitest';
import { predictions } from './predictions';
import { puzzles } from './snippets';

describe('#18 · `this` output puzzles', () => {
  for (const [name, puzzle] of Object.entries(puzzles)) {
    it(name, () => {
      const predicted = predictions[name];
      expect(predicted, `add a prediction for ${name} in predictions.ts`).toBeDefined();
      expect(
        predicted.some((v) => v === '???'),
        `${name}: fill in every '???' in predictions.ts before running`,
      ).toBe(false);
      // Each puzzle is called as a plain function, so its own `this` is undefined.
      const actual = puzzle.call(undefined);
      expect(predicted, `${name}: your prediction vs the real output`).toEqual(actual);
    });
  }
});
