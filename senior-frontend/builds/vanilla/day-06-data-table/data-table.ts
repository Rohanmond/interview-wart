import { getPageItems } from './pagination';

export interface Column {
  key: string;
  label: string;
  sortable?: boolean;
}

export interface DataTableOptions {
  columns: Column[];
  rows: Record<string, string | number>[];
  pageSize: number;
}

/** Spec: README.md, part 2. */
export function createDataTable(root: HTMLElement, options: DataTableOptions): { destroy(): void } {
  void getPageItems; // you will need it
  // TODO(Rohan)
  throw new Error('createDataTable: not implemented yet');
}
