# Build 6.2 · Reusable Select (dropdown) with search

| Time box | Sprint day | Reported at |
| --- | --- | --- |
| 60 min (core) + 30 min (stretch) | Day 2 · Fri 11 Dec | Razorpay SDE-2 R2 (searchable dropdown over a large dataset), JioHotstar and Cult.fit (reusable Dropdown: API design, a11y, keyboard) |

## The prompt

> Build a Select component that our design system can ship. It must work with a mouse and with the keyboard only, support an optional search box, show disabled options, and stay fast with very large lists. Be ready to discuss the component API.

Clarifying questions to ask (answers assumed below):

| Question | Answer |
| --- | --- |
| Controlled or uncontrolled? | **Controlled**: `value` + `onChange`, like a design-system input. |
| Single or multi? | Single. Multi-select is a follow-up. |
| Search: client-side? | Yes, case-insensitive "label contains". |
| Where does focus go after selecting? | Back to the trigger button. |
| Portal / positioning? | Out of scope. Render the list below the trigger. |

## Component contract (the tests rely on this)

```tsx
export interface SelectOption { value: string; label: string; disabled?: boolean }

export interface SelectProps {
  options: SelectOption[];
  value: string | null;
  onChange: (value: string) => void;
  label: string;          // visible <label> text
  placeholder?: string;   // default "Select…"
  searchable?: boolean;   // default false
}

export default function Select(props: SelectProps): JSX.Element;
```

### Markup

| Element | Required |
| --- | --- |
| Trigger | `<button type="button" role="combobox" aria-haspopup="listbox" aria-expanded>`. Its text is the selected option's label, or the placeholder. Label it with your `<label>` (`aria-labelledby`). |
| Search | when `searchable`, an `<input aria-label="Search options">` that is **focused when the list opens** |
| List | `<ul role="listbox">`, rendered only while open |
| Option | `<li role="option" aria-selected>`, `aria-selected="true"` on the option equal to `value` only. Disabled: `aria-disabled="true"`. The keyboard-highlighted option has `data-highlighted="true"`. |
| Empty search | the text `No options` |

## Requirements

### Core

1. Closed by default: `aria-expanded="false"`, shows the placeholder, no listbox.
2. Clicking the trigger opens the list and sets `aria-expanded="true"`.
3. Clicking an option calls `onChange(value)`, closes the list and returns focus to the trigger. The trigger shows that option's label, because the parent passes the new `value` back.
4. The option matching `value` has `aria-selected="true"`.
5. A disabled option has `aria-disabled="true"`. Clicking it does nothing: no `onChange`, and the list stays open.
6. **Keyboard on the trigger:** ArrowDown, Enter or Space opens the list. The highlight starts on the selected option, or the first enabled one. ArrowDown and ArrowUp move it, **skipping disabled options** and stopping at the ends. Enter selects. Escape closes and returns focus to the trigger.
7. A click outside the component closes it.
8. **Searchable:** opening focuses the search input. Typing filters options by label, case-insensitively. Arrow keys and Enter work from inside the search input. `No options` shows when nothing matches. The search text resets each time the list reopens.

### Stretch

- S1 · **10,000 options:** never render more than 100 `role="option"` elements at once, which means virtualising. Search must still find `Option 9999`. Note: jsdom has no layout, so use a **fixed** list height and row height (for example 240 px and 32 px) instead of measuring the DOM.
- S2 · Typeahead when not searchable: with the list open, pressing a letter moves the highlight to the next option whose label starts with it.

## Files

| File | Who |
| --- | --- |
| `Select.tsx` | **You** |
| `SelectPage.tsx` | Given: demo with bikes (some disabled) and a 10k list |
| `Select.test.tsx` | Given |

```bash
npm run dev                                # then open http://localhost:5173/builds/day-02-select
npm run ui watch -- day-02-select
```

## Follow-ups interviewers ask

1. Component API: controlled vs uncontrolled, a `renderOption` render prop vs a compound `<Select.Option>`. Trade-offs for a design system.
2. Multi-select with chips and Backspace removing the last chip.
3. Async options (search on the server): what changes? Reuse your Day 1 autocomplete logic.
4. Why `onMouseDown={e => e.preventDefault()}` on options? Blur ordering.
5. How do you avoid re-rendering all 10k options on every highlight change?

## Done when

- [ ] All core tests pass; stretch S1 if you have time.
- [ ] Works with the keyboard only in the browser (unplug the mouse mentally).
