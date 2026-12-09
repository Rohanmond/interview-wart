# Sprint index: where each day's work lives

Day-by-day statuses are tracked in the playbook doc's **30-Day Sprint** tabs. Set each row's Status there every night, because the 08:07 IST reminder reads it. This file maps each day to its folders in the repo.

**Batch 1 (this copy): Days 1–4.** Days 5–10 arrive as batch 2 before Mon 14 Dec. Ask in chat: "next batch".

| Day | Date | DSA (`tracks/01-dsa`) | JS & React (`tracks/02-js-react`) | Machine coding (`tracks/03-machine-coding/ui`) | Backend & DB (`tracks/04-backend-db/labs`) | System design (`tracks/05-system-design`) | Open source (`tracks/06-open-source`) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Thu 10 Dec | `day-01/0001-two-sum` · `0049-group-anagrams` · `0347-top-k-frequent-elements` | `day-01/11-debounce` · `12-throttle` · `THEORY.md` | `src/builds/day-01-autocomplete` (+ `vanilla/autocomplete`) | `day-01-rest-status-codes` | `day-01-frames` | `npm run oss find`; shortlist 5 issues |
| 2 | Fri 11 Dec | `day-02/0238-…` · `0128-…` · `0560-…` | `day-02/13-memoize` · `14-curry` · `THEORY.md` | `src/builds/day-02-select` | `day-02-event-loop` | `day-02-hld-url-shortener` | Set up Formbricks locally |
| 3 | Sat 12 Dec | `day-03/0167-…` · `0015-3sum` · `0042-…` | `day-03/16-call-apply-bind` · `17-once` · `18-this-puzzles` · `THEORY.md` | `src/builds/day-03-stopwatch` · `day-03-progress-queue` | `day-03-streams` | `day-03-lld-parking-lot` | Set up Twenty locally (Docker) |
| 4 | Sun 13 Dec | `day-04/REVIEW.md` + mock | `day-04/REVIEW.md` (blind rewrite) | Redo 6.1 from scratch | `day-04-teach-back` (with me) | `day-04-review` | Claim 2 issues; log them in `CONTRIBUTIONS.md` |

## Daily loop (about 9.5 h, matching the doc's schedule)

```bash
git pull                                   # get new batches
npm run dsa watch -- 0001-two-sum          # 08:00 DSA
npm run be watch -- day-01-rest            # 10:45 Backend
npm run dev                                # 13:15 Machine coding (UI :5173, API :4000)
npm run ui watch -- day-01-autocomplete
npm run design watch -- day-01-frames      # 16:00 Design
npm run oss find                           # 18:30 Open source (45 min)
npm run js watch -- 11-debounce            # 20:00 JS & React
git add -A && git commit -m "day-01: dsa 3/3, js 2/2, mc ✅ 55min, be ✅, design ✅"   # 21:00
```
