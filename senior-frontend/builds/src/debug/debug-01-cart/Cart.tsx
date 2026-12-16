import { memo, useMemo, useState } from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
}
export interface CartItem extends Product {
  qty: number;
}

const formatINR = (n: number) => `₹${n.toLocaleString('en-IN')}`;

// Perf: rows only re-render when their item changes (the handlers are recreated every render).
const CartRow = memo(function CartRow({
  item,
  onIncrease,
  onRemove,
}: {
  item: CartItem;
  onIncrease: (id: string) => void;
  onRemove: (id: string) => void;
}) {
  return (
    <li>
      <span>{item.name}</span> <span data-testid={`qty-${item.id}`}>×{item.qty}</span>{' '}
      <button type="button" aria-label={`Increase ${item.name}`} onClick={() => onIncrease(item.id)}>
        +
      </button>{' '}
      <label>
        note: <input aria-label={`Note for ${item.name}`} />
      </label>{' '}
      <button type="button" aria-label={`Remove ${item.name}`} onClick={() => onRemove(item.id)}>
        Remove
      </button>
    </li>
  );
}, (prev, next) => prev.item === next.item);

export function Cart({ catalog, initialItems = [] }: { catalog: Product[]; initialItems?: CartItem[] }) {
  const [items, setItems] = useState<CartItem[]>(initialItems);

  const add = (product: Product) => {
    const existing = items.find((i) => i.id === product.id);
    if (existing) {
      existing.qty++;
      setItems([...items]);
    } else {
      items.push({ ...product, qty: 1 });
      setItems(items);
    }
  };

  const increase = (id: string) => {
    const item = items.find((i) => i.id === id)!;
    item.qty++;
    setItems([...items]);
  };

  const remove = (id: string) => setItems(items.filter((i) => i.id !== id));

  const total = useMemo(() => items.reduce((sum, i) => sum + i.price * i.qty, 0), []);

  return (
    <div>
      <div>
        {catalog.map((p) => (
          <button key={p.id} type="button" onClick={() => add(p)}>
            Add {p.name}
          </button>
        ))}
      </div>
      <ul aria-label="Cart">
        {items.map((item, index) => (
          <CartRow key={index} item={item} onIncrease={increase} onRemove={remove} />
        ))}
      </ul>
      <p>Total: {formatINR(total)}</p>
    </div>
  );
}
