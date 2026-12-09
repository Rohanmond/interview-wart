/**
 * Build 6.1 · Autocomplete — YOUR FILE. Full spec and the exact markup contract in README.md.
 *
 * Tip from the Zeta and Uber write-ups: get a dumb version working first (input → fetch → list),
 * then add debounce, abort and cache, then keyboard and a11y.
 */
export interface AutocompleteProps {
  fetchSuggestions: (query: string, signal: AbortSignal) => Promise<string[]>;
  onSelect?: (value: string) => void;
  debounceMs?: number;
  minChars?: number;
  label?: string;
  placeholder?: string;
}

export default function Autocomplete({
  fetchSuggestions,
  onSelect,
  debounceMs = 300,
  minChars = 1,
  label = 'Search',
  placeholder,
}: AutocompleteProps) {
  // TODO(Rohan): build it. Delete this placeholder.
  void fetchSuggestions;
  void onSelect;
  void debounceMs;
  void minChars;
  void placeholder;
  return <p>TODO: build the autocomplete ({label}). See README.md in this folder.</p>;
}
