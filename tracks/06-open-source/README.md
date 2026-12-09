# Track 6 · Open source (45 min a day)

**Goal by 8 Jan 2027:** 2–4 **merged** PRs that touch backend, fullstack or AI code in recognisable repos, plus a 2-minute interview story for each. One merged backend PR in a repo like Twenty or Cal.com is worth more in a hiring-manager round than ten docs fixes.

The slot is **18:30–19:15** daily, after job search and before JS. Sundays are for logging and replying to reviews only.

## The shortlist (`src/repos.ts`)

| Repo | Category | Stack | Why it fits you | Setup |
| --- | --- | --- | --- | --- |
| [twentyhq/twenty](https://github.com/twentyhq/twenty) | backend / fullstack | React + TS; NestJS + GraphQL + Postgres | closest to your dealership app (GraphQL + Postgres) | medium |
| [calcom/cal.com](https://github.com/calcom/cal.com) | backend / fullstack | Next.js, tRPC, Prisma, Postgres | best-known fullstack TS repo | hard |
| [formbricks/formbricks](https://github.com/formbricks/formbricks) | backend / fullstack | Next.js, Prisma, Postgres | easiest setup, so aim for your first merge here | easy |
| [novuhq/novu](https://github.com/novuhq/novu) | backend / fullstack | NestJS, queues, React | a real notification system (prep for the Day 8 HLD) | medium |
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | applied AI | Next.js, Postgres, ClickHouse | LLM traces, costs and evals; links to your spend-cap story | medium |
| [mastra-ai/mastra](https://github.com/mastra-ai/mastra) | applied AI | TypeScript agent framework | agents and RAG without Python | easy |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | applied AI | TS CLI + web viewer (LLM evals) | small, self-contained PRs (providers, assertions) | easy |
| [modelcontextprotocol/typescript-sdk](https://github.com/modelcontextprotocol/typescript-sdk) | applied AI | TypeScript MCP SDK | MCP is the 2026 talking point for AI tooling | easy |
| [hoppscotch/hoppscotch](https://github.com/hoppscotch/hoppscotch) | India | Vue/Nuxt + NestJS | Indian-origin and widely recognised | medium |
| [SigNoz/signoz](https://github.com/SigNoz/signoz) | India | React/TS frontend, Go backend | Indian-founded, merges PRs fast | medium |
| [appwrite/appwrite](https://github.com/appwrite/appwrite) | India | BaaS; TS SDKs + Svelte console | Indian-origin; TS work lives in the SDK and console repos | medium |

Re-check activity yourself before investing time. Issue lists change daily, and a repo that was welcoming in 2025 may have stopped reviewing outside PRs.

## Find issues (runnable)

```bash
export GITHUB_TOKEN=$(gh auth token)       # optional but much faster (brew install gh && gh auth login)
npm run oss find                            # open, unassigned, recently updated beginner issues in every repo
npm run oss find -- applied-ai              # one category: backend-fullstack | applied-ai | india
npm run oss find -- twentyhq/twenty         # one repo
npm run oss find -- --days 30               # only issues active in the last 30 days
npm run oss find -- --labels                # which beginner labels each repo really uses (then edit src/repos.ts)
npm run oss test                            # tests for the finder itself
```

## Choosing an issue that makes a good interview story

Prefer issues you can explain as **problem → decision → result**:

- **Backend:** add or fix an API endpoint with validation and tests; fix an N+1 query; add a missing index or a migration; fix pagination; improve error handling; add a webhook retry.
- **Fullstack:** a feature that touches the UI **and** the API, such as a new filter backed by a query param and a DB query.
- **Applied AI:** add an LLM provider or model option, fix token or cost accounting, add an eval assertion, or improve how a streaming response is handled.

Avoid pure typo or docs fixes as your main PRs. They are fine as a warm-up for learning a repo's PR process.

## 4-week plan (matches the doc's Track 6 tab)

| Week | Dates | Focus | Output |
| --- | --- | --- | --- |
| 1 | 10–13 Dec | Run the finder, set up Formbricks and Twenty locally, claim 2 issues | 2 claims logged |
| 2 | 14–20 Dec | Formbricks fix → PR #1; Twenty backend issue → PR #2 | 2 PRs open |
| 3 | 21–27 Dec | Applied AI: Langfuse or promptfoo issue → PR #3 | 3 PRs open, reviews answered |
| 4 | 28 Dec–3 Jan | Review rounds; India-relevant repo (Hoppscotch / SigNoz) → PR #4 | 2+ merged |
| Wrap | 4–8 Jan | Resume, LinkedIn and GitHub profile updates; rehearse 2 stories | stories ready |

## Files

- `CONTRIBUTIONS.md`: your log and interview stories. Update it every time a status changes.
- `PR_CHECKLIST.md`: run through it before every PR.

## Putting it on your resume

Add one section line once something merges:

> **Open source:** Merged PRs to **Twenty** (GraphQL API: added X with tests) and **Langfuse** (LLM cost tracking for Y). [links]

Pin the repos on your GitHub profile, and mention the strongest PR in your "why fullstack" answer.
