# Pipeline board: drag-and-drop, optimistic, Pinia, keyboard

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| **This team's product.** The Opportunities JD: "the pipeline board is where our customers spend their working day", with "drag-and-drop stage moves… optimistic updates with clear error states" and "Pinia or Vuex". A likely machine-coding prompt (not a reported question yet). | 75 min (the core is 45: render + drag + optimistic + rollback) | Per-card rollback, 409 conflicts, keyboard drag-and-drop with a live region, focus that survives the move, state in a **Pinia** store |

Do **js/05-optimistic-board** first. It's the same brain without the UI, so here you only have to wire it up.

## In plain words

```
┌ New lead ──────────────┐ ┌ Proposal sent ─────────┐ ┌ Won ───────────────────┐
│ 2 deals · ₹1,20,000    │ │ 1 deal · ₹1,00,000     │ │ 0 deals · ₹0           │
│ ┌────────────────────┐ │ │ ┌────────────────────┐ │ │                        │
│ │ Acme · SEO         │ │ │ │ Lotus · Ads        │ │ │   (drop here)          │
│ │ Priya · ₹50,000    │ │ │ │ Rohan · ₹1,00,000  │ │ │                        │
│ └────────────────────┘ │ │ └────────────────────┘ │ │                        │
└────────────────────────┘ └────────────────────────┘ └────────────────────────┘
```

Drag a card to another column (or between two cards). It moves **at once**, and the request goes out. If the request fails, **only that card** jumps back and an alert explains why. If the server says 409, show the server's version.

**Keyboard users** can't drag. The pattern (used by Trello and Atlassian's drag-and-drop library):
Tab to a card → **Space** picks it up → **←/→** choose the column, **↑/↓** the position → **Space** drops, **Esc** cancels. A `role="status"` live region reads out each step for screen readers.

## How to approach it

1. **Store first (`store.ts`)**: `defineStore('board', () => { … })` (setup style). State: `stages`, `cards` (a `ref<Record<id, Opportunity>>` or a `Map`), `pending`, `error`. Getter `columns` = a `computed` list of `{ stage, cards (sorted by position), count, total }`. Actions: `load(stages, opportunities, api)` and `moveCard(id, toStageId, toIndex)`, the same logic as js/05.
2. **Board (`PipelineBoard.vue`)**: call `store.load(...)` from the props (`watch(..., { immediate: true })`). Render `store.columns` with `v-for` and `:key="stage.id"`; cards with `:key="card.id"`, **never the index**, because cards reorder.
3. **Mouse drag (HTML5 DnD)**: `draggable="true"` on cards, `@dragstart` stores the dragged id (in a `ref`, and in `dataTransfer` too), `@dragover.prevent` on lists and cards (without `preventDefault` the browser forbids the drop), `@drop` on a card inserts before it, `@drop` on the list's empty space appends to the end. `@drop` on a card must `.stop` so the list doesn't also handle it.
4. **Keyboard**: on a card, `@keydown`. Keep `lifted = { id, stageId, index } | null`. Space toggles pick/drop, arrows change the target and announce it, Escape cancels. After the drop, the card is re-rendered in another column (a **new DOM node**), so `await nextTick()` and focus it again (`querySelector('[data-id="…"]')`).
5. Format money with the given `formatINR`.

## Contract

```vue
<PipelineBoard :stages="stages" :opportunities="opportunities" :api="api" />
<!-- api.moveOpportunity(id, { stageId, position, version }, mutationId) → Promise<Opportunity>; rejects with ConflictError on 409 -->
```

`useBoardStore()` must expose at least `columns` (as above), `load(stages, opportunities, api)` and `moveCard(id, toStageId, toIndex)`.

## Rules (what the tests check)

1. Each stage is a `<section>` region named by its `<h2>`, with a `<ul>` list of cards (the list exists even when empty).
2. The header shows `N deals · ₹total` ("1 deal" when singular; the total uses `formatINR`).
3. Each card is a focusable, draggable list item showing the deal name, contact and value.
4. The board state lives in the Pinia store: `useBoardStore().columns` matches what's on screen.
5. Dropping on a column's list moves the card to the **end**; dropping on a card puts it **before** that card. The UI updates before the API answers, and the card shows `aria-busy="true"` while pending.
6. The API receives `(id, { stageId, position, version }, mutationId)`, with the deal's **current** version (so after one successful move, the next uses version 2).
7. Headers (count and total) update with the move.
8. On failure the card goes back to where it was and a `role="alert"` says it couldn't be moved. Other moves are unaffected.
9. On `ConflictError` the card shows the server's state, and the alert says someone else changed it.
10. Keyboard: Space picks up (announced "Picked up …"), → and ← move between columns (announces the column name), Space drops (one API call) and **focus stays on the card**; Escape cancels with no API call and announces "Cancelled".

## Run it

```bash
npm run hl watch -- kanban
npm run hl dev        # http://localhost:5175/#kanban  (real mock API; "Always fails to move" card; ~10% random 500s)
```

## Stretch (good EM-round material, not tested)

1. **Real-time**: the playground opens `/api/events` (SSE). Add `applyRemote(opportunity, mutationId)` to the store (js/05 rules: ignore your own echoes and stale versions) and the playground will call it. Priya moves a card every 8 s.
2. **5,000 cards**: switch the playground to the big pipeline. Virtualise each column with your js/04 `getFixedRange`, hold the deals in a `shallowRef`, and give each column its own scroll container.
3. **Paginate per column**: `GET /pipelines/:id/opportunities?stageId=&cursor=` and load more when the column scrolls near its end.

## Follow-ups

1. Why does the card need `data-id` and a refocus after a keyboard drop? (Moving between `v-for` lists destroys and recreates the element.)
2. HTML5 DnD vs pointer events? (HTML5 is quick but has no touch support and limited styling; production boards use pointer events or a library like `vuedraggable` / SortableJS.)
3. What would you measure on this page? (INP on drop, time from drop to settled, rollback rate, and conflict rate. The JD asks for "frontend instrumentation".)
