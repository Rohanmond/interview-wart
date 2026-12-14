import { useState } from 'react';
import { FileExplorer } from './FileExplorer';
import { sampleTree } from './sampleTree';
import type { FsNode } from './types';

export default function FileExplorerPage() {
  const [last, setLast] = useState<FsNode[] | null>(null);
  return (
    <div>
      <h2>Day 7 · File explorer</h2>
      <FileExplorer initialTree={sampleTree} onChange={setLast} />
      <details style={{ marginTop: 24 }}>
        <summary>Last onChange payload</summary>
        <pre>{last ? JSON.stringify(last, null, 2) : '(no changes yet)'}</pre>
      </details>
    </div>
  );
}
