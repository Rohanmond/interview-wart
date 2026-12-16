# Debug 02 · OTP timer that freezes, search that shows the wrong results

| Asked at | Time box | What it trains |
| --- | --- | --- |
| Walmart (React debugging OA), MakeMyTrip (debugging round), Swiggy/Zomato login flows (OTP resend timers are everywhere in Indian apps) | 40 min | Stale closures, effect cleanup, and async races, the three most common React bugs in real code |

## What it should do

**Part A · `OtpResend`** (the "Resend code in 0:30" line under an OTP input):

```
Didn't get the code? Resend in 0:30  → 0:29 → … → 0:01 → [Resend code] (enabled)
```

- Counts down once per second from `seconds`, shown as `m:ss`.
- At 0 it stops (never negative) and the **Resend code** button becomes enabled.
- Clicking **Resend code** calls `onResend()` and restarts the countdown.
- If the parent changes the `seconds` prop, the countdown restarts from the new value.
- Unmounting leaves **no timers running**.

**Part B · `CitySearch`** (search as you type):

```
[ ban          ]   Searching…
 • Bangalore
 • Banda
```

- Every change calls `search(query)` (a function passed in, which returns a promise of city names) and shows `Searching…` while it's pending.
- The list always shows the results for **what's currently in the box**, even if an older request finishes later.
- If a search fails, show `Something went wrong` and hide `Searching…`.

## The problem

QA says: "the timer goes 0:30 → 0:29 and freezes", "after leaving the page the console shows timers still running", "Resend doesn't restart it", "typing fast shows results for a shorter word", and "Searching… never goes away when the API errors". [`OtpResend.tsx`](OtpResend.tsx) and [`CitySearch.tsx`](CitySearch.tsx) have **6 bugs** between them.

## Rules

Same as Debug 01: fix the components only, never the tests; fix root causes; one line per bug below.

```bash
npm run sfe watch -- debug-02
```

## Root causes (fill in)

1.
2.
3.
4.
5.
6.

## Follow-ups interviewers ask

1. Why did `setLeft(left - 1)` freeze at one less than the start? Name the concept.
2. Two ways to fix a search race; which do you prefer and why? (Ignore stale responses vs abort the request.)
3. The timer drifts when the tab is in the background. How do you make the displayed time accurate? (Store the end time; compute `end - Date.now()` on each tick.)
