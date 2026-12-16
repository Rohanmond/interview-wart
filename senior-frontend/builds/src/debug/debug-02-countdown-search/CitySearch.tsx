import { useEffect, useState } from 'react';

export function CitySearch({ search }: { search: (q: string) => Promise<string[]> }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    search(query).then((cities) => {
      setResults(cities);
      setLoading(false);
    });
  }, [query, search]);

  return (
    <div>
      <input aria-label="City" value={query} onChange={(e) => setQuery(e.target.value)} />
      {loading && <span>Searching…</span>}
      {error && <span role="alert">Something went wrong</span>}
      <ul aria-label="Cities">
        {results.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </div>
  );
}
