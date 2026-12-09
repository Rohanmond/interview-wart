# Day 1 write-up · showroom API contract

Fill in the last two columns. Keep each "why" to one sentence: that sentence is your interview answer.

| Scenario | Code | Why (one sentence) |
| --- | --- | --- |
| Create a vehicle successfully | | |
| Body is `{"chassisNo": ` (broken JSON) | | |
| Body is valid JSON but `priceInPaise` is `-5` | | |
| `priceInPaise` is `1999.5` | | |
| Chassis number already exists | | |
| Content-Type is `text/plain` | | |
| No `x-api-key` header | | |
| `viewer-key` tries to DELETE | | |
| GET `/vehicles/abc` | | |
| GET `/vehicles/999` (does not exist) | | |
| GET `/vehicles?model=Nonexistent` (no matches) | | |
| DELETE succeeds | | |
| DELETE a BOOKED vehicle | | |
| Book a vehicle that is already BOOKED | | |
| `limit=500` | | |
| Unknown route `/vehicle` (typo) | | |
