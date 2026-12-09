/** Given: talks to the mock API (tracks/03-machine-coding/api, GET /api/suggestions?q=). */
export async function fetchSuggestions(query: string, signal: AbortSignal): Promise<string[]> {
  const res = await fetch(`/api/suggestions?q=${encodeURIComponent(query)}`, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const body = (await res.json()) as { results: string[] };
  return body.results;
}
