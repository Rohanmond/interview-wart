# 02 · 100,000 timers (reported)

**Prompt:** Reported in the HighLevel SDE-2 Frontend EM round (Nov 2026, Glassdoor): plan the architecture of a timer app that can run 100,000 timers at once.

Build js/03 first: the code makes the answer concrete.

## Your 5-minute talk track (fill in, then say it out loud)

1. **Clarify:** What is a timer here: countdowns shown on screen, or callbacks that fire? Do they survive a reload? How many are visible at once?
2. **The naive version and why it breaks:** 100,000 `setInterval`s → ______.
3. **Data:** store `endsAt` (absolute), not "seconds left", because ______.
4. **Scheduling:** one real timeout, armed for the soonest timer; a min-heap gives ______.
5. **Rendering:** ______ (one tick, virtualisation, only visible rows update).
6. **Background tabs:** browsers throttle timers in hidden tabs; on `visibilitychange` ______.
7. **Scale further:** a Web Worker for the scheduling, persistence in IndexedDB, a timing wheel for millions.

## Score yourself

- [ ] Named the cost of 100k intervals (CPU wake-ups, memory, layout thrash)
- [ ] Absolute end times, no tick counting
- [ ] Heap or timing wheel with the right complexity
- [ ] Rendering separated from scheduling
- [ ] Background-tab throttling and reload survival
- [ ] Said how you'd test it (an injected clock or fake timers)
