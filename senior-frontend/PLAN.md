# Plan: Days 5–30 (Mon 14 Dec 2026 – Fri 8 Jan 2027)

The doc's "Senior FE plan (from 14 Dec)" tab has the same table with Status dropdowns. Tick Status there, not here.

## Daily schedule (Mon–Sat)

| Time (IST) | Block | Output | Folder |
| --- | --- | --- | --- |
| 08:00–09:30 | DSA in JS | 2 problems, timed; say the complexity out loud | `tracks/01-dsa` |
| 09:45–11:45 | JS internals | 3 utilities from scratch (20 min each) with tests, then 10 output puzzles | `senior-frontend/js` |
| 12:00–14:30 | Machine coding | One 75–90 min timed build (alternating React + TS and vanilla), then a 15-min self-review | `senior-frontend/builds` |
| 15:15–17:00 | Frontend system design | One RADIO write-up + Excalidraw, explained out loud in 15 min | `senior-frontend/design` |
| 17:15–18:15 | Fundamentals or behavioral | Explain the day's topic in 5 min, or write and time one STAR story | `senior-frontend/behavioral` |
| 18:30–19:15 | Applications (from Day 8) | 5 applications + 2 referral DMs | |
| 21:00 | Status | Honest ticks in the doc | |

Code review and debugging exercises (`senior-frontend/code-review/`) are added to the fundamentals slot on Days 7, 9, 12, 14, 16 and 19.

Saturdays: a take-home or trial-day simulation replaces machine coding and design. Sundays: a mock loop with me, redo every Redo row, then rest.

## Days

Similar utilities are deliberately **spaced apart**, not done back to back: throttle comes 4 days after debounce, as a recall drill. Doing it from memory after a gap is what makes it stick, and it's how the interview tests it.


| Day | Date | JS internals | Build | Frontend design | Fundamentals · behavioral | DSA |
| --- | --- | --- | --- | --- | --- | --- |
| 5 | Mon 14 Dec | debounce, memoize (`js/day-05`) | Autocomplete (`tracks/03`, day-01) | RADIO + autocomplete (`design/day-05`) | 8 STAR headlines + 90-sec pitch | Top K (heap), hashing |
| 6 | Tue 15 Dec | MyPromise + all/allSettled/race/any (`js/day-06`) | Vanilla: data table + pagination (`builds/vanilla/day-06-data-table`) | News feed | Event loop, rendering pipeline, async vs defer | Sliding window |
| 7 | Wed 16 Dec | runWithLimit, retry, withTimeout (`js/day-07`) | React: file explorer (`builds/src/builds/day-07-file-explorer`) | Chat app (WhatsApp/Slack web) | STAR 1–3 + CR-01 review | Intervals |
| 8 | Thu 17 Dec | myNew/instanceof/create, curry, calc chain (`js/day-08`) | Vanilla: memory game + Grid Lights (`builds/vanilla/day-08-*`) | Restaurant page + live order tracking | Core Web Vitals in DevTools | Stack and strings |
| 9 | Fri 18 Dec | Throttle as a 15-min recall drill (`js/day-05/throttle`), dependency-aware task runner, EventEmitter, clearAllTimeout | React: infinite-scroll feed with error/empty/retry states | Kanban / JIRA board | Security: XSS, CSRF, CSP, CORS, JWT refresh + CR-02 review | Graphs, topo sort |
| 10 | Sat 19 Dec | 20 output puzzles | Take-home #1 (`take-home/day-10-watchlist`) | — | STAR 4–5 | Trees |
| 11 | Sun 20 Dec | **Mock 1** | Redo the Redo rows | | | |
| 12 | Mon 21 Dec | Deep clone, flatten, path → object | React: Tabs as a reusable package with Context | Design system | React internals; build useState/useEffect + Debug 01 | Heaps, quickselect |
| 13 | Tue 22 Dec | Memoize with a Map trie, TTL memoize, localStorage TTL | Vanilla: N×N tic-tac-toe, K in a row, undo | Google Calendar | Next.js rendering modes, hydration, SEO | Binary search |
| 14 | Wed 23 Dec | Array polyfills, JSON.stringify subset | React: virtualized 10k-row list | E-commerce listing + product page | Networking and caching + CR-03 review | Trees: views, LCA |
| 15 | Thu 24 Dec | Undo/redo history, LRU with pluggable eviction | Vanilla: nested comments | Google Docs | STAR 6 | Trie, group anagrams |
| 16 | Fri 25 Dec | Output marathon incl. useEffect order | React: stopwatch + progress queue (`tracks/03`) + toast stack | Toast / notification system | Bundling, micro-frontends + CR-04 review | 1-D DP |
| 17 | Sat 26 Dec | — | Take-home #2 (AI allowed, video walkthrough) + PR review | — | STAR 7 | 2-D DP |
| 18 | Sun 27 Dec | **Mock 2** (Uber style) | Redo | | Resume bullets with numbers | |
| 19 | Mon 28 Dec | TypeScript generics, conditional and mapped types | React + TS: multi-step form + OTP | JSON-driven form engine | Accessibility + Debug 02 | Linked list, min stack |
| 20 | Tue 29 Dec | Redux-like store, feature-flag client, A/B SDK | Vanilla: e-commerce listing with cart (Flipkart) | Video player with captions | Testing strategy | Union-find |
| 21 | Wed 30 Dec | Circuit breaker, priority pool, async flatten | React: calendar view | ChatGPT-style streaming UI | STAR 8 + layoff framing | 2 mediums in 45 min |
| 22 | Thu 31 Dec | Speed round: 10 × 12 min | React: seat booking with hold timer | Backend HLD: URL shortener, rate limiter, LRU | Node API design, JWT | Mixed |
| 23 | Fri 1 Jan | Review weak utilities (half day) | React: streaming log viewer | Backend HLD: WhatsApp + BookMyShow | Record all 8 stories | 1 hard |
| 24 | Sat 2 Jan | — | Trial-day simulation, 6 h (`take-home/`) | — | Product sense | |
| 25 | Sun 3 Jan | **Mock 3** (Atlassian style) | Redo | | | |
| 26 | Mon 4 Jan | Company pack: Atlassian, Razorpay, Zeta | Weakest React build, 60 min | Your project's architecture in 15 min | Values / LP mapping | Company-tagged |
| 27 | Tue 5 Jan | Company pack: Uber, Rippling | Weakest vanilla build | Offline-first email client | Resume deep dive | Company-tagged |
| 28 | Wed 6 Jan | TS + React internals rapid fire | Surprise React prompt | Mock design | Salary and notice answers | 2 timed |
| 29 | Thu 7 Jan | Mixed rapid fire | Surprise vanilla prompt | RADIO checklist review | Story polish | 2 timed |
| 30 | Fri 8 Jan | **Full 5-round mock**, then rest | | | | |

## January order

1. **5–16 Jan, warm-ups:** early-stage startups, smallcase, Cars24, Razorpay, Zepto, CRED, and remote companies with take-homes. At most 2 take-homes open at a time.
2. **12–23 Jan, core scale-ups:** Zeta, MakeMyTrip, Groww, Swiggy, Meesho, Walmart, Zomato. DSA-first loops (Dream11, Navi) last in this group.
3. **19–31 Jan, top targets:** Atlassian, Flipkart, Microsoft, LinkedIn, PhonePe, Adobe, Rippling, timed so offers land together.
4. **February:** Google, Amazon, Uber, after more trees, graphs and DP.

Ask every recruiter what each round really covers and whether AI tools are allowed.
