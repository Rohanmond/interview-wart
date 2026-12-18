# What we know about HighLevel's frontend loop (researched 18 Dec 2026)

**Role:** Software Development Engineer II (Frontend), Opportunities team (CRM & Automation), India, remote. [Job posting](https://jobs.lever.co/gohighlevel/e5334935-0cf7-4c61-9a3e-77cf7eb1848f).

**Bottom line:** one first-hand report for this exact track (SDE-2 Frontend, Glassdoor, Nov 2026) describes **two rounds**: an AI-assisted live machine-coding round building a debounced search-as-you-type select against HighLevel's own API, then a technical round with an Engineering Manager on performance and architecture. Other 2024–2026 HighLevel reports (mostly SDE-3, backend and senior) add an HLD round, a take-home, a DSA question or an HR/fit round. **Confirm the format with your recruiter**; one report is a strong signal but a single data point.

## Rounds (confidence)

| # | Round | What's reported | Confidence |
| --- | --- | --- | --- |
| 0 | Recruiter / HR screen | Background, notice period, expected pay | Medium |
| 1 | **AI-assisted machine coding**, ~60 min, live, screen share, any IDE, AI tools allowed | Build a working UI component wired to their existing API, with good practices (debounce, clearing on selection…) | **High** |
| 2 | **Technical round with an EM** | Initial load time, the 100,000 timers architecture, "what tech excites you", past projects | **High** (one report) |
| 3 | Frontend system design / HLD (maybe) | 1.5–2 h with several interviewers at SDE-3; past-experience deep dive | Medium for SDE-2 |
| 4 | HR / fit / negotiation (maybe) | Fit, pay, joining date | Medium |

**Shift over time:** 2024 loops used take-homes (one was a Node + Vue full-stack app); 2025–2026 loops moved to live, AI-allowed builds. Because AI is allowed, the bar is completeness, robustness, speed, and being able to explain every line. A 2026 backend candidate describes building 5 APIs in 30 minutes, so have your project set up beforehand.

**Not found:** no Vue trivia questions in any HighLevel report; no frontend DSA in the 2026 SDE-2 loop (light LeetCode-medium readiness as insurance only); no verified HighLevel engineering blog posts on Vue or performance.

**Vue vs React:** the posting says Vue is preferred and React is fine if you're willing to work in Vue. No report says which framework the build round requires, so ask.

## Questions reported across HighLevel loops

- Search-as-you-type select against their API → `vue/01`
- Read a value from an object by a path string → `js/01`
- Flatten an array recursively, plus browser/frontend theory → `js/02`
- Fix a website's initial load time → `design/03`
- Architecture for 100,000 concurrent timers → `js/03` + `design/02`
- What upcoming tech excites you → `em-round`
- (SDE-3 / senior) auth system HLD; posts/comments/likes backend schema and APIs; CORS (how does Postman get around it?); one DSA question such as 3Sum → 4Sum

## Sources

Glassdoor pages are read from search snippets (full pages are blocked), so dates and details are as reported there.

- [Glassdoor: HighLevel interview questions (India)](https://www.glassdoor.co.in/Interview/highlevel-Interview-Questions-E3453927.htm): SDE-2 Frontend report (Nov 2026), Sr SDE auth HLD, timelines, ratings
- [Glassdoor: HighLevel interview questions (global)](https://www.glassdoor.com/Interview/highlevel-Interview-Questions-E3453927.htm): SDE-III report (Jun 2026)
- [Glassdoor: SDE-3 interviews](https://www.glassdoor.co.in/Interview/highlevel-Software-Development-Engineer-SDE-3-Interview-Questions-EI_IE3453927.0,9_KO10,45.htm): HR call, JSON path task, fit round
- [Glassdoor: SDE (SDE) 3 filter](https://www.glassdoor.co.in/Interview/highlevel-Interview-Questions-E3453927.htm?filter.jobTitleExact=Software+Development+Engineer+%28SDE%29+3): 5-APIs-in-30-minutes backend report (Feb 2026)
- [Glassdoor: SDE-III interviews](https://www.glassdoor.co.in/Interview/highlevel-Software-Development-Engineer-SDE-III-Interview-Questions-EI_IE3453927.0,9_KO10,47.htm)
- [Glassdoor: Senior Software Engineer interviews](https://www.glassdoor.com/Interview/highlevel-Senior-Software-Engineer-Interview-Questions-EI_IE3453927.0,9_KO10,34.htm): take-home, flatten, CORS
- [Glassdoor: Software Developer interviews](https://www.glassdoor.co.in/Interview/highlevel-Software-Developer-Interview-Questions-EI_IE3453927.0,9_KO10,28.htm): down-levelling report
- [Glassdoor: Bengaluru interviews](https://www.glassdoor.co.in/Interview/highlevel-Bengaluru-Interview-Questions-EI_IE3453927.0,9_IL.10,19_IC2940587.htm)
- [LeetCode Discuss: Senior SDE experience](https://leetcode.com/discuss/interview-experience/6790196/)
- [Dataford: HighLevel guide](https://dataford.io/interview-guides/highlevel/software-engineer) and [GoHighLevel guide](https://dataford.io/interview-guides/gohighlevel/software-engineer) (aggregators; second-hand)
- Sister job postings: [SDE III Wallet](https://jobs.lever.co/gohighlevel/fece0e97-fd74-4274-989f-ee31b253831c), [Senior SDE Labs](https://jobs.lever.co/gohighlevel/830505ba-65b7-4e0b-8681-f84eaef2a337), [SDE III CRM Opportunities (backend)](https://jobs.lever.co/gohighlevel/ab0b9373-1219-4194-ae9a-6bdf50891749), [SDE III Platform Frontend](https://builtin.com/job/software-development-engineer-iii-platform-frontend/4029243)
- Pay: [Glassdoor salaries](https://www.glassdoor.co.in/Salary/highlevel-Salaries-E3453927.htm), [Levels.fyi India](https://www.levels.fyi/companies/highlevel/salaries/software-engineer/locations/india), [Levels.fyi full-stack](https://www.levels.fyi/companies/highlevel/salaries/software-engineer/title/full-stack-software-engineer), [6figr](https://6figr.com/in/salary/highlevel)
- Culture: [Glassdoor work-life balance reviews](https://www.glassdoor.com/Reviews/highlevel-work-life-balance-Reviews-EI_IE3453927.0,9_KH10,27.htm)
