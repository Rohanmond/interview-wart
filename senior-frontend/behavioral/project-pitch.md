# My current project's architecture

MakeMyTrip gives about 15 minutes on Excalidraw for this; Uber and Microsoft ask "what would you rebuild?". Prepare three lengths.

## 90 seconds (opening of any round)
- Product and users (one number):
- My role and team:
- The architecture in one sentence:
- The hardest problem I solved, with its result:

## 5 minutes (HM round)
1. Context and scale
2. Frontend architecture: framework, rendering, state, data fetching, design system, build and deploy
3. One deep dive: a performance or reliability win, with numbers
4. One trade-off I made and why
5. What I'd change today

## 15 minutes with a diagram (design round on "your own system")
- Diagram: browser → CDN → app shell → API gateway / BFF → services; where caching happens
- Data flow for the main user journey
- Performance budget and how it's measured (RUM, Core Web Vitals)
- Testing and release: CI, feature flags, monitoring, rollback
- Failure modes and what the user sees
- "If I rebuilt it": 3 changes, each with a reason

## Questions they'll push on
- Why that state-management choice? What would break at 10× the users?
- How do you know a release didn't make things slower?
- What did *you* decide, and what was decided for you?
