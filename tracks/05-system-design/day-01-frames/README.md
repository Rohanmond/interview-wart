# Day 1 · Thu 10 Dec · Learn the frames + estimation drill

| Learn (60 min) | Apply (30 min) |
| --- | --- |
| [`guides/frames.md`](../guides/frames.md) + Hello Interview's [System Design in a Hurry](https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction) (read "Delivery framework" and "Core concepts") | Back-of-envelope estimation drill: 8 questions, checked by tests (±25%) |

Most candidates lose HLD rounds in the first 15 minutes: no requirements, no numbers. Today you build the habit.

## 1 · Learn

1. Read `guides/frames.md` end to end (15 min).
2. Read Hello Interview's delivery framework and core concepts (45 min). Take notes in `tracks/05-system-design/NOTES.md`.

## 2 · Apply: estimation drill

Open `estimation-drill.ts` and replace each `NaN` with your estimate. Do the arithmetic on paper or in your head **first**, rounding like you would at a whiteboard, then type it in. Then:

```bash
npm run design test -- day-01-frames
```

Each answer passes within ±25% of the exact value. That is the precision interviewers expect.

## 3 · Self-check, out loud

1. Say the 8 steps of the HLD frame from memory, with their time boxes.
2. Say what R-A-D-I-O stands for, with one example item each.
3. "1M requests per day is roughly how many per second?" Answer in under 5 seconds.
