# Day 8 · Memory-pairs game with moves and a timer (vanilla JS)

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Zeta SDE-2 FE, live machine-coding round (the candidate passed without finishing the timer by explaining how they would add it) | 60 min | A small state machine, locking the board during the mismatch delay, timers that stop and clean up |

## What you're building

The classic **"find the pairs"** card game, in plain JavaScript:

```
Moves: 3     Time: 00:12
[ ? ] [ 🍎 ] [ ? ] [ ? ]
[ 🍌 ] [ ? ] [ ✓🍎 ] [ ? ]       ← matched pairs stay face up
                     [Restart]
```

- Click a card to turn it over. Turn over a second one: if they match, both stay up; if not, both flip back after 1 second.
- While two non-matching cards are showing, other clicks are ignored (the board is **locked**).
- A move counter, a timer that starts on the first click, and a "You won" message.

## How to approach it

1. **Data first:** an array of cards `{ symbol, state: 'hidden' | 'revealed' | 'matched' }` and an array `open` with the indexes of the face-up, unmatched cards (0, 1 or 2).
2. **One click handler** on the board (event delegation): ignore the click if the board is locked or the card isn't hidden; otherwise reveal it.
3. When `open` has 2 cards: count a move, compare the symbols, then either mark both matched or lock the board and schedule the flip-back.
4. **A `render`/`paint` function** updates each card from the data (text, `aria-label`, `data-state`, `disabled`). Change data, then repaint; don't patch the DOM in several places.
5. Timer and win check, then Restart and `destroy`: every `setTimeout` and `setInterval` must be cleared.

## Contract

```ts
createMemoryGame(root: HTMLElement, {
  symbols: string[];                       // e.g. ['🍎','🍌','🍇','🍒'] → 8 cards
  shuffle?: <T>(cards: T[]) => T[];        // default: Fisher–Yates; tests pass identity
  mismatchDelay?: number;                  // default 1000 ms
}) → { destroy(): void }
```

## Requirements

**Board**

1. Make **two cards per symbol, side by side** (`['A','B']` → `['A','A','B','B']`), put that array through `shuffle`, and render each card as a `<button>` in the order `shuffle` returns.
2. A hidden card has accessible name `Card N, hidden` (N starts at 1) and no visible symbol. A face-up card has name `Card N, {symbol}` and shows the symbol. Every card has `data-state`: `hidden`, `revealed` or `matched`.

**Play**

3. Clicking a hidden card reveals it. The second reveal counts as one **move**.
4. Same symbol: both become `matched` and are `disabled`.
5. Different symbols: both stay revealed for `mismatchDelay` ms, then hide again. **While they are showing, the board is locked**: clicks on other cards do nothing.
6. Clicking a card that is already revealed or matched does nothing.

**Status**

7. A status line `Moves: N`.
8. A timer `Time: mm:ss` that starts on the **first reveal**, ticks every second and **stops** when the game is won.
9. Win: when every card is matched, show `You won in N moves and mm:ss!` in an element with `role="status"`.
10. A `Restart` button: hides every card, reshuffles, and resets moves to 0 and the timer to `00:00`, stopped.

**Rules**

11. No `innerHTML` (a test checks). `destroy()` clears every timer and removes everything it rendered.

## Run it

```bash
npm run sfe dev                       # sidebar → Day 8 · Memory game
npm run sfe watch -- day-08-memory
```

## Follow-ups

1. Show your state machine: what are the states of one turn? (`idle` → `oneRevealed` → `twoRevealed` (locked) → `idle`.)
2. The timer drifts if the tab sleeps. Fix it by storing the start time and computing `Date.now() - start` on each tick.
3. Make it playable with the keyboard only, and announce matches to screen readers.
4. How would you build this in React, and where would the mismatch timeout live? (In an effect with cleanup, or a reducer plus a scheduled dispatch.)

## Retro (fill in after the time box)

- Finished in: __ min. Tests passing: __ / __
- What slowed me down:
