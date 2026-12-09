# Build 6.14 · Queued progress bars

| Time box | Sprint day | Reported at |
| --- | --- | --- |
| 45 min | Day 3 · Sat 12 Dec | Navi UI Engineer-2 (round 2: progress bar that completes in n seconds, with queueing), a GreatFrontEnd classic |

## The prompt

> A button adds a progress bar. Each bar fills from 0 to 100% in `durationMs`. If a bar is already filling, a new one waits until the previous one is done: one at a time, in order. Then make the number that can fill at the same time configurable.

## Component contract

```tsx
export interface ProgressQueueProps {
  durationMs?: number;  // default 2000
  concurrency?: number; // default 1 (stretch: support more)
}
export default function ProgressQueue(props: ProgressQueueProps): JSX.Element;
```

| Element | Required |
| --- | --- |
| Add button | accessible name `Add progress bar` |
| Each bar | `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow` = an **integer** from 0 to 100 |

## Requirements

### Core

1. No bars initially.
2. Clicking `Add progress bar` adds a bar at 0.
3. The first bar fills **linearly** over `durationMs`: at half the duration it reads about 50 (45–55 accepted), and at the full duration it reads 100.
4. A second bar stays at 0 while the first is filling, then starts once the first reaches 100.
5. Five clicks in a row: the bars fill strictly one after another. Shortly after 5 × `durationMs`, all read 100.
6. Bars added after the queue is empty start immediately.
7. No timers left after unmount.

### Stretch

- S1 · `concurrency={3}`: up to 3 bars fill at the same time, and the 4th waits for the first free slot.
- S2 · A `Pause` / `Resume` toggle button that freezes every running bar.

## Files

| File | Who |
| --- | --- |
| `ProgressQueue.tsx` | **You** |
| `ProgressQueuePage.tsx` | Given |
| `ProgressQueue.test.tsx` | Given |

```bash
npm run ui watch -- day-03-progress-queue
```

## Follow-ups interviewers ask

1. One timer for all bars, or one per bar? Discuss the trade-offs.
2. CSS transition vs JS-driven width: which is smoother, and which is testable?
3. Model it as a **task queue** (Playbook §5 #5, the concurrency-limited runner). Reuse that logic here.
4. What re-renders on each tick, and how do you keep that cheap with 100 bars?

## Done when

- [ ] Core tests pass. S1 if time allows.
