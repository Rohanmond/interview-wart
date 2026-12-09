# Day 4 · Sun 13 Dec · Teach-back: the event loop

Today has no new concept. You **teach** Days 1–3 back to me in chat, and I play a sceptical interviewer.

## How it works (about 45 min)

1. In chat, write: **"Backend teach-back: event loop"**.
2. Explain, in your own words, in about 3 minutes of reading time:
   - the event-loop phases, and where nextTick and promise microtasks run
   - the ESM vs CommonJS difference you found in snippets 01 and 01b
   - what runs on the libuv thread pool and what does not
   - how a blocked loop shows up in production and how you would fix it
3. I ask 5–8 follow-up questions, one at a time, the way a Razorpay or Swiggy backend interviewer would. Expect things like: "Your Express handler calls `bcrypt.hashSync`. What happens at 200 RPS?"
4. I score you 1–5 on correctness, depth, and clarity, and tell you what to fix.

## Before you start: redo anything marked Redo

- Day 1 lab: delete your route bodies and rebuild them in 30 min, without looking.
- Day 2: reset `predictions.ts` to `'???'` and predict again from scratch.
- Day 3: rewrite `lineSplitter()` from memory in 10 min.
