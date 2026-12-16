import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CitySearch } from './CitySearch';
import { OtpResend } from './OtpResend';

function deferred<T>() {
  let resolve!: (v: T) => void;
  let reject!: (e: unknown) => void;
  const promise = new Promise<T>((res, rej) => ((resolve = res), (reject = rej)));
  return { promise, resolve, reject };
}

describe('Debug 02 · OtpResend', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());
  const tick = (ms: number) => act(() => vi.advanceTimersByTime(ms));

  it('bug: counts down every second (does not freeze at 0:29)', () => {
    render(<OtpResend seconds={30} onResend={() => {}} />);
    expect(screen.getByText('Resend in 0:30')).toBeInTheDocument();
    tick(3000);
    expect(screen.getByText('Resend in 0:27')).toBeInTheDocument();
  });

  it('bug: stops at 0 and enables "Resend code"; never goes negative', () => {
    render(<OtpResend seconds={2} onResend={() => {}} />);
    tick(10_000);
    expect(screen.getByRole('button', { name: 'Resend code' })).toBeEnabled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('bug: "Resend code" calls onResend and restarts the countdown', () => {
    const onResend = vi.fn();
    render(<OtpResend seconds={2} onResend={onResend} />);
    tick(2000);
    act(() => screen.getByRole('button', { name: 'Resend code' }).click());
    expect(onResend).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Resend in 0:02')).toBeInTheDocument();
    tick(1000);
    expect(screen.getByText('Resend in 0:01')).toBeInTheDocument();
  });

  it('bug: a new `seconds` prop restarts the countdown', () => {
    const { rerender } = render(<OtpResend seconds={30} onResend={() => {}} />);
    tick(5000);
    rerender(<OtpResend seconds={60} onResend={() => {}} />);
    expect(screen.getByText('Resend in 1:00')).toBeInTheDocument();
  });

  it('bug: unmounting leaves no timers running', () => {
    const { unmount } = render(<OtpResend seconds={30} onResend={() => {}} />);
    tick(1000);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('Debug 02 · CitySearch', () => {
  it('bug: shows results for the CURRENT query even when an older request answers last', async () => {
    const pending: Record<string, ReturnType<typeof deferred<string[]>>> = {};
    const search = vi.fn((q: string) => (pending[q] = deferred<string[]>()).promise);
    render(<CitySearch search={search} />);
    const input = screen.getByRole('textbox', { name: 'City' });
    fireEvent.change(input, { target: { value: 'b' } });
    fireEvent.change(input, { target: { value: 'ba' } });
    await act(async () => pending.ba.resolve(['Bangalore', 'Banda']));
    await act(async () => pending.b.resolve(['Bangalore', 'Banda', 'Bareilly', 'Bhopal']));
    const items = within(screen.getByRole('list', { name: 'Cities' })).getAllByRole('listitem');
    expect(items.map((li) => li.textContent)).toEqual(['Bangalore', 'Banda']);
    expect(screen.queryByText('Searching…')).toBeNull();
  });

  it('bug: a failed search shows an error and hides "Searching…"', async () => {
    const d = deferred<string[]>();
    render(<CitySearch search={() => d.promise} />);
    fireEvent.change(screen.getByRole('textbox', { name: 'City' }), { target: { value: 'x' } });
    expect(screen.getByText('Searching…')).toBeInTheDocument();
    await act(async () => d.reject(new Error('500')));
    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong');
    expect(screen.queryByText('Searching…')).toBeNull();
  });
});
