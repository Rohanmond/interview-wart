# Senior frontend prep

Everything for the senior frontend plan (Days 5–30, Mon 14 Dec 2026 to Fri 8 Jan 2027) lives in this folder. DSA stays in `tracks/01-dsa`, 2 problems a day.

| Folder | What's inside | Command |
| --- | --- | --- |
| [`PLAN.md`](PLAN.md) | The day-by-day plan (same as the "Senior FE plan" tab in the doc) and the daily schedule | |
| [`research/`](research/) | What Indian big-tech, scale-up and startup loops ask: round maps, question banks, trickiest problems, rejection patterns, senior signals, sources | |
| [`js/`](js/) | JS-internals round: utilities and polyfills with specs and tests, one folder per day | `npm run sjs watch -- <name>` |
| [`builds/`](builds/) | Machine-coding round: React + TS builds and vanilla JS builds, timed, with tests and a browser lab | `npm run sfe dev`, `npm run sfe watch -- day-07` |
| [`design/`](design/) | Frontend system design (RADIO): a template and one prompt per day with what to cover and what interviewers push on | write `answers/day-XX.md` |
| [`code-review/`](code-review/README.md) | Code review rounds: review realistic PRs (write comments, get graded) and debug-and-fix buggy React with failing tests | `npm run ai -- cr-01` · `npm run sfe watch -- debug-01` |
| [`behavioral/`](behavioral/) | Hiring-manager and values rounds: STAR template, 8 story slots, project pitch, question bank | |
| [`take-home/`](take-home/) | Startup-style take-homes and trial days (Days 10, 17, 24) | |
| [`mocks/`](mocks/) | How the Sunday mock loops with me run | |

## The daily loop

```bash
git pull                                   # new batches land here
npm install                                # after a pull that added packages
npm run dsa watch -- <problem>             # 08:00  DSA in JS (tracks/01-dsa)
npm run sjs watch -- day-05                # 09:45  JS internals: all of today's utilities
npm run sfe dev                            # 12:00  open the build lab on :5174
npm run sfe watch -- day-07                # 12:00  the build's tests
# 15:15  design: copy design/TEMPLATE.md to design/answers/day-05.md, fill it, then explain it out loud
# 17:15  fundamentals or behavioral/stories.md
git add -A && git commit -m "day-05: js 3/3, build ✅ 70 min, design ✅" && git push
```

To get a review from any AI: `npm run ai -- <name>` (e.g. `memoize`, `day-07-file-explorer`, `day-05-autocomplete`) copies the spec, your code and your test results to the clipboard. Paste it and type "check". Start a session with `npm run ai -- today`. Tick items in [`../PROGRESS.md`](../PROGRESS.md). Setup for ChatGPT is in [`../ai/README.md`](../ai/README.md).

## Batches

This first batch covers Days 5–8 in `js/` and `builds/`, every design prompt up to Day 9, and the take-home brief for Day 10. Ask in chat for the next batch.

## Rules for every utility and build

1. **Start a timer.** The time box is in each README. When it runs out, stop and write the retro.
2. **Contract first:** say the API and edge cases out loud before typing, as you would in the round.
3. **No AI while solving.** Use it afterwards to compare. Interviewers at Vercel ban it; Composio grades how you use it. Practise both, but separately.
4. **Every test green or an honest Redo** in the doc's Status column.
