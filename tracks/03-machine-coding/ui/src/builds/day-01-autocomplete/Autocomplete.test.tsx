import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Autocomplete from './Autocomplete';

/** A promise you resolve or reject by hand, to control the order responses arrive in. */
function deferred<T>() {
  let resolve!: (v: T) => void;
  let reject!: (e: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

const DATA = ['bajaj pulsar', 'bajaj dominar', 'bajaj platina', 'bangalore', 'pulsar ns200'];
const fakeApi = () =>
  vi.fn(async (q: string, _signal?: AbortSignal) => DATA.filter((d) => d.includes(q.toLowerCase())));

const DEBOUNCE = 100;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Find an option by its visible text. (Not by accessible name: if you wrap the match in <mark>,
 * some accessibility-name algorithms insert spaces, and the test should not punish that.)
 */
async function findOption(text: string) {
  return waitFor(() => {
    const match = screen.getAllByRole('option').find((o) => o.textContent === text);
    if (!match) throw new Error(`no option with text "${text}"`);
    return match;
  });
}

function setup(props: Partial<Parameters<typeof Autocomplete>[0]> = {}) {
  const fetchSuggestions = props.fetchSuggestions ?? fakeApi();
  const onSelect = vi.fn();
  const user = userEvent.setup();
  render(<Autocomplete fetchSuggestions={fetchSuggestions} onSelect={onSelect} debounceMs={DEBOUNCE} label="Search" {...props} />);
  const input = screen.getByRole('combobox', { name: 'Search' });
  return { user, input, fetchSuggestions: fetchSuggestions as ReturnType<typeof fakeApi>, onSelect };
}

describe('6.1 · Autocomplete — core', () => {
  it('1: renders a labelled combobox with the list closed', () => {
    const { input } = setup();
    expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('2: debounces: typing "baj" quickly makes exactly one call, with "baj"', async () => {
    const { user, input, fetchSuggestions } = setup();
    await user.type(input, 'baj');
    expect(fetchSuggestions).not.toHaveBeenCalled(); // nothing yet: still inside the debounce window
    await waitFor(() => expect(fetchSuggestions).toHaveBeenCalledTimes(1));
    expect(fetchSuggestions.mock.calls[0][0]).toBe('baj');
    expect(fetchSuggestions.mock.calls[0][1]).toBeInstanceOf(AbortSignal);
    await sleep(DEBOUNCE * 3);
    expect(fetchSuggestions).toHaveBeenCalledTimes(1);
  });

  it('3: shows Loading… while waiting, then the options, and sets aria-expanded', async () => {
    const d = deferred<string[]>();
    const { user, input } = setup({ fetchSuggestions: vi.fn(() => d.promise) });
    await user.type(input, 'pul');
    expect(await screen.findByRole('status')).toHaveTextContent('Loading…');
    d.resolve(['bajaj pulsar', 'pulsar ns200']);
    const options = await screen.findAllByRole('option');
    expect(options.map((o) => o.textContent)).toEqual(['bajaj pulsar', 'pulsar ns200']);
    expect(input).toHaveAttribute('aria-expanded', 'true');
    expect(screen.queryByText('Loading…')).not.toBeInTheDocument();
  });

  it('4: below minChars there is no request and no list', async () => {
    const { user, input, fetchSuggestions } = setup({ minChars: 3 });
    await user.type(input, 'ba');
    await sleep(DEBOUNCE * 3);
    expect(fetchSuggestions).not.toHaveBeenCalled();
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('5: aborts the older request and never shows stale results, even if they arrive last', async () => {
    const calls: { q: string; signal: AbortSignal; d: ReturnType<typeof deferred<string[]>> }[] = [];
    const fetchSuggestions = vi.fn((q: string, signal: AbortSignal) => {
      const d = deferred<string[]>();
      calls.push({ q, signal, d });
      return d.promise;
    });
    const { user, input } = setup({ fetchSuggestions });

    await user.type(input, 'ba');
    await waitFor(() => expect(calls).toHaveLength(1));
    await user.type(input, 'j');
    await waitFor(() => expect(calls).toHaveLength(2));

    expect(calls[0].q).toBe('ba');
    expect(calls[1].q).toBe('baj');
    expect(calls[0].signal.aborted).toBe(true); // the old request was cancelled

    calls[1].d.resolve(['bajaj pulsar']); // newer response first
    await findOption('bajaj pulsar');
    calls[0].d.resolve(['STALE bangalore']); // older response arrives last
    await sleep(20);
    expect(screen.queryByText(/STALE/)).not.toBeInTheDocument();
    expect(screen.getAllByRole('option')).toHaveLength(1);
  });

  it('6: serves a repeated query from cache (no second call)', async () => {
    const { user, input, fetchSuggestions } = setup();
    await user.type(input, 'pul');
    await screen.findAllByRole('option');
    await user.clear(input);
    await user.type(input, 'pul');
    await screen.findAllByRole('option');
    await sleep(DEBOUNCE * 3);
    const pulCalls = fetchSuggestions.mock.calls.filter((c) => c[0] === 'pul');
    expect(pulCalls).toHaveLength(1);
  });

  it('7: keyboard: ArrowDown/ArrowUp move the highlight, Enter selects', async () => {
    const { user, input, onSelect } = setup();
    await user.type(input, 'bajaj');
    const options = await screen.findAllByRole('option');
    expect(options).toHaveLength(3);

    await user.keyboard('{ArrowDown}');
    expect(screen.getAllByRole('option')[0]).toHaveAttribute('aria-selected', 'true');
    expect(input).toHaveAttribute('aria-activedescendant', screen.getAllByRole('option')[0].id);

    await user.keyboard('{ArrowDown}');
    expect(screen.getAllByRole('option')[1]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getAllByRole('option')[0]).not.toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{ArrowUp}');
    expect(screen.getAllByRole('option')[0]).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{ArrowDown}{Enter}');
    expect(input).toHaveValue('bajaj dominar');
    expect(onSelect).toHaveBeenCalledWith('bajaj dominar');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('7: option ids are unique', async () => {
    const { user, input } = setup();
    await user.type(input, 'bajaj');
    const ids = (await screen.findAllByRole('option')).map((o) => o.id);
    expect(ids.every(Boolean)).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('8: Escape closes the list', async () => {
    const { user, input } = setup();
    await user.type(input, 'bajaj');
    await screen.findAllByRole('option');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('9: clicking an option selects it', async () => {
    const { user, input, onSelect } = setup();
    await user.type(input, 'bajaj');
    await user.click(await findOption('bajaj platina'));
    expect(input).toHaveValue('bajaj platina');
    expect(onSelect).toHaveBeenCalledWith('bajaj platina');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('10: shows "No results" for an empty response', async () => {
    const { user, input } = setup();
    await user.type(input, 'zzz');
    expect(await screen.findByText('No results')).toBeInTheDocument();
  });

  it('10: shows an alert when the request fails, and recovers on the next query', async () => {
    let fail = true;
    const fetchSuggestions = vi.fn(async (q: string) => {
      if (fail) throw new Error('HTTP 500');
      return DATA.filter((d) => d.includes(q));
    });
    const { user, input } = setup({ fetchSuggestions });
    await user.type(input, 'pul');
    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong');
    fail = false;
    await user.type(input, 's');
    await findOption('bajaj pulsar');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('11: clearing the input closes the list and never queries ""', async () => {
    const { user, input, fetchSuggestions } = setup();
    await user.type(input, 'pul');
    await screen.findAllByRole('option');
    await user.clear(input);
    await sleep(DEBOUNCE * 3);
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(fetchSuggestions.mock.calls.some((c) => c[0] === '')).toBe(false);
  });
});

describe('6.1 · Autocomplete — stretch', () => {
  it('S1: highlights the matching text with <mark> (case-insensitive)', async () => {
    const { user, input } = setup();
    await user.type(input, 'PUL');
    const option = await findOption('bajaj pulsar');
    const mark = option.querySelector('mark');
    expect(mark).not.toBeNull();
    expect(mark!.textContent!.toLowerCase()).toBe('pul');
  });

  it('S2: arrow keys wrap around', async () => {
    const { user, input } = setup();
    await user.type(input, 'bajaj');
    await screen.findAllByRole('option');
    await user.keyboard('{ArrowUp}'); // from nothing, ArrowUp goes to the last
    expect(screen.getAllByRole('option')[2]).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{ArrowDown}'); // last -> first
    expect(screen.getAllByRole('option')[0]).toHaveAttribute('aria-selected', 'true');
  });

  it('S3: hovering an option highlights it', async () => {
    const { user, input } = setup();
    await user.type(input, 'bajaj');
    const options = await screen.findAllByRole('option');
    await user.hover(options[1]);
    expect(screen.getAllByRole('option')[1]).toHaveAttribute('aria-selected', 'true');
    const listbox = screen.getByRole('listbox');
    expect(within(listbox).getAllByRole('option').filter((o) => o.getAttribute('aria-selected') === 'true')).toHaveLength(1);
  });
});
