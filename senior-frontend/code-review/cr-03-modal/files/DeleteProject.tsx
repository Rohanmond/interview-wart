import { useState } from 'react';
import { Modal } from '../ui/Modal';

export function DeleteProject({ project, onDelete }: { project: { id: string; name: string }; onDelete: (id: string) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Delete project</button>
      <Modal open={open} onClose={() => setOpen(false)} title={`Delete ${project.name}?`}>
        <p>This can't be undone.</p>
        <button onClick={() => setOpen(false)}>Cancel</button>
        <button onClick={() => onDelete(project.id)}>Delete</button>
      </Modal>
    </>
  );
}
