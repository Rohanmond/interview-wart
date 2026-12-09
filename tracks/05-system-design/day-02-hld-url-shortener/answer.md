# URL shortener: my design

> Fill in every section. Bullets are fine, as in a real interview. Target 60 minutes. When done, paste the whole file into chat with "HLD review: URL shortener".

## 1. Functional requirements (in scope / out of scope)

-

## 2. Non-functional requirements

- Scale:
- Latency:
- Availability vs consistency:
- Durability / retention:

## 3. Estimates (copy from estimates.ts, with formulas)

| Quantity | Value | Formula |
| --- | --- | --- |
| Write QPS (avg) | | |
| Read QPS (avg / peak) | | |
| Storage (5 years) | | |
| Code length | | |
| Cache size | | |

## 4. API

| Method + path | Request | Response | Status codes |
| --- | --- | --- | --- |
| | | | |

## 5. Data model + database choice

- Tables / keys / indexes:
- Which database and why (access pattern):

## 6. High-level diagram

```mermaid
flowchart LR
  C[Client] --> LB[Load balancer]
  %% draw the WRITE path and the READ path; name every box's job
```

## 7. Deep dive 1:

## 8. Deep dive 2:

## 9. Trade-offs and failure modes

| Component | If it fails… | Mitigation |
| --- | --- | --- |
| | | |

## 10. What I would build next / monitor

-
