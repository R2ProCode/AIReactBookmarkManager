import { useEffect, useId, useRef } from 'react';
import { ErrorNotice, Icon } from './UI';

export default function DeleteDialog({ bookmark, busy, error, onCancel, onConfirm }) {
    const dialog = useRef(null);
    const headingId = useId();
    const descriptionId = useId();

    useEffect(() => {
        const element = dialog.current;
        const previousFocus = document.activeElement;
        element.showModal();
        return () => {
            element.close();
            if (previousFocus?.isConnected) previousFocus.focus();
        };
    }, []);

    return <dialog ref={dialog} className="delete-dialog" aria-labelledby={headingId} aria-describedby={descriptionId}
        onCancel={event => { event.preventDefault(); if (!busy) onCancel(); }}>
        <div className="dialog-icon"><Icon name="trash" size={24} /></div>
        <h2 id={headingId}>Delete bookmark?</h2>
        <p id={descriptionId}>Are you sure you want to delete <strong>{bookmark.title}</strong>? This cannot be undone.</p>
        <ErrorNotice message={error} />
        <div className="dialog-actions">
            <button type="button" className="btn btn-outline-secondary" onClick={onCancel} disabled={busy} autoFocus>Cancel</button>
            <button type="button" className="btn btn-danger" onClick={onConfirm} disabled={busy}>{busy ? 'Deleting…' : 'Delete bookmark'}</button>
        </div>
    </dialog>;
}
