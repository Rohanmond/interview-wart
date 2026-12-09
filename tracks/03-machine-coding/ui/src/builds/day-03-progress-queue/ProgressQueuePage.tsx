import ProgressQueue from './ProgressQueue';

/** Given: demo page. */
export default function ProgressQueuePage() {
  return (
    <section style={{ display: 'grid', gap: 32, maxWidth: 520 }}>
      <h2>6.14 · Queued progress bars</h2>
      <div>
        <h3>One at a time (core)</h3>
        <ProgressQueue durationMs={2000} />
      </div>
      <div>
        <h3>Three at a time (stretch S1)</h3>
        <ProgressQueue durationMs={2000} concurrency={3} />
      </div>
    </section>
  );
}
