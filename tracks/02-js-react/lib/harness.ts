import { pathToFileURL } from 'node:url';

/** True when the file is run directly with `npm run js run -- <file>` (not when a test imports it). */
export function isMain(metaUrl: string): boolean {
  const entry = process.argv[1];
  return !!entry && metaUrl === pathToFileURL(entry).href;
}

/** Promise that resolves after ms milliseconds (real timers). */
export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
