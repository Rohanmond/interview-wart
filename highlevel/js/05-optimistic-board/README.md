# Optimistic drag-and-drop with rollback (the board's brain, no UI)

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| The Opportunities JD's core problem: "optimistic updates that roll back cleanly" while "several people move deals in the same pipeline at once" (not a reported question, but the team's daily work) | 45 min | Roll back **one card**, not the whole board; 409 conflicts; ignoring your own echo; a remote change during a pending move |

## In plain words

When you drop a deal into "Negotiation", the card must move **instantly**. Waiting 400 ms for the server feels broken. So you move it in the UI first (**optimistic**), send the request, then:

- **Success:** replace the card with what the server returned (it has the new `version`).
- **Failure (500):** put the card back where it was, and tell the user.
- **Conflict (409):** someone else changed it first. Show the server's version and say so. Putting it back to *your* old state would be wrong too.

```
t=0    you drag A: New → Proposal        board shows A in Proposal   (pending)
t=0    you drag B: New → Won             board shows B in Won        (pending)
t=300  B's request succeeds              B stays in Won (version 2)
t=400  A's request fails (500)           A goes back to New. B STAYS in Won.
```

That last line is the trap. If you saved a snapshot of the **whole board** before A's move and restored it, you'd also undo B. Roll back **only the card that failed**.

**Live updates.** Other users' moves arrive through `applyRemote(card, mutationId)` (from a WebSocket or SSE stream; see `/events` in the mock API).

- Each card has a `version`. Ignore any remote copy whose version isn't newer than what you have.
- Your own PATCH is echoed back on the stream with your `mutationId`. Ignore it, or the card flickers.
- If a remote change arrives while your move is pending and your move then **fails**, roll back to the **remote** state (the newest truth), not to your stale snapshot.

## How to approach it

1. Store cards in a `Map<id, Card>`. `column(stageId)` filters and sorts by `position` (and returns a new array).
2. Keep `pending: Map<id, { before: Card; mutationId; remote?: Card }>` for in-flight moves.
3. `move(id, toStageId, toIndex)`:
   - If that card is already pending, do nothing.
   - Work out the new `position` from its future neighbours in the target column (leave the card itself out): between two cards → their average; at the top → first − 1000; at the bottom → last + 1000; empty column → 1000. This is "fractional indexing", so no other card has to be renumbered.
   - If it lands exactly where it already is, do nothing.
   - Save `before`, write the moved card, notify, then `await api.moveCard(...)`.
   - On success: store the server's card (or `pending.remote` if that's newer). On `ConflictError`: store `error.current`. On any other error: store `pending.remote ?? before`. Always clear `pending`, call `onError` where needed, and notify.
4. `applyRemote(card, mutationId)`: if the `mutationId` is one of yours, ignore it. If the card is pending, keep it in `pending.remote` (if newer). Otherwise apply it only if its version is newer.

## Contract

```ts
createBoard(cards: Card[], api: BoardApi, options?: { onError?(message, card): void; createMutationId?(): string }) → Board

board.column(stageId) → Card[]            // sorted by position; a new array each time
board.get(id) → Card | undefined
board.move(id, toStageId, toIndex) → Promise<void>   // never rejects; errors go to onError
board.applyRemote(card, mutationId: string | null) → void
board.isPending(id) → boolean
board.subscribe(listener) → unsubscribe

api.moveCard(id, { stageId, position, version }, mutationId) → Promise<Card>
// rejects with ConflictError (has .current) on 409, any other Error otherwise
```

## Rules

1. `move` updates `column()` **synchronously**, before the API answers, and the card shows as pending.
2. The API gets the card id, the target stage, the new position (between its neighbours) and the card's **current** version, plus a mutation id.
3. On success the card becomes the server's copy.
4. On failure only **that** card goes back. `onError` gets a message matching `/couldn't move/i`.
5. On `ConflictError`, the card becomes `error.current`. `onError` gets a message matching `/someone else/i`.
6. Moving a card that is still pending does nothing (no second API call).
7. Dropping a card where it already is does nothing.
8. `applyRemote` ignores versions that aren't newer, and ignores echoes of your own mutation ids.
9. A remote change that arrives during a pending move wins if that move fails.
10. Every change notifies subscribers; unsubscribe stops it.

## Run it

```bash
npm run hl watch -- optimistic-board
```

## Follow-ups

1. Why do positions use numbers with gaps (1000, 2000) instead of 0, 1, 2? (Inserting between two cards touches one card, not every card below it. When the gap runs out, the server rebalances.)
2. Where does this live in Vue? (A Pinia store action: snapshot, mutate, call the API, roll back. vue/02 asks for exactly that.)
3. Last-write-wins vs version check vs CRDT for a kanban? (Versions + 409 are enough for stage moves; CRDTs pay off for text that several people type into at once.)
