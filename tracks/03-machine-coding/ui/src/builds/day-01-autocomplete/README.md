# Build 6.1 · Autocomplete / typeahead

| Time box | Sprint day | Reported at |
| --- | --- | --- |
| 60 min (core) + 20 min (stretch) | Day 1 · Thu 10 Dec | Uber fullstack MC, UiPath onsite (configurable version), Swiggy R1, Angel One |

## The prompt (as an interviewer would give it)

> Build a search box that suggests matches as the user types, using the endpoint we give you. The API is slow and its latency varies, so make it feel fast and correct. Do not hit the API on every keystroke. Keyboard users must be able to pick a suggestion. Make the component reusable, because product wants it on three pages with different data sources.

Clarifying questions to ask first (say them out loud, then assume the answers below):

| Question | Answer for this build |
| --- | --- |
| How many results? | The API returns up to 10. Show them all. |
| Minimum characters before searching? | Configurable via a prop. Default 1. |
| Debounce delay? | Configurable. Default 300 ms. |
| What happens on select? | Fill the input, close the list, call `onSelect(value)`. |
| Cache? | Yes, in memory, per component instance, keyed by query. |
| Errors? | Show a message. Do not crash. Typing again retries. |

## Component contract (the tests rely on this)

```tsx
export interface AutocompleteProps {
  /** Fetch suggestions for a query. Pass `signal` to fetch() so stale requests can be aborted. */
  fetchSuggestions: (query: string, signal: AbortSignal) => Promise<string[]>;
  onSelect?: (value: string) => void;
  debounceMs?: number; // default 300
  minChars?: number;   // default 1
  label?: string;      // default "Search"; rendered as a visible <label> for the input
  placeholder?: string;
}
export default function Autocomplete(props: AutocompleteProps): JSX.Element;
```

### Accessibility markup (WAI-ARIA combobox pattern)

| Element | Required attributes |
| --- | --- |
| `<input>` | `role="combobox"`, labelled by your `<label>`, `aria-expanded` ("true" only while the list is open), `aria-controls` = listbox id, `aria-autocomplete="list"`, `aria-activedescendant` = id of the highlighted option (absent when none) |
| `<ul>` | `role="listbox"`, rendered **only while open** |
| `<li>` | `role="option"`, a unique `id`, `aria-selected="true"` on the highlighted one only |
| Loading | an element with `role="status"` containing the text `Loading…` while a request is in flight |
| Empty | the text `No results` when the API returns `[]` |
| Error | an element with `role="alert"` containing `Something went wrong` |

## Requirements

### Core (must pass to mark the build Done)

1. Renders the labelled combobox. The list is closed initially.
2. **Debounce:** no request until `debounceMs` after the last keystroke. Typing `baj` quickly makes exactly one call, with `"baj"`.
3. Shows `Loading…` while waiting, then the options, with `aria-expanded="true"`.
4. Below `minChars` there is no request and no list.
5. **Race conditions:** when a newer request starts, **abort** the previous one (`signal.aborted === true`), and **never** show results from an older query, even if it resolves last.
6. **Cache:** a query already fetched is served from cache. No second call.
7. **Keyboard:** ↓ highlights the first option, then the next. ↑ goes back. Enter selects the highlighted option: input value = option text, list closes, `onSelect` is called. The input's `aria-activedescendant` follows the highlight.
8. Escape closes the list.
9. Clicking an option selects it, like Enter.
10. `No results` for an empty response. `Something went wrong` (role alert) when the fetch rejects.
11. Clearing the input closes the list and does not call the API with `""`.

### Stretch

- S1 · Highlight the matching part of each option with `<mark>` (case-insensitive).
- S2 · ↓ on the last option wraps to the first, and ↑ on the first wraps to the last.
- S3 · Hovering an option highlights it, so mouse and keyboard share one active index.

## Files

| File | Who writes it |
| --- | --- |
| `Autocomplete.tsx` | **You**. The starter renders a placeholder. |
| `AutocompletePage.tsx` | Given. Wires the component to the real mock API and shows the selection. |
| `api.ts` | Given. `fetchSuggestions` calls `GET /api/suggestions?q=` on the mock server (random 100–1200 ms latency, so races actually happen). Type `error` to get an HTTP 500. |
| `Autocomplete.test.tsx` | Given. Core and stretch tests. |

## Run it

```bash
npm run dev                                   # repo root: UI http://localhost:5173 + mock API :4000
npm run ui watch -- day-01-autocomplete       # tests on save
```

Open <http://localhost:5173/builds/day-01-autocomplete>. Watch the Network tab while you type fast: you should see cancelled requests.

**Vanilla JS variant** (for rounds that ban frameworks, like Atlassian's browser round): `vanilla/autocomplete/`. Same spec, plain DOM. Do it on Day 4 or in January.

## Follow-ups interviewers ask

1. 10,000 results: how do you render them? Virtualisation, and why `aria-activedescendant` still works.
2. Where should the cache live if three instances on one page share data? Module-level, React Query, or context?
3. How do you test the race condition? Look at the test for requirement 5.
4. Debounce vs throttle for search, and why not both.
5. How would you add recent searches stored in localStorage?

## Done when

- [ ] All **core** tests pass: `npm run ui test -- day-01-autocomplete`.
- [ ] It works against the real mock API in the browser, including fast typing.
- [ ] Built inside 60 minutes. If not, set the tracker to **Redo**; you redo it on Day 4.
