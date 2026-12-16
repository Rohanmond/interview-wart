# Continue with any AI (ChatGPT, Codex, Claude, Cursor…)

The repo carries its own context, so any assistant can mentor you from where you are:

| File | Purpose |
| --- | --- |
| [`../AGENTS.md`](../AGENTS.md) | Rules + map of the repo. Codex and Cursor read it automatically. |
| [`MENTOR_PROMPT.md`](MENTOR_PROMPT.md) | Paste into a ChatGPT Project's instructions (or as the first message). |
| [`../PROGRESS.md`](../PROGRESS.md) | Your ticked and unticked items. Keep it honest; it's how any AI knows where you are. |
| [`prompts/`](prompts/) | Short prompts for starting a session, checking a solution, reviewing a design, a mock, or explaining a concept |

## Option A · ChatGPT in the browser (works on any plan)

1. Create a **Project** called "Interview Wart". In its instructions, paste `ai/MENTOR_PROMPT.md`.
2. Add these as project files: `AGENTS.md`, `PROGRESS.md`, `senior-frontend/PLAN.md`, and the files in `senior-frontend/research/`. Re-upload `PROGRESS.md` when it changes a lot.
3. Each session: `npm run ai -- today`, then paste. For each task: `npm run ai -- <name>`, then paste and type "check".

ChatGPT in the browser can't run your tests. That's why `npm run ai` runs them on your machine and puts the results in the bundle.

## Option B · An agent in your terminal (Codex CLI, Claude Code, Cursor)

Open the agent in the repo folder. It reads `AGENTS.md`, can run the tests itself, and can read and update `PROGRESS.md`. Just say "start my session" or "check memoize".

## What `npm run ai` produces

`npm run ai -- memoize` writes `.ai/context.md` (git-ignored) and copies it to your clipboard. It contains:
- the review request and the mentor rules;
- the spec (README);
- your `solution.ts`;
- the test file;
- the test results, with failures;
- type errors in that folder.

| Command | Use |
| --- | --- |
| `npm run ai -- today` | Today's plan row + everything still unticked in `PROGRESS.md` from earlier days |
| `npm run ai -- debounce` · `day-07` · `min-heap` · `0347` | Any utility, build or DSA problem; matched by folder name |
| `npm run ai -- day-05-autocomplete` | A design prompt + your answer |
| `npm run ai -- cr-01` | A code-review PR + your `review.md` (+ the answer key for grading, only once your review exists) |
| `npm run ai -- memoize --print` | Print instead of copying |
