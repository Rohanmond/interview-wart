# Track 5 · System design (HLD + LLD + frontend)

The sprint covers 27 design problems: 12 HLD, 10 LLD, 5 frontend system design, plus 3 mocks. This copy contains **Days 1–4**.

## What "runnable" means for design

| Type | What you produce | What runs |
| --- | --- | --- |
| **HLD** | `answer.md` (template: requirements → estimates → API → data model → Mermaid/Excalidraw diagram → deep dives → trade-offs) | `estimates.ts` back-of-envelope numbers, checked by tests (±25%) |
| **LLD** | `design.md` (entities, patterns) + **working TypeScript** behind a given contract | full test suite + a `demo.ts` you run |
| **Frontend SD** | `answer.md` with RADIO + a component/data-flow diagram | optional React prototype in `03-machine-coding/ui` (React if the round allows a framework, vanilla otherwise) |

## Commands (repo root)

```bash
npm run design watch -- day-03-lld-parking-lot          # tests on save
npm run design run   -- day-03-lld-parking-lot/demo.ts  # run a demo
npm run design test                                     # whole track
```

## How to get reviewed

Paste your `answer.md` or `design.md` in chat with **"HLD review: <problem>"** or **"LLD review: <problem>"**. I review it as the interviewer: what is missing, what I would push on, and a 1–5 score. When a database or backend concept comes up that you do not know yet, ask for **hint 1, 2 or 3**, and I teach it inside that problem.

## Days in this copy

| Day | Problem | Folder |
| --- | --- | --- |
| 1 | Learn the frames + estimation drill | `guides/frames.md`, `day-01-frames` |
| 2 | HLD #1 · URL shortener | `day-02-hld-url-shortener` |
| 3 | LLD #1 · Parking lot (TypeScript + tests) | `day-03-lld-parking-lot` |
| 4 | Review: record yourself, rebuild the LLD cold | `day-04-review` |
