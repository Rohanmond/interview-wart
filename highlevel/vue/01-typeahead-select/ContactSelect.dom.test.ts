/// <reference types="vite/client" />
import { render, screen, within } from '@testing-library/vue';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, h, nextTick, ref } from 'vue';
import { deferred } from '../../lib/harness';
import type { Contact } from './api';
import ContactSelect from './ContactSelect.vue';
import source from './ContactSelect.vue?raw';

const c = (id: string, name: string): Contact => ({ id, name, email: `${name.split(' ')[0].toLowerCase()}@acme.com`, companyName: 'Acme', phone: '' });
const PEOPLE = [c('1', 'Priya Sharma'), c('2', 'Priya Iyer'), c('3', 'Pritam Das'), c('4', 'Rohan Mondal'), c('5', 'Ananya Rao')];
const filter = (q: string) => PEOPLE.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));

type SearchFn = (q: string, signal: AbortSignal) => Promise<Contact[]>;

function setup(search: SearchFn = async (q) => filter(q), props: Record<string, unknown> = {}) {
  const spy = vi.fn(search);
  const model = ref<Contact | null>(null);
  const Host = defineComponent(() => () =>
    h('div', [
      h(ContactSelect, {
        label: 'Contact',
        search: spy,
        ...props,
        modelValue: model.value,
        'onUpdate:modelValue': (v: Contact | null) => (model.value = v),
      }),
      h('button', { type: 'button' }, 'Somewhere else'),
    ]),
  );
  const utils = render(Host);
  const user = userEvent.setup({ delay: null });
  const input = screen.getByRole('combobox', { name: 'Contact' });
  return { ...utils, spy, model, user, input };
}

/** Move fake time forward and let Vue re-render. */
async function settle(ms = 0) {
  await vi.advanceTimersByTimeAsync(ms);
  for (let i = 0; i < 5; i++) {
    await Promise.resolve();
    await nextTick();
  }
}

const options = () => screen.queryAllByRole('option');
const names = () => options().map((o) => o.textContent ?? '');

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('ContactSelect', () => {
  it('is an accessible combobox', async () => {
    const { user, input } = setup();
    expect(input).toHaveAttribute('aria-autocomplete', 'list');
    expect(input).toHaveAttribute('aria-expanded', 'false');
    await user.type(input, 'pri');
    await settle(300);
    expect(input).toHaveAttribute('aria-expanded', 'true');
    const listbox = screen.getByRole('listbox');
    expect(listbox.id).toBeTruthy();
    expect(input).toHaveAttribute('aria-controls', listbox.id);
  });

  it('debounces: one search, debounceMs after the last keystroke, with the trimmed query', async () => {
    const { user, input, spy } = setup();
    await user.type(input, '  pri ');
    await settle(299);
    expect(spy).not.toHaveBeenCalled();
    await settle(1);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0]).toBe('pri');
    expect(spy.mock.calls[0][1]).toBeInstanceOf(AbortSignal);
  });

  it('respects a custom debounceMs', async () => {
    const { user, input, spy } = setup(undefined, { debounceMs: 100 });
    await user.type(input, 'pri');
    await settle(100);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('does not search below minChars', async () => {
    const { user, input, spy } = setup();
    await user.type(input, 'p');
    await settle(1000);
    expect(spy).not.toHaveBeenCalled();
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('shows "Searching…" while loading', async () => {
    const d = deferred<Contact[]>();
    const { user, input } = setup(() => d.promise);
    await user.type(input, 'pri');
    await settle(300);
    expect(screen.getByRole('status')).toHaveTextContent('Searching…');
    d.resolve(filter('pri'));
    await settle();
    expect(screen.queryByText('Searching…')).toBeNull();
  });

  it('shows results with name, email and the match in <mark>', async () => {
    const { user, input } = setup();
    await user.type(input, 'pri');
    await settle(300);
    expect(options()).toHaveLength(3);
    expect(names()[0]).toContain('Priya Sharma');
    expect(names()[0]).toContain('priya@acme.com');
    const mark = options()[0].querySelector('mark');
    expect(mark?.textContent).toBe('Pri');
  });

  it('never lets an older, slower response replace newer results; aborts the older request', async () => {
    const pending: Array<{ q: string; signal: AbortSignal; d: ReturnType<typeof deferred<Contact[]>> }> = [];
    const { user, input } = setup((q, signal) => {
      const d = deferred<Contact[]>();
      pending.push({ q, signal, d });
      return d.promise;
    });
    await user.type(input, 'pr');
    await settle(300);
    await user.type(input, 'iy');
    await settle(300);
    expect(pending.map((p) => p.q)).toEqual(['pr', 'priy']);
    expect(pending[0].signal.aborted).toBe(true);
    pending[1].d.resolve(filter('priy'));
    await settle();
    pending[0].d.resolve(filter('pr'));
    await settle();
    expect(options()).toHaveLength(2);
    expect(names().join()).not.toContain('Pritam');
  });

  it('shows "No contacts found" for zero results', async () => {
    const { user, input } = setup();
    await user.type(input, 'zzz');
    await settle(300);
    expect(screen.getByText('No contacts found')).toBeInTheDocument();
  });

  it('shows an alert with Retry on failure, and Retry searches again', async () => {
    let fail = true;
    const { user, input, spy } = setup(async (q) => {
      if (fail) throw new Error('500');
      return filter(q);
    });
    await user.type(input, 'pri');
    await settle(300);
    expect(screen.getByRole('alert')).toHaveTextContent(/couldn't load contacts/i);
    fail = false;
    await user.click(within(screen.getByRole('alert')).getByRole('button', { name: /retry/i }));
    await settle();
    expect(spy).toHaveBeenCalledTimes(2);
    expect(spy.mock.calls[1][0]).toBe('pri');
    expect(options()).toHaveLength(3);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('moves through options with arrows (wrapping) and picks with Enter', async () => {
    const { user, input, model } = setup();
    await user.type(input, 'pri');
    await settle(300);
    await user.keyboard('{ArrowDown}');
    expect(input.getAttribute('aria-activedescendant')).toBe(options()[0].id);
    expect(options()[0]).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}');
    expect(input.getAttribute('aria-activedescendant')).toBe(options()[0].id);
    await user.keyboard('{ArrowUp}');
    expect(input.getAttribute('aria-activedescendant')).toBe(options()[2].id);
    await user.keyboard('{Enter}');
    expect(model.value?.id).toBe('3');
    expect(input).toHaveValue('Pritam Das');
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('Escape closes the list', async () => {
    const { user, input } = setup();
    await user.type(input, 'pri');
    await settle(300);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('clicking an option picks it, closes the list, and does not search for the name', async () => {
    const { user, input, model, spy } = setup();
    await user.type(input, 'pri');
    await settle(300);
    await user.click(options()[1]);
    await settle(1000);
    expect(model.value?.name).toBe('Priya Iyer');
    expect(input).toHaveValue('Priya Iyer');
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('editing the text after a pick clears the selection', async () => {
    const { user, input, model } = setup();
    await user.type(input, 'pri');
    await settle(300);
    await user.click(options()[0]);
    expect(model.value).not.toBeNull();
    await user.type(input, '{Backspace}');
    expect(model.value).toBeNull();
  });

  it('Clear selection empties the field, emits null and focuses the input', async () => {
    const { user, input, model } = setup();
    expect(screen.queryByRole('button', { name: 'Clear selection' })).toBeNull();
    await user.type(input, 'pri');
    await settle(300);
    await user.click(options()[0]);
    await user.click(screen.getByRole('button', { name: 'Clear selection' }));
    await settle();
    expect(model.value).toBeNull();
    expect(input).toHaveValue('');
    expect(input).toHaveFocus();
  });

  it('clicking outside closes the list', async () => {
    const { user, input } = setup();
    await user.type(input, 'pri');
    await settle(300);
    await user.click(screen.getByRole('button', { name: 'Somewhere else' }));
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('uses a cache for queries it already fetched', async () => {
    const { user, input, spy } = setup();
    await user.type(input, 'pri');
    await settle(300);
    await user.type(input, '{Backspace}');
    await settle(300);
    await user.type(input, 'i');
    await settle(300);
    expect(spy.mock.calls.filter(([q]) => q === 'pri')).toHaveLength(1);
    expect(options()).toHaveLength(3);
  });

  it('aborts the in-flight request on unmount', async () => {
    let signal!: AbortSignal;
    const { user, input, unmount } = setup((_q, s) => {
      signal = s;
      return new Promise(() => {});
    });
    await user.type(input, 'pri');
    await settle(300);
    unmount();
    expect(signal.aborted).toBe(true);
  });

  it('never uses v-html (contact names are user input: XSS)', () => {
    expect(source).not.toMatch(/v-html|innerHTML/);
  });
});
