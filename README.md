# interview-wart

> **From 14 Dec the focus is senior frontend.** Start with [`senior-frontend/`](senior-frontend/README.md): the plan, research digest, JS utilities, builds, design prompts, stories and take-homes. Track 1 (DSA) continues; Tracks 4 and 6 are paused.
>
> **HighLevel interview scheduled:** prep lives in [`highlevel/`](highlevel/README.md) (Vue 3 builds against a mock CRM API, JS utilities, design prompts, EM-round prep). Do it before the main plan until the interview.
>
> **Working with an AI (ChatGPT, Codex, Claude, Cursor):** see [`ai/README.md`](ai/README.md). Rules for assistants are in [`AGENTS.md`](AGENTS.md); progress is in [`PROGRESS.md`](PROGRESS.md). `npm run ai -- <name>` bundles a task, your code and its test results for any chat.

Rohan's 30-day fullstack SDE-2 interview sprint (10 Dec 2026 – 8 Jan 2027). It is a **monorepo with one workspace per track**. Every problem has a full written spec with constraints and examples, a starter file you code in, a playground you can `console.log` in, and tests that tell you when you are done. Nothing here is a one-line prompt.

| Track | Workspace | What is inside | Run with |
| --- | --- | --- | --- |
| 1 · DSA | `tracks/01-dsa` (`@iw/dsa`) | LeetCode-style problems: statement, constraints, examples, starter, tests including **performance tests** that fail the wrong complexity | `npm run dsa …` |
| 2 · JS & React | `tracks/02-js-react` (`@iw/js`) | Polyfills and utilities with rule-by-rule specs and fake-timer tests; daily React and browser theory | `npm run js …` |
| 3 · Machine coding | `tracks/03-machine-coding/ui` (`@iw/mc-ui`) + `api` (`@iw/mc-api`) | A Vite + React 19 lab app you **see in the browser**, a vanilla JS variant for no-framework rounds, an Express API, React Testing Library tests | `npm run dev`, `npm run ui …`, `npm run api …` |
| 4 · Backend & DB | `tracks/04-backend-db` (`@iw/backend`) | Learn-then-apply labs: Express APIs, event-loop predictions, streams, Postgres (Docker) | `npm run be …` |
| 5 · System design | `tracks/05-system-design` (`@iw/design`) | HLD templates with **tested estimates**, LLD in TypeScript with full test suites, frontend SD (RADIO) | `npm run design …` |
| 6 · Open source | `tracks/06-open-source` (`@iw/oss`) | Shortlist of backend, fullstack and applied-AI repos, a **runnable issue finder** (GitHub API), PR checklist, contribution log and interview-story template | `npm run oss find` |

Tracker: the playbook doc's **30-Day Sprint** tab (one sub-tab per track). The day-to-folder map is in [`SPRINT.md`](SPRINT.md).

## One-time setup (macOS)

```bash
# 1. Node 22 (any version >= 20.11 works). With nvm:
nvm install 22 && nvm use            # .nvmrc pins 22

# 2. Install every workspace's dependencies (one command, from the repo root)
npm install

# 3. Docker Desktop (for Postgres + Redis, needed from the Day 3 backend lab onward)
npm run db:up                        # Postgres :5432 (wart/wart), Redis :6379, schema auto-loaded

# 4. Sanity check: the tooling works, and your problems are red (that is expected)
npm run api test                     # the only suite that is green out of the box (given mock API)
npm run dsa test -- 0001-two-sum     # red: "twoSum: not implemented yet"
```

## Daily commands

```bash
npm run dsa watch -- 0001-two-sum                     # TDD loop for one problem
npm run dsa run   -- day-01/0001-two-sum/solution.ts  # run your file's playground block (console.logs)
npm run js watch  -- 11-debounce
npm run dev                                           # machine-coding lab: http://localhost:5173 (+ API :4000)
npm run ui watch  -- day-01-autocomplete
npm run be watch  -- day-01-rest
npm run design watch -- day-03-lld-parking-lot
npm run oss find                                      # open, unassigned beginner issues in the shortlist
npm run test:all                                      # everything (expect red until you solve things)
```

**Add packages** like you would in a real round: `npm i -w @iw/mc-ui clsx` or `npm i -w @iw/mc-api zod`.

## Rules of the repo

1. **Solutions are never committed by me.** Starters throw `not implemented` or render a placeholder. You make them green.
2. **Read the README in each folder first.** It holds the prompt, constraints, contract, rules table, follow-ups and "done when" list.
3. **Done = tests green inside the time box, unaided.** Otherwise set **Redo** in the tracker; Redo items come back on Sundays.
4. **Commit daily** with a summary: `git commit -m "day-01: dsa 3/3, js 2/2, mc ✅ 55min, be ✅, design ✅"`.
5. **Stuck?** Paste your attempt in chat and ask for **hint 1** (a question), **hint 2** (the concept taught on your problem) or **hint 3** (full answer plus what the interviewer asks next).

## Batches

Days 1–4 are in this copy. Each batch adds the next days' folders in the same format. Ask in chat for "next batch", and you get it before you need it. Pull and carry on.
