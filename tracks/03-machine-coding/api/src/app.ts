import express, { type NextFunction, type Request, type Response } from 'express';
import { suggestionsRouter } from './mock/suggestions';

/**
 * The API app. Mock endpoints for the UI builds live under /api/*.
 * Fullstack builds (Day 7 URL shortener, Day 8 rate limiter, ...) are added as routers in src/builds/
 * and mounted here in later batches. Keep app creation separate from listen() so supertest can use it.
 */
export function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });
  app.use('/api', suggestionsRouter);

  // 404 for unknown API routes
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'not_found' });
  });

  // Central error handler: one JSON error contract for every route.
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);
    res.status(500).json({ error: 'internal_error' });
  });

  return app;
}
