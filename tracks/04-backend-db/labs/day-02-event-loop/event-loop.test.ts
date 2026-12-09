import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { predictions } from './predictions';

const DIR = resolve(process.cwd(), 'labs/day-02-event-loop/snippets');

/** Runs a snippet in a fresh Node process (real event loop, real module system) and returns its stdout lines. */
function run(file: string): string[] {
  const args = file.endsWith('.cjs') ? [resolve(DIR, file)] : ['--import', 'tsx', resolve(DIR, file)];
  const out = spawnSync(process.execPath, args, { encoding: 'utf8', timeout: 10_000 });
  if (out.status !== 0) throw new Error(`${file} crashed:\n${out.stderr}`);
  return out.stdout.trim().split('\n');
}

describe('Day 2 · event-loop predictions', () => {
  const files = readdirSync(DIR).filter((f) => /\.(ts|cjs)$/.test(f)).sort();

  it('every snippet has a prediction entry', () => {
    expect(Object.keys(predictions).sort()).toEqual(files);
  });

  for (const file of files) {
    it(file, () => {
      const predicted = predictions[file];
      expect(predicted?.includes('???'), `fill in predictions['${file}'] first`).toBe(false);
      expect(predicted, `${file}: your prediction (left) vs what Node printed (right)`).toEqual(run(file));
    });
  }
});
