# Build 6.1 (vanilla JS variant) · Autocomplete without a framework

Some rounds ban frameworks: Atlassian's "browser coding" round, Microsoft's 2-hour machine coding, and parts of Postman's loop. The prompt, requirements and markup contract are **the same as the React build**, so read [`src/builds/day-01-autocomplete/README.md`](../../src/builds/day-01-autocomplete/README.md) first.

## Contract

```ts
export interface VanillaAutocompleteOptions {
  fetchSuggestions: (query: string, signal: AbortSignal) => Promise<string[]>;
  onSelect?: (value: string) => void;
  debounceMs?: number; // default 300
  minChars?: number;   // default 1
  label?: string;      // default "Search"
}

/** Render into `root` (append your <label>, <input>, list…). Return a handle. */
export function createAutocomplete(root: HTMLElement, options: VanillaAutocompleteOptions): { destroy(): void };
```

`destroy()` must remove what you rendered, cancel the pending debounce timer and abort any in-flight request.

## What is different without React

- You own the state, so keep a single state object and one `render()` function. Do not scatter DOM edits around.
- Event delegation: attach **one** `click` listener on the `<ul>`, not one per `<li>`.
- Never set `innerHTML` with API data. Use `textContent`, or build `<mark>` with `createElement`. Atlassian's Karat screen asks exactly this (XSS).

## Run it

```bash
npm run dev    # then open http://localhost:5173/vanilla/autocomplete/index.html
npm run ui watch -- vanilla/autocomplete
```

## Done when

- [ ] All tests in `autocomplete.test.ts` pass.
- [ ] No `innerHTML` with data anywhere in your file.
