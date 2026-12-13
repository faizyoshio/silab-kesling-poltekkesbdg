import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

export function Dialog({ title, children, onClose, wide = false }: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} aria-labelledby="dialog-title" className={wide ? 'wide' : ''}
      onCancel={onClose} onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}>
      <div className="panel">
        <header><h2 id="dialog-title">{title}</h2><button className="icon" aria-label="Tutup" onClick={onClose}><X /></button></header>
        {children}
      </div>
    </dialog>
  );
}
