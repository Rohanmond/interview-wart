# HighLevel design prompts

Use the RADIO template: [`senior-frontend/design/TEMPLATE.md`](../../senior-frontend/design/TEMPLATE.md) (Requirements → Architecture → Data model → Interface → Optimisations). Write your answers in `answers/<file>.md`, in your own words, then ask for a review (`npm run ai -- highlevel/design/<file>.md`).

| # | Prompt | Why it's here | Time |
| --- | --- | --- | --- |
| 01 | [Pipeline board at scale](01-pipeline-board.md) | **This team's product.** The most likely "how would you build X at scale" in the EM round | 45 min |
| 02 | [100,000 timers](02-100k-timers.md) | **Reported** in the SDE-2 FE EM round (Nov 2026) | 20 min talk + js/03 |
| 03 | [Fix the initial load time](03-initial-load.md) | **Reported** in the SDE-2 FE EM round (Nov 2026) | 15 min talk |
| 04 | [Custom fields renderer](04-custom-fields.md) | JD: "customer-defined schemas" | 30 min |
| 05 | [Live updates and conflicts](05-realtime-conflicts.md) | JD: "several people move deals in the same pipeline at once" | 30 min |

02 and 03 are **talk-track** answers, not whiteboard designs: practise saying them in 5 minutes, out loud, with a timer.

The general kanban prompt from the main plan ([`senior-frontend/design/day-09-kanban.md`](../../senior-frontend/design/day-09-kanban.md)) is the warm-up for 01.
