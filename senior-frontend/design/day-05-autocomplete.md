# Day 5 · Autocomplete / typeahead (component-level design)

**Prompt:** Design a search box with suggestions for a large e-commerce site, like Flipkart or Amazon. It will be used on the home page, on search results and in the header of every page.

**Reported at:** LinkedIn IC3 (design, then implement; the candidate was rejected for weak senior signals), ServiceNow, UiPath (classes, props and types written out), Swiggy.

## Questions to ask first

- What kinds of results: queries, products, categories, recent searches? Can there be images?
- Who owns the API, and can we change it? Is there a maximum latency?
- Is the component reused across teams (a design-system component), or built for one page?
- Mobile web share, low-end devices, slow networks?

## What to cover (as questions to answer, not answers)

**Architecture**
- What is the component API? Think controlled vs uncontrolled value, `fetchSuggestions`, `renderItem`, `onSelect`, `minChars`, `debounceMs`.
- Which parts are reusable and which are page-specific? Think of a headless hook plus a styled shell.

**Data and API**
- What does one suggestion look like, and what is the response shape?
- How do you rank recent searches against server results?
- Where does the cache live, and how long is it valid?

**Network**
- Debounce, or throttle? What is the delay, and why?
- How do you stop a slow response for "ip" from overwriting a fast one for "iphone"? (AbortController, request ids.)
- Can you serve "iph" from the "ip" results? When is that wrong?

**UX and a11y**
- What do the loading, empty, error and offline states look like?
- How does keyboard navigation work, and which combobox ARIA attributes do you need (`aria-expanded`, `aria-activedescendant`, `role="listbox"`)?
- How do you highlight the matched text without XSS?

**Performance**
- How do you keep typing smooth on a slow phone? Think of how many renders each keystroke causes, list virtualisation for long lists, and image lazy loading.
- What is the bundle cost of the component?

## What interviewers push on

1. "The API is slow, 800 ms at p95. What do you do on the client?"
2. "Make it work for 10 teams with different result types."
3. "How do you measure it's good?" (Click-through on suggestions, time to first suggestion, zero-result rate, errors.)
4. "A screen reader user types 'sh'. Walk me through what they hear."
5. "Prefetch on focus? Cache in `localStorage`? What are the risks?"

Your build for today (`tracks/03-machine-coding/ui`, day-01-autocomplete) is the implementation half. Mention its trade-offs in the design.
