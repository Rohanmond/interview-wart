import { beforeEach, describe, expect, it } from 'vitest';
import { ParkingLot } from './src/parking-lot';
import { BestFitNearestAllocation, HourlyPricing } from './src/strategies';
import {
  InvalidExitTimeError,
  ParkingFullError,
  TicketNotFoundError,
  VehicleAlreadyParkedError,
  type SpotView,
  type Vehicle,
} from './src/types';

const T0 = new Date('2026-12-12T09:00:00Z');
const at = (minutes: number) => new Date(T0.getTime() + minutes * 60_000);
let n = 0;
const v = (type: Vehicle['type']): Vehicle => ({ plate: `KA01-${type}-${n++}`, type });

const CONFIG = {
  floors: [
    { floor: 1, spots: { MOTORCYCLE: 1, COMPACT: 2, LARGE: 1, EV: 1 } }, // 1-1 M, 1-2 C, 1-3 C, 1-4 L, 1-5 EV
    { floor: 2, spots: { MOTORCYCLE: 1, COMPACT: 1, LARGE: 1 } }, //         2-1 M, 2-2 C, 2-3 L
  ],
};

let lot: ParkingLot;
beforeEach(() => {
  lot = new ParkingLot(CONFIG);
});

describe('Parking lot · allocation (BestFitNearestAllocation)', () => {
  it('rule 1-2: a bike gets the motorcycle spot on the lowest floor; ticket fields are filled', () => {
    const bike = v('MOTORCYCLE');
    const t = lot.park(bike, T0);
    expect(t).toMatchObject({ plate: bike.plate, vehicleType: 'MOTORCYCLE', spotId: '1-1', spotType: 'MOTORCYCLE', floor: 1 });
    expect(t.entryTime.getTime()).toBe(T0.getTime());
    expect(typeof t.id).toBe('string');
  });

  it('best fit beats nearest: the 2nd bike takes the floor-2 motorcycle spot, not a floor-1 compact', () => {
    lot.park(v('MOTORCYCLE'), T0);
    expect(lot.park(v('MOTORCYCLE'), T0)).toMatchObject({ spotId: '2-1', spotType: 'MOTORCYCLE' });
  });

  it('bikes fall back to COMPACT, then LARGE', () => {
    lot.park(v('MOTORCYCLE'), T0);
    lot.park(v('MOTORCYCLE'), T0);
    expect(lot.park(v('MOTORCYCLE'), T0).spotType).toBe('COMPACT');
  });

  it('cars fill compact spots (lowest floor, lowest number first), then large', () => {
    expect(lot.park(v('CAR'), T0).spotId).toBe('1-2');
    expect(lot.park(v('CAR'), T0).spotId).toBe('1-3');
    expect(lot.park(v('CAR'), T0).spotId).toBe('2-2');
    expect(lot.park(v('CAR'), T0)).toMatchObject({ spotType: 'LARGE', spotId: '1-4' });
  });

  it('EV cars prefer the EV spot', () => {
    expect(lot.park(v('EV_CAR'), T0)).toMatchObject({ spotId: '1-5', spotType: 'EV' });
    expect(lot.park(v('EV_CAR'), T0).spotType).toBe('COMPACT');
  });

  it('rule 3: trucks only use LARGE; when large is full -> ParkingFullError even with compacts free', () => {
    lot.park(v('TRUCK'), T0);
    lot.park(v('TRUCK'), T0);
    expect(() => lot.park(v('TRUCK'), T0)).toThrow(ParkingFullError);
    expect(lot.freeSpots({ type: 'COMPACT' })).toBe(3);
  });

  it('cars never take the EV or motorcycle spots', () => {
    for (let i = 0; i < 5; i++) lot.park(v('CAR'), T0); // 3 compact + 2 large
    expect(() => lot.park(v('CAR'), T0)).toThrow(ParkingFullError);
    expect(lot.freeSpots({ type: 'EV' })).toBe(1);
    expect(lot.freeSpots({ type: 'MOTORCYCLE' })).toBe(2);
  });

  it('BestFitNearestAllocation works on its own', () => {
    const spots: SpotView[] = [
      { id: '2-3', floor: 2, number: 3, type: 'LARGE' },
      { id: '3-1', floor: 3, number: 1, type: 'COMPACT' },
      { id: '2-2', floor: 2, number: 2, type: 'COMPACT' },
    ];
    expect(new BestFitNearestAllocation().choose(spots, { plate: 'x', type: 'CAR' })?.id).toBe('2-2');
    expect(new BestFitNearestAllocation().choose([], { plate: 'x', type: 'CAR' })).toBeUndefined();
  });
});

describe('Parking lot · tickets and receipts', () => {
  it('rule 4: the same plate cannot park twice; it can again after leaving', () => {
    const car = v('CAR');
    const t = lot.park(car, T0);
    expect(() => lot.park(car, at(1))).toThrow(VehicleAlreadyParkedError);
    lot.unpark(t.id, at(30));
    expect(() => lot.park(car, at(31))).not.toThrow();
  });

  it('rule 5: unpark frees the spot and returns a receipt', () => {
    const t = lot.park(v('CAR'), T0);
    expect(lot.freeSpots({ floor: 1, type: 'COMPACT' })).toBe(1);
    const r = lot.unpark(t.id, at(61));
    expect(r).toMatchObject({ ticketId: t.id, spotId: t.spotId, durationMinutes: 61, amountPaise: 6000 });
    expect(lot.freeSpots({ floor: 1, type: 'COMPACT' })).toBe(2);
  });

  it('rule 6: unknown or reused ticket -> TicketNotFoundError', () => {
    expect(() => lot.unpark('nope', at(1))).toThrow(TicketNotFoundError);
    const t = lot.park(v('CAR'), T0);
    lot.unpark(t.id, at(20));
    expect(() => lot.unpark(t.id, at(21))).toThrow(TicketNotFoundError);
  });

  it('rule 6: exit before entry -> InvalidExitTimeError (and the car stays parked)', () => {
    const t = lot.park(v('CAR'), at(10));
    expect(() => lot.unpark(t.id, at(5))).toThrow(InvalidExitTimeError);
    expect(lot.unpark(t.id, at(100)).amountPaise).toBeGreaterThan(0);
  });

  it('ticket ids are unique', () => {
    const ids = new Set([lot.park(v('CAR'), T0).id, lot.park(v('CAR'), T0).id, lot.park(v('MOTORCYCLE'), T0).id]);
    expect(ids.size).toBe(3);
  });

  it('rule 7: freeSpots filters by floor and type', () => {
    expect(lot.freeSpots()).toBe(8);
    expect(lot.freeSpots({ floor: 2 })).toBe(3);
    expect(lot.freeSpots({ type: 'LARGE' })).toBe(2);
    expect(lot.freeSpots({ floor: 1, type: 'EV' })).toBe(1);
    lot.park(v('EV_CAR'), T0);
    expect(lot.freeSpots({ floor: 1, type: 'EV' })).toBe(0);
  });
});

describe('Parking lot · HourlyPricing', () => {
  const p = new HourlyPricing();
  it.each([
    ['CAR', 5, 0, 'inside the 10-minute grace period'],
    ['CAR', 10, 0, 'exactly 10 minutes is still free'],
    ['CAR', 11, 4000, 'first hour'],
    ['CAR', 60, 4000, 'exactly one hour'],
    ['CAR', 61, 6000, 'a started second hour'],
    ['MOTORCYCLE', 150, 4000, '3 hours: 2000 + 2 × 1000'],
    ['EV_CAR', 120, 6000, '2 hours'],
    ['TRUCK', 185, 25000, '4 hours: 10000 + 3 × 5000'],
  ] as const)('%s for %i min -> %i paise (%s)', (type, minutes, expected, _why) => {
    expect(p.price(type, T0, at(minutes))).toBe(expected);
  });

  it('partial minutes round up (60 min 1 s = 61 min)', () => {
    expect(p.price('CAR', T0, new Date(T0.getTime() + 60 * 60_000 + 1000))).toBe(6000);
  });
});

describe('Parking lot · rule 8 · injected strategies', () => {
  it('uses a custom PricingStrategy', () => {
    const flat = { price: () => 100 };
    const custom = new ParkingLot(CONFIG, { pricing: flat });
    const t = custom.park(v('TRUCK'), T0);
    expect(custom.unpark(t.id, at(600)).amountPaise).toBe(100);
  });

  it('uses a custom allocation strategy that only sees free, compatible spots', () => {
    const seen: SpotView[][] = [];
    const topFloorFirst = {
      choose(spots: SpotView[]) {
        seen.push(spots);
        return [...spots].sort((a, b) => b.floor - a.floor || a.number - b.number)[0];
      },
    };
    const custom = new ParkingLot(CONFIG, { allocation: topFloorFirst });
    expect(custom.park(v('CAR'), T0).floor).toBe(2);
    // a car may use COMPACT or LARGE only; and the floor-2 compact is now taken
    custom.park(v('CAR'), T0);
    const lastCall = seen.at(-1)!;
    expect(lastCall.every((s) => s.type === 'COMPACT' || s.type === 'LARGE')).toBe(true);
    expect(lastCall.some((s) => s.id === '2-2')).toBe(false);
  });

  it('a strategy returning undefined means full', () => {
    const never = { choose: () => undefined };
    const custom = new ParkingLot(CONFIG, { allocation: never });
    expect(() => custom.park(v('CAR'), T0)).toThrow(ParkingFullError);
  });
});
