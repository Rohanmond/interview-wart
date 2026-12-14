import { createDataTable } from './data-table';
import { sampleRows } from './data';

createDataTable(document.getElementById('app')!, {
  columns: [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'name', label: 'Name', sortable: true },
    { key: 'city', label: 'City', sortable: true },
    { key: 'orders', label: 'Orders', sortable: true },
  ],
  rows: sampleRows,
  pageSize: 10,
});
