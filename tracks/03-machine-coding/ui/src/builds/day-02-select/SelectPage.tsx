import { useMemo, useState } from 'react';
import Select, { type SelectOption } from './Select';

const BIKES: SelectOption[] = [
  { value: 'pulsar-150', label: 'Bajaj Pulsar 150' },
  { value: 'pulsar-ns200', label: 'Bajaj Pulsar NS200' },
  { value: 'dominar-400', label: 'Bajaj Dominar 400' },
  { value: 'platina-110', label: 'Bajaj Platina 110', disabled: true },
  { value: 'avenger-220', label: 'Bajaj Avenger 220' },
  { value: 'chetak', label: 'Bajaj Chetak (EV)' },
  { value: 'ct-110x', label: 'Bajaj CT 110X', disabled: true },
  { value: 'freedom-125', label: 'Bajaj Freedom 125 (CNG)' },
];

/** Given: demo page. */
export default function SelectPage() {
  const [bike, setBike] = useState<string | null>(null);
  const [big, setBig] = useState<string | null>(null);
  const many = useMemo(() => Array.from({ length: 10_000 }, (_, i) => ({ value: `opt-${i}`, label: `Option ${i}` })), []);
  return (
    <section style={{ maxWidth: 420, display: 'grid', gap: 24 }}>
      <h2>6.2 · Select</h2>
      <div>
        <Select label="Bike model" options={BIKES} value={bike} onChange={setBike} />
        <p>
          Value: <code>{bike ?? 'null'}</code>
        </p>
      </div>
      <div>
        <Select label="Bike model (searchable)" options={BIKES} value={bike} onChange={setBike} searchable />
      </div>
      <div>
        <Select label="10,000 options (stretch S1)" options={many} value={big} onChange={setBig} searchable />
        <p>
          Value: <code>{big ?? 'null'}</code>
        </p>
      </div>
    </section>
  );
}
