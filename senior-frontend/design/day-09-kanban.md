# Day 9 · Kanban / JIRA board

**Prompt:** Design the board view of JIRA or Trello: columns by status, cards that can be dragged within and across columns, filters, and several people editing the same board.

**Reported at:** Atlassian (JIRA Kanban board; "how to make boards kind of UI: micro-components, frameworks, deployment, API contracts"), Navi (Trello-like machine coding).

## Questions to ask first

- How big can a board get: columns, cards per column, users on it at once?
- Can columns be customised? Swimlanes? WIP limits?
- How quickly must one person's moves appear for others?

## What to cover

**Architecture**
- Which components (board, column, card, filters bar), and who owns drag state?
- Would you build it as a micro-frontend inside a larger product? What would you share (the design system), and what would you not share?

**Data model**
- How do you normalise cards and columns? How do you store the order (an array of ids vs fractional or lexical rank strings)? Why does that matter for concurrent moves?

**API**
- What does the move request contain: card id, target column, before/after ids, version? How do you detect a conflict (409)?
- What are the real-time updates from other users, and how do you merge them into local state?

**Interactions**
- Drag and drop: native HTML5 DnD vs pointer events vs a library. Touch support? Keyboard-accessible dragging?
- Optimistic moves with rollback. What does the user see on a conflict?

**Performance**
- 2,000 cards: how do you virtualise each column? How do you avoid re-rendering the whole board on one drag?

## What interviewers push on

1. "Two people move the same card at the same time. What happens?"
2. "Make dragging accessible to keyboard and screen-reader users."
3. "Filtering by assignee is slow on big boards. Client or server, and why?"
4. "How would you ship this behind a feature flag to 5% of users and know it's working?"
