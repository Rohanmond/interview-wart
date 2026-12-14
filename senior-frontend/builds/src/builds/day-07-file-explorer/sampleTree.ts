import type { FsNode } from './types';

export const sampleTree: FsNode[] = [
  {
    id: 'src',
    name: 'src',
    type: 'folder',
    children: [
      { id: 'app', name: 'App.tsx', type: 'file' },
      { id: 'index', name: 'index.ts', type: 'file' },
      {
        id: 'components',
        name: 'components',
        type: 'folder',
        children: [{ id: 'button', name: 'Button.tsx', type: 'file' }],
      },
    ],
  },
  { id: 'readme', name: 'README.md', type: 'file' },
  { id: 'pkg', name: 'package.json', type: 'file' },
  { id: 'public', name: 'public', type: 'folder', children: [{ id: 'favicon', name: 'favicon.ico', type: 'file' }] },
];
