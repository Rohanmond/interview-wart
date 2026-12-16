import { Cart } from './Cart';

const catalog = [
  { id: 'mouse', name: 'Mouse', price: 700 },
  { id: 'keyboard', name: 'Keyboard', price: 1300 },
  { id: 'monitor', name: 'Monitor', price: 12000 },
];

export default function CartPage() {
  return (
    <div>
      <h2>Debug 01 · Cart</h2>
      <p>Try: add items, press +, type a note in the first row, then remove the first row.</p>
      <Cart catalog={catalog} />
    </div>
  );
}
