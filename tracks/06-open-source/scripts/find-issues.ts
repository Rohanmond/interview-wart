/**
 * Find open, unassigned, recently active beginner issues across your shortlist (src/repos.ts).
 *
 *   npm run oss find                         # every repo in the shortlist
 *   npm run oss find -- applied-ai           # one category: backend-fullstack | applied-ai | india
 *   npm run oss find -- twentyhq/twenty      # one repo
 *   npm run oss find -- --days 30            # only issues touched in the last 30 days (default 120)
 *   npm run oss find -- --labels             # show which beginner-ish labels each repo really uses
 *   npm run oss fresh                        # new issues (last 21 days), no linked PR, ≤2 comments, any label
 *   npm run oss fresh -- twentyhq/twenty --days 7
 *
 * Without a token GitHub allows ~10 searches a minute, so this waits between repos.
 * Faster: export GITHUB_TOKEN=$(gh auth token)   (or a fine-grained token with public read access)
 */
import { beginnerLabels, formatTable, mergeIssues, searchIssues } from '../src/github';
import { REPOS, type RepoPick } from '../src/repos';

const args = process.argv.slice(2);
const token = process.env.GITHUB_TOKEN;
const daysIdx = args.indexOf('--days');
const fresh = args.includes('--fresh');
const days = daysIdx >= 0 ? Number(args[daysIdx + 1]) : fresh ? 21 : 120;
const showLabels = args.includes('--labels');
const filter = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--days');

const picks: RepoPick[] = filter
  ? REPOS.filter((r) => r.slug.toLowerCase() === filter.toLowerCase() || r.category === filter)
  : REPOS;
if (picks.length === 0) {
  console.error(`No repo or category matches "${filter}". Options: ${REPOS.map((r) => r.slug).join(', ')}`);
  process.exit(1);
}

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
const gap = token ? 2_100 : 6_500;

for (const [idx, pick] of picks.entries()) {
  if (idx > 0) await pause(gap);
  console.log(`\n■ ${pick.slug}  [${pick.category}, setup: ${pick.setup}]  ${pick.stack}`);
  try {
    if (showLabels) {
      console.log(`  labels: ${(await beginnerLabels(pick.slug, { token })).join(' | ') || '(none look beginner-related)'}`);
      continue;
    }
    const issues = mergeIssues([await searchIssues(pick.slug, pick.labels, { token, updatedWithinDays: days, fresh })]);
    console.log(formatTable(issues.slice(0, 8)));
  } catch (e) {
    console.log(`  ! ${(e as Error).message}`);
  }
}

console.log(
  (fresh ? '\nFresh issues have no maintainer sign-off yet: look for a bot/maintainer triage comment and a prio label.\n' : '') +
    '\nNext: open 2–3 issues, read the whole thread, then comment "I would like to work on this" with your plan.\n' +
    'Log what you claim in tracks/06-open-source/CONTRIBUTIONS.md.',
);
