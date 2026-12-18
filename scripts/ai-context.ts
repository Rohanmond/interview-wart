/**
 * npm run ai -- <name | path | today> [--print] [--no-tests]
 *
 * Bundles everything a chat AI (ChatGPT, Claude, …) needs to review your work into .ai/context.md
 * and copies it to the clipboard: the mentor rules, the spec, your code, the tests, and the test and
 * type-check results from YOUR machine (chat AIs can't run them). See ai/README.md.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const target = args.find((a) => !a.startsWith('--'));
const PRINT = args.includes('--print');
const NO_TESTS = args.includes('--no-tests');

/** Workspaces whose folders can be bundled, with how to run their tests. */
const WORKSPACES = [
  { dir: 'senior-frontend/js', name: '@iw/sfe-js' },
  { dir: 'senior-frontend/builds', name: '@iw/sfe-builds' },
  { dir: 'highlevel', name: '@iw/hl' },
  { dir: 'tracks/01-dsa', name: '@iw/dsa' },
  { dir: 'tracks/02-js-react', name: '@iw/js' },
  { dir: 'tracks/03-machine-coding/ui', name: '@iw/mc-ui' },
  { dir: 'tracks/05-system-design', name: '@iw/design' },
];
const SEARCH_ROOTS = [...WORKSPACES.map((w) => w.dir), 'senior-frontend/design', 'senior-frontend/code-review', 'highlevel/design'];
const SKIP = new Set(['node_modules', 'dist', '.vite', 'coverage', 'lib', 'answers']);

const rel = (p: string) => relative(ROOT, p);
const read = (p: string) => readFileSync(p, 'utf8');
const fence = (path: string, body: string) => {
  const lang = path.endsWith('.tsx') ? 'tsx' : path.endsWith('.ts') ? 'ts' : path.endsWith('.vue') ? 'vue' : path.endsWith('.md') ? 'md' : '';
  return `### \`${rel(path)}\`\n\n\`\`\`\`${lang}\n${body.trimEnd()}\n\`\`\`\`\n`;
};
const stripAnsi = (s: string) => s.replace(/\u001b\[[0-9;]*m/g, '');

function die(msg: string): never {
  console.error(msg);
  process.exit(1);
}

// ───────────────────────────── today ─────────────────────────────
function today(): string {
  const now = new Date(Date.now() + 5.5 * 3600_000); // IST
  const start = Date.UTC(2026, 11, 9); // 9 Dec 2026 → Day 0
  const day = Math.floor((Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - start) / 86_400_000);
  const plan = read(join(ROOT, 'senior-frontend/PLAN.md'));
  const header = plan.split('\n').find((l) => l.startsWith('| Day |')) ?? '';
  const row = plan.split('\n').find((l) => l.startsWith(`| ${day} |`));
  const progress = read(join(ROOT, 'PROGRESS.md'));
  const sections = progress.split(/^## /m).slice(1);
  const backlog: string[] = [];
  let todayItems = '';
  for (const s of sections) {
    const title = s.split('\n')[0];
    const m = /^Day (\d+)/.exec(title);
    const n = m ? Number(m[1]) : 0;
    const open = s.split('\n').filter((l) => l.startsWith('- [ ]'));
    if (n === day) todayItems = open.join('\n');
    else if (n < day && open.length) backlog.push(`**${title}**\n${open.join('\n')}`);
  }
  const time = now.toISOString().slice(11, 16);
  return [
    `# Session start: Day ${day} of 30 (${now.toISOString().slice(0, 10)}, ${time} IST)`,
    '',
    'You are my senior-frontend interview mentor; follow the rules in the project instructions (ai/MENTOR_PROMPT.md / AGENTS.md).',
    'Look at my backlog and today\'s plan, tell me plainly how far behind I am, and give me the order for the next block with time boxes. Then ask me the talk-first questions for the first task.',
    '',
    '## Today in the plan',
    '',
    row
      ? `${header}\n|${' --- |'.repeat(header.split('|').length - 2)}\n${row}`
      : `(Day ${day} is outside the Day 5–30 plan.)`,
    '',
    "## Today's open items (PROGRESS.md)",
    '',
    todayItems || '(none listed)',
    '',
    `## Backlog: unticked items from earlier days (${backlog.length} days)`,
    '',
    backlog.join('\n\n') || 'Nothing. On track.',
  ].join('\n');
}

// ───────────────────────────── find the target ─────────────────────────────
function walk(dir: string, depth: number, out: string[]) {
  if (depth < 0 || !existsSync(dir)) return;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name) || e.name.startsWith('.')) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      out.push(p);
      walk(p, depth - 1, out);
    } else if (e.name.endsWith('.md') && e.name !== 'README.md' && basename(dir) === 'design') out.push(p);
  }
}

function findTarget(t: string): string {
  const direct = resolve(ROOT, t);
  if (existsSync(direct)) return direct;
  const all: string[] = [];
  for (const r of SEARCH_ROOTS) walk(join(ROOT, r), 4, all);
  const unique = [...new Set(all)];
  all.length = 0;
  all.push(...unique);
  const name = (p: string) => basename(p).replace(/\.md$/, '').toLowerCase();
  const q = t.toLowerCase();
  // Prefer folders that hold a README (a problem), then exact names, then substring matches.
  const isProblem = (p: string) =>
    (statSync(p).isDirectory() && (existsSync(join(p, 'README.md')) || existsSync(join(p, 'PR.md')))) ||
    p.endsWith('.md');
  let hits = all.filter((p) => isProblem(p) && name(p) === q);
  if (!hits.length) hits = all.filter((p) => isProblem(p) && name(p).includes(q));
  if (!hits.length) hits = all.filter((p) => name(p).includes(q));
  // A folder and its parent both matching "day-07": keep the deepest problem folders.
  hits = hits.filter((h) => !hits.some((o) => o !== h && o.startsWith(h + '/') && isProblem(o)) || isProblem(h));
  if (hits.length === 1) return hits[0];
  if (!hits.length) die(`No folder or design prompt matches "${t}". Try a path, e.g. senior-frontend/js/day-05/memoize`);
  // Several problems in one day folder (e.g. "day-06") → bundle the day folder.
  const parents = new Set(hits.map((h) => dirname(h)));
  if (parents.size === 1 && hits.every((h) => !h.endsWith('.md'))) return [...parents][0];
  die(`"${t}" matches several things; be more specific:\n${hits.map((h) => '  ' + rel(h)).join('\n')}`);
}

// ───────────────────────────── collect files ─────────────────────────────
function collect(target: string): { files: string[]; tests: string[] } {
  if (target.endsWith('.md')) {
    // A design prompt: include its answer if it exists.
    const m = /day-(\d+)/.exec(basename(target));
    const answer = join(dirname(target), 'answers', m ? `day-${m[1]}.md` : basename(target));
    return { files: [target, ...(answer && existsSync(answer) ? [answer] : [])], tests: [] };
  }
  const files: string[] = [];
  const tests: string[] = [];
  const visit = (d: string) => {
    for (const e of readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const p = join(d, e.name);
      if (e.isDirectory()) {
        if (!SKIP.has(e.name)) visit(p);
      } else if (/\.test\.tsx?$/.test(e.name)) tests.push(p);
      else if (/\.(ts|tsx|vue|md)$/.test(e.name) && !e.name.endsWith('.d.ts')) files.push(p);
    }
  };
  visit(target);
  // README / PR description first, the reviewer's own review.md last.
  const rank = (f: string) => (['README.md', 'PR.md'].includes(basename(f)) ? 0 : basename(f) === 'review.md' ? 2 : 1);
  files.sort((a, b) => rank(a) - rank(b));
  return { files, tests };
}

// ───────────────────────────── run tests + typecheck ─────────────────────────────
function runChecks(target: string): string {
  const ws = WORKSPACES.find((w) => target.startsWith(join(ROOT, w.dir)));
  if (!ws || NO_TESTS) return '';
  const wsDir = join(ROOT, ws.dir);
  const filter = relative(wsDir, target) || '.';
  mkdirSync(join(ROOT, '.ai'), { recursive: true });
  const jsonOut = join(ROOT, '.ai', 'vitest.json');
  const v = spawnSync('npx', ['vitest', 'run', filter, '--reporter=json', `--outputFile=${jsonOut}`], {
    cwd: wsDir,
    encoding: 'utf8',
    timeout: 120_000,
  });
  let report = '## Test results (run on my machine)\n\n';
  try {
    const j = JSON.parse(read(jsonOut));
    report += `**${j.numPassedTests} passed, ${j.numFailedTests} failed** of ${j.numTotalTests}.\n\n`;
    for (const file of j.testResults ?? []) {
      for (const a of file.assertionResults ?? []) {
        const mark = a.status === 'passed' ? '✓' : a.status === 'failed' ? '✗' : '·';
        report += `- ${mark} ${a.fullName ?? a.title}\n`;
        if (a.status === 'failed' && a.failureMessages?.length) {
          const msg = stripAnsi(a.failureMessages.join('\n'))
            .split('\n')
            .filter((l) => !l.includes('node_modules'))
            .slice(0, 6)
            .join('\n')
            .replaceAll(ROOT + '/', '')
            .replaceAll('file://', '')
            .slice(0, 700);
          report += `\n  \`\`\`\n  ${msg.replace(/\n/g, '\n  ')}\n  \`\`\`\n`;
        }
      }
      if (file.status === 'failed' && !(file.assertionResults ?? []).length) {
        report += `\n\`\`\`\n${stripAnsi(file.message ?? '').slice(0, 1200)}\n\`\`\`\n`;
      }
    }
  } catch {
    report += '```\n' + stripAnsi((v.stdout ?? '') + (v.stderr ?? '')).slice(-3000) + '\n```\n';
  }
  // .vue files need vue-tsc; plain tsc can't read them.
  const checker = ws.name === '@iw/hl' ? 'vue-tsc' : 'tsc';
  const tsc = spawnSync('npx', [checker, '--noEmit', '-p', 'tsconfig.json'], { cwd: wsDir, encoding: 'utf8', timeout: 120_000 });
  const mine = stripAnsi(tsc.stdout ?? '')
    .split('\n')
    .filter((l) => l.startsWith(filter === '.' ? '' : filter) && /error TS/.test(l));
  report += `\n## Type check\n\n${mine.length ? '```\n' + mine.join('\n') + '\n```' : 'No type errors in this folder.'}\n`;
  return report;
}

// ───────────────────────────── main ─────────────────────────────
if (!target) die('Usage: npm run ai -- <name | path | today> [--print] [--no-tests]\nExamples: npm run ai -- today · npm run ai -- memoize · npm run ai -- day-05-autocomplete');

let out: string;
if (target === 'today') {
  out = today();
} else {
  const t = findTarget(target);
  const { files, tests } = collect(t);
  const isDesign = t.endsWith('.md');
  const isReview = existsSync(join(t, 'PR.md'));
  const reviewFile = join(t, 'review.md');
  const keyFile = join(t, '.answer-key.md.b64');
  out = [
    `# Review request: \`${rel(t)}\``,
    '',
    'You are my senior-frontend interview mentor; follow the rules in the project instructions (ai/MENTOR_PROMPT.md / AGENTS.md).',
    isReview
      ? existsSync(reviewFile)
        ? 'This is a CODE REVIEW exercise. I read the PR and wrote my review in review.md. Grade my review against the answer key at the end: list which issues I found (with severity right/wrong), which I missed, any false positives, and the quality of my comments (clear what → why → fix, tone). Give a score: issues found / total, then 1–2 things to do better in my next review.'
        : 'This is a CODE REVIEW exercise, but I have not written review.md yet. Do NOT reveal any issues. Explain the format in 3 lines and ask me to start with the checklist in senior-frontend/code-review/CHECKLIST.md.'
      : isDesign
      ? 'Review my design answer as the interviewer: score each RADIO section out of 5, list what is missing, then ask me your 3 hardest follow-ups one at a time. If there is no answer file yet, ask me the talk-first questions for this prompt instead.'
      : 'Review my attempt like an interviewer: score (X/Y tests), bugs ordered by impact with WHY and WHERE (hints, not rewrites, unless I ask for hint 3), then 1–2 senior-level notes. If all tests pass: one edge case the tests miss + one follow-up question an interviewer would ask.',
    '',
    '## Spec and my code',
    '',
    ...files.map((f) => fence(f, read(f))),
    ...(tests.length ? ['## Tests (the spec; I must not edit these)', '', ...tests.map((f) => fence(f, read(f)))] : []),
    isReview && existsSync(reviewFile) && existsSync(keyFile)
      ? '## Answer key (for the grader; I have already written my review above)\n\n' +
        Buffer.from(read(keyFile).replace(/\s+/g, ''), 'base64').toString('utf8')
      : '',
    isDesign || isReview ? '' : runChecks(t),
  ].join('\n');
}

mkdirSync(join(ROOT, '.ai'), { recursive: true });
const outFile = join(ROOT, '.ai', 'context.md');
writeFileSync(outFile, out);

if (PRINT) {
  console.log(out);
} else {
  const clip = process.platform === 'darwin' ? ['pbcopy'] : process.platform === 'win32' ? ['clip'] : ['xclip', '-selection', 'clipboard'];
  const c = spawnSync(clip[0], clip.slice(1), { input: out });
  const kb = (Buffer.byteLength(out) / 1024).toFixed(1);
  const summary = /\*\*(\d+) passed, (\d+) failed\*\*/.exec(out);
  console.log(
    `Wrote ${rel(outFile)} (${kb} KB)${c.status === 0 ? ' and copied it to your clipboard' : ''}.` +
      (summary ? `  Tests: ${summary[1]} passed, ${summary[2]} failed.` : '') +
      '\nPaste it into ChatGPT (or any AI) and type "check".',
  );
}
