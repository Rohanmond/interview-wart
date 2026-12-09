# Track 4 · Backend & databases

This track takes you from working backend knowledge to interview depth, one concept per day. Each lab is about **45 minutes of learning** (curated reading plus a key-ideas summary) and **45 minutes of hands-on work**: code you run and tests that check it. It ends with a 90-second self-check you answer out loud. This copy contains **Days 1–4**.

## Setup

- Node 20.11+ (`nvm use` reads `.nvmrc`).
- **Docker Desktop**, needed from Day 3 Task C onward: `npm run db:up` starts Postgres 16 (`postgres://wart:wart@localhost:5432/wart`) and Redis 7, with `db/schema.sql` loaded. Tests that need the database **skip themselves** when it is not running, so the rest of the suite still works.

## Commands (repo root)

```bash
npm run be watch -- day-01-rest            # one lab's tests on save
npm run be run   -- <path/to/file.ts>      # run any script (servers, demos, explorations)
npm run be test                            # the whole track
npm run db:up | db:down | db:psql          # databases
```

## Days in this copy

| Day | Lab | Folder |
| --- | --- | --- |
| 1 | HTTP + REST + status codes (build the showroom API) | `labs/day-01-rest-status-codes` |
| 2 | Node event loop + libuv thread pool (predict 10 snippets, explore the pool) | `labs/day-02-event-loop` |
| 3 | Streams + backpressure (line splitter, constant-memory CSV, COPY into Postgres) | `labs/day-03-streams` |
| 4 | Teach-back with me in chat | `labs/day-04-teach-back` |

## Getting help on any backend or database concept

Every lab ends with a **Hints** section. Paste your attempt in chat and ask for:

- **hint 1**: a guiding question only
- **hint 2**: the concept explained, tied to your exact problem (for example, isolation levels shown with two psql terminals)
- **hint 3**: the full answer, why it works, and what the interviewer asks next

Keep a running `NOTES.md` in this folder. Every rule you missed goes there.
