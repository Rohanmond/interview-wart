export interface FsNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  children?: FsNode[];
}
