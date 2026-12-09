/**
 * Day 1 · estimation drill — YOUR FILE. Replace every NaN with your estimate (a plain number).
 * Work it out on paper first; the test accepts anything within ±25%.
 * Units are given in each question. Use 1 KB = 1,000 bytes, 1 GB = 10^9 bytes (interview convention).
 */
export const answers = {
  /** Q1 · A feed app has 10M daily active users; each opens 20 feed pages a day. Average READ requests per second? */
  q1_avgReadQps: NaN,

  /** Q2 · Same app: assume peak = 3 × average. Peak read requests per second? */
  q2_peakReadQps: NaN,

  /** Q3 · 1M new orders per day, 500 bytes each. Storage after 5 years, in GB (ignore indexes and replication)? */
  q3_storageGb5y: NaN,

  /** Q4 · 100,000 photo uploads per day, 2 MB each. Average inbound bandwidth in MB per second? */
  q4_uploadMbPerSec: NaN,

  /** Q5 · A URL shortener holds 100M URLs, 500 bytes each. You cache the hottest 20%. Cache size in GB? */
  q5_cacheGb: NaN,

  /** Q6 · Peak traffic is 50,000 RPS and one Node.js instance handles 2,000 RPS. Instances needed (no headroom)? */
  q6_instances: NaN,

  /** Q7 · 300M API calls per month. Average requests per second? (Use a 30-day month.) */
  q7_avgQps: NaN,

  /**
   * Q8 · A chat app: 5M DAU, each sends 40 messages/day, 200 bytes each, kept for 2 years, stored with 3 replicas.
   * Total raw storage in TB?
   */
  q8_chatStorageTb: NaN,
};

// Write the formula you used for each in a comment like this; say it out loud in the interview:
// q1: 10M * 20 / 86,400 ≈ ...
