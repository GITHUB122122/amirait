'use client';

import { useId, useLayoutEffect, useRef, useState } from 'react';

/* Native <dialog>: the browser handles the focus trap, Escape and returning focus. Mount it to open it. */
export function Dialog({ title, onClose, className = '', children }) {
  const ref = useRef(null);
  const id = useId();
  useLayoutEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={`adm-dialog ${className}`}
      aria-labelledby={id}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="adm-dialog-in">
        <h2 id={id}>{title}</h2>
        {children}
      </div>
    </dialog>
  );
}

export function DeleteDialog({ mod, item, usedBy, onClose, onDelete }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  if (usedBy?.length) {
    return (
      <Dialog title="This image is in use" onClose={onClose}>
        <p><strong>{item[mod.title]}</strong> is used by {usedBy.join(', ')}. Choose another image there first, then delete this one.</p>
        <div className="adm-dialog-acts"><button type="button" className="btn btn-ink" onClick={onClose}>Close</button></div>
      </Dialog>
    );
  }
  async function confirm() {
    setBusy(true);
    setError('');
    try {
      await onDelete();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }
  return (
    <Dialog title={`Delete this ${mod.one}?`} onClose={onClose}>
      <p><strong>{item[mod.title] || 'Untitled'}</strong> will be removed for good. This cannot be undone.</p>
      <p className="adm-form-error" role="alert">{error}</p>
      <div className="adm-dialog-acts">
        <button type="button" className="btn btn-line" onClick={onClose}>Keep it</button>
        <button type="button" className="btn adm-danger" disabled={busy} onClick={confirm}>Delete {mod.one}</button>
      </div>
    </Dialog>
  );
}
