# Schema-driven custom fields form

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| The Opportunities JD: "deal views assembled from arbitrary customer-defined custom fields", "render customer-defined schemas without special-casing each one" (likely build or design prompt, not a reported question yet) | 60 min | A **registry** (type → component) instead of an if/else chain, unknown types that don't crash, accessible errors, saving **only what changed** |

## In plain words

Every HighLevel agency defines its own deal fields: "Lead source" (dropdown), "Budget" (₹), "Seats" (number 1–500), "Services" (pick several)… The frontend doesn't know them in advance. It gets a **schema** from the API and must render a working form from it.

```
GET /custom-fields →  [{ key: 'source', label: 'Lead source', type: 'select', options: [...], required: true },
                       { key: 'seats',  label: 'Seats',       type: 'number', min: 1, max: 500 },
                       { key: 'happiness', label: 'Client happiness', type: 'rating' },   ← a type this UI doesn't know
                       …]

Lead source *   [ Referral        ▾]
Seats           [ 900            ]   ⚠ Seats must be between 1 and 500
Services        ☑ SEO ☐ Ads ☑ Website
Client happiness   Unsupported field type: rating
                                         [Reset] [Save]   ← Save sends only the changed keys
```

The senior move: **don't write `v-if="type === 'text'" … v-else-if="type === 'number'"`** for 8 types. Build a **registry**, `{ text: TextField, number: NumberField, … }`, and render `<component :is="registry[field.type] ?? Unsupported" />`. Teams can then plug in new types (`renderers` prop) without touching the form. That's "contribute to the shared design system rather than one-off UI" from the JD.

## How to approach it

1. **Registry**: one small component per type. Each gets `field`, `id`, `modelValue`, and emits `update:modelValue`. Merge `props.renderers` over your defaults.
2. **Form state**: `v-model` (`defineModel<Record<string, unknown>>`) for the values. Keep a `baseline` copy (taken on mount and after each save) to work out what's dirty.
3. **Validation**: a pure function `validate(field, value) → string | null`. Run it on blur (`@focusout` on the field wrapper) and for every field on submit. Store `errors` in a `ref<Record<key, string>>`. Clear a field's error as soon as its value is valid.
4. **Accessibility**: a `<label for>` per control (`<fieldset>` + `<legend>` for the multiselect group), `aria-invalid="true"` and `aria-describedby` → the error's `id` when invalid, `required` on required inputs.
5. **Save**: validate everything. If there are errors, focus the first invalid control and stop. Otherwise emit `save` with only the keys whose value differs from `baseline`, then make the current values the new baseline.

## Contract

```vue
<CustomFieldsForm :fields="fields" v-model="values" :renderers="{ rating: StarRating }" @save="(changes) => api.patch(changes)" />
```

## Rules (what the tests check)

1. Each known type renders a labelled control: `text` → text box, `email` → email input, `number` and `currency` → number input (currency shows a `₹` prefix), `date` → date input, `select` → `<select>` with an empty "Select…" option, `multiselect` → a group (fieldset/legend) of checkboxes, `checkbox` → a checkbox.
2. Controls show the current values from `v-model`.
3. An unknown type shows its label and "Unsupported field type: <type>", and never crashes.
4. A `renderers` prop adds or overrides types. A custom component gets `field`, `id`, `modelValue`, `invalid` and `describedBy`, and emits `update:modelValue`. The form still renders the `<label for={id}>`, so the component puts `id` on its control.
5. Number inputs emit numbers (`null` when emptied), the multiselect emits an array, and the checkbox emits a boolean.
6. Required fields have the `required` attribute.
7. Errors appear on blur: "<Label> is required", "<Label> must be between <min> and <max>" (or "at least <min>" / "at most <max>"), and "Enter a valid email". The control gets `aria-invalid="true"` and its accessible description is the error.
8. An error disappears once the value becomes valid.
9. **Save** is disabled until something changes.
10. Submitting with errors shows every error, focuses the first invalid control, and emits nothing.
11. A valid submit emits `save` with **only the changed keys**. Afterwards Save is disabled again.
12. **Reset** brings back the last saved values and clears errors.

## Run it

```bash
npm run hl watch -- custom-fields
npm run hl dev        # http://localhost:5175/#custom-fields  (schema from the mock API)
```

## Follow-ups

1. 300 custom fields on one deal: what breaks? (Render time and validation on every keystroke. Group fields into collapsible sections, validate only the changed field, and render with `v-memo` / lazy sections.)
2. How would the server describe validation so frontend and backend never disagree? (Ship rules in the schema, such as `min`, `max`, `pattern` and `required`, and re-validate on the server; the client check is only for UX.)
3. Field values are often keyed by path (`customFields.budget`). Which earlier exercise helps? (`get`/`set` from js/01.)
