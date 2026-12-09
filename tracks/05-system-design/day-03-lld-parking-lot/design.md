# Parking lot: my design (write this BEFORE coding, 10 minutes)

## Use cases in scope / out of scope

-

## Entities and relationships

| Entity | Responsibility | Has / is-a |
| --- | --- | --- |
| ParkingLot | facade: park, unpark, freeSpots | has many Floors, a TicketRegistry, strategies |
| | | |

## What varies, and the pattern I use for it

| What varies | Interface | Pattern |
| --- | --- | --- |
| pricing rules | PricingStrategy | Strategy |
| | | |

## Concurrency: two cars arrive at two gates for the last spot

-

## How I would add: (a) EV charging fees, (b) reservations, (c) a monthly pass

-
