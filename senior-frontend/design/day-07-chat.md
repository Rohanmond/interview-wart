# Day 7 · Chat app (WhatsApp Web / Slack web)

**Prompt:** Design the web client for 1:1 and group chat. It needs a conversation list, a message thread, typing indicators, read receipts, attachments, and offline sending.

**Reported at:** Razorpay SDE-2 FE (WhatsApp HLD; the candidate struggled with group messaging and was rejected), MakeMyTrip (WhatsApp with APIs), Microsoft (Teams chat).

## Questions to ask first

- 1:1 only, or groups too? How big can a group get (10, or 10,000)?
- Must message history sync across devices? Is it end-to-end encrypted? (This changes what the client stores.)
- Which media types, and what size limit?
- Are typing indicators and online presence required?

## What to cover

**Transport**
- WebSocket vs SSE + POST vs long polling. Which do you pick, and why? Back it with numbers: messages per second per user, and the connection count per server.
- How do reconnection with backoff and the heartbeat work? What happens on a network switch?

**Ordering and delivery**
- How do you order messages when the client clock is wrong? (The server sequence number per conversation is the source of truth.)
- Client-generated ids for idempotent sends: how do you de-duplicate a message the server echoes back?
- What are the states of one message (sending → sent → delivered → read → failed), and how do you show each one?

**Data model and storage**
- How do you normalise conversations, messages and users?
- What goes into IndexedDB for offline use and fast start-up, and how do you sync after being offline?

**UI performance**
- How do you virtualise a thread that scrolls upwards (reverse infinite scroll)? How do you keep the scroll anchored when older messages load?
- How do you avoid re-rendering the whole list on every typing event?

**Attachments**
- How do you upload directly to storage with a pre-signed URL? How do progress, retry and resuming work?

## What interviewers push on

1. "A group with 5,000 members: what changes for receipts and typing indicators?"
2. "The user sends 3 messages offline, then comes back online. Walk through what happens."
3. "The WebSocket drops every 2 minutes behind a corporate proxy. What do you do?"
4. "How do you show unread counts across 200 conversations without fetching them all?"
