import type { FsNode } from './types';

export interface FileExplorerProps {
  initialTree: FsNode[];
  onChange?: (tree: FsNode[]) => void;
}

/** Spec: README.md in this folder. */
export function FileExplorer({ initialTree, onChange }: FileExplorerProps) {
  // TODO(Rohan): build it.
  void initialTree;
  void onChange;
  return <p>FileExplorer: not implemented yet</p>;
}
