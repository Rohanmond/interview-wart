# Track 3 · Machine coding

The sprint has 26 timed builds, alternating **UI** (React in `ui/`, or vanilla JS when a round bans frameworks) and **fullstack/backend** (Node + Express + Postgres in `api/`). This copy contains Days 1–4. Fullstack builds start on Day 7 (URL shortener), so `api/` currently serves the mock endpoints the UI builds call.

## Layout

```
03-machine-coding/
├── ui/                          Vite + React 19 + TypeScript lab app (http://localhost:5173)
│   ├── src/builds/registry.tsx  one line per build → sidebar + route
│   ├── src/builds/day-01-autocomplete/
│   │   ├── README.md            the prompt, clarifying Q&A, component CONTRACT, core + stretch requirements
│   │   ├── Autocomplete.tsx     ← YOUR FILE (starter placeholder)
│   │   ├── AutocompletePage.tsx given: wires your component to the mock API
│   │   ├── api.ts               given
│   │   └── Autocomplete.test.tsx React Testing Library tests (core + stretch)
│   └── vanilla/autocomplete/    same build in plain DOM (separate HTML page + tests)
└── api/                         Express + TypeScript (http://localhost:4000)
    └── src/mock/suggestions.ts  GET /api/suggestions?q= with random 100–1200 ms latency
```

## Commands (repo root)

```bash
npm run dev                                   # UI :5173 + API :4000 together (open http://localhost:5173)
npm run ui watch -- day-01-autocomplete       # one build's tests on save
npm run ui test                               # all UI tests
npm run api test                              # API tests
npm i -w @iw/mc-ui <package>                  # add any package to the UI lab (e.g. clsx, @tanstack/react-virtual)
npm i -w @iw/mc-api <package>                 # add a package to the API (e.g. zod, pg, ioredis)
```

## How to run a build like the real round

1. Read the README's **prompt** only. Say your clarifying questions out loud, then read the answers table.
2. Start a timer for the time box.
3. Get the **core** working first: the dumb version within the first third of the time, then layer features.
4. Run the tests. Core green within the time box = **Done**. Anything else = **Redo** (rebuilt from scratch on the next Sunday).
5. Answer the follow-ups out loud (record yourself on Sundays).
6. Commit: `git commit -m "mc: day-01 autocomplete ✅ 52min"`.

## Days in this copy

| Day | Build | Folder | Time box |
| --- | --- | --- | --- |
| 1 | 6.1 Autocomplete (+ vanilla variant) | `ui/src/builds/day-01-autocomplete`, `ui/vanilla/autocomplete` | 60 min |
| 2 | 6.2 Select with search | `ui/src/builds/day-02-select` | 60 min |
| 3 | 6.13 Stopwatch + 6.14 Progress queue | `ui/src/builds/day-03-stopwatch`, `ui/src/builds/day-03-progress-queue` | 30 + 45 min |
| 4 | Redo 6.1 from scratch: `git stash` your version or copy it aside, reset `Autocomplete.tsx`, rebuild in 45 min | — | 45 min |
