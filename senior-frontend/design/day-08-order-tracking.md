# Day 8 · Restaurant page + live order tracking

**Prompt:** Design two screens of a food-delivery web app (Swiggy or Zomato): a restaurant page (menu, filters, cart) and the live order tracking screen after checkout (map with the rider, a status timeline, ETA).

**Reported at:** Swiggy SDE-2 FE (restaurant page with real-time order updates), Zomato (geo-based delivery design), Gojek (live tracking screen).

## Questions to ask first

- Mobile web first? How good is the network (a 3G rider in a tier-2 city)?
- How often does the rider's location update? Can the ETA change?
- Must the cart persist across devices, or only in this browser?

## What to cover

**Restaurant page**
- SSR or SSG for the menu, given SEO? What is cached at the CDN, and for how long, when prices and availability change?
- Menu with 300 items: how do you handle category navigation, sticky headers, search and filtering (veg, bestseller), and virtualisation?
- Cart: where does its state live? How do you lock it to one restaurant, and how do you sync it with the server?

**Tracking screen**
- Transport for rider location and status: polling every N seconds vs SSE vs WebSocket. Do the maths: active orders × updates per minute.
- How do you animate the rider smoothly between sparse GPS points (interpolation) without burning battery?
- How do you keep the status timeline as a state machine, and how do you handle out-of-order or missing events?
- Which map SDK? How do you lazy-load it, and what is its cost?

**Failure and edge cases**
- What happens when the tab goes into the background, or the screen locks? (Page Visibility API: pause or slow down updates.)
- What does the user see when the connection drops? ("Last updated 40 s ago")

## What interviewers push on

1. "On New Year's Eve the order volume is 10×. What breaks on the client, and what do you change?"
2. "The ETA jumps around. How do you smooth it without lying?"
3. "Push notifications vs an open tab: who tells the user the food has arrived?"
4. "How do you test this screen?" (Mock event streams, time travel, visual regression on the timeline.)
