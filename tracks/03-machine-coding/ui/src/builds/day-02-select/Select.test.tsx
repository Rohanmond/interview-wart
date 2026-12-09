import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import Select, { type SelectOption, type SelectProps } from './Select';

const OPTIONS: SelectOption[] = [
  { value: 'pulsar', label: 'Bajaj Pulsar' },
  { value: 'dominar', label: 'Bajaj Dominar' },
  { value: 'platina', label: 'Bajaj Platina', disabled: true },
  { value: 'avenger', label: 'Bajaj Avenger' },
  { value: 'chetak', label: 'Bajaj Chetak' },
];

/** Controlled wrapper so the component behaves as it would in an app. */
function Harness(props: Partial<SelectProps> & { onChangeSpy?: (v: string) => void; initial?: string | null }) {
  const [value, setValue] = useState<string | null>(props.initial ?? null);
  return (
    <div>
      <button type="button">outside</button>
      <Select
        label="Bike"
        options={props.options ?? OPTIONS}
        searchable={props.searchable}
        placeholder={props.placeholder}
        value={value}
        onChange={(v) => {
          props.onChangeSpy?.(v);
          setValue(v);
        }}
      />
    </div>
  );
}

function setup(props: Parameters<typeof Harness>[0] = {}) {
  const onChangeSpy = vi.fn();
  const user = userEvent.setup();
  render(<Harness onChangeSpy={onChangeSpy} {...props} />);
  const trigger = screen.getByRole('combobox');
  return { user, trigger, onChangeSpy };
}

const options = () => screen.getAllByRole('option');
const highlighted = () => options().filter((o) => o.getAttribute('data-highlighted') === 'true');
const optionByText = (text: string) => options().find((o) => o.textContent === text)!;

describe('6.2 · Select — core', () => {
  it('1: closed by default, shows the placeholder', () => {
    const { trigger } = setup();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveTextContent('Select…');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('1: custom placeholder', () => {
    const { trigger } = setup({ placeholder: 'Pick a bike' });
    expect(trigger).toHaveTextContent('Pick a bike');
  });

  it('1: the trigger is labelled by the visible label', () => {
    setup();
    expect(screen.getByText('Bike')).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: /Bike/ })).toBeInTheDocument();
  });

  it('2: clicking the trigger opens the list', async () => {
    const { user, trigger } = setup();
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(options().map((o) => o.textContent)).toEqual(OPTIONS.map((o) => o.label));
  });

  it('3: clicking an option selects it, closes, and returns focus to the trigger', async () => {
    const { user, trigger, onChangeSpy } = setup();
    await user.click(trigger);
    await user.click(optionByText('Bajaj Dominar'));
    expect(onChangeSpy).toHaveBeenCalledWith('dominar');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(trigger).toHaveTextContent('Bajaj Dominar');
    expect(trigger).toHaveFocus();
  });

  it('4: the selected option has aria-selected="true" (only that one)', async () => {
    const { user, trigger } = setup({ initial: 'avenger' });
    expect(trigger).toHaveTextContent('Bajaj Avenger');
    await user.click(trigger);
    expect(optionByText('Bajaj Avenger')).toHaveAttribute('aria-selected', 'true');
    expect(options().filter((o) => o.getAttribute('aria-selected') === 'true')).toHaveLength(1);
  });

  it('5: a disabled option cannot be selected', async () => {
    const { user, trigger, onChangeSpy } = setup();
    await user.click(trigger);
    const platina = optionByText('Bajaj Platina');
    expect(platina).toHaveAttribute('aria-disabled', 'true');
    await user.click(platina);
    expect(onChangeSpy).not.toHaveBeenCalled();
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('6: ArrowDown on the focused trigger opens with the first option highlighted', async () => {
    const { user, trigger } = setup();
    trigger.focus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(highlighted().map((o) => o.textContent)).toEqual(['Bajaj Pulsar']);
  });

  it('6: Enter and Space also open the list', async () => {
    const { user, trigger } = setup();
    trigger.focus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    trigger.focus();
    await user.keyboard(' ');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('6: the highlight starts on the selected option when there is one', async () => {
    const { user, trigger } = setup({ initial: 'avenger' });
    trigger.focus();
    await user.keyboard('{ArrowDown}');
    expect(highlighted().map((o) => o.textContent)).toEqual(['Bajaj Avenger']);
  });

  it('6: arrows skip disabled options, stop at the ends, Enter selects', async () => {
    const { user, trigger, onChangeSpy } = setup();
    trigger.focus();
    await user.keyboard('{ArrowDown}'); // open, Pulsar
    await user.keyboard('{ArrowDown}'); // Dominar
    await user.keyboard('{ArrowDown}'); // skip Platina (disabled) -> Avenger
    expect(highlighted().map((o) => o.textContent)).toEqual(['Bajaj Avenger']);
    await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}'); // Chetak, then stays at the end
    expect(highlighted().map((o) => o.textContent)).toEqual(['Bajaj Chetak']);
    await user.keyboard('{ArrowUp}{ArrowUp}'); // Avenger, skip Platina -> Dominar
    expect(highlighted().map((o) => o.textContent)).toEqual(['Bajaj Dominar']);
    await user.keyboard('{Enter}');
    expect(onChangeSpy).toHaveBeenCalledWith('dominar');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('6: Escape closes and returns focus to the trigger', async () => {
    const { user, trigger } = setup();
    await user.click(trigger);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveFocus();
  });

  it('7: clicking outside closes the list', async () => {
    const { user, trigger } = setup();
    await user.click(trigger);
    await user.click(screen.getByRole('button', { name: 'outside' }));
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});

describe('6.2 · Select — searchable (core 8)', () => {
  it('focuses the search input when opened', async () => {
    const { user, trigger } = setup({ searchable: true });
    await user.click(trigger);
    expect(screen.getByRole('textbox', { name: 'Search options' })).toHaveFocus();
  });

  it('filters by label, case-insensitively', async () => {
    const { user, trigger } = setup({ searchable: true });
    await user.click(trigger);
    await user.keyboard('DOM');
    expect(options().map((o) => o.textContent)).toEqual(['Bajaj Dominar']);
  });

  it('arrow keys and Enter work from the search input', async () => {
    const { user, trigger, onChangeSpy } = setup({ searchable: true });
    await user.click(trigger);
    await user.keyboard('a{ArrowDown}');
    // every label contains "a"; the first enabled one is highlighted
    expect(highlighted()).toHaveLength(1);
    await user.keyboard('{ArrowDown}{Enter}');
    expect(onChangeSpy).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('shows "No options" when nothing matches', async () => {
    const { user, trigger } = setup({ searchable: true });
    await user.click(trigger);
    await user.keyboard('xyz');
    expect(screen.getByText('No options')).toBeInTheDocument();
    expect(screen.queryAllByRole('option')).toHaveLength(0);
  });

  it('resets the search each time it reopens', async () => {
    const { user, trigger } = setup({ searchable: true });
    await user.click(trigger);
    await user.keyboard('chet');
    await user.keyboard('{Escape}');
    await user.click(trigger);
    expect(screen.getByRole('textbox', { name: 'Search options' })).toHaveValue('');
    expect(options()).toHaveLength(OPTIONS.length);
  });
});

describe('6.2 · Select — stretch', () => {
  const MANY = Array.from({ length: 10_000 }, (_, i) => ({ value: `opt-${i}`, label: `Option ${i}` }));

  it('S1: 10,000 options never render more than 100 option elements', async () => {
    const { user, trigger } = setup({ options: MANY, searchable: true });
    await user.click(trigger);
    expect(screen.getAllByRole('option').length).toBeLessThanOrEqual(100);
  });

  it('S1: search still finds the last option', async () => {
    const { user, trigger, onChangeSpy } = setup({ options: MANY, searchable: true });
    await user.click(trigger);
    await user.keyboard('Option 9999');
    expect(options().map((o) => o.textContent)).toEqual(['Option 9999']);
    await user.click(optionByText('Option 9999'));
    expect(onChangeSpy).toHaveBeenCalledWith('opt-9999');
  });

  it('S2: typeahead jumps to the next option starting with the typed letter', async () => {
    const opts = [
      { value: 'a', label: 'Apple' },
      { value: 'b', label: 'Banana' },
      { value: 'c', label: 'Cherry' },
      { value: 'b2', label: 'Blueberry' },
    ];
    const { user, trigger } = setup({ options: opts });
    trigger.focus();
    await user.keyboard('{ArrowDown}');
    await user.keyboard('b');
    expect(highlighted().map((o) => o.textContent)).toEqual(['Banana']);
    await user.keyboard('b');
    expect(highlighted().map((o) => o.textContent)).toEqual(['Blueberry']);
  });
});
