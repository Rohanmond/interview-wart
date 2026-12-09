import { describe, expect, it } from 'vitest';
import { answers } from './estimation-drill';

const DAY = 86_400;
const EXACT: Record<keyof typeof answers, number> = {
  q1_avgReadQps: (10e6 * 20) / DAY,
  q2_peakReadQps: ((10e6 * 20) / DAY) * 3,
  q3_storageGb5y: (1e6 * 500 * 365 * 5) / 1e9,
  q4_uploadMbPerSec: (100_000 * 2) / DAY,
  q5_cacheGb: (0.2 * 100e6 * 500) / 1e9,
  q6_instances: 50_000 / 2_000,
  q7_avgQps: 300e6 / (30 * DAY),
  q8_chatStorageTb: (5e6 * 40 * 200 * 365 * 2 * 3) / 1e12,
};

describe('Day 1 · estimation drill (±25%)', () => {
  for (const key of Object.keys(EXACT) as (keyof typeof answers)[]) {
    it(key, () => {
      const yours = answers[key];
      expect(Number.isNaN(yours), `fill in ${key} in estimation-drill.ts`).toBe(false);
      const exact = EXACT[key];
      const ratio = yours / exact;
      expect(ratio, `${key}: you said ${yours}, the exact value is about ${exact.toPrecision(3)}`).toBeGreaterThanOrEqual(0.75);
      expect(ratio, `${key}: you said ${yours}, the exact value is about ${exact.toPrecision(3)}`).toBeLessThanOrEqual(1.25);
    });
  }
});
