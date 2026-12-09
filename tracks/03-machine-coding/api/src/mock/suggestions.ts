import { Router } from 'express';

/** Dataset for the Day 1 autocomplete: bikes, Indian cities and tech words. */
export const WORDS: string[] = [
  // bikes
  'Bajaj Pulsar 150', 'Bajaj Pulsar 220F', 'Bajaj Pulsar NS200', 'Bajaj Pulsar N250', 'Bajaj Pulsar RS200',
  'Bajaj Dominar 250', 'Bajaj Dominar 400', 'Bajaj Avenger Street 160', 'Bajaj Avenger Cruise 220',
  'Bajaj Platina 100', 'Bajaj Platina 110', 'Bajaj CT 110X', 'Bajaj Chetak EV', 'Bajaj Freedom 125 CNG',
  'KTM Duke 200', 'KTM Duke 390', 'KTM RC 390', 'Triumph Speed 400', 'Triumph Scrambler 400X',
  'Royal Enfield Classic 350', 'Royal Enfield Hunter 350', 'Royal Enfield Himalayan 450',
  'TVS Apache RTR 160', 'TVS Jupiter', 'Hero Splendor Plus', 'Honda Activa 6G', 'Yamaha R15 V4',
  // cities
  'Bengaluru', 'Bangalore Rural', 'Mumbai', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata', 'Delhi', 'Gurugram',
  'Noida', 'Ahmedabad', 'Jaipur', 'Kochi', 'Coimbatore', 'Mysuru', 'Bhubaneswar', 'Indore', 'Lucknow', 'Chandigarh',
  // tech
  'React', 'React Native', 'React Query', 'Redux Toolkit', 'Next.js', 'Node.js', 'NestJS', 'Express', 'PostgreSQL',
  'Prisma', 'Redis', 'Kafka', 'RabbitMQ', 'Docker', 'Kubernetes', 'GraphQL', 'Apollo Server', 'DataLoader',
  'TypeScript', 'JavaScript', 'Vite', 'Webpack', 'Zustand', 'Tailwind CSS', 'Vitest', 'Playwright',
];

/** Rank prefix matches first, then word-start matches, then substring matches. */
export function search(q: string, limit = 10): string[] {
  const needle = q.trim().toLowerCase();
  if (!needle) return [];
  const score = (w: string) => {
    const l = w.toLowerCase();
    if (l.startsWith(needle)) return 0;
    if (l.split(/[\s.-]+/).some((part) => part.startsWith(needle))) return 1;
    return l.includes(needle) ? 2 : -1;
  };
  return WORDS.map((w) => [w, score(w)] as const)
    .filter(([, s]) => s >= 0)
    .sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([w]) => w);
}

export const suggestionsRouter = Router();

/**
 * GET /api/suggestions?q=pul
 *   -> { results: string[] } after a RANDOM 100–1200 ms delay, so out-of-order responses really happen.
 * Query params for experiments:
 *   latency=0      fixed delay in ms (e.g. latency=0 for instant responses)
 *   q=error        responds 500, to exercise your error state
 */
suggestionsRouter.get('/suggestions', (req, res) => {
  const q = String(req.query.q ?? '');
  const fixed = req.query.latency !== undefined ? Number(req.query.latency) : null;
  const delay = fixed ?? 100 + Math.floor(Math.random() * 1100);
  const timer = setTimeout(() => {
    if (q.toLowerCase() === 'error') {
      res.status(500).json({ error: 'simulated_failure' });
      return;
    }
    res.json({ results: search(q) });
  }, delay);
  // If the client aborts (your AbortController), stop the work.
  req.on('close', () => clearTimeout(timer));
});
