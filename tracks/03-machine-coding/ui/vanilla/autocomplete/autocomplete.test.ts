import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { screen, waitFor } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createAutocomplete } from './autocomplete';

const DATA = ['bajaj pulsar', 'bajaj dominar', 'bajaj platina', 'bangalore'];
const DEBOUNCE = 100;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
let handle: { destroy(): void } | null = null;

afterEach(() => {
  handle?.destroy();
  handle = null;
  document.body.innerHTML = '';
});

function deferred<T>() {
  let resolve!: (v: T) => void;
  const promise = new Promise<T>((r) => (resolve = r));
  return { promise, resolve };
}

function setup(fetchSuggestions = vi.fn(async (q: string) => DATA.filter((d) => d.includes(q)))) {
  const root = document.createElement('div');
  document.body.appendChild(root);
  const onSelect = vi.fn();
  handle = createAutocomplete(root, { fetchSuggestions, onSelect, debounceMs: DEBOUNCE, label: 'Search' });
  const input = screen.getByRole('combobox', { name: 'Search' });
  return { user: userEvent.setup(), input, fetchSuggestions, onSelect, root };
}

describe('6.1 · vanilla autocomplete', () => {
  it('renders a labelled combobox, list closed', () => {
    const { input } = setup();
    expect(input.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('debounces to one call and renders options', async () => {
    const { user, input, fetchSuggestions } = setup();
    await user.type(input, 'baj');
    expect(fetchSuggestions).not.toHaveBeenCalled();
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(3));
    expect(fetchSuggestions).toHaveBeenCalledTimes(1);
    expect(input.getAttribute('aria-expanded')).toBe('true');
  });

  it('ignores stale responses and aborts the old request', async () => {
    const calls: { q: string; signal: AbortSignal; d: ReturnType<typeof deferred<string[]>> }[] = [];
    const { user, input } = setup(
      vi.fn((q: string, signal: AbortSignal) => {
        const d = deferred<string[]>();
        calls.push({ q, signal, d });
        return d.promise;
      }),
    );
    await user.type(input, 'ba');
    await waitFor(() => expect(calls).toHaveLength(1));
    await user.type(input, 'j');
    await waitFor(() => expect(calls).toHaveLength(2));
    expect(calls[0].signal.aborted).toBe(true);
    calls[1].d.resolve(['bajaj pulsar']);
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(1));
    calls[0].d.resolve(['STALE']);
    await sleep(20);
    expect(screen.queryByText('STALE')).toBeNull();
  });

  it('keyboard: ArrowDown + Enter selects; Escape closes', async () => {
    const { user, input, onSelect } = setup();
    await user.type(input, 'bajaj');
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(3));
    await user.keyboard('{ArrowDown}{ArrowDown}');
    expect(screen.getAllByRole('option')[1].getAttribute('aria-selected')).toBe('true');
    expect(input.getAttribute('aria-activedescendant')).toBe(screen.getAllByRole('option')[1].id);
    await user.keyboard('{Enter}');
    expect((input as HTMLInputElement).value).toBe('bajaj dominar');
    expect(onSelect).toHaveBeenCalledWith('bajaj dominar');
    expect(screen.queryByRole('listbox')).toBeNull();

    await user.clear(input);
    await user.type(input, 'ban');
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(1));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('click selects an option', async () => {
    const { user, input, onSelect } = setup();
    await user.type(input, 'ban');
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(1));
    await user.click(screen.getAllByRole('option')[0]);
    expect(onSelect).toHaveBeenCalledWith('bangalore');
  });

  it('renders API text safely (no HTML injection)', async () => {
    const { user, input } = setup(vi.fn(async () => ['<img src=x onerror="window.__pwned=1">']));
    await user.type(input, 'x');
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(1));
    expect(document.querySelector('[role="option"] img')).toBeNull();
    expect(screen.getAllByRole('option')[0].textContent).toContain('<img');
  });

  it('destroy() removes the DOM and cancels the pending timer', async () => {
    const { user, input, fetchSuggestions, root } = setup();
    await user.type(input, 'pul');
    handle!.destroy();
    handle = null;
    await sleep(DEBOUNCE * 2);
    expect(fetchSuggestions).not.toHaveBeenCalled();
    expect(root.querySelector('input')).toBeNull();
  });

  it('source does not assign innerHTML', () => {
    const src = readFileSync(resolve(process.cwd(), 'vanilla/autocomplete/autocomplete.ts'), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/.*$/gm, '');
    expect(/\.innerHTML\s*=/.test(src.replace(/root\.innerHTML\s*=\s*(''|"")/g, ''))).toBe(false);
  });
});
