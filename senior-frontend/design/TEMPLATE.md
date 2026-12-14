# Day XX · <Prompt>

## 1. Requirements (≤5 min in the round)

**Functional (must have)**
- 

**Out of scope (say it out loud)**
- 

**Non-functional**
- Users / devices / network (e.g. 70% mobile on 4G in India):
- Scale numbers (items, updates per second, payload sizes):
- Performance budget (LCP ≤ 2.5 s, INP ≤ 200 ms, bundle size):
- Accessibility, i18n, offline, SEO:

## 2. Architecture

Diagram: (paste or describe)

| Component | Responsibility | State it owns |
| --- | --- | --- |
| | | |

Rendering strategy (CSR / SSR / SSG / ISR / streaming) and why:

## 3. Data model

```ts
// client-side entities and the normalised store shape
```

Server state (cache library) vs UI state (local / context / store):

## 4. Interface (API)

| Call | Request | Response | Notes (pagination, errors, caching) |
| --- | --- | --- | --- |
| | | | |

Real-time transport (polling / long polling / SSE / WebSocket) and why, with numbers:

## 5. Optimisations and deep dives

- Performance:
- Network (caching, dedupe, prefetch, retries, backoff):
- Accessibility:
- Security (XSS, CSRF, token storage):
- Offline / failure UI (what the user sees when each call fails):
- Observability (RUM, error tracking, logs):
- Rollout (feature flags, A/B, CDN):

## 6. Trade-offs I'd say out loud

| Decision | Chosen | Rejected | Why |
| --- | --- | --- | --- |
| | | | |

## Self-review after the 15-min explanation

- Ran over on:
- Missed from the "push on" list:
