/**
 * Build 6.1 · vanilla JS variant — YOUR FILE. Spec in README.md (same contract as the React build).
 */
export interface VanillaAutocompleteOptions {
  fetchSuggestions: (query: string, signal: AbortSignal) => Promise<string[]>;
  onSelect?: (value: string) => void;
  debounceMs?: number;
  minChars?: number;
  label?: string;
}

export function createAutocomplete(root: HTMLElement, options: VanillaAutocompleteOptions): { destroy(): void } {
  // TODO(Rohan): build it with plain DOM APIs.
  void root;
  void options;
  throw new Error('createAutocomplete: not implemented yet');
}
