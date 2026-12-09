# Track 2 · JavaScript & React

Over the sprint you write all 40 utilities from Playbook §5, plus React, browser and GenAI theory. This copy contains **Days 1–4**. Later days are added in batches.

## Every utility folder has

| File | What it is |
| --- | --- |
| `README.md` | What to build, the **exact signature**, a numbered rules table (each rule maps to a test), timelines where timing matters, follow-ups, "done when" |
| `<name>.ts` | Your file: typed stub + playground block for `console.log`s with **real** timers |
| `<name>.test.ts` | Tests named after the rules (`rule 5: …`), using fake timers where timing matters |

Each day folder also has a `THEORY.md`: the React and browser questions for that day, plus what a strong answer covers.

## Commands (from the repo root)

```bash
npm run js run   -- day-01/11-debounce/debounce.ts    # playground: real timers, your console.logs
npm run js watch -- 11-debounce                       # tests re-run on save
npm run js test  -- day-01                            # one day
npm run js test                                       # whole track
```

## How to work one utility (about 15–25 minutes)

1. Read the README, especially the rules table. Write the function **on a blank file without running it**, as Adobe and Zeta require.
2. Then run the tests. Fix what fails and note which rule you missed.
3. Answer the follow-ups out loud.
4. Set the tracker Status and commit: `git commit -m "js: day-01 11-debounce ✅"`.

## Days in this copy

| Day | Date | Utilities | Theory |
| --- | --- | --- | --- |
| 1 | Thu 10 Dec | `day-01/11-debounce`, `day-01/12-throttle` | `day-01/THEORY.md` (React 1–2) |
| 2 | Fri 11 Dec | `day-02/13-memoize`, `day-02/14-curry` | `day-02/THEORY.md` (React 3–4) |
| 3 | Sat 12 Dec | `day-03/16-call-apply-bind`, `day-03/17-once`, `day-03/18-this-puzzles` | `day-03/THEORY.md` (React 5–6) |
| 4 | Sun 13 Dec | Rewrite #11–#18 blind in 45 min: see [`day-04/REVIEW.md`](day-04/REVIEW.md) | — |
