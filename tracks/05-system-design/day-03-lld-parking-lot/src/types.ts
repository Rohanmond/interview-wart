/**
 * GIVEN: the public contract the tests use. Design your own classes behind it (Floor, Spot, Gate, ...).
 * Do not change these types; add new ones in your own files.
 */
export type VehicleType = 'MOTORCYCLE' | 'CAR' | 'EV_CAR' | 'TRUCK';
export type SpotType = 'MOTORCYCLE' | 'COMPACT' | 'LARGE' | 'EV';

export interface Vehicle {
  plate: string;
  type: VehicleType;
}

/** How many spots of each type a floor has. Spots are numbered 1..n per floor in the order MOTORCYCLE, COMPACT, LARGE, EV. */
export interface FloorConfig {
  floor: number;
  spots: Partial<Record<SpotType, number>>;
}

export interface LotConfig {
  floors: FloorConfig[];
}

/** A read-only view of a spot, handed to allocation strategies. id format: `${floor}-${number}` */
export interface SpotView {
  id: string;
  floor: number;
  number: number;
  type: SpotType;
}

export interface Ticket {
  id: string;
  plate: string;
  vehicleType: VehicleType;
  spotId: string;
  spotType: SpotType;
  floor: number;
  entryTime: Date;
}

export interface Receipt {
  ticketId: string;
  plate: string;
  spotId: string;
  durationMinutes: number;
  amountPaise: number;
}

/** Strategy: how much to charge. */
export interface PricingStrategy {
  price(vehicleType: VehicleType, entry: Date, exit: Date): number;
}

/** Strategy: which free, compatible spot to give a vehicle. Return undefined if none is acceptable. */
export interface SpotAllocationStrategy {
  choose(freeCompatibleSpots: SpotView[], vehicle: Vehicle): SpotView | undefined;
}

export class ParkingFullError extends Error {}
export class VehicleAlreadyParkedError extends Error {}
export class TicketNotFoundError extends Error {}
export class InvalidExitTimeError extends Error {}
