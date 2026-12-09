/**
 * Build 6.2 · Select — YOUR FILE. Full spec and markup contract in README.md.
 */
export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value: string | null;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
  searchable?: boolean;
}

export default function Select({ options, value, onChange, label, placeholder = 'Select…', searchable = false }: SelectProps) {
  // TODO(Rohan): build it. Delete this placeholder.
  void options;
  void value;
  void onChange;
  void searchable;
  return (
    <p>
      TODO: build the Select ({label}, placeholder “{placeholder}”). See README.md in this folder.
    </p>
  );
}
