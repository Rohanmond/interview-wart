# Day 3 · Sat 12 Dec · LLD #1 · Parking lot

| Time box | Reported at | Frame |
| --- | --- | --- |
| 45 min (10 design + 30 code + 5 extend) | the classic LLD opener at Flipkart, PhonePe, Uber, Walmart; Concept && Coding's first LLD video | LLD script, `guides/frames.md` §3 |

Machine-coding style LLD rounds (Flipkart, PhonePe, Uber, CRED) grade **working code + extensibility**. Plain TypeScript, no framework. If a frontend LLD comes up (for example Dream11's validation engine), use React when allowed and vanilla otherwise.

## The prompt

> Design a multi-floor parking lot. Vehicles: motorcycles, cars, EV cars, trucks. Spots come in different sizes. Issue a ticket on entry, charge on exit. Make pricing and spot assignment easy to change later.

## Rules (the tests check all of these)

### Fit rules: which spot types a vehicle may use, best fit first

| Vehicle | Allowed spot types (in preference order) |
| --- | --- |
| MOTORCYCLE | MOTORCYCLE → COMPACT → LARGE |
| CAR | COMPACT → LARGE |
| EV_CAR | EV → COMPACT → LARGE |
| TRUCK | LARGE only |

### Default strategies (`src/strategies.ts`)

**`BestFitNearestAllocation`**: from the free compatible spots, choose the **most preferred spot type** (table above). Break ties by **lowest floor**, then **lowest spot number**. Never waste a large spot on a bike while a motorcycle spot is free anywhere.

**`HourlyPricing`** (amounts in paise):

| Vehicle | First hour | Each additional started hour |
| --- | --- | --- |
| MOTORCYCLE | 2000 | 1000 |
| CAR, EV_CAR | 4000 | 2000 |
| TRUCK | 10000 | 5000 |

- Duration in minutes = `ceil((exit − entry) / 60 s)`.
- **Grace period:** 10 minutes or less is free (0).
- Otherwise hours = `ceil(minutes / 60)`, and amount = first hour + (hours − 1) × additional. So 60 min is 1 hour, and 61 min is 2 hours.

### Facade behaviour (`ParkingLot` in `src/parking-lot.ts`)

| # | Rule |
| --- | --- |
| 1 | Spots are numbered per floor 1..n in the order MOTORCYCLE, COMPACT, LARGE, EV. Spot id = `"<floor>-<number>"`. |
| 2 | `park(vehicle, at)` returns a `Ticket` (unique id, plate, vehicleType, spotId, spotType, floor, entryTime) and occupies the spot. |
| 3 | No free compatible spot → `ParkingFullError`, even if spots of other types are free. |
| 4 | The same plate while already parked → `VehicleAlreadyParkedError`. After unparking, it can park again. |
| 5 | `unpark(ticketId, at)` frees the spot and returns a `Receipt` (ticketId, plate, spotId, durationMinutes, amountPaise). |
| 6 | Unknown or already-used ticket → `TicketNotFoundError`. Exit time before entry → `InvalidExitTimeError`. |
| 7 | `freeSpots({ floor?, type? })` counts free spots, with optional filters. |
| 8 | **Injected strategies are used**: a custom `PricingStrategy` or `SpotAllocationStrategy` passed in the constructor options replaces the default. The allocation strategy receives **only free, compatible** spots. |

## How to work it

1. **10 min:** fill in `design.md`: entities, relationships, what varies and which pattern you use.
2. **30 min:** code it. Create your own classes (`Floor`, `Spot`, ...) in `src/`. Keep `ParkingLot` thin.
3. Run the tests and the demo:

```bash
npm run design watch -- day-03-lld-parking-lot
npm run design run -- day-03-lld-parking-lot/demo.ts
```

4. **5 min, out loud:** answer the last two sections of `design.md` (concurrency, extensions).

## Follow-ups interviewers ask

1. Two entry gates and the last free spot. Where does the lock go? In-process mutex vs a DB row lock (`SELECT … FOR UPDATE SKIP LOCKED`) when gates are separate services.
2. Add EV charging fees **without editing** `HourlyPricing`. Use a Decorator around the pricing strategy.
3. Show a "Lot full" sign per floor in real time. Observer on spot state changes.
4. Persist it: what are the tables and indexes? (Day 12 schema design.)

## Done when

- [ ] All tests pass and `demo.ts` prints sensible tickets and receipts.
- [ ] `design.md` is filled in, and you can explain why Strategy fits here.
