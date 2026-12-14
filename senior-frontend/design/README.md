# Frontend system design (RADIO)

One prompt a day, 15:15–17:00:

1. **Read** the day's prompt file (5 min). Don't read the "push" list yet.
2. **Write** your answer in `answers/day-XX.md` from [`TEMPLATE.md`](TEMPLATE.md) and draw the architecture on Excalidraw (60 min). Paste the diagram as an image or describe the boxes.
3. **Say it out loud** in 15 minutes, with a timer, ideally recorded.
4. **Check yourself** against the prompt's "What interviewers push on" list. Note what you missed.
5. **Paste** your answer in chat and I'll review it as the interviewer: what's missing, what I'd push on, and how a senior answer differs.

| Day | Prompt | Reported at |
| --- | --- | --- |
| 5 | [Autocomplete / typeahead](day-05-autocomplete.md) | LinkedIn, ServiceNow, UiPath, Swiggy |
| 6 | [News feed](day-06-news-feed.md) | Zeta, Postman, Reddit |
| 7 | [Chat app (WhatsApp / Slack web)](day-07-chat.md) | Razorpay, MakeMyTrip, Microsoft (Teams) |
| 8 | [Restaurant page + live order tracking](day-08-order-tracking.md) | Swiggy, Zomato, Gojek |
| 9 | [Kanban / JIRA board](day-09-kanban.md) | Atlassian, Navi |

Later prompts (design system, Google Calendar, e-commerce, Google Docs, toast system, form engine, video player, streaming chat UI, email client, your own project) come with later batches.

## Time budget in a 45–60 min round

| Step | Share | What "senior" looks like |
| --- | --- | --- |
| Requirements | ≤10% | Functional + non-functional (devices, scale, a11y, i18n, offline). You state assumptions; you don't wait to be told |
| Architecture | ~20% | Components and their responsibilities, where state lives, rendering mode per route |
| Data model | ~10% | Client entities, normalised store, server state vs UI state |
| Interface (API) | ~20% | Endpoints or GraphQL, pagination shape, real-time transport, error format |
| Optimisations | ~40% | Performance with numbers, a11y, security, offline, failure UI, observability, rollout |
