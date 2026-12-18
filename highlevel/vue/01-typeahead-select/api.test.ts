// Runs in Node against the real mock API (mock-api/server.ts) on a random port.
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { startMockApi } from '../../mock-api/testing';
import { ApiError, searchContacts } from './api';

let api: Awaited<ReturnType<typeof startMockApi>>;
beforeAll(async () => (api = await startMockApi()));
afterAll(() => api.close());

describe('searchContacts', () => {
  it('returns contacts and total', async () => {
    const r = await searchContacts('acme', { baseUrl: api.baseUrl, limit: 3 });
    expect(r.contacts).toHaveLength(3);
    expect(r.total).toBeGreaterThan(3);
    expect(r.contacts[0]).toHaveProperty('email');
  });

  it('defaults limit to 10 and trims the query', async () => {
    const spy = vi.fn(fetch);
    const r = await searchContacts('  acme  ', { baseUrl: api.baseUrl, fetch: spy });
    expect(r.contacts).toHaveLength(10);
    const url = new URL(String(spy.mock.calls[0][0]));
    expect(url.pathname).toBe('/contacts/search');
    expect(url.searchParams.get('q')).toBe('acme');
    expect(url.searchParams.get('limit')).toBe('10');
  });

  it('URL-encodes the query', async () => {
    const spy = vi.fn(fetch);
    await searchContacts('a&b=c d', { baseUrl: api.baseUrl, fetch: spy });
    const url = new URL(String(spy.mock.calls[0][0]));
    expect(url.searchParams.get('q')).toBe('a&b=c d');
    expect(url.searchParams.get('limit')).toBe('10');
  });

  it('defaults baseUrl to /api', async () => {
    const spy = vi.fn(async () => new Response(JSON.stringify({ contacts: [], total: 0 })));
    await searchContacts('x', { fetch: spy as unknown as typeof fetch });
    expect(String((spy.mock.calls[0] as unknown[])[0])).toMatch(/^\/api\/contacts\/search\?/);
  });

  it('throws ApiError with status, code and message on a 500', async () => {
    const err = await searchContacts('boom', { baseUrl: api.baseUrl }).catch((e) => e);
    expect(err).toBeInstanceOf(ApiError);
    expect(err).toMatchObject({ status: 500, code: 'INTERNAL' });
    expect(err.message).toMatch(/bad day/);
  });

  it('throws ApiError on a 400 too', async () => {
    const err = await searchContacts('   ', { baseUrl: api.baseUrl }).catch((e) => e);
    expect(err).toMatchObject({ status: 400, code: 'QUERY_REQUIRED' });
  });

  it('uses HTTP_<status> when the error body is not JSON', async () => {
    const f = async () => new Response('<html>Bad gateway</html>', { status: 502 });
    const err = await searchContacts('x', { fetch: f as unknown as typeof fetch }).catch((e) => e);
    expect(err).toMatchObject({ status: 502, code: 'HTTP_502' });
  });

  it('passes the signal and lets an abort through as AbortError', async () => {
    const ctrl = new AbortController();
    const p = searchContacts('acme', { baseUrl: api.baseUrl, signal: ctrl.signal, fetch: (u, init) => {
      expect(init?.signal).toBe(ctrl.signal);
      return fetch(u, init);
    } });
    ctrl.abort();
    const err = await p.catch((e) => e);
    expect(err.name).toBe('AbortError');
    expect(err).not.toBeInstanceOf(ApiError);
  });
});
