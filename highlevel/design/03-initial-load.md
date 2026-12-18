# 03 · "What steps will you take to fix the initial load time?" (reported)

**Prompt:** Reported verbatim-ish in the HighLevel SDE-2 Frontend EM round (Nov 2026, Glassdoor). A classic. The trap is jumping straight to a list of tricks.

## Your 5-minute talk track (fill in, then say it out loud)

1. **Measure first:** which metric is bad (LCP? TTFB? INP during load?), for whom (p75 mobile? one region?), from where (RUM vs Lighthouse). Tools: ______.
2. **Read the waterfall:** what blocks the first render? ______ (render-blocking CSS/JS, fonts, API chains).
3. **Ship less JS:** route-level code splitting, ______, bundle analysis (`rollup-plugin-visualizer`), heavy deps (moment → date-fns, lodash → per-method), tree-shaking.
4. **Ship it faster:** HTTP/2 or 3, Brotli, CDN, long-cache hashed assets, `preload` the critical font/CSS, `preconnect` to the API and CDN.
5. **Show something sooner:** skeletons, critical CSS, SSR or streaming where SEO/first paint matters (a CRM app shell usually doesn't need SSR; say why).
6. **Fix API waterfalls:** parallelise calls, a BFF-shaped endpoint for the first screen (the JD: "reshaping payloads to avoid over-fetching"), cache in `localStorage`/SW for repeat visits.
7. **Images and third parties:** responsive sizes, lazy-load below the fold, defer chat widgets and analytics.
8. **Keep it fixed:** a performance budget in CI, RUM dashboards, alerts.

## Score yourself

- [ ] Started with measurement and a specific metric
- [ ] Explained one waterfall cause concretely
- [ ] At least one JS, network, rendering and API fix each
- [ ] Prioritised (what you'd do first and why)
- [ ] A number from your own past work ("cut LCP from X to Y by …"): put it in em-round/README.md
