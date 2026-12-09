# Build 6.13 · Stopwatch with laps

| Time box | Sprint day | Reported at |
| --- | --- | --- |
| 30 min | Day 3 · Sat 12 Dec | Paytm Money SSE (start/pause/restart + cleanup questions), Postman senior FE R1 |

## The prompt

> Build a stopwatch: start, pause, resume, reset and laps. It must stay accurate even if the tab is in the background for a while, and it must not leak timers.

## Component contract

```tsx
export default function Stopwatch(): JSX.Element; // no props
```

| Element | Required |
| --- | --- |
| Display | an element with `role="timer"` whose text is `mm:ss.cc` (minutes, seconds, **centiseconds**, all zero-padded; centiseconds are floored) |
| Buttons | accessible names exactly: `Start`, `Pause`, `Resume`, `Reset`, `Lap` |
| Laps | `<ol aria-label="Laps">` with one `<li>` per lap, oldest first, text `Lap N · mm:ss.cc` (the **total** elapsed time when Lap was pressed) |

### States and which buttons exist

| State | Buttons shown | Notes |
| --- | --- | --- |
| idle (00:00.00) | `Start`, `Reset` (**disabled**) | initial state |
| running | `Pause`, `Lap` | display updates at least every 10 ms |
| paused | `Resume`, `Reset` | time is frozen |

`Reset` returns to idle: display `00:00.00`, laps cleared.

## Requirements

1. Starts at `00:00.00` in idle state.
2. `Start` begins counting. After 1,234 ms the display reads `00:01.23`.
3. `Pause` freezes the display. Time passing while paused is not counted.
4. `Resume` continues from the frozen value.
5. `Reset` (only enabled when paused) → `00:00.00`, laps cleared, back to idle.
6. `Lap` adds `Lap N · <total time>`, oldest first.
7. Minutes roll over: 65 s shows `01:05.00`.
8. **Drift-free:** compute elapsed time from `Date.now()` timestamps and do **not** count interval ticks. (`performance.now()` is the better choice in production, but the test moves the system clock, which only `Date.now()` follows.) The test jumps the clock by 5 s without firing your timers, simulating a background tab that throttled them, and then expects the display to catch up.
9. **No leaks:** after pausing, and after unmounting, no timers are left running.

## Files

| File | Who |
| --- | --- |
| `Stopwatch.tsx` | **You** |
| `StopwatchPage.tsx` | Given |
| `Stopwatch.test.tsx` | Given (uses fake timers, including `Date` and `performance`) |

```bash
npm run ui watch -- day-03-stopwatch
```

## Follow-ups interviewers ask

1. `setInterval` vs `requestAnimationFrame` vs `setTimeout` chains for the display. What happens to each in a background tab?
2. Why does a tick-counting stopwatch drift? Show it with the test for requirement 8.
3. Persist the running stopwatch across a page refresh using localStorage and a start timestamp.
4. Turn it into a `useStopwatch()` hook and a dumb component. What goes where?

## Done when

- [ ] All tests pass.
- [ ] You can explain requirement 8 and requirement 9 without notes.
