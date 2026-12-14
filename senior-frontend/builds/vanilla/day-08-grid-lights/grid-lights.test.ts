/// <reference types="vite/client" />
import { getAllByRole, getByRole } from '@testing-library/dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createGridLights } from './grid-lights';
import source from './grid-lights.ts?raw';

let root: HTMLElement;
let grid: { destroy(): void } | undefined;
beforeEach(() => {
  vi.useFakeTimers();
  root = document.createElement('div');
  document.body.appendChild(root);
});
afterEach(() => {
  grid?.destroy();
  grid = undefined;
  vi.useRealTimers();
});

const cell = (r: number, c: number) => getByRole(root, 'button', { name: `Cell ${r}-${c}` });
const onNames = () =>
  getAllByRole(root, 'button')
    .filter((b) => b.getAttribute('aria-pressed') === 'true')
    .map((b) => b.getAttribute('aria-label') ?? b.textContent);

describe('createGridLights', () => {
  it('rule: no innerHTML', () => {
    expect(source).not.toMatch(/innerHTML|outerHTML|insertAdjacentHTML/);
  });

  it('default layout: 8 buttons around an empty centre', () => {
    grid = createGridLights(root);
    expect(getAllByRole(root, 'button')).toHaveLength(8);
    expect(() => cell(2, 2)).toThrow();
    expect(cell(1, 1)).toHaveAttribute('aria-pressed', 'false');
  });

  it('turns cells on; clicking an on cell again does nothing', () => {
    grid = createGridLights(root);
    cell(1, 1).click();
    cell(1, 1).click();
    expect(cell(1, 1)).toHaveAttribute('aria-pressed', 'true');
    expect(cell(1, 1)).toHaveAttribute('data-on', 'true');
    expect(onNames()).toHaveLength(1);
  });

  it('when all are on, switches them off in reverse order, one per interval', () => {
    grid = createGridLights(root, { layout: [[true, true, true]], interval: 300 });
    cell(1, 2).click();
    cell(1, 3).click();
    cell(1, 1).click(); // order: 2, 3, 1 → off order: 1, 3, 2
    expect(onNames()).toHaveLength(3);
    vi.advanceTimersByTime(299);
    expect(onNames()).toHaveLength(3);
    vi.advanceTimersByTime(1);
    expect(cell(1, 1)).toHaveAttribute('aria-pressed', 'false');
    expect(onNames()).toHaveLength(2);
    vi.advanceTimersByTime(300);
    expect(cell(1, 3)).toHaveAttribute('aria-pressed', 'false');
    expect(cell(1, 2)).toHaveAttribute('aria-pressed', 'true');
    vi.advanceTimersByTime(300);
    expect(onNames()).toHaveLength(0);
  });

  it('ignores clicks while switching off, and is playable again afterwards', () => {
    grid = createGridLights(root, { layout: [[true, true]], interval: 100 });
    cell(1, 1).click();
    cell(1, 2).click();
    vi.advanceTimersByTime(100); // cell 1-2 off, 1-1 still on
    cell(1, 2).click(); // ignored
    expect(cell(1, 2)).toHaveAttribute('aria-pressed', 'false');
    vi.advanceTimersByTime(100);
    expect(onNames()).toHaveLength(0);
    cell(1, 2).click();
    expect(cell(1, 2)).toHaveAttribute('aria-pressed', 'true');
  });

  it('destroy() clears the timer and removes the grid', () => {
    grid = createGridLights(root, { layout: [[true]] });
    cell(1, 1).click();
    grid.destroy();
    grid = undefined;
    expect(vi.getTimerCount()).toBe(0);
    expect(root.childNodes).toHaveLength(0);
  });
});
