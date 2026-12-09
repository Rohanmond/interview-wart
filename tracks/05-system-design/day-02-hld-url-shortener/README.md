# Day 2 · Fri 11 Dec · HLD #1 · URL shortener

| Time box | Reported at | Frame |
| --- | --- | --- |
| 60 min write-up + 15 min out loud | Meesho (SDE system design), Postman (fullstack loop; built and tested in Postman), the classic warm-up HLD | HLD frame, `guides/frames.md` §1 |

## The prompt (as the interviewer says it)

> Design a URL shortening service like bit.ly. Users paste a long URL and get a short link; anyone opening the short link is redirected. We expect it to grow big. Walk me through your design.

The interviewer then answers your clarifying questions like this. Do not read it until you have asked them out loud:

<details>
<summary>Interviewer's answers (open after you have asked)</summary>

| Your question | Answer |
| --- | --- |
| Scale? | **100M new short URLs per month**, read:write = **100:1** |
| Retention? | **5 years** |
| Custom aliases? | Yes, optional (`/r/my-sale`) |
| Expiry? | Optional per link; default never |
| Analytics? | Click counts per link, viewable later; eventually consistent is fine |
| Latency? | Redirect **p99 < 50 ms** |
| Availability vs consistency? | Redirects must be highly available; a new link may take a second to work everywhere |
| Auth? | Anonymous creation allowed, rate-limited per IP |
| Record size? | Assume **500 bytes** per URL record |
| Peak factor? | **3×** average |

</details>

## Deliverables

1. **`estimates.ts`**: fill in the numbers. A test checks them (±25%, and the code length exactly).
2. **`answer.md`**: fill in every section of the template (requirements, estimates, API, data model, diagram, deep dives, trade-offs). Use the Mermaid block or attach an Excalidraw file.
3. **Out loud (15 min):** record yourself or explain it to me in chat ("HLD review: URL shortener" + paste `answer.md`). I review it as the interviewer and ask the follow-ups below.

```bash
npm run design test -- day-02-hld-url-shortener
```

## Follow-ups the interviewer will push (prepare all of them)

1. **ID generation.** Compare three options: a hash of the URL plus collision handling, a global counter with **range allocation** per server, and Snowflake-style IDs. Which one avoids a single point of failure? Which one leaks how many URLs exist?
2. **301 vs 302.** Which redirect breaks your click analytics, and why?
3. **Hot links.** A celebrity tweets one link and gets 1M clicks a minute. Cover the cache layer, CDN edge redirects, and replica reads.
4. **Custom alias collision.** What guarantees uniqueness under concurrent requests? Name the DB constraint.
5. **Expiry cleanup.** Lazy check on read vs a batch job. What index does the job need?
6. **Analytics without slowing redirects.** Fire-and-forget to a queue, aggregate in batches, accept eventual consistency.
7. **Abuse.** Rate limiting per IP (Day 8 build) and scanning destination URLs for malware.
8. **Multi-region.** Where do writes go? How long until a new code works in another region?

## Self-review rubric (score yourself 1–5 before sending)

- [ ] Asked about scale, read/write ratio, retention, latency and consistency **before** designing
- [ ] Estimates done with stated assumptions; the code length is justified with 62ⁿ
- [ ] API has methods, paths, bodies and status codes (201, 302/301, 404, 409, 410, 429)
- [ ] The DB choice is justified by access pattern (key-value lookups by code) and not by habit
- [ ] The diagram separates the **read path** from the **write path**
- [ ] At least two deep dives went past "add a cache"
- [ ] Named one failure mode per component and what happens when it fails
