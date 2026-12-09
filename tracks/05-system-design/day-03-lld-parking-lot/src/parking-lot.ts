import { BestFitNearestAllocation, HourlyPricing } from './strategies';
import type { LotConfig, PricingStrategy, Receipt, SpotAllocationStrategy, SpotType, Ticket, Vehicle } from './types';

export interface ParkingLotOptions {
  pricing?: PricingStrategy;
  allocation?: SpotAllocationStrategy;
}

/**
 * YOUR FILE · the facade the tests drive. Write design.md FIRST (entities, relationships, patterns), then code.
 * You are expected to create more classes (Floor, Spot, TicketRegistry, ...) in their own files.
 */
export class ParkingLot {
  constructor(config: LotConfig, options: ParkingLotOptions = {}) {
    // TODO(Rohan): build floors and spots from config; keep the strategies (defaults below).
    void config;
    void options;
    void BestFitNearestAllocation;
    void HourlyPricing;
  }

  /** Park a vehicle at time `at`. Throws ParkingFullError or VehicleAlreadyParkedError. */
  park(vehicle: Vehicle, at: Date): Ticket {
    void vehicle;
    void at;
    throw new Error('ParkingLot.park: not implemented yet');
  }

  /** Exit with a ticket at time `at`. Frees the spot. Throws TicketNotFoundError or InvalidExitTimeError. */
  unpark(ticketId: string, at: Date): Receipt {
    void ticketId;
    void at;
    throw new Error('ParkingLot.unpark: not implemented yet');
  }

  /** Number of FREE spots, optionally filtered by floor and/or spot type. */
  freeSpots(filter: { floor?: number; type?: SpotType } = {}): number {
    void filter;
    throw new Error('ParkingLot.freeSpots: not implemented yet');
  }
}
