# The three frames: HLD, frontend system design (RADIO), LLD

Every design round in the 44-company directory was graded on **structure + trade-offs**, not on drawing the "right" diagram. Use one of these frames every time, out loud, so the interviewer can follow and score you.

---

## 1 · HLD frame (60 minutes)

| Minute | Step | What you say or produce |
| --- | --- | --- |
| 0–5 | **Functional requirements** | 3–5 bullets, then confirm: "I'll focus on X and Y and skip Z, OK?" |
| 5–8 | **Non-functional requirements** | scale (DAU, QPS), latency target (p99), availability, consistency needs, durability |
| 8–13 | **Estimates** | read/write QPS (average and peak), storage over N years, bandwidth, cache size. Round aggressively. |
| 13–18 | **API** | 3–6 endpoints: method, path, request, response, status codes |
| 18–25 | **Data model** | entities, keys, indexes, and which DB and **why** |
| 25–35 | **High-level diagram** | client → LB → services → cache → DB → queue → workers. Name each box's job. |
| 35–55 | **Two deep dives** | the interviewer usually picks them; if not, pick the bottleneck: hot keys, consistency, failure, scaling writes |
| 55–60 | **Trade-offs and failure modes** | what breaks first at 10× load, what you would monitor, what you would build next |

Phrases that score: "the read path vs the write path", "this is the bottleneck because…", "I'd trade X for Y here because the requirement says…", "what happens when this box dies?"

### Estimation cheat sheet

| Fact | Value |
| --- | --- |
| Seconds per day | 86,400 ≈ **10⁵** (use 100k for speed) |
| Seconds per month | ~2.6M ≈ 2.5 × 10⁶ |
| 1M requests/day | ≈ 12 requests/s average |
| Peak | ≈ 2–3 × average (say which multiplier you use) |
| 1 KB × 1M | 1 GB |
| 1 KB × 1B | 1 TB |
| Redis single node | ~100k ops/s, memory-bound (tens of GB) |
| Postgres single node | thousands of simple writes/s; reads scale with replicas |
| A Node.js instance | ~1–5k simple RPS (I/O-bound); much less if CPU-bound |
| Same-region network round trip | ~0.5–1 ms; cross-continent ~100–150 ms |
| SSD random read | ~100 µs; memory read ~100 ns |

---

## 2 · Frontend system design: RADIO (60 minutes)

| Step | What to cover |
| --- | --- |
| **R**equirements | features in scope, devices, offline?, real-time?, a11y, i18n, SEO? |
| **A**rchitecture | component tree, rendering strategy (CSR / SSR / SSG / ISR / RSC), where state lives (server cache vs client store vs URL) |
| **D**ata model | client store shape (normalised entities by id), cache keys, what is derived vs stored |
| **I**nterface | API contracts: REST vs GraphQL, pagination (cursor), real-time channel (WebSocket / SSE / polling), error shapes |
| **O**ptimisations | performance budget (LCP < 2.5 s, INP < 200 ms, CLS < 0.1), code splitting, virtualisation, image strategy, caching (SWR), a11y, security (XSS, CSP, token storage), observability (RUM, error tracking) |

Your strongest story is the Simpplr Home dashboard: lazy widget registry, view and edit isolation, edit-session locking, and the 11.7 s → 9 s and 69 MB → 13 MB numbers. Use it whenever the problem allows.

---

## 3 · LLD script (45 minutes)

1. **Clarify (5 min):** list the use cases and say what you will not build.
2. **Entities (10 min):** nouns → classes; relationships (has-a, is-a); write them as a list or a quick UML sketch in `design.md`.
3. **Interfaces (10 min):** the behaviours that vary → interfaces, such as `PricingStrategy` or `SpotAllocationStrategy`. Name the pattern: Strategy, State, Observer, Factory, Command, Chain of Responsibility.
4. **Core flow in code (15 min):** the happy path end to end, with **runnable** code. Atlassian rejected a candidate whose Snake game did not run.
5. **Extend + concurrency (5 min):** "To add EV spots I only add a class, because…" and "two cars racing for the last spot: here is where the lock goes."

SOLID in one line each, to say while coding:

- **S**: one reason to change.
- **O**: extend by adding classes, not by editing switch statements.
- **L**: subtypes must not surprise callers.
- **I**: small interfaces.
- **D**: depend on interfaces, inject concrete classes.

---

## How to draw

Use [Excalidraw](https://excalidraw.com) (save the `.excalidraw` file next to your answer), or Mermaid inside `answer.md` (GitHub renders it):

````markdown
```mermaid
flowchart LR
  C[Client] --> LB[Load balancer] --> S[Shortener service]
  S --> R[(Redis)]
  S --> DB[(Postgres)]
```
````
