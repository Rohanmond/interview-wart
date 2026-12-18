import type { Contact } from '../../mock-api/types';

export type { Contact };

export interface ContactSearchResult {
  contacts: Contact[];
  total: number;
}

export interface SearchOptions {
  signal?: AbortSignal;
  limit?: number;
  baseUrl?: string;
  fetch?: typeof fetch;
}

/** A non-2xx response from the API. */
export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/** Spec: README.md, Part 1. GET {baseUrl}/contacts/search?q=&limit= */
export async function searchContacts(query: string, options: SearchOptions = {}): Promise<ContactSearchResult> {
  // TODO(Rohan)
  throw new Error('searchContacts: not implemented yet');
}
