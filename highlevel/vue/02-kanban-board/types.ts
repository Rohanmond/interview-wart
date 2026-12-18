// Given (not an exercise): shared types and helpers for the board.
import type { Opportunity, Stage } from '../../mock-api/types';

export type { Opportunity, Stage };

export interface MoveBody {
  stageId: string;
  position: number;
  version: number;
}

export interface BoardApi {
  /** PATCH /opportunities/:id. Resolves with the saved deal (version + 1). Rejects with ConflictError on 409. */
  moveOpportunity(id: string, body: MoveBody, mutationId: string): Promise<Opportunity>;
}

/** 409 from the API: someone else changed the deal first. `current` is the server's copy. */
export class ConflictError extends Error {
  constructor(public current: Opportunity) {
    super('VERSION_CONFLICT');
    this.name = 'ConflictError';
  }
}

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
/** 120000 → "₹1,20,000" */
export const formatINR = (n: number) => inr.format(n);
