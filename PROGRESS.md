# Progress

Tick `[x]` when the tests pass or the item is done. Any AI working with you reads this first (see `AGENTS.md`). Add the score after the item, e.g. `(13/13)`.

## HighLevel interview (SDE II Frontend, Opportunities): do these first · plan in `highlevel/PLAN.md`

- [ ] Admin: recruiter email sent (format, React vs Vue, AI tools, API docs), starters ready (`highlevel/em-round/`)
- [ ] H1 Vue: warm-up TagInput (`highlevel/vue/00-vue-warmup`)
- [ ] H1 JS: get / set by path (`highlevel/js/01-get-path`)
- [ ] H1 Talk: fix initial load time, 5 min out loud (`highlevel/design/03-initial-load.md`)
- [ ] H2 Build (timed 60 min): contact search select + api.ts (`highlevel/vue/01-typeahead-select`)
- [ ] H2 Stories: complex stateful UI + measured perf win (`senior-frontend/behavioral/stories.md`)
- [ ] H2 JS: flatten / unflatten (`highlevel/js/02-flatten`)
- [ ] H3 JS: optimistic board brain (`highlevel/js/05-optimistic-board`)
- [ ] H3 Talk: "what tech excites you" + "why HighLevel" (`highlevel/em-round/`)
- [ ] H3 JS + talk: 100k timers (`highlevel/js/03-timer-scheduler` + `design/02-100k-timers.md`)
- [ ] H4 Build (timed 75 min): pipeline board (`highlevel/vue/02-kanban-board`)
- [ ] H4 JS: virtual list maths (`highlevel/js/04-virtual-range`)
- [ ] H4 Stories: production bug + backend change
- [ ] H4 Design: pipeline board, RADIO (`highlevel/design/01-pipeline-board.md`)
- [ ] H5 Build: custom fields form (`highlevel/vue/03-custom-fields`)
- [ ] H5 Design: live updates + conflicts (`highlevel/design/05-realtime-conflicts.md`)
- [ ] H5 Stretch: `applyRemote` in the kanban store
- [ ] H6 Mock round 1: typeahead from scratch in 45 min with AI, narrated
- [ ] H6 Mock round 2: EM round with an AI interviewer

## Carried over from Days 1–4

- [x] DSA: Two Sum (`tracks/01-dsa/day-01/0001-two-sum`)
- [x] DSA: Group Anagrams (`tracks/01-dsa/day-01/0049-group-anagrams`)
- [x] DSA: min-heap (11/11)
- [ ] Original Days 1–4 rows in Tracks 2, 3, 5 (optional catch-up; Days 5+ supersede them)

## Day 5 · Mon 14 Dec

- [x] JS: debounce (13/13)
- [x] JS: memoize (10/10)
- [ ] Build: Autocomplete (`tracks/03`, day-01)
- [ ] Design: RADIO + autocomplete (`design/day-05`)
- [ ] Fundamentals / behavioral: 8 STAR headlines + 90-sec pitch
- [x] DSA: hashing (Two Sum, Group Anagrams); Top K moved to Day 12

## Day 6 · Tue 15 Dec

- [ ] JS: MyPromise + all/allSettled/race/any (`js/day-06`)
- [x] Build: data table + pagination (20/25; summary, empty state, destroy + 4 review fixes → Day 11)
- [ ] Design: News feed
- [ ] Fundamentals / behavioral: Event loop, rendering pipeline, async vs defer
- [ ] DSA (2 problems): Sliding window

## Day 7 · Wed 16 Dec

- [x] JS: runWithLimit (8/8, hint 3)
- [ ] JS: retry + withTimeout (`js/day-07`)
- [ ] Build: React: file explorer (`builds/src/builds/day-07-file-explorer`)
- [ ] Design: Chat app (WhatsApp/Slack web)
- [ ] Fundamentals / behavioral: STAR 1–3
- [ ] DSA (2 problems): Intervals
- [x] Code review: CR-01 `useFetch` PR (attempt 1: 2.5/10; redo on Day 13)

## Day 8 · Thu 17 Dec

- [ ] JS: myNew/instanceof/create, curry, calc chain (`js/day-08`)
- [ ] Build: Vanilla: memory game + Grid Lights (`builds/vanilla/day-08-*`)
- [ ] Design: Restaurant page + live order tracking
- [ ] Fundamentals / behavioral: Core Web Vitals in DevTools
- [ ] DSA (2 problems): Stack and strings

## Day 9 · Fri 18 Dec

- [ ] JS: Throttle as a 15-min recall drill (`js/day-05/throttle`), dependency-aware task runner, EventEmitter, clearAllTimeout
- [ ] Build: React: infinite-scroll feed with error/empty/retry states
- [ ] Design: Kanban / JIRA board
- [ ] Fundamentals / behavioral: Security: XSS, CSRF, CSP, CORS, JWT refresh
- [ ] DSA (2 problems): Graphs, topo sort
- [ ] Code review: CR-02 product search PR, 30 min (`code-review/cr-02-product-search`)

## Day 10 · Sat 19 Dec

- [ ] JS: 20 output puzzles
- [ ] Build: Take-home #1 (`take-home/day-10-watchlist`)
- [ ] Fundamentals / behavioral: STAR 4–5
- [ ] DSA (2 problems): Trees

## Day 11 · Sun 20 Dec

- [ ] JS: **Mock 1**
- [ ] Build: Redo the Redo rows
- [ ] Redo: data table: summary line, empty state, destroy, + review fixes (state in one place, `for…of columns`, types)

## Day 12 · Mon 21 Dec

- [ ] JS: Deep clone, flatten, path → object
- [ ] Build: React: Tabs as a reusable package with Context
- [ ] Design: Design system
- [ ] Fundamentals / behavioral: React internals; build useState/useEffect
- [ ] DSA (2 problems): Heaps, quickselect
- [ ] Debug: Debug 01 cart state bugs, 40 min (`builds/src/debug/debug-01-cart`)
- [ ] Redo: `runWithLimit` from memory, 15 min, no notes (`js/day-07/run-with-limit`; used hint 3 on Day 7)
- [ ] DSA: Top K Frequent with your heap, then the bucket version (`tracks/01-dsa/day-01/0347-top-k-frequent-elements`; moved from Day 5 to space it after the heap)

## Day 13 · Tue 22 Dec

- [ ] JS: Memoize with a Map trie, TTL memoize, localStorage TTL
- [ ] Build: Vanilla: N×N tic-tac-toe, K in a row, undo
- [ ] Design: Google Calendar
- [ ] Fundamentals / behavioral: Next.js rendering modes, hydration, SEO
- [ ] DSA (2 problems): Binary search
- [ ] Redo: CR-01 `useFetch` review from scratch, 30 min; target 7/10 (`code-review/cr-01-use-fetch`, move `review.md` aside first)

## Day 14 · Wed 23 Dec

- [ ] JS: Array polyfills, JSON.stringify subset
- [ ] Build: React: virtualized 10k-row list
- [ ] Design: E-commerce listing + product page
- [ ] Fundamentals / behavioral: Networking and caching
- [ ] DSA (2 problems): Trees: views, LCA
- [ ] Code review: CR-03 modal PR, 30 min (`code-review/cr-03-modal`)

## Day 15 · Thu 24 Dec

- [ ] JS: Undo/redo history, LRU with pluggable eviction
- [ ] Build: Vanilla: nested comments
- [ ] Design: Google Docs
- [ ] Fundamentals / behavioral: STAR 6
- [ ] DSA (2 problems): Trie, group anagrams

## Day 16 · Fri 25 Dec

- [ ] JS: Output marathon incl. useEffect order
- [ ] Build: React: stopwatch + progress queue (`tracks/03`) + toast stack
- [ ] Design: Toast / notification system
- [ ] Fundamentals / behavioral: Bundling, micro-frontends
- [ ] DSA (2 problems): 1-D DP
- [ ] Code review: CR-04 vanilla infinite scroll PR, 30 min (`code-review/cr-04-infinite-scroll`)

## Day 17 · Sat 26 Dec

- [ ] Build: Take-home #2 (AI allowed, video walkthrough) + PR review
- [ ] Fundamentals / behavioral: STAR 7
- [ ] DSA (2 problems): 2-D DP

## Day 18 · Sun 27 Dec

- [ ] JS: **Mock 2** (Uber style)
- [ ] Build: Redo
- [ ] Fundamentals / behavioral: Resume bullets with numbers

## Day 19 · Mon 28 Dec

- [ ] JS: TypeScript generics, conditional and mapped types
- [ ] Build: React + TS: multi-step form + OTP
- [ ] Design: JSON-driven form engine
- [ ] Fundamentals / behavioral: Accessibility
- [ ] DSA (2 problems): Linked list, min stack
- [ ] Debug: Debug 02 OTP timer + search race, 40 min (`builds/src/debug/debug-02-countdown-search`)

## Day 20 · Tue 29 Dec

- [ ] JS: Redux-like store, feature-flag client, A/B SDK
- [ ] Build: Vanilla: e-commerce listing with cart (Flipkart)
- [ ] Design: Video player with captions
- [ ] Fundamentals / behavioral: Testing strategy
- [ ] DSA (2 problems): Union-find

## Day 21 · Wed 30 Dec

- [ ] JS: Circuit breaker, priority pool, async flatten
- [ ] Build: React: calendar view
- [ ] Design: ChatGPT-style streaming UI
- [ ] Fundamentals / behavioral: STAR 8 + layoff framing
- [ ] DSA (2 problems): 2 mediums in 45 min

## Day 22 · Thu 31 Dec

- [ ] JS: Speed round: 10 × 12 min
- [ ] Build: React: seat booking with hold timer
- [ ] Design: Backend HLD: URL shortener, rate limiter, LRU
- [ ] Fundamentals / behavioral: Node API design, JWT
- [ ] DSA (2 problems): Mixed

## Day 23 · Fri 1 Jan

- [ ] JS: Review weak utilities (half day)
- [ ] Build: React: streaming log viewer
- [ ] Design: Backend HLD: WhatsApp + BookMyShow
- [ ] Fundamentals / behavioral: Record all 8 stories
- [ ] DSA (2 problems): 1 hard

## Day 24 · Sat 2 Jan

- [ ] Build: Trial-day simulation, 6 h (`take-home/`)
- [ ] Fundamentals / behavioral: Product sense

## Day 25 · Sun 3 Jan

- [ ] JS: **Mock 3** (Atlassian style)
- [ ] Build: Redo

## Day 26 · Mon 4 Jan

- [ ] JS: Company pack: Atlassian, Razorpay, Zeta
- [ ] Build: Weakest React build, 60 min
- [ ] Design: Your project's architecture in 15 min
- [ ] Fundamentals / behavioral: Values / LP mapping
- [ ] DSA (2 problems): Company-tagged

## Day 27 · Tue 5 Jan

- [ ] JS: Company pack: Uber, Rippling
- [ ] Build: Weakest vanilla build
- [ ] Design: Offline-first email client
- [ ] Fundamentals / behavioral: Resume deep dive
- [ ] DSA (2 problems): Company-tagged

## Day 28 · Wed 6 Jan

- [ ] JS: TS + React internals rapid fire
- [ ] Build: Surprise React prompt
- [ ] Design: Mock design
- [ ] Fundamentals / behavioral: Salary and notice answers
- [ ] DSA (2 problems): 2 timed

## Day 29 · Thu 7 Jan

- [ ] JS: Mixed rapid fire
- [ ] Build: Surprise vanilla prompt
- [ ] Design: RADIO checklist review
- [ ] Fundamentals / behavioral: Story polish
- [ ] DSA (2 problems): 2 timed

## Day 30 · Fri 8 Jan

- [ ] JS: **Full 5-round mock**, then rest
