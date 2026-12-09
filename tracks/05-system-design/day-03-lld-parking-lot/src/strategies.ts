import type { PricingStrategy, SpotAllocationStrategy, SpotView, Vehicle, VehicleType } from './types';

/**
 * YOUR FILE · the two default strategies. Rules in ../README.md ("Default strategies").
 */
export class HourlyPricing implements PricingStrategy {
  price(vehicleType: VehicleType, entry: Date, exit: Date): number {
    // TODO(Rohan)
    void vehicleType;
    void entry;
    void exit;
    throw new Error('HourlyPricing.price: not implemented yet');
  }
}

export class BestFitNearestAllocation implements SpotAllocationStrategy {
  choose(freeCompatibleSpots: SpotView[], vehicle: Vehicle): SpotView | undefined {
    // TODO(Rohan)
    void freeCompatibleSpots;
    void vehicle;
    throw new Error('BestFitNearestAllocation.choose: not implemented yet');
  }
}
