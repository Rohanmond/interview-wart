/// <reference types="vite/client" />
import { getByRole, getByText, queryByRole } from '@testing-library/dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createMemoryGame } from './memory-game';
import source from './memory-game.ts?raw';

// identity shuffle → cards are [A, A, B, B] for symbols [A, B]
const identity = <T,>(c: T[]) => c;
let root: HTMLElement;
let game: { destroy(): void } | undefined;

beforeEach(() => {
  vi.useFakeTimers();
  root = document.createElement('div');
  document.body.appendChild(root);
});
afterEach(() => {
  game?.destroy();
  game = undefined;
  vi.useRealTimers();
});

const start = (symbols = ['A', 'B'], delay = 1000) =>
  (game = createMemoryGame(root, { symbols, shuffle: identity, mismatchDelay: delay }));
const card = (n: number) => root.querySelectorAll<HTMLButtonElement>('button[data-state]')[n - 1];
const click = (n: number) => card(n).click();
const states = () => [...root.querySelectorAll('button[data-state]')].map((b) => b.getAttribute('data-state'));

describe('createMemoryGame', () => {
  it('rule: no innerHTML', () => {
    expect(source).not.toMatch(/innerHTML|outerHTML|insertAdjacentHTML/);
  });

  it('renders two hidden cards per symbol, in shuffle order', () => {
    start();
    expect(states()).toEqual(['hidden', 'hidden', 'hidden', 'hidden']);
    expect(getByRole(root, 'button', { name: 'Card 1, hidden' })).toBeInTheDocument();
    expect(card(1).textContent).not.toContain('A');
    expect(getByText(root, 'Moves: 0')).toBeInTheDocument();
    expect(getByText(root, 'Time: 00:00')).toBeInTheDocument();
  });

  it('a match stays face up and disabled, and counts one move', () => {
    start();
    click(1);
    expect(getByRole(root, 'button', { name: 'Card 1, A' })).toHaveAttribute('data-state', 'revealed');
    click(2);
    expect(states().slice(0, 2)).toEqual(['matched', 'matched']);
    expect(card(1)).toBeDisabled();
    expect(getByText(root, 'Moves: 1')).toBeInTheDocument();
  });

  it('a mismatch hides both again after the delay, and the board is locked meanwhile', () => {
    start();
    click(1); // A
    click(3); // B
    expect(states()).toEqual(['revealed', 'hidden', 'revealed', 'hidden']);
    click(2); // locked: ignored
    expect(states()[1]).toBe('hidden');
    vi.advanceTimersByTime(999);
    expect(states()).toEqual(['revealed', 'hidden', 'revealed', 'hidden']);
    vi.advanceTimersByTime(1);
    expect(states()).toEqual(['hidden', 'hidden', 'hidden', 'hidden']);
    expect(getByText(root, 'Moves: 1')).toBeInTheDocument();
    click(2); // unlocked again
    expect(states()[1]).toBe('revealed');
  });

  it('clicking a face-up card again does nothing (no self-match, no extra move)', () => {
    start();
    click(1);
    click(1);
    expect(states()[0]).toBe('revealed');
    expect(getByText(root, 'Moves: 0')).toBeInTheDocument();
  });

  it('the timer starts on the first reveal and ticks every second', () => {
    start();
    vi.advanceTimersByTime(5000);
    expect(getByText(root, 'Time: 00:00')).toBeInTheDocument();
    click(1);
    vi.advanceTimersByTime(1000);
    expect(getByText(root, 'Time: 00:01')).toBeInTheDocument();
    vi.advanceTimersByTime(64_000);
    expect(getByText(root, 'Time: 01:05')).toBeInTheDocument();
  });

  it('winning shows a status message and stops the timer', () => {
    start();
    click(1);
    vi.advanceTimersByTime(3000);
    click(2);
    click(3);
    click(4);
    expect(getByRole(root, 'status')).toHaveTextContent('You won in 2 moves and 00:03!');
    vi.advanceTimersByTime(10_000);
    expect(getByText(root, 'Time: 00:03')).toBeInTheDocument();
  });

  it('Restart resets cards, moves and the timer', () => {
    start();
    click(1);
    click(3);
    vi.advanceTimersByTime(2000);
    getByRole(root, 'button', { name: 'Restart' }).click();
    expect(states()).toEqual(['hidden', 'hidden', 'hidden', 'hidden']);
    expect(getByText(root, 'Moves: 0')).toBeInTheDocument();
    expect(getByText(root, 'Time: 00:00')).toBeInTheDocument();
    vi.advanceTimersByTime(3000);
    expect(getByText(root, 'Time: 00:00')).toBeInTheDocument(); // stopped until the next reveal
    expect(queryByRole(root, 'status')?.textContent ?? '').not.toContain('You won');
  });

  it('Restart during a mismatch cancels the pending flip-back', () => {
    start();
    click(1);
    click(3);
    getByRole(root, 'button', { name: 'Restart' }).click();
    click(2);
    vi.advanceTimersByTime(1000); // the old timeout must not hide card 2
    expect(states()[1]).toBe('revealed');
  });

  it('destroy() clears all timers and removes the board', () => {
    const g = start();
    click(1);
    click(3);
    g.destroy();
    game = undefined;
    expect(root.childNodes).toHaveLength(0);
    expect(vi.getTimerCount()).toBe(0);
  });
});
