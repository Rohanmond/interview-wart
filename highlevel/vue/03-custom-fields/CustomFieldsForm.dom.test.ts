import { render, screen, within } from '@testing-library/vue';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { defineComponent, h, ref, type Component } from 'vue';
import type { CustomFieldDef } from '../../mock-api/types';
import CustomFieldsForm from './CustomFieldsForm.vue';

const FIELDS: CustomFieldDef[] = [
  { id: '1', key: 'source', label: 'Lead source', type: 'select', options: ['Facebook ad', 'Referral'], required: true },
  { id: '2', key: 'budget', label: 'Budget', type: 'currency', min: 0 },
  { id: '3', key: 'seats', label: 'Seats', type: 'number', min: 1, max: 500 },
  { id: '4', key: 'closeDate', label: 'Expected close date', type: 'date' },
  { id: '5', key: 'services', label: 'Services', type: 'multiselect', options: ['SEO', 'Ads', 'Website'] },
  { id: '6', key: 'billingEmail', label: 'Billing email', type: 'email' },
  { id: '7', key: 'notes', label: 'Notes', type: 'text', required: true },
  { id: '8', key: 'nda', label: 'NDA signed', type: 'checkbox' },
  { id: '9', key: 'happiness', label: 'Client happiness', type: 'rating' },
];
const VALUES = () => ({ source: 'Referral', budget: 50000, seats: 10, closeDate: '2027-01-15', services: ['SEO'], billingEmail: 'a@b.com', notes: 'hi', nda: false, happiness: 3 });

function setup(opts: { values?: Record<string, unknown>; renderers?: Record<string, Component> } = {}) {
  const model = ref<Record<string, unknown>>(opts.values ?? VALUES());
  const saves: Array<Record<string, unknown>> = [];
  const Host = defineComponent(() => () =>
    h(CustomFieldsForm, {
      fields: FIELDS,
      ...(opts.renderers ? { renderers: opts.renderers } : {}),
      modelValue: model.value,
      'onUpdate:modelValue': (v: Record<string, unknown>) => (model.value = v),
      onSave: (c: Record<string, unknown>) => saves.push(c),
    }),
  );
  render(Host);
  return { model, saves, user: userEvent.setup() };
}

const save = () => screen.getByRole('button', { name: 'Save' });
const field = (label: RegExp | string) => screen.getByLabelText(label);

describe('CustomFieldsForm', () => {
  it('renders a labelled control of the right kind for each type, with current values', () => {
    setup();
    expect(screen.getByRole('combobox', { name: /Lead source/ })).toHaveValue('Referral');
    expect(within(screen.getByRole('combobox', { name: /Lead source/ })).getByRole('option', { name: 'Select…' })).toBeInTheDocument();
    expect(screen.getByRole('spinbutton', { name: /Budget/ })).toHaveValue(50000);
    expect(screen.getByRole('spinbutton', { name: /Seats/ })).toHaveValue(10);
    expect(field(/Expected close date/)).toHaveAttribute('type', 'date');
    expect(field(/Expected close date/)).toHaveValue('2027-01-15');
    const group = screen.getByRole('group', { name: 'Services' });
    expect(within(group).getByRole('checkbox', { name: 'SEO' })).toBeChecked();
    expect(within(group).getByRole('checkbox', { name: 'Ads' })).not.toBeChecked();
    expect(field(/Billing email/)).toHaveAttribute('type', 'email');
    expect(screen.getByRole('textbox', { name: /Notes/ })).toHaveValue('hi');
    expect(screen.getByRole('checkbox', { name: /NDA signed/ })).not.toBeChecked();
  });

  it('shows a ₹ prefix for currency fields', () => {
    setup();
    const budget = screen.getByRole('spinbutton', { name: /Budget/ });
    expect(budget.parentElement).toHaveTextContent('₹');
  });

  it('shows unknown types as unsupported instead of crashing', () => {
    setup();
    expect(screen.getByText('Client happiness')).toBeInTheDocument();
    expect(screen.getByText('Unsupported field type: rating')).toBeInTheDocument();
  });

  it('accepts custom renderers for new types', async () => {
    const Stars = defineComponent({
      props: ['field', 'id', 'modelValue'],
      emits: ['update:modelValue'],
      setup: (p, { emit }) => () => h('button', { id: p.id, type: 'button', onClick: () => emit('update:modelValue', 5) }, `Stars: ${p.modelValue ?? 0}`),
    });
    const { user, saves } = setup({ renderers: { rating: Stars } });
    expect(screen.queryByText(/Unsupported field type/)).toBeNull();
    // The form's <label for={id}> names the custom control, just like the built-in ones.
    const stars = screen.getByRole('button', { name: /Client happiness/ });
    expect(stars).toHaveTextContent('Stars: 3');
    await user.click(stars);
    expect(stars).toHaveTextContent('Stars: 5');
    await user.click(save());
    expect(saves).toEqual([{ happiness: 5 }]);
  });

  it('emits numbers for number inputs (null when emptied), arrays for multiselect, booleans for checkbox', async () => {
    const { user, model } = setup();
    const seats = screen.getByRole('spinbutton', { name: /Seats/ });
    await user.clear(seats);
    expect(model.value.seats).toBeNull();
    await user.type(seats, '25');
    expect(model.value.seats).toBe(25);
    await user.click(screen.getByRole('checkbox', { name: 'Website' }));
    expect(model.value.services).toEqual(['SEO', 'Website']);
    await user.click(screen.getByRole('checkbox', { name: /NDA signed/ }));
    expect(model.value.nda).toBe(true);
    await user.selectOptions(screen.getByRole('combobox', { name: /Lead source/ }), 'Facebook ad');
    expect(model.value.source).toBe('Facebook ad');
  });

  it('marks required fields as required', () => {
    setup();
    expect(screen.getByRole('combobox', { name: /Lead source/ })).toBeRequired();
    expect(screen.getByRole('textbox', { name: /Notes/ })).toBeRequired();
    expect(screen.getByRole('spinbutton', { name: /Seats/ })).not.toBeRequired();
  });

  it('validates on blur with accessible errors, and clears them when fixed', async () => {
    const { user } = setup();
    const seats = screen.getByRole('spinbutton', { name: /Seats/ });
    await user.clear(seats);
    await user.type(seats, '900');
    await user.tab();
    expect(seats).toHaveAttribute('aria-invalid', 'true');
    expect(seats).toHaveAccessibleDescription('Seats must be between 1 and 500');
    await user.clear(seats);
    await user.type(seats, '50');
    expect(seats).not.toHaveAttribute('aria-invalid', 'true');
    expect(screen.queryByText('Seats must be between 1 and 500')).toBeNull();
  });

  it('has the required and email messages', async () => {
    const { user } = setup();
    const notes = screen.getByRole('textbox', { name: /Notes/ });
    await user.clear(notes);
    await user.tab();
    expect(notes).toHaveAccessibleDescription('Notes is required');
    const email = field(/Billing email/);
    await user.clear(email);
    await user.type(email, 'not-an-email');
    await user.tab();
    expect(email).toHaveAccessibleDescription('Enter a valid email');
    const budget = screen.getByRole('spinbutton', { name: /Budget/ });
    await user.clear(budget);
    await user.type(budget, '-5');
    await user.tab();
    expect(budget).toHaveAccessibleDescription('Budget must be at least 0');
  });

  it('disables Save until something changes', async () => {
    const { user } = setup();
    expect(save()).toBeDisabled();
    await user.type(screen.getByRole('textbox', { name: /Notes/ }), '!');
    expect(save()).toBeEnabled();
  });

  it('on submit with errors: shows them all, focuses the first invalid control, emits nothing', async () => {
    const { user, saves } = setup({ values: { ...VALUES(), source: '', seats: 900 } });
    await user.type(screen.getByRole('textbox', { name: /Notes/ }), '!');
    await user.click(save());
    expect(saves).toEqual([]);
    expect(screen.getByText('Lead source is required')).toBeInTheDocument();
    expect(screen.getByText('Seats must be between 1 and 500')).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: /Lead source/ })).toHaveFocus();
  });

  it('saves only the changed keys, then disables Save again', async () => {
    const { user, saves } = setup();
    await user.type(screen.getByRole('textbox', { name: /Notes/ }), '!');
    await user.click(screen.getByRole('checkbox', { name: 'Ads' }));
    await user.click(save());
    expect(saves).toEqual([{ notes: 'hi!', services: ['SEO', 'Ads'] }]);
    expect(save()).toBeDisabled();
  });

  it('Reset brings back the last saved values and clears errors', async () => {
    const { user, model } = setup();
    const notes = screen.getByRole('textbox', { name: /Notes/ });
    await user.clear(notes);
    await user.tab();
    expect(screen.getByText('Notes is required')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(model.value.notes).toBe('hi');
    expect(notes).toHaveValue('hi');
    expect(screen.queryByText('Notes is required')).toBeNull();
    expect(save()).toBeDisabled();
  });
});
