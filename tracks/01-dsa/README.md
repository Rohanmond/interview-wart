# Track 1 · DSA

There are 77 problems over 30 days, 3 a day, in pattern order. This copy of the repo contains **Days 1–4**. Later days are added in batches, ahead of when you need them. The day-by-day list lives in the Track 1 tab of the playbook doc.

## Every problem folder has the same 3 files

| File | What it is |
| --- | --- |
| `README.md` | Full statement, examples table, **constraints**, function signature, what to say before coding, interviewer follow-ups, and a "done when" checklist |
| `solution.ts` | Your file. A typed function stub that throws `not implemented`, plus a **playground block** at the bottom for your `console.log`s |
| `solution.test.ts` | Tests: README examples, edge cases, a seeded randomised check against a brute-force reference, and a **performance test** that fails solutions with the wrong complexity |

## Commands (run from the repo root)

```bash
npm run dsa run   -- day-01/0001-two-sum/solution.ts   # run the playground block, see your console.logs
npm run dsa test  -- 0001-two-sum                      # run one problem's tests once
npm run dsa watch -- 0001-two-sum                      # re-run that problem's tests on every save
npm run dsa test  -- day-01                            # run a whole day
npm run dsa test                                       # run everything in this track
```

## How to work one problem (25 minutes for a medium)

1. **Read** the README fully, including the constraints. They tell you the complexity you need. For example, n = 100,000 means O(n²) is out.
2. **Say** the "before coding" answers out loud, or type them into chat for me to check.
3. **Code** in `solution.ts`. Use the playground block to `console.log` your way through.
4. **Test** with `npm run dsa watch -- <folder>` until everything is green, including the performance test.
5. **Track it**: set Status in the doc to **Done** only if you finished unaided inside the time box, otherwise **Redo**. Commit: `git commit -m "dsa: day-01 0001-two-sum ✅"`.

Stuck? Paste your attempt in chat and ask for **hint 1** (a question), **hint 2** (the concept, taught), or **hint 3** (the full solution with an explanation). There are no solutions in this repo, on purpose.

## Days in this copy

| Day | Date | Problems |
| --- | --- | --- |
| 1 | Thu 10 Dec | `day-01/0001-two-sum`, `day-01/0049-group-anagrams`, `day-01/0347-top-k-frequent-elements` |
| 2 | Fri 11 Dec | `day-02/0238-product-of-array-except-self`, `day-02/0128-longest-consecutive-sequence`, `day-02/0560-subarray-sum-equals-k` |
| 3 | Sat 12 Dec | `day-03/0167-two-sum-ii-sorted`, `day-03/0015-3sum`, `day-03/0042-trapping-rain-water` |
| 4 | Sun 13 Dec | Review: see [`day-04/REVIEW.md`](day-04/REVIEW.md) |

## Data structures you build once and reuse

| Folder | What | Used by |
| --- | --- | --- |
| [`structures/min-heap`](structures/min-heap/README.md) | Binary min-heap with a comparator (lesson + tests) | 347 Top K, 215 Kth Largest, 23 Merge K Lists, 295 Median, Dijkstra |

Import it in a solution with `import { MinHeap } from '../../structures/min-heap/heap';`.
