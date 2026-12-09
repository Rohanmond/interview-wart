/**
 * Day 2 · URL shortener estimates — YOUR FILE. Use the interviewer's numbers from README.md.
 * Replace NaN. Write the formula as a comment next to each; you will say it out loud.
 */
export const estimates = {
  /** New URLs per second, average. */
  writeQpsAvg: NaN,
  /** Redirects per second, average (read:write = 100:1). */
  readQpsAvg: NaN,
  /** Redirects per second at peak (3x average). */
  readQpsPeak: NaN,
  /** Total URL records stored after 5 years. */
  totalUrls5y: NaN,
  /** Storage for those records in TB (500 bytes each; ignore indexes and replication). */
  storageTb5y: NaN,
  /** Shortest base62 code length (characters) that can hold totalUrls5y distinct codes. */
  codeLength: NaN,
  /**
   * Cache: each day's redirects touch about 10M distinct URLs; cache the hottest 20% of those.
   * Cache size in GB (500 bytes per entry).
   */
  cacheGb: NaN,
};
