# 05 · Live updates, stale data and conflicts

**Prompt:** "Three people from one agency have the same pipeline open. Design how the board stays correct as they all move and edit deals."

Build js/05 first, then the `applyRemote` stretch in vue/02 with the mock API's `/events` stream.

## What to cover

- **Transport:** WebSocket vs SSE vs polling. Reconnection with backoff, resuming from the last event id, and what happens after a laptop sleeps for an hour (refetch visible columns).
- **Ordering:** a `version` per deal; ignore stale events; apply events for deals you don't have only if they match the current filters.
- **Your own echoes:** a `mutationId` header → ignore the echo.
- **Conflicts:** optimistic update + 409 → show the server state with "Priya moved this to Won"; offer Undo (which is a new move at the new version).
- **Last-write-wins vs versions vs CRDT:** why versions are enough for stage moves, and where CRDTs would pay off (shared notes on a deal).
- **Presence (nice to have):** "Priya is viewing" avatars; throttle cursor/drag broadcasts.
- **Multi-tab:** BroadcastChannel so one tab's socket serves all, or each tab connects. What's the trade-off?
- **Observability:** event lag, the reconnect rate, the conflict rate.
