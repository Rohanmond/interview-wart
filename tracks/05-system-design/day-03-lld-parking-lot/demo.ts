/**
 * GIVEN · run your design end to end and print what happens.
 *   npm run design run -- day-03-lld-parking-lot/demo.ts
 */
import { ParkingLot } from './src/parking-lot';

const lot = new ParkingLot({
  floors: [
    { floor: 1, spots: { MOTORCYCLE: 2, COMPACT: 3, LARGE: 1, EV: 1 } },
    { floor: 2, spots: { COMPACT: 4, LARGE: 2 } },
  ],
});

const t0 = new Date('2026-12-12T09:00:00+05:30');
const later = (min: number) => new Date(t0.getTime() + min * 60_000);

const bike = lot.park({ plate: 'KA01AB1234', type: 'MOTORCYCLE' }, t0);
const car = lot.park({ plate: 'KA05MN4321', type: 'CAR' }, later(5));
const ev = lot.park({ plate: 'KA03EV0001', type: 'EV_CAR' }, later(10));
console.log({ bike, car, ev });
console.log('free compact on floor 1:', lot.freeSpots({ floor: 1, type: 'COMPACT' }));
console.log(lot.unpark(car.id, later(5 + 95))); // 95 minutes
console.log(lot.unpark(bike.id, later(8))); // inside the grace period
