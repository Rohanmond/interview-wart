/**
 * The shortlist. Edit freely: add a repo, drop one, change labels.
 * `labels` lists every label the repo uses for beginner-friendly work. Repos name them differently,
 * so the finder searches all of them. Run `npm run oss find -- --labels` to see a repo's real label names.
 */
export type Category = 'backend-fullstack' | 'applied-ai' | 'india';

export interface RepoPick {
  slug: string; // owner/name on GitHub
  category: Category;
  stack: string;
  why: string;
  labels: string[];
  setup: 'easy' | 'medium' | 'hard';
}

const BEGINNER_LABELS = ['good first issue', 'good-first-issue', 'help wanted', 'help-wanted', 'beginner', 'easy', 'community'];

/**
 * Checked against the live repos on 9 Dec 2026. Labelled issues are scarce and crowded (often 5+ competing PRs),
 * so `npm run oss fresh` is usually the better search: new, unlinked, quiet issues with no label filter.
 */

export const REPOS: RepoPick[] = [
  {
    slug: 'twentyhq/twenty',
    category: 'backend-fullstack',
    stack: 'React + TypeScript; NestJS + GraphQL + Postgres backend',
    why: 'Closest to your dealership app (GraphQL resolvers, Postgres). Backend PRs become interview stories.',
    labels: BEGINNER_LABELS,
    setup: 'medium',
  },
  {
    slug: 'calcom/cal.diy', // renamed from calcom/cal.com; the old slug fails search with "Validation Failed"
    category: 'backend-fullstack',
    stack: 'Next.js, tRPC, Prisma, Postgres, Zod, Turborepo',
    why: 'The best-known fullstack TS repo (Cal.com); recruiters recognise it. Big monorepo, so set up early.',
    labels: BEGINNER_LABELS,
    setup: 'hard',
  },
  {
    slug: 'formbricks/formbricks',
    category: 'backend-fullstack',
    stack: 'Next.js, TypeScript, Prisma, Postgres',
    why: 'Easiest setup in the list; aim for your first merged PR here.',
    labels: [...BEGINNER_LABELS, '🙋🏻\u200d♂️help wanted', '🕹️ oss.gg', 'community request'],
    setup: 'easy',
  },
  {
    slug: 'novuhq/novu',
    category: 'backend-fullstack',
    stack: 'NestJS, queues (BullMQ), Mongo/Redis, React',
    why: 'A real notification system, so it doubles as prep for your HLD notification design (Day 8). Note: limits external PRs; ask in the issue first.',
    labels: [...BEGINNER_LABELS, 'Community Ticket'],
    setup: 'medium',
  },
  {
    slug: 'langfuse/langfuse',
    category: 'applied-ai',
    stack: 'Next.js, TypeScript, Postgres, ClickHouse (LLM observability)',
    why: 'Traces, costs and evals for LLM apps; ties straight to your LLM import + spend-cap story.',
    labels: [...BEGINNER_LABELS, 'community-contribution'],
    setup: 'medium',
  },
  {
    slug: 'mastra-ai/mastra',
    category: 'applied-ai',
    stack: 'TypeScript agent framework (tools, workflows, RAG, memory)',
    why: 'AI agent work without switching to Python.',
    labels: BEGINNER_LABELS,
    setup: 'easy',
  },
  {
    slug: 'promptfoo/promptfoo',
    category: 'applied-ai',
    stack: 'TypeScript, Node CLI + web viewer (LLM evals and red-teaming)',
    why: 'Small, self-contained PRs (a provider, an assertion type) that get reviewed quickly.',
    labels: BEGINNER_LABELS,
    setup: 'easy',
  },
  {
    slug: 'modelcontextprotocol/typescript-sdk',
    category: 'applied-ai',
    stack: 'TypeScript (Model Context Protocol SDK)',
    why: 'MCP is the standard for connecting tools to LLMs; a strong talking point in 2026 interviews.',
    labels: BEGINNER_LABELS,
    setup: 'easy',
  },
  {
    slug: 'hoppscotch/hoppscotch',
    category: 'india',
    stack: 'Vue/Nuxt + TypeScript frontend, NestJS backend',
    why: 'Indian-origin and widely recognised by recruiters here. Backend issues are in NestJS.',
    labels: BEGINNER_LABELS,
    setup: 'medium',
  },
  {
    slug: 'SigNoz/signoz',
    category: 'india',
    stack: 'TypeScript/React frontend, Go backend (observability, OpenTelemetry)',
    why: 'Indian-founded, merges PRs fast. Frontend issues are in your stack; backend is Go.',
    labels: [...BEGINNER_LABELS, 'community-pr'],
    setup: 'medium',
  },
  {
    slug: 'appwrite/appwrite',
    category: 'india',
    stack: 'Backend-as-a-service (PHP core; many TypeScript SDKs and console in Svelte)',
    why: 'Indian-origin and well known. Look at the SDK and console repos for TS work.',
    labels: BEGINNER_LABELS,
    setup: 'medium',
  },
  {
    slug: 'honojs/hono',
    category: 'backend-fullstack',
    stack: 'TypeScript web framework (routing, middleware), runs on Node/Bun/edge',
    why: 'Small, well-tested codebase: a bug fix is a 5-line change plus tests. Issues get claimed within a day, so move fast.',
    labels: BEGINNER_LABELS,
    setup: 'easy',
  },
  {
    slug: 'drizzle-team/drizzle-orm',
    category: 'backend-fullstack',
    stack: 'TypeScript ORM + drizzle-kit migrations (Postgres, MySQL, SQLite)',
    why: 'SQL-level bugs (escaping, defaults, returning) teach the database side directly.',
    labels: BEGINNER_LABELS,
    setup: 'medium',
  },
];
