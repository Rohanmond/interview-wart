/**
 * Small helpers around the GitHub REST search API. Pure functions are tested in github.test.ts.
 * Docs: https://docs.github.com/en/rest/search/search#search-issues-and-pull-requests
 */
export interface Issue {
  repo: string;
  number: number;
  title: string;
  url: string;
  labels: string[];
  comments: number;
  updatedAt: string;
  createdAt: string;
}

export interface SearchOptions {
  /** Only issues with no assignee (default true). */
  unassigned?: boolean;
  /** Only issues updated in the last N days (default 120); stale issues are often abandoned. */
  updatedWithinDays?: number;
  now?: Date;
  /**
   * Fresh mode: ignore labels and return issues *created* in the window that no PR links to yet
   * and that have at most `maxComments` comments. These are new bugs nobody has picked up.
   */
  fresh?: boolean;
  /** Fresh mode only (default 2). */
  maxComments?: number;
}

/**
 * Build the `q` string for one repo and a set of labels.
 * GitHub treats comma-separated label values as OR: label:"a","b" matches issues with either label.
 */
export function buildQuery(repo: string, labels: string[], opts: SearchOptions = {}): string {
  const { unassigned = true, updatedWithinDays = 120, now = new Date(), fresh = false, maxComments = 2 } = opts;
  const since = new Date(now.getTime() - updatedWithinDays * 86_400_000).toISOString().slice(0, 10);
  const parts = [`repo:${repo}`, 'is:issue', 'is:open'];
  if (fresh) {
    parts.push('-linked:pr', `comments:<=${maxComments}`, `created:>=${since}`);
  } else {
    parts.push(`label:${labels.map((l) => `"${l}"`).join(',')}`, `updated:>=${since}`);
  }
  if (unassigned) parts.push('no:assignee');
  return parts.join(' ');
}

/** Map a raw GitHub search item to our Issue shape. */
export function toIssue(repo: string, item: Record<string, any>): Issue {
  return {
    repo,
    number: item.number,
    title: item.title,
    url: item.html_url,
    labels: (item.labels ?? []).map((l: { name: string }) => l.name),
    comments: item.comments ?? 0,
    updatedAt: item.updated_at,
    createdAt: item.created_at,
  };
}

/** Merge results from several searches: dedupe by repo#number, newest activity first. */
export function mergeIssues(lists: Issue[][]): Issue[] {
  const byKey = new Map<string, Issue>();
  for (const list of lists) for (const i of list) byKey.set(`${i.repo}#${i.number}`, i);
  return [...byKey.values()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

/**
 * Heuristic: an issue with many comments is often already claimed or contested.
 * Keep those visible but flag them, so you read the thread before commenting.
 */
export function claimRisk(i: Issue): 'low' | 'check-thread' {
  return i.comments >= 4 ? 'check-thread' : 'low';
}

export function formatTable(issues: Issue[]): string {
  if (issues.length === 0) return '  (no matching open, unassigned issues right now)';
  return issues
    .map((i) => {
      const risk = claimRisk(i) === 'check-thread' ? '  ⚠ read thread' : '';
      return `  #${i.number}  ${i.title.slice(0, 80)}\n      ${i.url}  · ${i.comments} comments · updated ${i.updatedAt.slice(0, 10)}${risk}`;
    })
    .join('\n');
}

export async function searchIssues(
  repo: string,
  labels: string[],
  opts: SearchOptions & { token?: string; fetchImpl?: typeof fetch } = {},
): Promise<Issue[]> {
  const f = opts.fetchImpl ?? fetch;
  const url = `https://api.github.com/search/issues?per_page=30&sort=updated&q=${encodeURIComponent(buildQuery(repo, labels, opts))}`;
  const res = await f(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'interview-wart-oss-finder',
      ...(opts.token ? { Authorization: `Bearer ${opts.token}` } : {}),
    },
  });
  if (res.status === 403 || res.status === 429) {
    throw new Error('GitHub rate limit hit. Set GITHUB_TOKEN (e.g. `export GITHUB_TOKEN=$(gh auth token)`) and retry.');
  }
  if (!res.ok) throw new Error(`GitHub search failed for ${repo}: HTTP ${res.status}`);
  const body = (await res.json()) as { items: Record<string, any>[] };
  return body.items.map((item) => toIssue(repo, item));
}

/** Labels a repo actually uses that look beginner-related (so you can fix REPOS[].labels). */
export async function beginnerLabels(repo: string, opts: { token?: string; fetchImpl?: typeof fetch } = {}): Promise<string[]> {
  const f = opts.fetchImpl ?? fetch;
  const res = await f(`https://api.github.com/repos/${repo}/labels?per_page=100`, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'interview-wart-oss-finder',
      ...(opts.token ? { Authorization: `Bearer ${opts.token}` } : {}),
    },
  });
  if (!res.ok) throw new Error(`labels for ${repo}: HTTP ${res.status}`);
  const all = ((await res.json()) as { name: string }[]).map((l) => l.name);
  return all.filter((n) => /good|first|help|beginner|easy|starter|community|contrib|hacktober|oss\.gg/i.test(n));
}
