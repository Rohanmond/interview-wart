# 04 · Render customer-defined custom fields

**Prompt:** "Every agency adds its own fields to deals: dropdowns, currency, dates, multi-selects, and new types we haven't built yet. Design how the deal view renders and edits them."

Build vue/03 first.

## Ask first (interviewer's answers)

| Question | Answer |
| --- | --- |
| How many fields per deal? | Usually under 20; some agencies have 300 |
| Who defines validation? | Agency admins in settings; the server enforces it |
| Do other modules (contacts, companies) need this? | Yes, the same renderer everywhere |
| Can fields be conditional ("show X if Y = Z")? | Not today; product wants it next quarter |

## What to cover

- **Schema** from the API: `key, label, type, required, options, min, max, …` plus a `schemaVersion`. Who caches it, and for how long?
- **Registry** `type → component` in the design system; a fallback for unknown types; teams register new types without editing the form.
- **Validation:** rules come from the schema; client-side for UX, server-side for truth; error messages mapped from server error codes.
- **Saving:** only changed keys (a PATCH), with the deal `version` → 409 handling.
- **300 fields:** sections, lazy rendering, validating per field, `v-memo`.
- **Conditional fields (next quarter):** a small rules engine in the schema (`visibleIf`), evaluated with `get()` from js/01.
- **White label and i18n:** labels come from the agency, so be careful with RTL, long text, and currency per agency.
