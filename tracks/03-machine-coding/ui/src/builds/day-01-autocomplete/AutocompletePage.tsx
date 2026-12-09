import { useState } from 'react';
import Autocomplete from './Autocomplete';
import { fetchSuggestions } from './api';

/** Given: demo page. Your component is used exactly as the tests use it. */
export default function AutocompletePage() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <section style={{ maxWidth: 480 }}>
      <h2>6.1 · Autocomplete</h2>
      <p>
        Type a bike, city or tech word, e.g. <code>pul</code>, <code>ban</code>, <code>reac</code>. Type <code>error</code>{' '}
        to get an HTTP 500. Latency is random (100–1200 ms), so type fast to create races.
      </p>
      <Autocomplete
        label="Search bikes, cities and tech"
        placeholder="Start typing…"
        fetchSuggestions={fetchSuggestions}
        onSelect={setSelected}
      />
      <p>
        Selected: <strong data-testid="selected">{selected ?? '—'}</strong>
      </p>
    </section>
  );
}
