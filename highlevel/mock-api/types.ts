/**
 * Shapes returned by the mock HighLevel-style API (mock-api/server.ts).
 * They're modelled on a CRM: contacts, pipelines with stages, opportunities (deals) and custom fields.
 * Not HighLevel's real schema; close enough to practise against.
 */

export interface Contact {
  id: string;
  name: string;
  email: string;
  companyName: string;
  phone: string;
}

export interface Stage {
  id: string;
  name: string;
  position: number;
}

export interface Pipeline {
  id: string;
  name: string;
  stages: Stage[];
}

export type OpportunityStatus = 'open' | 'won' | 'lost';

export interface Opportunity {
  id: string;
  name: string;
  pipelineId: string;
  stageId: string;
  /** Order inside its stage; lower comes first. */
  position: number;
  /** In rupees. */
  monetaryValue: number;
  contactId: string;
  contactName: string;
  status: OpportunityStatus;
  /** Goes up by 1 on every write. Send it back on PATCH; a stale one gets 409. */
  version: number;
  updatedAt: string;
  customFields: Record<string, unknown>;
}

export type CustomFieldType =
  | 'text'
  | 'email'
  | 'number'
  | 'currency'
  | 'date'
  | 'select'
  | 'multiselect'
  | 'checkbox';

export interface CustomFieldDef {
  id: string;
  key: string;
  label: string;
  /** The API may send types the UI doesn't know yet (e.g. 'rating'). Render a fallback, never crash. */
  type: CustomFieldType | (string & {});
  required?: boolean;
  options?: string[];
  min?: number;
  max?: number;
  placeholder?: string;
}

export interface ApiErrorBody {
  error: { code: string; message: string; retryAfterMs?: number; current?: Opportunity };
}

/** Server-sent event pushed on GET /events when any opportunity changes. */
export interface OpportunityUpdatedEvent {
  type: 'opportunity.updated';
  opportunity: Opportunity;
  actor: string;
  /** The x-mutation-id header of the PATCH that caused it, or null if someone else moved it. */
  mutationId: string | null;
}
