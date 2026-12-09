# Day 4 · Sun 13 Dec · JS review: blind rewrite

**Goal:** write debounce, throttle, memoize, curry + sum, myCall/myApply/myBind and once **from memory in 45 minutes total**, then run the tests.

1. Make a scratch copy so you keep your originals:
   ```bash
   cd tracks/02-js-react
   mkdir -p day-04/blind && for d in day-01/* day-02/* day-03/*; do [ -d "$d" ] && cp -r "$d" day-04/blind/; done
   ```
2. In `day-04/blind/*`, delete each function body back to `throw new Error('not implemented')`.
3. Start a 45-minute timer and rewrite them all without looking at your originals.
4. Run `npm run js test -- day-04/blind`.
5. Every utility that fails or ran over time → set **Redo** in the tracker. It comes back on Day 11.

Also redo `18-this-puzzles` cold: reset `predictions.ts` to `'???'` and predict again.

Commit `day-04/blind/`. Comparing it with your Day 11 rewrite shows your progress.
