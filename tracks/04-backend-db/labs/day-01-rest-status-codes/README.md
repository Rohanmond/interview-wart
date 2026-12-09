# Day 1 · HTTP + REST + status codes

| Learn (45 min) | Apply (45 min) | Self-check |
| --- | --- | --- |
| Status codes, resource naming, error contracts, auth vs authz | Implement a small showroom API so every response has the **right** status code | "When is it 409 vs 422 vs 400?" Answer in 90 s |

Interviewers rarely ask "what is REST". They hand you a scenario ("the chassis number already exists", "the viewer tries to delete") and listen for the exact code and the reason. Bar-raiser rounds at Razorpay and Oracle asked status-code questions directly.

## 1 · Learn: the codes you must know cold

| Code | Name | Use it when | Do NOT use it when |
| --- | --- | --- | --- |
| 200 | OK | a successful read or update that returns a body | creating a resource (use 201) |
| 201 | Created | a POST created something; send a `Location` header with its URL | nothing was created |
| 204 | No Content | success with no body (DELETE) | you return a body |
| 400 | Bad Request | the request itself is malformed: broken JSON, an id that is not a number, `limit=abc` | the JSON is fine but a business rule fails (use 422) |
| 401 | Unauthorized | **who are you?** Missing or invalid credentials | the user is known but lacks permission (use 403) |
| 403 | Forbidden | **I know you, but no.** Authenticated, not allowed | not logged in (use 401) |
| 404 | Not Found | the resource does not exist, or you want to hide that it exists | the collection is empty (that is 200 with `[]`) |
| 409 | Conflict | the request clashes with the **current state**: duplicate unique key, double booking, deleting something in use | the payload is invalid (use 422) |
| 415 | Unsupported Media Type | the body is not `application/json` when JSON is required | — |
| 422 | Unprocessable Content | well-formed JSON that fails **validation**: missing field, negative price, wrong type | malformed JSON (use 400) |
| 429 | Too Many Requests | rate limited; add a `Retry-After` header (Day 8 build) | — |
| 500 | Internal Server Error | your bug; never leak stack traces | an expected client mistake |
| 503 | Service Unavailable | dependency down or overloaded, so a retry later may work | — |

The one-line rule: **400 = I can't parse it. 422 = I parsed it and it's invalid. 409 = it's valid but clashes with what already exists.**

Read these (about 30 min total): [MDN HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status), then [MDN: Location header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Location).

## 2 · Apply: the showroom inventory API

Implement every route in `src/app.ts`. The in-memory repository in `src/repo.ts` is **given**, so focus on HTTP, not storage.

### Auth (every `/vehicles` route)

| Header `x-api-key` | Meaning |
| --- | --- |
| missing, or not one of the two below | **401** `unauthenticated` |
| `viewer-key` | may only read (GET). Any write → **403** `forbidden` |
| `admin-key` | may read and write |

Auth runs **before** body validation, so an unauthenticated POST with a bad body is still 401.

### Error contract (every error response)

```json
{ "error": { "code": "validation_failed", "message": "human readable", "details": [{ "field": "priceInPaise", "message": "must be a positive integer" }] } }
```

`details` is only required for `validation_failed`.

### Routes

| Method + path | Success | Errors to handle |
| --- | --- | --- |
| `POST /vehicles` body `{ chassisNo, model, priceInPaise, showroomId }` | **201**, `Location: /vehicles/<id>`, body = the vehicle | 401, 403; **415** if Content-Type is not JSON; **400** `bad_request` for malformed JSON; **422** `validation_failed` (chassisNo: non-empty string ≤ 32 chars; model: non-empty string; priceInPaise: positive **integer**, so `1999.5` and `"1999"` are invalid; showroomId: positive integer), listing **every** invalid field in `details`; **409** `conflict` for a duplicate `chassisNo` |
| `GET /vehicles/:id` | **200** vehicle | 401; **400** `bad_request` if `:id` is not a positive integer; **404** `not_found` |
| `GET /vehicles?limit=&cursor=&model=` | **200** `{ items, nextCursor }`, ordered by id ascending; `limit` defaults to 20; `nextCursor` is the last item's id when more items exist, else `null`; `model` filters by exact model | 401; **400** if `limit` is not an integer from 1 to 100, or `cursor` is not a positive integer |
| `PATCH /vehicles/:id` body `{ priceInPaise }` | **200** updated vehicle | 401, 403, 400 (id), 404; **422** if `priceInPaise` is invalid **or** any other field is sent |
| `DELETE /vehicles/:id` | **204**, empty body | 401, 403, 400 (id), 404; **409** `conflict` if the vehicle is `BOOKED` |
| `POST /vehicles/:id/bookings` body `{ customerName }` | **201** `{ bookingId, vehicleId, customerName }`, vehicle becomes `BOOKED` | 401, 403, 400 (id), 404; **422** if `customerName` is missing or blank; **409** `conflict` if the vehicle is already `BOOKED` (no double booking) |
| anything else under the app | — | **404** `not_found` (JSON, same contract) |

A vehicle looks like `{ "id": 1, "chassisNo": "MD2A11CZ1PCA00001", "model": "Pulsar 150", "priceInPaise": 14999900, "showroomId": 1, "status": "IN_STOCK" }`.

## 3 · Run it

```bash
npm run be watch -- day-01-rest                                       # tests on save
npm run be run -- labs/day-01-rest-status-codes/src/server.ts         # real server on http://localhost:4100

curl -i -X POST localhost:4100/vehicles -H 'content-type: application/json' -H 'x-api-key: admin-key' \
  -d '{"chassisNo":"MD2A11CZ1PCA00001","model":"Pulsar 150","priceInPaise":14999900,"showroomId":1}'
```

## 4 · Write-up (put it in `api-contract.md`, 10 min)

Fill in the table in `api-contract.md`: for each row, the code and **one sentence of why**. That sentence is what you say in the interview.

## 5 · Self-check, out loud in 90 s

1. 409 vs 422 vs 400. Give one showroom example of each.
2. 401 vs 403. Why does auth run before validation?
3. Why `Location` on 201, and why 204 has no body.
4. Why `404` instead of `403` when a user asks for another tenant's vehicle?

## Hints

Paste your attempt in chat and ask for **hint 1** (a question), **hint 2** (a concept mini-lesson) or **hint 3** (the full answer with reasoning).
