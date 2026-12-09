import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from './app';
import { search } from './mock/suggestions';

describe('mock API (given; keeps the UI builds honest)', () => {
  const app = createApp();

  it('GET /api/health', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });

  it('GET /api/suggestions returns ranked matches', async () => {
    const res = await request(app).get('/api/suggestions').query({ q: 'pul', latency: 0 });
    expect(res.status).toBe(200);
    expect(res.body.results.length).toBeGreaterThan(0);
    expect(res.body.results.every((r: string) => r.toLowerCase().includes('pul'))).toBe(true);
  });

  it('q=error simulates a 500', async () => {
    const res = await request(app).get('/api/suggestions').query({ q: 'error', latency: 0 });
    expect(res.status).toBe(500);
  });

  it('unknown /api routes are 404 JSON', async () => {
    const res = await request(app).get('/api/nope');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'not_found' });
  });

  it('search ranks prefix matches first and caps at 10', () => {
    expect(search('re')[0].toLowerCase().startsWith('re')).toBe(true);
    expect(search('a').length).toBeLessThanOrEqual(10);
    expect(search('   ')).toEqual([]);
  });
});
