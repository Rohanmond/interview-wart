# Question bank by round type

Company tags show where a question was reported. The ones already in this repo have a path.

## JS internals and polyfills

| Question | Reported at | In the repo |
| --- | --- | --- |
| debounce / throttle with options | Flipkart, Swiggy, Atlassian, Dream11 | `js/day-05` |
| memoize (resolver, async, nested args, TTL) | Atlassian, Uber, Zepto, Rippling, Meesho | `js/day-05` (Day 13 for nested + TTL) |
| Promise polyfill; all / allSettled / race / any | Dream11, Zeta, Flipkart, Adobe, PhysicsWallah | `js/day-06` |
| Concurrency-limited runner, retry with backoff, timeout / circuit breaker | Zeta, Uber, Rippling, MakeMyTrip, Atlassian, Flipkart | `js/day-07` |
| call / apply / bind, `new`, instanceof, Object.create | Atlassian, Flipkart, Cars24 | `tracks/02`, `js/day-08` |
| Infinite curry, generic curry, chainable calculator | Zepto, Paytm, Unacademy, MakeMyTrip | `js/day-08` |
| Dependency-aware task runner; EventEmitter; clearAllTimeout | Uber, LinkedIn | Day 9 |
| Deep clone, flatten, string path → object, JSON.stringify subset | Adobe, Zepto, Razorpay, Amazon | Days 12, 14 |
| localStorage with TTL, feature-flag client, A/B testing SDK | Flipkart, Atlassian | Days 13, 20 |
| Undo/redo history, LRU with pluggable eviction | Zeta, Atlassian, Groww | Day 15 |
| Custom hooks: useDebounce, useIsMounted, skip-first-render, useEffect polyfill | Swiggy, Razorpay, Paytm, Microsoft | Days 12, 20 |
| Output puzzles: hoisting/TDZ, closures in loops, `this`, promise vs timer order | Atlassian (Karat), ServiceNow, Cars24, MakeMyTrip | Days 10, 16 |

## Machine coding (60–120 min)

| Build | Reported at | Day |
| --- | --- | --- |
| Autocomplete / typeahead with every optimisation | MakeMyTrip, ServiceNow, Swiggy, UiPath, LinkedIn | 5 |
| Pagination with ellipsis; sortable data table | MakeMyTrip, smallcase, Zeta | 6 |
| File explorer / tree view (ARIA) | Atlassian, Cars24, Swiggy, Postman | 7 |
| Memory-pairs game; Grid Lights | Zeta; Cars24, Uber | 8 |
| Infinite-scroll feed with filters and error states | Swiggy, Atlassian, Dream11, Amazon | 9 |
| Tabs as a reusable package | Razorpay | 12 |
| N×N tic-tac-toe, K in a row, undo | Atlassian | 13 |
| Nested comments | Atlassian, ServiceNow | 15 |
| Stopwatch; queued progress bars; toast stack | MakeMyTrip, Navi, Razorpay | 16 |
| Multi-step / dynamic form | Microsoft, Meesho | 19 |
| E-commerce listing with cart (vanilla) | Flipkart | 20 |
| Calendar view; seat booking; log viewer | Uber; Exly; BrowserStack | 21–23 |

## Frontend system design

Autocomplete · news feed · chat (WhatsApp / Slack / Teams) · restaurant page with live order tracking · Kanban / JIRA board · design system · Google Calendar · e-commerce listing and product page · Google Docs · toast / notification system · JSON-driven form engine · video player with captions · ChatGPT-style streaming UI · offline-first email client · your current project's architecture.

## Backend-style HLD asked to frontend seniors (interface depth)

URL shortener · rate limiter · LRU / cache · WhatsApp · BookMyShow seat locking · Splitwise · feature-flag system · YouTube comments.

## Code review and debugging rounds

Review of your own machine-coding code line by line (Flipkart UI-2) · review a merge request async, then fix it live (GitLab) · debug a broken React app in the OA (Walmart SDE-3) · a debugging-focused HM round and "optimise this snippet from our codebase" (MakeMyTrip). Practice: `senior-frontend/code-review/`.

## Hiring manager, values, founder

Hardest project and what you'd rebuild · a performance fix with numbers · a production incident · disagreement and conflict · mentoring · tech debt · saying no with data · why startup vs big tech · how you used AI tools · why you're looking (layoff) · Atlassian values · Amazon leadership principles.
