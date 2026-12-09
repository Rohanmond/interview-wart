/**
 * GIVEN: in-memory storage, so Day 1 is only about HTTP. Do not change this file.
 * (From Day 7 the same shape is backed by Postgres.)
 */
export type VehicleStatus = 'IN_STOCK' | 'BOOKED' | 'SOLD';

export interface Vehicle {
  id: number;
  chassisNo: string;
  model: string;
  priceInPaise: number;
  showroomId: number;
  status: VehicleStatus;
}

export interface Booking {
  bookingId: number;
  vehicleId: number;
  customerName: string;
}

export class DuplicateChassisError extends Error {}
export class VehicleAlreadyBookedError extends Error {}

export class VehicleRepo {
  private vehicles = new Map<number, Vehicle>();
  private chassis = new Set<string>();
  private nextId = 1;
  private nextBookingId = 1;

  create(input: Omit<Vehicle, 'id' | 'status'>): Vehicle {
    if (this.chassis.has(input.chassisNo)) throw new DuplicateChassisError(input.chassisNo);
    const v: Vehicle = { id: this.nextId++, status: 'IN_STOCK', ...input };
    this.vehicles.set(v.id, v);
    this.chassis.add(v.chassisNo);
    return { ...v };
  }

  findById(id: number): Vehicle | undefined {
    const v = this.vehicles.get(id);
    return v ? { ...v } : undefined;
  }

  /** Items with id > afterId, ascending, optionally filtered by exact model. Returns limit+1 so you can compute nextCursor. */
  listAfter(afterId: number, limit: number, model?: string): Vehicle[] {
    return [...this.vehicles.values()]
      .filter((v) => v.id > afterId && (model === undefined || v.model === model))
      .sort((a, b) => a.id - b.id)
      .slice(0, limit + 1)
      .map((v) => ({ ...v }));
  }

  updatePrice(id: number, priceInPaise: number): Vehicle | undefined {
    const v = this.vehicles.get(id);
    if (!v) return undefined;
    v.priceInPaise = priceInPaise;
    return { ...v };
  }

  delete(id: number): boolean {
    const v = this.vehicles.get(id);
    if (!v) return false;
    this.vehicles.delete(id);
    this.chassis.delete(v.chassisNo);
    return true;
  }

  book(id: number, customerName: string): Booking {
    const v = this.vehicles.get(id);
    if (!v) throw new Error(`vehicle ${id} not found (check existence before calling book)`);
    if (v.status === 'BOOKED') throw new VehicleAlreadyBookedError(String(id));
    v.status = 'BOOKED';
    return { bookingId: this.nextBookingId++, vehicleId: id, customerName };
  }
}
