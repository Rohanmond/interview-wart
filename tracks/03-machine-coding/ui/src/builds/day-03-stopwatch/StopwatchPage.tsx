import Stopwatch from './Stopwatch';

/** Given: demo page. */
export default function StopwatchPage() {
  return (
    <section>
      <h2>6.13 · Stopwatch</h2>
      <p>Start it, switch to another tab for 10 seconds, come back: the time should be exact.</p>
      <Stopwatch />
    </section>
  );
}
