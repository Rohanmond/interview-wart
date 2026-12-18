# 01 · Design the Opportunities pipeline board

**Prompt (as the EM would say it):** "Agencies live in our pipeline board all day. Some pipelines have 20 deals, some 50,000. Several people move deals at the same time. Walk me through how you'd build the board."

**Why:** It's the team's core surface. The JD names the hard parts: thousands of cards staying smooth, optimistic updates with clean rollback, custom-field-driven cards, filters and saved views, and concurrent edits.

## Ask first (interviewer's answers, to practise with)

| Question | Answer |
| --- | --- |
| Biggest pipeline? Typical? | 50,000 deals across 8 stages; typical is under 300 |
| What's on a card? | Name, value, contact, owner avatar, 2–3 custom fields the agency picks, tags |
| Devices? | Desktop first (agency staff); must work on a laptop with a 3-year-old CPU |
| Filters? | Owner, tags, value range, custom fields; saved views per user, shareable by URL |
| Real time? | Yes; a WebSocket event stream exists (`opportunity.updated`, with a version) |
| White label? | Yes; the agency's colours and logo, and the custom domain |

## What to cover

**Architecture**
- Components: board shell → stage column (its own scroll container) → virtualised card list → card; deal drawer (lazy-loaded); filter bar.
- State: a Pinia store with a **normalised** entity map (`dealsById`), per-column **view state** (ordered ids, cursor, loading), and filter/view state that's synced to the URL. Why not one big array?

**Data model**
- Deal: `id, stageId, position (fractional), version, updatedAt, value, customFields`.
- Column: `{ ids: string[], nextCursor, total, totalValue }`. Totals come from the server; you can't sum 50,000 deals client-side.

**Interface**
- `GET /pipelines/:id/opportunities?stageId=&cursor=&limit=50&filters=…`: **one request per column**, cursor-paginated.
- `PATCH /opportunities/:id { stageId, position, version }` → 200 / 409 `{ current }`.
- Event stream: `opportunity.updated { opportunity, mutationId }`.

**Optimisations** (40% of the score)
- Virtualise each column (js/04); `shallowRef` for large arrays; `v-memo` on cards keyed by `version`.
- Optimistic moves with **per-card** rollback (js/05, vue/02); a pending indicator; a toast with Retry.
- Load columns lazily as they scroll into view horizontally. Prefetch the next page when a column scrolls past 70%.
- Code-split the deal drawer and the filter builder. Skeletons for columns.
- Accessibility: keyboard drag-and-drop with a live region (vue/02).
- Measure: INP on drop, time-to-board-interactive, rollback rate, conflict rate (RUM plus error tracking).

## What interviewers push on

1. "A filter is active and someone moves a deal so it no longer matches. What happens?" (Remove it with a short highlight; don't silently keep it.)
2. "Column totals for 50,000 deals: who computes them, and how do they stay correct during optimistic moves?" (The server is the source of truth; adjust locally, reconcile on ack.)
3. "Position numbers run out of gaps after many moves between the same two cards." (The server rebalances that column and sends the new positions.)
4. "How would you ship this safely?" (A feature flag per agency, a canary, a dashboard of the metrics above.)
