# Trickiest problems, rejection patterns, senior signals

## Problems that caused rejections

| Problem | Where | Why it bites |
| --- | --- | --- |
| Memoize every argument (objects too) with a trie of Maps | Uber screening | Needs `Map`/`WeakMap` nesting and an end-of-args marker |
| Async runner that respects a dependency graph, plus a concurrency limit | Uber | Topological order and async scheduling at once |
| DP on trees; a two-player minimax game | Uber SDE-2 | LeetCode-hard inside a frontend loop |
| "Is DOM node A inside node B?" (needed a hint) | LinkedIn IC3 | The hint was cited in the rejection |
| Autocomplete design, then build it | LinkedIn IC3 | Rejected for weak senior signals in design |
| K-in-a-row on an N×N board, with undo | Atlassian | Generalising the win check + command pattern |
| Restaurant feed with infinite scroll + filters in 2 h | Swiggy | Rejected for missing error boundaries and API fallback states |
| Tabs refactored into a package with Context | Razorpay | Component API design under time pressure |
| A scalable cache from a one-line spec | Groww | FIFO eviction judged "not scalable": wanted a pluggable policy |
| Find the LCP element on flipkart.com; debug INP | Flipkart UI-2 | Live DevTools fluency |
| Two DSA problems in 45 minutes | Dream11, PhonePe | Time-boxing |
| "A time everyone disagreed with you" | Amazon Bar Raiser | No prepared story |

## Why senior candidates get rejected

1. **Design without senior signals:** boxes without trade-offs, numbers, failure states or a performance budget.
2. **Needing hints** in DSA or DOM questions.
3. **Unfinished builds:** no loading, error or empty states; structure that can't extend when the spec changes; vague names, `.then` chains, logic inside components.
4. **Vanilla JS and browser gaps:** React-only engineers stumble in Flipkart's and Atlassian's no-framework rounds and on DevTools questions.
5. **Thin or repeated stories** in HM and values rounds.
6. **Shallow full-stack answers** at startups: Node, JWT refresh, Next.js rendering.
7. **Round labels that lie:** Zeta's "DSA" round was Promises. Prepare everything for every slot.

## Senior-signals checklist

- **JS round:** state the API contract → handle errors, cancellation, `this`, argument identity → give complexity → write 3 quick tests → explain microtask vs macrotask timing unprompted.
- **Machine coding:** 3–5 min on requirements and the component tree → decide state ownership → working must-haves by ~60% of the time → loading/error/empty states → a11y (labels, keyboard, ARIA) → name the perf levers (memo, virtualisation, debounce) → say how it extends.
- **System design (RADIO):** requirements (≤10% of the time) → architecture → data model → API → optimisations (~40%). Quantify users, payloads and request rates. Justify rendering mode and transport. Normalised cache, optimistic updates with rollback. A Core Web Vitals budget (good LCP is 2.5 s or less). A11y, i18n, security, offline, failure UI, observability, rollout behind flags.
- **DSA:** clarify → brute force → optimal → clean JS → dry-run the edge cases, without hints.
- **HM / values:** situation → your decision → the trade-off → a measurable result → what you'd change. Use a different story in each round.
