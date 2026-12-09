import { describe, expect, it } from 'vitest';
import { estimates } from './estimates';

const MONTH_S = 30 * 86_400;
const writeQpsAvg = 100e6 / MONTH_S;
const totalUrls5y = 100e6 * 12 * 5;
const EXACT = {
  writeQpsAvg,
  readQpsAvg: writeQpsAvg * 100,
  readQpsPeak: writeQpsAvg * 100 * 3,
  totalUrls5y,
  storageTb5y: (totalUrls5y * 500) / 1e12,
  cacheGb: (0.2 * 10e6 * 500) / 1e9,
};

describe('Day 2 · URL shortener estimates', () => {
  for (const [key, exact] of Object.entries(EXACT) as [keyof typeof EXACT, number][]) {
    it(`${key} within ±25%`, () => {
      const yours = estimates[key];
      expect(Number.isNaN(yours), `fill in ${key}`).toBe(false);
      expect(yours / exact, `${key}: you said ${yours}, exact ≈ ${exact.toPrecision(3)}`).toBeGreaterThanOrEqual(0.75);
      expect(yours / exact, `${key}: you said ${yours}, exact ≈ ${exact.toPrecision(3)}`).toBeLessThanOrEqual(1.25);
    });
  }

  it('codeLength is exactly the smallest n with 62^n >= total URLs', () => {
    expect(Number.isNaN(estimates.codeLength), 'fill in codeLength').toBe(false);
    let n = 1;
    while (62 ** n < totalUrls5y) n++;
    expect(estimates.codeLength).toBe(n);
  });
});
