# Take-home #1 · Stock watchlist (4 hours)

Modelled on reported take-homes from Groww (a React app with API, caching, debounce, pagination, deployed), Deel (3–5 hours where "optional" tests are expected) and Atlan (judged on UX and performance).

**Time box:** 4 hours of building, plus 20 minutes for the README. Start a timer. Stop when it ends, and write down what you'd do next.

## The brief

Build a small web app where a user can search for stocks, add them to a watchlist, and see a detail page for each one.

**Stack:** Next.js (App Router) + TypeScript. Use any state or data library you like; say why in the README.

**Data:** there is no real market API. Write a mock API inside the app (route handlers under `app/api/`) from a JSON file of 200 fake tickers. Add **random latency (100–1,500 ms)** and a **10% random 500 error** so your loading, error and retry states are real.

## Must have

1. **Search:** a debounced input that calls `/api/search?q=`, shows suggestions, handles race conditions, and supports the keyboard.
2. **Watchlist page:** add and remove stocks. It persists across reloads (localStorage is fine; say what you'd do with a backend). Sort by name or by change %. Paginate or virtualise at 50+ items.
3. **Detail page** `/stock/[symbol]`: server-rendered, with name, price, change and a simple 30-day chart (any library, or SVG). Correct `<title>` and meta description.
4. **Every async view** has loading, empty and error states, with a retry.
5. **Tests:** unit tests for your data logic and at least 2 component tests (Vitest + Testing Library), plus 1 Playwright smoke test for search → add → watchlist.
6. **Deployed** on Vercel (or similar), with the URL in the README.

## Good to have (pick at most two, and say why you picked them)

- Prices refresh every 10 s on the watchlist, paused when the tab is hidden.
- Optimistic add/remove with rollback when the mock API fails.
- Dark mode that respects `prefers-color-scheme`.
- Lighthouse ≥ 90 on mobile for the detail page.

## README (graders read this first)

- How to run, test and deploy it
- Architecture in 5 bullets: folders, data flow, where state lives
- **Trade-offs:** 3 decisions, what you rejected, and why
- What you'd do with 4 more hours
- Where you used AI tools, if you did

## How it is graded (what reviewers reported caring about)

| Area | Weight | Looks like |
| --- | --- | --- |
| Works end to end | 25% | Every must-have, no console errors, deployed |
| Code structure | 20% | Clear folders, small components, logic out of components, good names |
| Async and failure handling | 15% | Races, retries, loading/empty/error states |
| Tests | 15% | Meaningful tests, not snapshots of everything |
| UX and accessibility | 10% | Keyboard, labels, focus, responsive |
| README and trade-offs | 15% | You can defend every choice, including each `useMemo` |

## Submission

- Repo URL:
- Deployed URL:
- Time spent:
- Then paste both links in chat. I'll review it like a startup's senior engineer and ask the follow-up questions you'd get in the review call.
