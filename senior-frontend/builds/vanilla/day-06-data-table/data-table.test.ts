/// <reference types="vite/client" />
import { getByRole, getByText, queryByRole, within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { createDataTable, type DataTableOptions } from './data-table';
import source from './data-table.ts?raw';

const columns = [
  { key: 'id', label: 'ID', sortable: true },
  { key: 'name', label: 'Name', sortable: true },
  { key: 'city', label: 'City' },
];
const rows = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: `user-${String.fromCharCode(97 + ((i * 7) % 26))}`,
  city: i % 2 ? 'Pune' : 'Delhi',
}));

let root: HTMLElement;
beforeEach(() => {
  root = document.createElement('div');
  document.body.appendChild(root);
});

const mount = (o: Partial<DataTableOptions> = {}) =>
  createDataTable(root, { columns, rows, pageSize: 10, ...o });

/** The i-th header cell, looked up fresh (your render may replace the elements). */
const th = (i: number) => within(getByRole(root, 'table')).getAllByRole('columnheader')[i];

/** The first-column text of each body row. */
const firstCells = () =>
  [...root.querySelectorAll('tbody tr')].map((tr) => tr.querySelector('td')?.textContent ?? '');

describe('createDataTable', () => {
  it('rule: no innerHTML', () => {
    expect(source).not.toMatch(/innerHTML|outerHTML|insertAdjacentHTML/);
  });

  it('renders headers and the first page of rows', () => {
    mount();
    const table = getByRole(root, 'table');
    expect(within(table).getAllByRole('columnheader').map((th) => th.textContent)).toEqual(['ID', 'Name', 'City']);
    expect(firstCells()).toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);
    expect(getByText(root, 'Showing 1–10 of 25')).toBeInTheDocument();
  });

  it('sortable headers have a button and aria-sort; others do not', () => {
    mount();
    const [idTh, nameTh, cityTh] = within(getByRole(root, 'table')).getAllByRole('columnheader');
    expect(within(idTh).getByRole('button', { name: 'ID' })).toBeInTheDocument();
    expect(idTh).toHaveAttribute('aria-sort', 'none');
    expect(nameTh).toHaveAttribute('aria-sort', 'none');
    expect(queryByRole(cityTh, 'button')).toBeNull();
    expect(cityTh).not.toHaveAttribute('aria-sort');
  });

  it('cycles none → ascending → descending → none, numerically', async () => {
    const user = userEvent.setup();
    mount();
    await user.click(within(th(0)).getByRole('button', { name: 'ID' }));
    expect(th(0)).toHaveAttribute('aria-sort', 'ascending');
    expect(firstCells().slice(0, 3)).toEqual(['1', '2', '3']); // numeric, not '1','10','11'
    await user.click(within(th(0)).getByRole('button', { name: 'ID' }));
    expect(th(0)).toHaveAttribute('aria-sort', 'descending');
    expect(firstCells().slice(0, 3)).toEqual(['25', '24', '23']);
    await user.click(within(th(0)).getByRole('button', { name: 'ID' }));
    expect(th(0)).toHaveAttribute('aria-sort', 'none');
    expect(firstCells().slice(0, 3)).toEqual(['1', '2', '3']);
  });

  it('sorts strings and resets the other column to none', async () => {
    const user = userEvent.setup();
    mount();
    await user.click(within(th(0)).getByRole('button'));
    await user.click(within(th(1)).getByRole('button'));
    expect(th(0)).toHaveAttribute('aria-sort', 'none');
    expect(th(1)).toHaveAttribute('aria-sort', 'ascending');
    const names = [...root.querySelectorAll('tbody tr')].map((tr) => tr.children[1].textContent!);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  it('pagination: aria-current, Previous/Next disabled at the ends, ellipsis', async () => {
    const user = userEvent.setup();
    mount({ pageSize: 2 }); // 13 pages
    const nav = getByRole(root, 'navigation', { name: 'Pagination' });
    expect(within(nav).getByRole('button', { name: 'Previous' })).toBeDisabled();
    expect(within(nav).getByRole('button', { name: '1' })).toHaveAttribute('aria-current', 'page');
    expect(within(nav).getByText('…')).toBeInTheDocument();
    expect(within(nav).getByText('…').tagName).not.toBe('BUTTON');
    await user.click(within(nav).getByRole('button', { name: '13' }));
    const nav2 = getByRole(root, 'navigation', { name: 'Pagination' });
    expect(within(nav2).getByRole('button', { name: 'Next' })).toBeDisabled();
    expect(within(nav2).getByRole('button', { name: '13' })).toHaveAttribute('aria-current', 'page');
    expect(firstCells()).toEqual(['25']);
    expect(getByText(root, 'Showing 25–25 of 25')).toBeInTheDocument();
  });

  it('Next and Previous move one page', async () => {
    const user = userEvent.setup();
    mount();
    await user.click(getByRole(root, 'button', { name: 'Next' }));
    expect(firstCells()[0]).toBe('11');
    expect(getByText(root, 'Showing 11–20 of 25')).toBeInTheDocument();
    await user.click(getByRole(root, 'button', { name: 'Previous' }));
    expect(firstCells()[0]).toBe('1');
  });

  it('sorting goes back to page 1', async () => {
    const user = userEvent.setup();
    mount();
    await user.click(getByRole(root, 'button', { name: '3' }));
    expect(firstCells()[0]).toBe('21');
    await user.click(getByRole(root, 'button', { name: 'ID' }));
    expect(getByRole(root, 'button', { name: '1' })).toHaveAttribute('aria-current', 'page');
    expect(firstCells()[0]).toBe('1');
  });

  it('empty rows: a "No data" cell spanning all columns, no pagination', () => {
    mount({ rows: [] });
    const cell = getByText(root, 'No data');
    expect(cell.tagName).toBe('TD');
    expect(cell).toHaveAttribute('colspan', '3');
    expect(queryByRole(root, 'navigation')).toBeNull();
    expect(getByText(root, 'Showing 0 of 0')).toBeInTheDocument();
  });

  it('renders cell text safely (no HTML injection)', () => {
    mount({ rows: [{ id: 1, name: '<img src=x onerror=alert(1)>', city: 'X' }] });
    expect(root.querySelector('img')).toBeNull();
    expect(getByText(root, '<img src=x onerror=alert(1)>')).toBeInTheDocument();
  });

  it('destroy() removes everything it rendered', () => {
    const t = mount();
    t.destroy();
    expect(root.childNodes).toHaveLength(0);
  });
});
