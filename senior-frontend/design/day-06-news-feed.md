# Day 6 · News feed

**Prompt:** Design the home feed of a social app (LinkedIn or Facebook style): text, images and video posts, likes and comments, infinite scroll, new posts arriving while you read.

**Reported at:** Zeta SDE-2 FE (Facebook news feed), Postman (feed + post details), Reddit (feed round).

## Questions to ask first

- Which post types and actions? Is it a web app only?
- Ranked or chronological? Who ranks it: the server, or the client?
- How fresh should it be? Should new posts appear on their own, or behind a "New posts" pill?
- Does SEO matter? Must it work logged out?

## What to cover

**Architecture**
- How is the page split: shell, feed list, post card, composer?
- Which rendering mode for the first screen, and why? Think about TTFB vs LCP, and hydration cost.

**Data model**
- How do you normalise posts, authors and comments in the client store? Why not keep a plain array of posts?
- How do server state and UI state differ here (e.g. "comment box open")?

**API**
- Why cursor pagination rather than offset? What exactly is in the cursor?
- How do you fetch new posts? Think about polling a "since" cursor vs SSE, and the cost at scale.
- What does a like request look like, and how do you make it idempotent?

**Optimisations**
- How do you virtualise variable-height cards? How do you restore the scroll position when the user comes back from a post?
- Optimistic likes and comments: what do you roll back on failure, and how does the user see it?
- Images: how do you choose responsive sizes, placeholders, lazy loading and the LCP image priority?
- Video: autoplay rules, and how do you avoid loading 20 videos at once?
- What do your Core Web Vitals look like on a mid-range Android on 4G?

## What interviewers push on

1. "A user scrolls for 30 minutes. Memory keeps growing. Why, and what's your fix?"
2. "Two tabs are open. A like in one should show in the other." (BroadcastChannel, shared cache.)
3. "The ranking team wants to A/B test 3 feed layouts. How does the client support that?"
4. "Posts can contain user HTML or markdown. How do you render it safely?"
