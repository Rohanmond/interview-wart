# EM round prep (round 2) + logistics

The one SDE-2 Frontend report (Nov 2026) describes round 2 as a technical conversation with an **Engineering Manager**: performance, architecture/scale thinking, curiosity about tech, and your past projects. Some loops add an HLD round or an HR/fit round after; ask the recruiter.

## 0. Before anything: email the recruiter (P0)

Copy, edit, send:

> Hi <name>, thanks for scheduling the interview for SDE II (Frontend), Opportunities. To prepare well, could you confirm:
> 1. The rounds, their order and duration?
> 2. For the machine-coding round, may I build in React, or is Vue 3 preferred? Which AI tools are allowed, and will I integrate with a live API (and are docs or credentials shared beforehand)?
> 3. Should I have a local project set up before the call?
> 4. Who will I be speaking with (role/team)?
> Thanks, Rohan

**Set up before the call:** a Vue 3 + Vite + TS + Pinia starter *and* a React starter, both running; your AI assistant signed in and tested with screen share; a REST client (curl, Bruno or Postman); notifications off; this repo's `npm run hl dev` working, as rehearsal.

## 1. Reported questions: have a 3–5 minute answer for each

| Question (reported, SDE-2 FE, Nov 2026) | Your prep |
| --- | --- |
| "What's the upcoming tech that excites you the most?" | Pick something you've actually used. Good fits for this team: AI-assisted UIs and agents in CRMs (HighLevel ships AI employees), Vue Vapor mode / signals-style fine-grained reactivity, the View Transitions API for board interactions. Tie it to a user problem, then say how you'd evaluate it before adopting it. |
| Fix the initial load time of a website | [design/03-initial-load.md](../design/03-initial-load.md) |
| A timer app running 100,000 timers | [design/02-100k-timers.md](../design/02-100k-timers.md) + `js/03` |

Likely follow-ups the EM can pull from the JD: "how would you build our pipeline board" ([design/01](../design/01-pipeline-board.md)), optimistic updates with rollback, rendering custom fields, live updates and conflicts, how you test, and how you debug production issues (they have on-call).

## 2. Your stories (STAR): write them in [`senior-frontend/behavioral/stories.md`](../../senior-frontend/behavioral/stories.md)

Map each to the JD. Every story needs **a number** (latency, bundle size, error rate, time saved).

| Prompt | JD line it proves |
| --- | --- |
| The most complex stateful UI you built: state model, what went wrong, the numbers | "complex, stateful interfaces, not just forms and CRUD" |
| A performance win you **measured** (profiled, not guessed) | "practical frontend performance knowledge… profiling" |
| A production bug you debugged; what you added afterwards (logging, alerts, a test) | on-call, postmortems, instrumentation |
| A time you changed a backend API to unblock your feature | "extend NestJS APIs… avoid over-fetching" |
| Pushing back on a design or product decision | "comfort with ambiguity" |
| A reusable component or design-system contribution | "contribute to the shared design system" |
| How you use AI tools day to day, and how you check their output | the AI-assisted coding round |
| **Why you're leaving / the layoff:** one calm sentence, then forward to what you want | every HM round |

## 3. "Why HighLevel?" (facts from the job posting; don't quote revenue, it isn't public)

- An all-in-one CRM and marketing platform that agencies white-label for their small-business clients; the posting describes it as an AI-powered business operating system, with roughly a million businesses served.
- Real scale: the posting cites billions of API hits a day, 250+ microservices, and a 2,000+ person remote-first team, about a third in R&D.
- **The Opportunities board is a genuinely hard frontend problem**: thousands of draggable cards, optimistic updates, schema-driven cards, multi-user edits. That's the kind of UI you want to own end to end, including the API changes.
- Your angle: 4.5 years of complex React/TS UIs; you've practised exactly these problems (show the repo if they ask for a portfolio; the JD lists GitHub as a plus).

## 4. Questions to ask the EM (pick 3)

1. How is the pipeline board rendered today, virtualised per column? What's the biggest pain point on large pipelines?
2. How do live updates reach the board, and how are conflicts resolved (versions, last write wins)?
3. How are custom fields described to the frontend? Is there a shared renderer in the design system?
4. Is Opportunities its own micro-frontend? How do releases and shared dependencies work?
5. What does on-call look like for this surface, and how much overlap with US time zones is expected?
6. What would someone in this role need to show in a year to be considered for SDE III?

## 5. Offer stage (directional only; ranges are self-reported and vary by source)

| Source | What it says |
| --- | --- |
| Glassdoor (India) | SDE II band roughly ₹18–27L; SDE 3 roughly ₹25–37L |
| Levels.fyi (India, software engineer) | median total comp around ₹34L; p25 ~₹28L, p75 ~₹44L (skews senior) |
| Levels.fyi (full-stack, India) | median around ₹26L |

For 4.5 years of experience at SDE II, a reasonable ask is the **upper part of the band**: decide your floor and target before the HR call. Get the **level in writing** (one report describes an SDE-3 interview downgraded to an SDE-2 offer). Ask how the stock component vests. I'm not a financial advisor; treat these as data points, not advice.

**Process notes from reports:** timelines range from 3 weeks to much longer, and a few candidates describe being ghosted after rounds. Follow up politely 3–4 working days after each round.
