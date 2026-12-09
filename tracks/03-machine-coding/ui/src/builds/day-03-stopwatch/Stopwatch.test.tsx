import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Stopwatch from './Stopwatch';

beforeEach(() => {
  vi.useFakeTimers({
    toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date', 'performance', 'requestAnimationFrame', 'cancelAnimationFrame'],
  });
  vi.setSystemTime(new Date('2026-12-12T10:00:00Z'));
});
afterEach(() => vi.useRealTimers());

const display = () => screen.getByRole('timer');
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe('6.13 · Stopwatch', () => {
  it('1: starts idle at 00:00.00 with Start and a disabled Reset', () => {
    render(<Stopwatch />);
    expect(display()).toHaveTextContent('00:00.00');
    expect(screen.getByRole('button', { name: 'Start' })).toBeEnabled();
    expect(screen.getByRole('button', { name: 'Reset' })).toBeDisabled();
    expect(screen.queryByRole('button', { name: 'Pause' })).not.toBeInTheDocument();
  });

  it('2: counts after Start: 1234 ms -> 00:01.23', () => {
    render(<Stopwatch />);
    click('Start');
    advance(1234);
    expect(display()).toHaveTextContent('00:01.23');
    expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Lap' })).toBeInTheDocument();
  });

  it('2: irregular steps add up correctly', () => {
    render(<Stopwatch />);
    click('Start');
    for (const step of [7, 13, 250, 4, 600, 360]) advance(step); // 1234 total
    expect(display()).toHaveTextContent('00:01.23');
  });

  it('3 + 4: Pause freezes, Resume continues from the frozen value', () => {
    render(<Stopwatch />);
    click('Start');
    advance(2000);
    click('Pause');
    expect(display()).toHaveTextContent('00:02.00');
    advance(5000); // paused time is not counted
    expect(display()).toHaveTextContent('00:02.00');
    click('Resume');
    advance(500);
    expect(display()).toHaveTextContent('00:02.50');
  });

  it('5: Reset returns to idle and clears laps', () => {
    render(<Stopwatch />);
    click('Start');
    advance(1000);
    click('Lap');
    click('Pause');
    click('Reset');
    expect(display()).toHaveTextContent('00:00.00');
    expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument();
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  it('6: Lap records the total time, oldest first', () => {
    render(<Stopwatch />);
    click('Start');
    advance(1230);
    click('Lap');
    advance(770);
    click('Lap');
    const laps = screen.getByRole('list', { name: 'Laps' });
    const items = Array.from(laps.querySelectorAll('li')).map((li) => li.textContent);
    expect(items).toEqual(['Lap 1 · 00:01.23', 'Lap 2 · 00:02.00']);
  });

  it('7: minutes roll over: 65 s -> 01:05.00', () => {
    render(<Stopwatch />);
    click('Start');
    advance(65_000);
    expect(display()).toHaveTextContent('01:05.00');
  });

  it('8: drift-free: catches up after the clock jumps without timers firing', () => {
    render(<Stopwatch />);
    click('Start');
    advance(1000);
    // Background tab: 5 seconds pass but the browser throttled our timers (none fired).
    act(() => vi.setSystemTime(Date.now() + 5000));
    advance(20); // the next tick after the tab becomes visible
    expect(display()).toHaveTextContent('00:06.02');
  });

  it('9: no timers left after Pause', () => {
    render(<Stopwatch />);
    click('Start');
    advance(100);
    click('Pause');
    expect(vi.getTimerCount()).toBe(0);
  });

  it('9: no timers left after unmount while running', () => {
    const { unmount } = render(<Stopwatch />);
    click('Start');
    advance(100);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
