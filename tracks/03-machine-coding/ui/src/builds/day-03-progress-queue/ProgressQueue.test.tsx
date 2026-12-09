import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ProgressQueue from './ProgressQueue';

beforeEach(() => {
  vi.useFakeTimers({
    toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date', 'performance', 'requestAnimationFrame', 'cancelAnimationFrame'],
  });
});
afterEach(() => vi.useRealTimers());

const add = () => fireEvent.click(screen.getByRole('button', { name: 'Add progress bar' }));
const values = () => screen.queryAllByRole('progressbar').map((b) => Number(b.getAttribute('aria-valuenow')));
const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe('6.14 · Progress queue — core', () => {
  it('1: no bars initially', () => {
    render(<ProgressQueue durationMs={1000} />);
    expect(screen.queryAllByRole('progressbar')).toHaveLength(0);
  });

  it('2: clicking adds a bar at 0 with the right aria attributes', () => {
    render(<ProgressQueue durationMs={1000} />);
    add();
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    expect(values()).toEqual([0]);
  });

  it('3: fills linearly: ~50 at half time, 100 at full time, integers only', () => {
    render(<ProgressQueue durationMs={1000} />);
    add();
    advance(500);
    const [half] = values();
    expect(half).toBeGreaterThanOrEqual(45);
    expect(half).toBeLessThanOrEqual(55);
    expect(Number.isInteger(half)).toBe(true);
    advance(520);
    expect(values()).toEqual([100]);
  });

  it('4: the second bar waits for the first', () => {
    render(<ProgressQueue durationMs={1000} />);
    add();
    advance(300);
    add();
    advance(300);
    expect(values()[1]).toBe(0);
    advance(450); // first is done at ~1000
    expect(values()[0]).toBe(100);
    advance(500);
    expect(values()[1]).toBeGreaterThanOrEqual(40);
    expect(values()[1]).toBeLessThan(100);
  });

  it('5: five clicks fill strictly in order', () => {
    render(<ProgressQueue durationMs={1000} />);
    for (let i = 0; i < 5; i++) add();
    advance(2500); // bars 1-2 done, bar 3 in the middle, 4-5 untouched
    const v = values();
    expect(v[0]).toBe(100);
    expect(v[1]).toBe(100);
    expect(v[2]).toBeGreaterThan(0);
    expect(v[2]).toBeLessThan(100);
    expect(v[3]).toBe(0);
    expect(v[4]).toBe(0);
    advance(3000); // a little slack for tick granularity
    expect(values()).toEqual([100, 100, 100, 100, 100]);
  });

  it('6: a bar added after the queue is empty starts immediately', () => {
    render(<ProgressQueue durationMs={1000} />);
    add();
    advance(1100);
    add();
    advance(500);
    expect(values()[1]).toBeGreaterThanOrEqual(45);
  });

  it('7: no timers left after unmount', () => {
    const { unmount } = render(<ProgressQueue durationMs={1000} />);
    add();
    add();
    advance(200);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('6.14 · Progress queue — stretch', () => {
  it('S1: concurrency 3 fills three at once and queues the 4th', () => {
    render(<ProgressQueue durationMs={1000} concurrency={3} />);
    for (let i = 0; i < 4; i++) add();
    advance(500);
    const v = values();
    expect(v.slice(0, 3).every((x) => x >= 45 && x <= 55)).toBe(true);
    expect(v[3]).toBe(0);
    advance(1000);
    const after = values();
    expect(after.slice(0, 3)).toEqual([100, 100, 100]);
    expect(after[3]).toBeGreaterThanOrEqual(40);
  });

  it('S2: Pause freezes running bars, Resume continues', () => {
    render(<ProgressQueue durationMs={1000} />);
    add();
    advance(300);
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
    const frozen = values()[0];
    advance(2000);
    expect(values()[0]).toBe(frozen);
    fireEvent.click(screen.getByRole('button', { name: 'Resume' }));
    advance(300);
    expect(values()[0]).toBeGreaterThan(frozen);
    expect(values()[0]).toBeLessThan(100);
  });
});
