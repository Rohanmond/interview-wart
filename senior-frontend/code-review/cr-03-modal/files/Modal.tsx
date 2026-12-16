import { useEffect } from 'react';

export function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') onClose();
      });
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal">
        <div className="modal-title">{title}</div>
        <span className="close" onClick={onClose}>
          ×
        </span>
        {children}
      </div>
    </div>
  );
}
