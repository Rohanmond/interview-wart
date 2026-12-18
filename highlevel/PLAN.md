# HighLevel prep plan

Six sessions of about 3 hours. The block types are mixed on purpose (AGENTS.md rule 5): no two blocks of the same kind back to back. Tick items in [PROGRESS.md](../PROGRESS.md). Until the interview, this plan comes **before** the main 30-day plan, except the daily job applications (keep those; they're how you get the next interview).

**Short on time?** Do only the P0 items, in this order: recruiter email → H1 → H2 → the two talk tracks in H3 → the timed kanban in H4.

| Session | Block 1 | Block 2 | Block 3 | Block 4 | Priority |
| --- | --- | --- | --- | --- | --- |
| **H1** | Admin (10 min): send the recruiter email (`em-round/`); set up the Vue + React starters | **Vue:** `vue/00-vue-warmup` (30 min) | **JS:** `js/01-get-path` (25 min) | **Talk:** `design/03-initial-load`, out loud, 5 min, twice | P0 |
| **H2** | **Build (timed 60 min, like the round):** `vue/01-typeahead-select`, `api.ts` then `ContactSelect.vue` | **Stories:** write the 2 strongest STAR stories (complex stateful UI; a measured perf win) | **JS:** `js/02-flatten` (25 min) | Replay the typeahead in the playground (`npm run hl dev`): type fast, try "boom", watch the Network tab | P0 |
| **H3** | **JS:** `js/05-optimistic-board` (45 min) | **Talk:** "what tech excites you" + "why HighLevel" (em-round §1, §3) | **JS + talk:** `js/03-timer-scheduler`, then `design/02-100k-timers` out loud | **Vue:** read the Pinia docs page on setup stores (15 min) | P0 |
| **H4** | **Build (timed 75 min):** `vue/02-kanban-board` | **JS:** `js/04-virtual-range` (40 min) | **Stories:** production bug + backend change stories | **Design:** `design/01-pipeline-board` first draft (RADIO) | P1 |
| **H5** | **Build:** `vue/03-custom-fields` (60 min) | **Design:** `design/05-realtime-conflicts` (30 min) | **Stretch build:** `applyRemote` in the kanban store; watch Priya's moves arrive in the playground | **Questions to ask:** pick 3 (em-round §4) | P1 |
| **H6 (day before)** | **Mock round 1:** the typeahead from an empty folder in 45 min, with your AI tool, narrating out loud. Record yourself. | **Mock round 2:** ask ChatGPT/Claude to play the EM (`ai/prompts/mock-interview.md`) with the 3 reported questions + design 01 | Fix the 2 weakest spots | Sleep at a normal time | P0 |

## On the day

- 30 min before: both starters running, AI tool open, water, notifications off.
- Round 1: read the API docs first (5 min), say your plan and the edge-case checklist out loud, get a **working** version by minute 30, then add polish (keyboard, a11y, cache, cleanup). Never paste AI code you can't explain.
- Round 2: open with the numbers from your stories. For "how would you build X", use RADIO and ask 2–3 clarifying questions first.
