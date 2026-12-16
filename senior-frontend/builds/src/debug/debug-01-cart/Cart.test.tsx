import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Cart, type CartItem } from './Cart';

const catalog = [
  { id: 'mouse', name: 'Mouse', price: 700 },
  { id: 'keyboard', name: 'Keyboard', price: 1300 },
];

const rows = () => within(screen.getByRole('list', { name: 'Cart' })).queryAllByRole('listitem');
const total = () => screen.getByText(/^Total:/).textContent;

describe('Debug 01 · Cart', () => {
  it('bug: "Add" shows the item in the cart', async () => {
    const user = userEvent.setup();
    render(<Cart catalog={catalog} />);
    await user.click(screen.getByRole('button', { name: 'Add Mouse' }));
    expect(rows()).toHaveLength(1);
    expect(screen.getByTestId('qty-mouse')).toHaveTextContent('×1');
  });

  it('bug: "+" updates the quantity shown in the row', async () => {
    const user = userEvent.setup();
    render(<Cart catalog={catalog} initialItems={[{ ...catalog[0], qty: 1 }]} />);
    await user.click(screen.getByRole('button', { name: 'Increase Mouse' }));
    await user.click(screen.getByRole('button', { name: 'Increase Mouse' }));
    expect(screen.getByTestId('qty-mouse')).toHaveTextContent('×3');
  });

  it('bug: adding an item already in the cart increases its quantity in the row', async () => {
    const user = userEvent.setup();
    render(<Cart catalog={catalog} initialItems={[{ ...catalog[1], qty: 1 }]} />);
    await user.click(screen.getByRole('button', { name: 'Add Keyboard' }));
    expect(rows()).toHaveLength(1);
    expect(screen.getByTestId('qty-keyboard')).toHaveTextContent('×2');
  });

  it('bug: the total follows every change', async () => {
    const user = userEvent.setup();
    render(<Cart catalog={catalog} initialItems={[{ ...catalog[0], qty: 1 }]} />);
    expect(total()).toBe('Total: ₹700');
    await user.click(screen.getByRole('button', { name: 'Add Keyboard' }));
    expect(total()).toBe('Total: ₹2,000');
    await user.click(screen.getByRole('button', { name: 'Increase Mouse' }));
    expect(total()).toBe('Total: ₹2,700');
    await user.click(screen.getByRole('button', { name: 'Remove Keyboard' }));
    expect(total()).toBe('Total: ₹1,400');
  });

  it('bug: removing a row does not move its note onto another row', async () => {
    const user = userEvent.setup();
    const initial: CartItem[] = [
      { ...catalog[0], qty: 1 },
      { ...catalog[1], qty: 1 },
    ];
    render(<Cart catalog={catalog} initialItems={initial} />);
    await user.type(screen.getByRole('textbox', { name: 'Note for Mouse' }), 'gift wrap');
    await user.click(screen.getByRole('button', { name: 'Remove Mouse' }));
    expect(screen.getByRole('textbox', { name: 'Note for Keyboard' })).toHaveValue('');
  });

  it('never mutates the initialItems prop', async () => {
    const user = userEvent.setup();
    const initial: CartItem[] = [{ ...catalog[0], qty: 1 }];
    const snapshot = JSON.stringify(initial);
    render(<Cart catalog={catalog} initialItems={initial} />);
    await user.click(screen.getByRole('button', { name: 'Increase Mouse' }));
    await user.click(screen.getByRole('button', { name: 'Add Keyboard' }));
    expect(JSON.stringify(initial)).toBe(snapshot);
    expect(initial).toHaveLength(1);
  });
});
