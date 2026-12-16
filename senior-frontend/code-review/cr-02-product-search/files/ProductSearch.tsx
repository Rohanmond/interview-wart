import { useEffect, useState } from 'react';
import { track } from '../analytics';

interface Product {
  id: string;
  name: string;
  price: number;
}

export function ProductSearch({ products }: { products: Product[] }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>(products);

  useEffect(() => {
    setResults(products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())));
  }, [query]);

  const highlight = (text: string) =>
    text.replace(new RegExp(query, 'gi'), (match) => `<mark>${match}</mark>`);

  return (
    <div className="product-search">
      <input
        placeholder="Search products"
        onChange={(e) => {
          setQuery(e.target.value);
          track('search', { q: e.target.value });
        }}
      />
      <div className="count">{results.length} results</div>
      {results.map((p, i) => (
        <div key={i} className="row" onClick={() => (window.location.href = `/p/${p.id}`)}>
          <span dangerouslySetInnerHTML={{ __html: highlight(p.name) }} />
          <span className="price">₹{p.price}</span>
        </div>
      ))}
    </div>
  );
}
