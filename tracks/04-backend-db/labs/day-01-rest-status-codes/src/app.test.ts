import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp } from './app';
import { VehicleRepo } from './repo';

const ADMIN = { 'x-api-key': 'admin-key' };
const VIEWER = { 'x-api-key': 'viewer-key' };
const valid = (n = 1) => ({
  chassisNo: `MD2A11CZ1PCA${String(n).padStart(5, '0')}`,
  model: n % 2 ? 'Pulsar 150' : 'Dominar 400',
  priceInPaise: 14_999_900 + n,
  showroomId: 1,
});

let app: ReturnType<typeof createApp>;
let repo: VehicleRepo;

beforeEach(() => {
  repo = new VehicleRepo();
  app = createApp(repo);
});

function expectError(res: request.Response, status: number, code: string) {
  expect(res.status).toBe(status);
  expect(res.headers['content-type']).toMatch(/application\/json/);
  expect(res.body?.error?.code).toBe(code);
  expect(typeof res.body?.error?.message).toBe('string');
}

const create = (body: object = valid(), headers = ADMIN) => request(app).post('/vehicles').set(headers).send(body);

describe('Day 1 · showroom API', () => {
  describe('auth (401 vs 403)', () => {
    it('missing api key -> 401 unauthenticated (reads too)', async () => {
      expectError(await request(app).get('/vehicles'), 401, 'unauthenticated');
    });
    it('unknown api key -> 401', async () => {
      expectError(await request(app).get('/vehicles').set('x-api-key', 'nope'), 401, 'unauthenticated');
    });
    it('viewer can read', async () => {
      const res = await request(app).get('/vehicles').set(VIEWER);
      expect(res.status).toBe(200);
    });
    it('viewer cannot write -> 403 forbidden', async () => {
      expectError(await create(valid(), VIEWER), 403, 'forbidden');
    });
    it('auth runs before validation: unauthenticated + bad body is still 401', async () => {
      expectError(await request(app).post('/vehicles').send({ nope: true }), 401, 'unauthenticated');
    });
  });

  describe('POST /vehicles', () => {
    it('201 + Location + body', async () => {
      const res = await create();
      expect(res.status).toBe(201);
      expect(res.headers.location).toBe(`/vehicles/${res.body.id}`);
      expect(res.body).toEqual({ id: expect.any(Number), ...valid(), status: 'IN_STOCK' });
    });

    it('415 when the body is not JSON', async () => {
      const res = await request(app).post('/vehicles').set(ADMIN).set('content-type', 'text/plain').send('hello');
      expectError(res, 415, 'unsupported_media_type');
    });

    it('400 for malformed JSON', async () => {
      const res = await request(app)
        .post('/vehicles')
        .set(ADMIN)
        .set('content-type', 'application/json')
        .send('{"chassisNo": ');
      expectError(res, 400, 'bad_request');
    });

    it('422 lists every invalid field in details', async () => {
      const res = await create({ chassisNo: '', model: 'Pulsar', priceInPaise: -5, showroomId: 'one' });
      expectError(res, 422, 'validation_failed');
      const fields = (res.body.error.details as { field: string }[]).map((d) => d.field).sort();
      expect(fields).toEqual(['chassisNo', 'priceInPaise', 'showroomId']);
    });

    it('422 for missing fields', async () => {
      const res = await create({});
      expectError(res, 422, 'validation_failed');
      const fields = (res.body.error.details as { field: string }[]).map((d) => d.field).sort();
      expect(fields).toEqual(['chassisNo', 'model', 'priceInPaise', 'showroomId']);
    });

    it('422: money must be an integer number of paise (no floats, no strings)', async () => {
      for (const priceInPaise of [1999.5, '1999', 0, null]) {
        const res = await create({ ...valid(), priceInPaise });
        expectError(res, 422, 'validation_failed');
      }
    });

    it('422: chassisNo longer than 32 characters', async () => {
      expectError(await create({ ...valid(), chassisNo: 'X'.repeat(33) }), 422, 'validation_failed');
    });

    it('409 for a duplicate chassis number', async () => {
      await create();
      expectError(await create(), 409, 'conflict');
    });
  });

  describe('GET /vehicles/:id', () => {
    it('200 with the vehicle', async () => {
      const { body } = await create();
      const res = await request(app).get(`/vehicles/${body.id}`).set(VIEWER);
      expect(res.status).toBe(200);
      expect(res.body).toEqual(body);
    });
    it('400 for a non-integer id', async () => {
      expectError(await request(app).get('/vehicles/abc').set(VIEWER), 400, 'bad_request');
      expectError(await request(app).get('/vehicles/1.5').set(VIEWER), 400, 'bad_request');
      expectError(await request(app).get('/vehicles/0').set(VIEWER), 400, 'bad_request');
    });
    it('404 when it does not exist', async () => {
      expectError(await request(app).get('/vehicles/999').set(VIEWER), 404, 'not_found');
    });
  });

  describe('GET /vehicles (cursor pagination)', () => {
    beforeEach(async () => {
      for (let i = 1; i <= 25; i++) await create(valid(i));
    });

    it('defaults to 20 items, ascending, with nextCursor', async () => {
      const res = await request(app).get('/vehicles').set(VIEWER);
      expect(res.status).toBe(200);
      expect(res.body.items).toHaveLength(20);
      const ids = res.body.items.map((v: { id: number }) => v.id);
      expect(ids).toEqual([...ids].sort((a, b) => a - b));
      expect(res.body.nextCursor).toBe(ids.at(-1));
    });

    it('follows the cursor to the last page, where nextCursor is null', async () => {
      const first = await request(app).get('/vehicles').query({ limit: 10 }).set(VIEWER);
      const second = await request(app).get('/vehicles').query({ limit: 10, cursor: first.body.nextCursor }).set(VIEWER);
      const third = await request(app).get('/vehicles').query({ limit: 10, cursor: second.body.nextCursor }).set(VIEWER);
      expect(third.body.items).toHaveLength(5);
      expect(third.body.nextCursor).toBeNull();
      const all = [...first.body.items, ...second.body.items, ...third.body.items].map((v: { id: number }) => v.id);
      expect(new Set(all).size).toBe(25);
    });

    it('an exact last page has nextCursor null', async () => {
      const res = await request(app).get('/vehicles').query({ limit: 25 }).set(VIEWER);
      expect(res.body.items).toHaveLength(25);
      expect(res.body.nextCursor).toBeNull();
    });

    it('filters by model', async () => {
      const res = await request(app).get('/vehicles').query({ model: 'Dominar 400', limit: 100 }).set(VIEWER);
      expect(res.body.items).toHaveLength(12);
      expect(res.body.items.every((v: { model: string }) => v.model === 'Dominar 400')).toBe(true);
    });

    it('no matches is 200 with an empty list, not 404', async () => {
      const res = await request(app).get('/vehicles').query({ model: 'Nonexistent' }).set(VIEWER);
      expect(res.status).toBe(200);
      expect(res.body).toEqual({ items: [], nextCursor: null });
    });

    it('400 for an invalid limit or cursor', async () => {
      for (const limit of ['0', '101', 'abc', '2.5']) {
        expectError(await request(app).get('/vehicles').query({ limit }).set(VIEWER), 400, 'bad_request');
      }
      expectError(await request(app).get('/vehicles').query({ cursor: 'xyz' }).set(VIEWER), 400, 'bad_request');
    });
  });

  describe('PATCH /vehicles/:id', () => {
    it('200 updates the price', async () => {
      const { body } = await create();
      const res = await request(app).patch(`/vehicles/${body.id}`).set(ADMIN).send({ priceInPaise: 13_500_000 });
      expect(res.status).toBe(200);
      expect(res.body.priceInPaise).toBe(13_500_000);
    });
    it('422 for an invalid price or an unknown field', async () => {
      const { body } = await create();
      expectError(await request(app).patch(`/vehicles/${body.id}`).set(ADMIN).send({ priceInPaise: -1 }), 422, 'validation_failed');
      expectError(
        await request(app).patch(`/vehicles/${body.id}`).set(ADMIN).send({ priceInPaise: 100, status: 'SOLD' }),
        422,
        'validation_failed',
      );
    });
    it('404 and 403', async () => {
      expectError(await request(app).patch('/vehicles/999').set(ADMIN).send({ priceInPaise: 100 }), 404, 'not_found');
      const { body } = await create();
      expectError(await request(app).patch(`/vehicles/${body.id}`).set(VIEWER).send({ priceInPaise: 100 }), 403, 'forbidden');
    });
  });

  describe('DELETE /vehicles/:id', () => {
    it('204 with an empty body, then 404', async () => {
      const { body } = await create();
      const res = await request(app).delete(`/vehicles/${body.id}`).set(ADMIN);
      expect(res.status).toBe(204);
      expect(res.text).toBe('');
      expectError(await request(app).get(`/vehicles/${body.id}`).set(ADMIN), 404, 'not_found');
    });
    it('409 when the vehicle is booked', async () => {
      const { body } = await create();
      await request(app).post(`/vehicles/${body.id}/bookings`).set(ADMIN).send({ customerName: 'Asha' });
      expectError(await request(app).delete(`/vehicles/${body.id}`).set(ADMIN), 409, 'conflict');
    });
  });

  describe('POST /vehicles/:id/bookings', () => {
    it('201 and the vehicle becomes BOOKED', async () => {
      const { body } = await create();
      const res = await request(app).post(`/vehicles/${body.id}/bookings`).set(ADMIN).send({ customerName: 'Asha' });
      expect(res.status).toBe(201);
      expect(res.body).toEqual({ bookingId: expect.any(Number), vehicleId: body.id, customerName: 'Asha' });
      const v = await request(app).get(`/vehicles/${body.id}`).set(ADMIN);
      expect(v.body.status).toBe('BOOKED');
    });
    it('409: no double booking', async () => {
      const { body } = await create();
      await request(app).post(`/vehicles/${body.id}/bookings`).set(ADMIN).send({ customerName: 'Asha' });
      expectError(
        await request(app).post(`/vehicles/${body.id}/bookings`).set(ADMIN).send({ customerName: 'Ravi' }),
        409,
        'conflict',
      );
    });
    it('422 for a blank customer name, 404 for a missing vehicle', async () => {
      const { body } = await create();
      expectError(
        await request(app).post(`/vehicles/${body.id}/bookings`).set(ADMIN).send({ customerName: '   ' }),
        422,
        'validation_failed',
      );
      expectError(await request(app).post('/vehicles/999/bookings').set(ADMIN).send({ customerName: 'Asha' }), 404, 'not_found');
    });
  });

  describe('fallback', () => {
    it('unknown route -> 404 JSON', async () => {
      expectError(await request(app).get('/vehicle').set(ADMIN), 404, 'not_found');
    });
  });
});
