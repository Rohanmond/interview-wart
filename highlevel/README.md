# HighLevel: SDE II (Frontend), Opportunities

Interview prep for [this role](https://jobs.lever.co/gohighlevel/e5334935-0cf7-4c61-9a3e-77cf7eb1848f): a frontend-first engineer on the CRM's deals/pipeline board. Vue 3 + Pinia + Vite + TypeScript, NestJS behind it.

**What the loop most likely looks like** (details and sources: [research/](research/README.md)):

1. **AI-assisted live machine coding, ~60 min.** Build a working component against their real API. Reported prompt: a debounced search-as-you-type select. AI tools allowed, so the bar is complete, robust and explainable.
2. **Technical round with an Engineering Manager.** Reported: fix initial load time, architecture for 100,000 timers, "what tech excites you", past projects.
3. Maybe an HLD round and/or an HR/fit round. **Ask the recruiter** (draft email in [em-round/](em-round/README.md)).

## What's here

| Folder | What | Mapped to |
| --- | --- | --- |
| [`js/01-get-path`](js/01-get-path) | `get(obj, 'a.b[0].c')` and `set` | Reported (SDE-3 JS round) |
| [`js/02-flatten`](js/02-flatten) | Flatten array (depth, no recursion), flatten/unflatten object | Reported (Senior SE) |
| [`js/03-timer-scheduler`](js/03-timer-scheduler) | 100,000 timers on ONE `setTimeout` with a min-heap | Reported (SDE-2 FE EM round) |
| [`js/04-virtual-range`](js/04-virtual-range) | Virtual list maths: fixed and variable heights, binary search | JD: smooth with thousands of cards |
| [`js/05-optimistic-board`](js/05-optimistic-board) | Optimistic moves, per-card rollback, 409s, live updates | JD: the team's core problem |
| [`vue/00-vue-warmup`](vue/00-vue-warmup) | React → Vue table + `<TagInput v-model>` | Vue crash course |
| [`vue/01-typeahead-select`](vue/01-typeahead-select) | API client + debounced contact select (ARIA combobox, abort, cache) | **Reported round 1** |
| [`vue/02-kanban-board`](vue/02-kanban-board) | Pipeline board: drag-and-drop, Pinia, optimistic, keyboard | JD: the pipeline board |
| [`vue/03-custom-fields`](vue/03-custom-fields) | Schema-driven form with a renderer registry | JD: customer-defined fields |
| [`design/`](design/README.md) | 5 prompts: pipeline board, 100k timers, initial load, custom fields, live conflicts | EM round / HLD |
| [`em-round/`](em-round/README.md) | Recruiter email, reported questions, stories, "why HighLevel", questions to ask, pay data | EM + HR rounds |
| [`mock-api/`](mock-api/server.ts) | A fake HighLevel-style CRM API (contacts, pipelines, deals with versions/409, custom fields, live events) | Practise "integrate with our API" |

## Run things

```bash
npm run hl test                         # all HighLevel tests
npm run hl watch -- typeahead           # one exercise, re-runs on save
npm run hl run -- js/03-timer-scheduler/solution.ts   # a JS playground (console.log)
npm run hl dev                          # mock API (:4010) + Vue playground (:5175) using YOUR components
npm run hl api                          # just the mock API (HL_LATENCY=0 HL_FAIL=0 for instant + reliable)
npm run ai -- typeahead                 # bundle for a ChatGPT/Claude review (also: kanban-board, custom-fields, get-path, pipeline-board…)
```

Vue tests are `*.dom.test.ts` (they run in a fake browser); the rest run in Node.

## Order

Follow [PLAN.md](PLAN.md). If the interview is close, do the **P0** column only.
