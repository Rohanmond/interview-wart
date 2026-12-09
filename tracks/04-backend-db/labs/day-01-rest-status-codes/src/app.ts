import express, { type NextFunction, type Request, type Response } from 'express';
import { VehicleRepo } from './repo';

/**
 * Day 1 · showroom API — YOUR FILE. Full contract in ../README.md.
 *
 * Suggested order:
 *   1. a tiny `sendError(res, status, code, message, details?)` helper for the error contract
 *   2. auth middleware (401 / 403)
 *   3. 415 + malformed-JSON 400 (hint: express.json() calls next(err) with err.type === 'entity.parse.failed')
 *   4. routes, one at a time, running the tests after each
 *   5. 404 fallback + error handler at the end
 */
export function createApp(repo = new VehicleRepo()) {
  const app = express();

  // TODO(Rohan): middleware (auth, content-type, JSON parsing).

  app.post('/vehicles', (_req, res) => {
    // TODO(Rohan)
    res.status(501).json({ error: { code: 'not_implemented', message: 'POST /vehicles' } });
  });

  app.get('/vehicles', (_req, res) => {
    // TODO(Rohan)
    res.status(501).json({ error: { code: 'not_implemented', message: 'GET /vehicles' } });
  });

  app.get('/vehicles/:id', (_req, res) => {
    // TODO(Rohan)
    res.status(501).json({ error: { code: 'not_implemented', message: 'GET /vehicles/:id' } });
  });

  app.patch('/vehicles/:id', (_req, res) => {
    // TODO(Rohan)
    res.status(501).json({ error: { code: 'not_implemented', message: 'PATCH /vehicles/:id' } });
  });

  app.delete('/vehicles/:id', (_req, res) => {
    // TODO(Rohan)
    res.status(501).json({ error: { code: 'not_implemented', message: 'DELETE /vehicles/:id' } });
  });

  app.post('/vehicles/:id/bookings', (_req, res) => {
    // TODO(Rohan)
    res.status(501).json({ error: { code: 'not_implemented', message: 'POST /vehicles/:id/bookings' } });
  });

  // TODO(Rohan): 404 fallback and a central error handler.
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    res.status(500).json({ error: { code: 'internal_error', message: err.message } });
  });

  void repo;
  return app;
}
