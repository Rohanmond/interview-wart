# One scheduler for 100,000 timers

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| HighLevel SDE-2 Frontend, EM round (Nov 2026, Glassdoor): plan and architect a timer app that runs "100000 timers at a given point in time" | 30–40 min | One real `setTimeout` for everything, a min-heap, pause/resume, a crashing callback can't stop the rest |

## In plain words

The naive answer is `setTimeout` per timer. With 100,000 timers that's 100,000 browser timers, 100,000 closures, and the browser waking up constantly. The senior answer: **keep the timers in your own data structure and arm only ONE real `setTimeout`**, for whichever timer ends soonest.

```
timers (min-heap by endsAt):        real setTimeout
  ┌ #7  endsAt 1000 ┐  ← soonest ─────────▶ armed for 1000 ms
  │ #2  endsAt 1500 │
  │ #9  endsAt 1500 │
  └ … 99,997 more   ┘

at t=1000: fire #7, pop it, re-arm ONE setTimeout for #2 (1500)
at t=1500: fire #2 AND #9 together (everything already due), re-arm for the next
```

A **min-heap** (you built one: `tracks/01-dsa/structures/min-heap`) gives the soonest timer in O(1) and add/remove in O(log n). A sorted array would cost O(n) per insert, and 100,000 inserts take too long. The speed test checks this.

**Pause** means: remember how much time was left, take it out of the "running" set. **Resume** means: put it back with `endsAt = now + remaining`.

**Cancel** in a heap is awkward (you can't cheaply remove from the middle). The usual trick is **lazy deletion**: mark it cancelled in a `Map`, and skip it when it reaches the top.

## How to approach it

1. Keep `timers: Map<id, { endsAt, remaining?, paused, onDone }>` as the truth.
2. Keep a heap of `{ id, endsAt, seq }` ordered by `endsAt`, then `seq` (add order, so ties fire in the order they were added).
3. `arm()`: clear the current real timeout, peek the heap (skipping entries that are cancelled, paused or stale), and set ONE `setTimeout` for `endsAt - now` (at least 0).
4. When it fires: pop and run **every** entry whose `endsAt <= now`. Wrap each callback in `try/catch` so one bad timer can't block the rest. Then `arm()` again.
5. Pause: store `remaining = endsAt - now`, mark paused (its heap entry goes stale). Resume: new `endsAt`, push a fresh heap entry, `arm()`.

## Contract

```ts
const s = createTimerScheduler(clock?)   // clock defaults to { now: Date.now, setTimeout, clearTimeout }
s.add(durationMs, onDone) → id (number)
s.cancel(id) → boolean                   // false if it doesn't exist or already fired
s.pause(id); s.resume(id)
s.remaining(id) → number | undefined     // ms left; undefined once fired or cancelled
s.size                                   // timers not yet fired or cancelled (paused ones count)
```

## Rules

1. `onDone` runs once, after `durationMs`.
2. Timers fire in order of their end time. Timers ending at the same time fire in the order they were added.
3. **At most one real timeout is pending at any moment**, no matter how many timers exist.
4. `cancel` stops a timer from firing. Cancelling the soonest timer still lets the next one fire on time.
5. A paused timer never fires. `remaining` stays the same while paused, and resume continues from there.
6. A callback may call `add` (for example, to restart itself).
7. If a callback throws, the others still fire. Report the error with `console.error`.
8. Adding 100,000 timers and running them all finishes quickly (the test allows 1.5 s). That rules out a sorted array or scanning all timers on every tick.

## Run it

```bash
npm run hl watch -- timer-scheduler
npm run hl run -- js/03-timer-scheduler/solution.ts
```

## In the EM round, say this too (the UI half)

- **Rendering** 100,000 countdowns: don't keep 100,000 intervals updating the DOM. Store only `endsAt`, and compute `remaining = endsAt - now` when you render. Run ONE `requestAnimationFrame` (or 1 s) tick that re-renders only the **visible** rows (virtualise the list, exercise 04).
- **Background tabs** throttle timers to about once a minute. On `visibilitychange`, recompute from `endsAt` (never count ticks) and fire anything overdue.
- **Heavy work** goes in a Web Worker. Timers also survive reloads if you persist `endsAt`, not "seconds left".

## Follow-ups

1. Why `endsAt` (an absolute time) instead of decrementing a counter every second? (Ticks drift and get throttled; absolute times stay correct.)
2. What does a hierarchical **timing wheel** buy you over a heap? (O(1) add and cancel when there are millions of timers; it's what OS kernels and Kafka use.)
3. How would you test this without waiting real time? (An injected clock, or fake timers, like these tests.)
