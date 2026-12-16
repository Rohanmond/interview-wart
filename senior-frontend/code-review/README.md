# Frontend code review practice

Senior loops test whether you can **read** code, not just write it:

| Format | Reported at | What you do |
| --- | --- | --- |
| **Review a merge request** (async, then a live walkthrough) | GitLab (MR sent 72 h ahead, then 90 min live), remote startups | Write review comments, then explain and fix the important ones live |
| **Review of your own machine-coding solution** | Flipkart UI-2 (round 2 is a line-by-line review of round 1) | Defend every line, admit weak spots before they find them |
| **Debug a broken React app** | Walmart (OA: React debugging), MakeMyTrip (HM round "focused on debugging"; optimise a snippet from their codebase) | Find why it misbehaves, fix it, explain the root cause |

This folder has both kinds of practice:

| Exercise | Kind | Day | Time box |
| --- | --- | --- | --- |
| [`cr-01-use-fetch`](cr-01-use-fetch/PR.md) | PR review: a data-fetching hook | 7 | 30 min |
| [`cr-02-product-search`](cr-02-product-search/PR.md) | PR review: search list with highlighting | 9 | 30 min |
| [`debug-01-cart`](../builds/src/debug/debug-01-cart/README.md) | Debug and fix (failing tests) | 12 | 40 min |
| [`cr-03-modal`](cr-03-modal/PR.md) | PR review: a modal dialog | 14 | 30 min |
| [`cr-04-infinite-scroll`](cr-04-infinite-scroll/PR.md) | PR review: vanilla JS infinite scroll | 16 | 30 min |
| [`debug-02-countdown-search`](../builds/src/debug/debug-02-countdown-search/README.md) | Debug and fix (failing tests) | 19 | 40 min |
| Day 17 | Review a **real** open-source React PR (GitLab format) | 17 | 60 min |

## How a PR review exercise works

1. Read `PR.md` (what the author says the PR does) and the files in `files/`. Don't run anything: in a real review you read.
2. Start a 30-minute timer. Write your comments in `review.md`, using [`TEMPLATE.md`](TEMPLATE.md).
3. `PR.md` tells you **how many issues** are worth a comment and in which categories, so you know when you've missed something.
4. Run `npm run ai -- cr-01` (any exercise name) and paste it into any AI. The bundle includes an answer key for the grader, so look at the result **after** you've written your review.
5. The grader scores: issues found, severity right, explanation clear, fix suggested, and tone.

## How a debug exercise works

1. Read the README (what the component *should* do), then run its tests: they fail.
2. Find each bug, fix it **in the component** (never in the tests), and write one line in the README's "Root causes" section per bug: *what* was wrong and *why* React behaved that way.
3. `npm run sfe watch -- debug-01` until green, then `npm run ai -- debug-01` for a review.

## What senior reviewers comment on

See [`CHECKLIST.md`](CHECKLIST.md). The short version, in priority order:
**correctness → security → accessibility → performance → maintainability → style.**
A review that finds the race condition and the XSS but misses a naming nit is a good review. A review with 12 style nits and no bugs is a weak one.
