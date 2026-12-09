import { describe, expect, it, vi } from 'vitest';
import { buildQuery, claimRisk, formatTable, mergeIssues, searchIssues, toIssue, type Issue } from './github';
import { REPOS } from './repos';

const NOW = new Date('2026-12-09T00:00:00Z');
const issue = (over: Partial<Issue> = {}): Issue => ({
  repo: 'a/b',
  number: 1,
  title: 'Fix the thing',
  url: 'https://github.com/a/b/issues/1',
  labels: ['good first issue'],
  comments: 0,
  updatedAt: '2026-12-01T00:00:00Z',
  createdAt: '2026-11-01T00:00:00Z',
  ...over,
});

describe('github helpers', () => {
  it('buildQuery ORs the labels and filters open, unassigned, recent issues', () => {
    const q = buildQuery('twentyhq/twenty', ['good first issue', 'help wanted'], { now: NOW, updatedWithinDays: 30 });
    expect(q).toBe('repo:twentyhq/twenty is:issue is:open label:"good first issue","help wanted" updated:>=2026-11-09 no:assignee');
  });

  it('fresh mode drops labels and asks for new, quiet issues with no linked PR', () => {
    const q = buildQuery('honojs/hono', ['good first issue'], { now: NOW, updatedWithinDays: 21, fresh: true });
    expect(q).toBe('repo:honojs/hono is:issue is:open -linked:pr comments:<=2 created:>=2026-11-18 no:assignee');
    expect(buildQuery('a/b', [], { now: NOW, fresh: true, maxComments: 0 })).toContain('comments:<=0');
  });

  it('buildQuery can include assigned issues', () => {
    expect(buildQuery('a/b', ['x'], { now: NOW, unassigned: false })).not.toContain('no:assignee');
  });

  it('toIssue maps the GitHub search item', () => {
    const raw = {
      number: 42,
      title: 'Add rate limit',
      html_url: 'https://github.com/a/b/issues/42',
      labels: [{ name: 'good first issue' }],
      comments: 2,
      updated_at: '2026-12-05T10:00:00Z',
      created_at: '2026-11-20T10:00:00Z',
    };
    expect(toIssue('a/b', raw)).toEqual({
      repo: 'a/b',
      number: 42,
      title: 'Add rate limit',
      url: 'https://github.com/a/b/issues/42',
      labels: ['good first issue'],
      comments: 2,
      updatedAt: '2026-12-05T10:00:00Z',
      createdAt: '2026-11-20T10:00:00Z',
    });
  });

  it('mergeIssues dedupes and sorts by most recent activity', () => {
    const merged = mergeIssues([
      [issue({ number: 1, updatedAt: '2026-12-01T00:00:00Z' }), issue({ number: 2, updatedAt: '2026-12-08T00:00:00Z' })],
      [issue({ number: 1, updatedAt: '2026-12-01T00:00:00Z' })],
    ]);
    expect(merged.map((i) => i.number)).toEqual([2, 1]);
  });

  it('flags busy threads', () => {
    expect(claimRisk(issue({ comments: 1 }))).toBe('low');
    expect(claimRisk(issue({ comments: 6 }))).toBe('check-thread');
    expect(formatTable([issue({ comments: 6 })])).toContain('read thread');
    expect(formatTable([])).toContain('no matching');
  });

  it('searchIssues calls the search API with auth when a token is given, and explains rate limits', async () => {
    const fetchImpl = vi.fn(async () => new Response(JSON.stringify({ items: [] }), { status: 200 }));
    await searchIssues('a/b', ['good first issue'], { token: 't0k', fetchImpl: fetchImpl as unknown as typeof fetch, now: NOW });
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toContain('api.github.com/search/issues');
    expect(decodeURIComponent(url)).toContain('repo:a/b');
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer t0k');

    const limited = vi.fn(async () => new Response('{}', { status: 403 }));
    await expect(searchIssues('a/b', ['x'], { fetchImpl: limited as unknown as typeof fetch })).rejects.toThrow(/GITHUB_TOKEN/);
  });

  it('the shortlist covers all three categories with valid slugs', () => {
    const cats = new Set(REPOS.map((r) => r.category));
    expect(cats).toEqual(new Set(['backend-fullstack', 'applied-ai', 'india']));
    expect(REPOS.every((r) => /^[\w.-]+\/[\w.-]+$/.test(r.slug) && r.labels.length > 0)).toBe(true);
  });
});
