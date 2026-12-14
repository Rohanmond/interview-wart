import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FileExplorer } from './FileExplorer';
import { sampleTree } from './sampleTree';
import type { FsNode } from './types';

const clone = (t: FsNode[]): FsNode[] => JSON.parse(JSON.stringify(t));

function setup() {
  const onChange = vi.fn();
  const tree = clone(sampleTree);
  const user = userEvent.setup();
  render(<FileExplorer initialTree={tree} onChange={onChange} />);
  return { user, onChange, tree };
}

const item = (name: string) => screen.getByRole('treeitem', { name });
const queryItem = (name: string) => screen.queryByRole('treeitem', { name });
/** Names of the treeitems directly inside `container` (one level). */
const levelNames = (container: HTMLElement) =>
  [...container.children].filter((el) => el.getAttribute('role') === 'treeitem').map((el) => el.getAttribute('aria-label'));
const rootNames = () => levelNames(screen.getByRole('tree', { name: 'Files' }));
const childNames = (folder: string) => levelNames(within(item(folder)).getByRole('group'));
/** Find a node anywhere in a tree by name. */
const find = (t: FsNode[], name: string): FsNode | undefined => {
  for (const n of t) {
    if (n.name === name) return n;
    const hit = n.children && find(n.children, name);
    if (hit) return hit;
  }
};

describe('FileExplorer', () => {
  describe('display', () => {
    it('renders the root level: folders first, names case-insensitive, folders collapsed', () => {
      setup();
      expect(rootNames()).toEqual(['public', 'src', 'package.json', 'README.md']);
      expect(item('src')).toHaveAttribute('aria-expanded', 'false');
      expect(item('src')).toHaveAttribute('aria-level', '1');
      expect(item('package.json')).not.toHaveAttribute('aria-expanded');
      expect(queryItem('App.tsx')).toBeNull(); // collapsed children are not rendered
    });

    it('clicking a folder name expands and collapses it', async () => {
      const { user } = setup();
      await user.click(screen.getByText('src'));
      expect(item('src')).toHaveAttribute('aria-expanded', 'true');
      expect(childNames('src')).toEqual(['components', 'App.tsx', 'index.ts']);
      expect(item('App.tsx')).toHaveAttribute('aria-level', '2');
      await user.click(screen.getByText('src'));
      expect(item('src')).toHaveAttribute('aria-expanded', 'false');
      expect(queryItem('App.tsx')).toBeNull();
    });
  });

  describe('add', () => {
    it('adds a file at the root and calls onChange with the new tree', async () => {
      const { user, onChange } = setup();
      await user.click(screen.getByRole('button', { name: 'New file' }));
      await user.type(screen.getByRole('textbox', { name: 'New file name' }), 'vite.config.ts{Enter}');
      expect(rootNames()).toEqual(['public', 'src', 'package.json', 'README.md', 'vite.config.ts']);
      expect(screen.queryByRole('textbox')).toBeNull();
      const tree = onChange.mock.lastCall![0] as FsNode[];
      expect(find(tree, 'vite.config.ts')).toMatchObject({ type: 'file' });
    });

    it('adding inside a collapsed folder expands it', async () => {
      const { user } = setup();
      await user.click(screen.getByRole('button', { name: 'New folder in public' }));
      expect(item('public')).toHaveAttribute('aria-expanded', 'true');
      await user.type(screen.getByRole('textbox', { name: 'New folder name' }), 'images{Enter}');
      expect(childNames('public')).toEqual(['images', 'favicon.ico']);
      expect(item('images')).toHaveAttribute('aria-expanded', 'false');
      expect(item('images')).toHaveAttribute('aria-level', '2');
    });

    it('Escape cancels and a blank name cancels', async () => {
      const { user, onChange } = setup();
      await user.click(screen.getByRole('button', { name: 'New file' }));
      await user.type(screen.getByRole('textbox', { name: 'New file name' }), 'temp{Escape}');
      expect(screen.queryByRole('textbox')).toBeNull();
      await user.click(screen.getByRole('button', { name: 'New file' }));
      await user.type(screen.getByRole('textbox', { name: 'New file name' }), '   {Enter}');
      expect(screen.queryByRole('textbox')).toBeNull();
      expect(rootNames()).toHaveLength(4);
      expect(onChange).not.toHaveBeenCalled();
    });

    it('rejects a duplicate name (ignoring case) with an alert and keeps the input', async () => {
      const { user, onChange } = setup();
      await user.click(screen.getByRole('button', { name: 'New file' }));
      const input = screen.getByRole('textbox', { name: 'New file name' });
      await user.type(input, 'readme.MD{Enter}');
      expect(screen.getByRole('alert')).toHaveTextContent('"readme.MD" already exists here');
      expect(screen.getByRole('textbox', { name: 'New file name' })).toBeInTheDocument();
      expect(onChange).not.toHaveBeenCalled();
      await user.clear(screen.getByRole('textbox', { name: 'New file name' }));
      await user.type(screen.getByRole('textbox', { name: 'New file name' }), 'NOTES.md{Enter}');
      expect(queryItem('NOTES.md')).toBeInTheDocument();
      expect(screen.queryByRole('alert')).toBeNull();
    });
  });

  describe('rename', () => {
    it('renames with a pre-filled input; Escape keeps the old name', async () => {
      const { user, onChange } = setup();
      await user.click(screen.getByRole('button', { name: 'Rename README.md' }));
      const input = screen.getByRole('textbox', { name: 'New name for README.md' });
      expect(input).toHaveValue('README.md');
      await user.type(input, '{Escape}');
      expect(item('README.md')).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: 'Rename README.md' }));
      await user.clear(screen.getByRole('textbox', { name: 'New name for README.md' }));
      await user.type(screen.getByRole('textbox', { name: 'New name for README.md' }), 'CHANGELOG.md{Enter}');
      expect(queryItem('README.md')).toBeNull();
      expect(item('CHANGELOG.md')).toBeInTheDocument();
      expect(find(onChange.mock.lastCall![0], 'CHANGELOG.md')).toMatchObject({ id: 'readme' });
    });

    it('rejects renaming to a sibling name but allows the same name', async () => {
      const { user } = setup();
      await user.click(screen.getByRole('button', { name: 'Rename package.json' }));
      const input = screen.getByRole('textbox', { name: 'New name for package.json' });
      await user.clear(input);
      await user.type(input, 'SRC{Enter}');
      expect(screen.getByRole('alert')).toHaveTextContent('"SRC" already exists here');
      await user.clear(screen.getByRole('textbox', { name: 'New name for package.json' }));
      await user.type(screen.getByRole('textbox', { name: 'New name for package.json' }), 'package.json{Enter}');
      expect(screen.queryByRole('alert')).toBeNull();
      expect(item('package.json')).toBeInTheDocument();
    });
  });

  describe('delete and immutability', () => {
    it('deletes a folder with everything inside it', async () => {
      const { user, onChange } = setup();
      await user.click(screen.getByText('src'));
      await user.click(screen.getByRole('button', { name: 'Delete src' }));
      expect(queryItem('src')).toBeNull();
      expect(queryItem('App.tsx')).toBeNull();
      const tree = onChange.mock.lastCall![0] as FsNode[];
      expect(find(tree, 'src')).toBeUndefined();
      expect(find(tree, 'Button.tsx')).toBeUndefined();
    });

    it('never mutates initialTree', async () => {
      const { user, tree } = setup();
      const before = JSON.stringify(tree);
      await user.click(screen.getByRole('button', { name: 'New file in src' }));
      await user.type(screen.getByRole('textbox', { name: 'New file name' }), 'main.tsx{Enter}');
      await user.click(screen.getByRole('button', { name: 'Rename package.json' }));
      await user.type(screen.getByRole('textbox', { name: 'New name for package.json' }), 'x{Enter}');
      await user.click(screen.getByRole('button', { name: 'Delete public' }));
      expect(JSON.stringify(tree)).toBe(before);
    });
  });

  describe('keyboard (WAI-ARIA tree)', () => {
    it('roving tabindex: exactly one treeitem is tabbable, the first one at the start', () => {
      setup();
      const items = screen.getAllByRole('treeitem');
      expect(items.filter((el) => el.tabIndex === 0)).toEqual([item('public')]);
    });

    it('arrow keys move, expand and collapse; focus and tabindex follow', async () => {
      const { user } = setup();
      act(() => item('public').focus());
      await user.keyboard('{ArrowDown}');
      expect(item('src')).toHaveFocus();
      expect(item('src').tabIndex).toBe(0);
      expect(item('public').tabIndex).toBe(-1);

      await user.keyboard('{ArrowRight}'); // expand
      expect(item('src')).toHaveAttribute('aria-expanded', 'true');
      expect(item('src')).toHaveFocus();
      await user.keyboard('{ArrowRight}'); // to first child
      expect(item('components')).toHaveFocus();
      await user.keyboard('{ArrowDown}');
      expect(item('App.tsx')).toHaveFocus();
      await user.keyboard('{ArrowLeft}'); // file → parent
      expect(item('src')).toHaveFocus();
      await user.keyboard('{ArrowLeft}'); // collapse
      expect(item('src')).toHaveAttribute('aria-expanded', 'false');
      await user.keyboard('{ArrowUp}');
      expect(item('public')).toHaveFocus();
      await user.keyboard('{Enter}');
      expect(item('public')).toHaveAttribute('aria-expanded', 'true');
      await user.keyboard('{ArrowDown}');
      expect(item('favicon.ico')).toHaveFocus();
    });

    it('ArrowUp on the first item and ArrowDown on the last item stay put', async () => {
      const { user } = setup();
      act(() => item('public').focus());
      await user.keyboard('{ArrowUp}');
      expect(item('public')).toHaveFocus();
      act(() => item('README.md').focus());
      await user.keyboard('{ArrowDown}');
      expect(item('README.md')).toHaveFocus();
    });
  });
});
