# Search-as-you-type contact select (THE reported round)

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| **HighLevel SDE-2 Frontend, round 1 (Nov 2026), AI-assisted machine coding** (Glassdoor): build a "search-as-you-type select field" against the company's existing API, following good practices such as debouncing and clearing on selection | 60 min total: 10 for `api.ts`, 45 for the component, 5 to demo | Out-of-order responses, aborting, a full ARIA combobox, cache, safe highlighting, cleanup on unmount |

AI tools were **allowed** in that round. So the bar isn't "can you type it"; it's "is it complete and robust, and can you explain every line". These tests are the checklist an interviewer silently runs.

## In plain words

A field where you type part of a contact's name, see matching contacts from the API, and pick one. The picked contact becomes the field's value (`v-model`).

```
Contact
┌──────────────────────────────┐
│ pri|                     [×] │   ← typing (debounced 300 ms, min 2 chars)
└──────────────────────────────┘
┌──────────────────────────────┐
│ ▸ <mark>Pri</mark>ya Sharma   priya.sharma12@… │  ← active option (↑ ↓ moves, Enter picks)
│   <mark>Pri</mark>ya Iyer     priya.iyer88@…   │
└──────────────────────────────┘
   "Searching…" / "No contacts found" / "Couldn't load contacts [Retry]"
```

The two things that separate a senior answer:

1. **Out-of-order responses.** You type `p`, `pr`, `pri`. If the request for `pr` comes back **after** the one for `pri`, a naive version shows `pr`'s results under `pri`. The mock API makes 1-character queries deliberately slow so you can see it. Fix it twice over: **abort** the old request (`AbortController`), **and** ignore any result whose query isn't the current one.
2. **"Clearing on selection."** After a pick, close the list, drop the results, and show the name in the input. If the user then edits the text, the old selection no longer matches, so emit `null`.

## Part 1: `api.ts` (10 min, Node tests against the mock API)

```ts
searchContacts(query, { signal?, limit = 10, baseUrl = '/api', fetch = globalThis.fetch }) → Promise<{ contacts, total }>
```

1. `GET {baseUrl}/contacts/search?q=<query, trimmed and URL-encoded>&limit=<limit>`. Build it with `URLSearchParams`, which encodes `&`, spaces, Hindi text and so on.
2. Pass `signal` to `fetch`.
3. Not `res.ok`? Read the JSON body `{ error: { code, message } }` and throw `ApiError(status, code, message)`. If the body isn't JSON, use code `HTTP_<status>`.
4. Don't wrap an abort. Let the `AbortError` through untouched, so callers can ignore it.

## Part 2: `ContactSelect.vue`

```vue
<ContactSelect v-model="contact" label="Contact" :search="(q, signal) => searchContacts(q, { signal }).then(r => r.contacts)" />
```

Props: `search(query, signal) → Promise<Contact[]>`, `label`, `debounceMs = 300`, `minChars = 2`, `placeholder?`. Model: `Contact | null`.

## How to approach it

1. **State:** `query`, `results`, `status: 'idle' | 'loading' | 'success' | 'error'`, `activeIndex`, `isOpen`. One `status` field, not three booleans (the same lesson as the autocomplete design).
2. **Debounce:** `watch(query, …)` with a `setTimeout` you clear each time (`onCleanup` or your own variable). Below `minChars`: clear the results, close, and don't search.
3. **Fetch:** abort the previous `AbortController`, make a new one, `status = 'loading'`. When it resolves, **check that the query is still the same** before you store results. Ignore `AbortError`.
4. **Cache:** a `Map<normalisedQuery, Contact[]>`. A cache hit shows results with no request.
5. **Keyboard:** ArrowDown/ArrowUp move `activeIndex` and wrap; Enter picks; Escape closes. Put `aria-activedescendant` on the input, pointing at the active option's `id`. Focus **stays in the input**; that's the combobox pattern.
6. **Select:** set the model, set `query` to the name **without** triggering a search (a flag, or compare with the selected name), clear the results, close.
7. **Highlight:** split the name around the match and wrap the matched part in `<mark>` with template code. **Never `v-html`.** Contact names come from users, so that's an XSS hole. A test checks for it.
8. **Cleanup:** `onBeforeUnmount`: clear the timer and abort the request.

## Rules (what the tests check)

1. The input is a `combobox` named by the label, with `aria-expanded`, `aria-controls` → the `listbox`, and `aria-autocomplete="list"`.
2. No search until `debounceMs` after the last keystroke, and then exactly one, with the trimmed query.
3. Below `minChars`, no search and no list.
4. While loading, show "Searching…" (in a `role="status"` element).
5. Results are `option`s inside a `listbox`, showing name and email, with the matched text in `<mark>`.
6. A slower, older response never replaces newer results. The older request's `signal` is aborted.
7. Zero results show "No contacts found".
8. A failure shows a `role="alert"` with "Couldn't load contacts" and a **Retry** button that searches again.
9. ArrowDown/ArrowUp move the active option and wrap; `aria-activedescendant` follows; Enter picks; Escape closes.
10. Clicking an option picks it. Picking emits the contact, puts its name in the input, and closes the list.
11. Editing the text after a pick emits `null`.
12. A **Clear selection** button (shown when something is picked) emits `null`, empties the input and focuses it.
13. Clicking outside closes the list.
14. Repeating a query already fetched uses the cache (no new search).
15. Unmounting aborts the in-flight request.
16. No `v-html` anywhere in the component.

## Run it

```bash
npm run hl watch -- typeahead
npm run hl dev        # mock API + playground: http://localhost:5175/#typeahead  (type "pr" fast; try "boom")
```

## If you're allowed React in the round

Build it in React too, timed at 45 min (you've done the autocomplete design already). Then say out loud how each piece maps to Vue: `useEffect` cleanup = `watch`'s `onCleanup`, `useMemo` = `computed`, and so on.

## Follow-ups (EM style)

1. Debounce vs throttle here? (Debounce: you want the final text, not every in-between state.)
2. How would you share this with 3 other teams? (A headless `useCombobox` composable plus a UI shell, the same as the React design.)
3. The API is slow at p95. What would you do? (Cache, prefetch on focus, keep showing the previous results while loading, and show stale results with a spinner instead of blanking.)
4. How do you test it? (Fake timers for the debounce, controlled promises for races, Testing Library queries by role. Exactly these tests.)
