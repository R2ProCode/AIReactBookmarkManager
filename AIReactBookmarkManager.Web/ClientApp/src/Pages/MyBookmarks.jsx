import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, send } from '../api';
import { useAuth } from '../components/AuthContext';
import { ErrorNotice, Icon, Loading } from '../components/UI';
import DeleteDialog from '../components/DeleteDialog';

export default function MyBookmarks() {
    const { clearUser } = useAuth();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editing, setEditing] = useState(null);
    const [title, setTitle] = useState('');
    const [busy, setBusy] = useState(false);
    const [deleting, setDeleting] = useState(null);
    const [deleteError, setDeleteError] = useState('');
    useEffect(() => {
        let active = true;
        api('/bookmarks').then(data => { if (active) setItems(data); })
            .catch(err => {
                if (!active) return;
                if (err.status === 401) clearUser();
                else setError(err.message);
            }).finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
        // Load once when the protected page opens.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    async function update(id) {
        if (!title.trim()) return;
        setBusy(true); setError('');
        try {
            await send(`/bookmarks/${id}/title`, 'PUT', { title: title.trim() });
            setItems(current => current.map(item => item.id === id ? { ...item, title: title.trim() } : item));
            setEditing(null);
        } catch (err) { if (err.status === 401) clearUser(); else setError(err.message); }
        finally { setBusy(false); }
    }
    async function remove() {
        if (!deleting) return;
        const id = deleting.id;
        setBusy(true); setDeleteError('');
        try {
            await send(`/bookmarks/${id}`, 'DELETE');
            setItems(current => current.filter(item => item.id !== id));
            if (editing === id) setEditing(null);
            setDeleting(null);
        } catch (err) { if (err.status === 401) clearUser(); else setDeleteError(err.message); }
        finally { setBusy(false); }
    }
    return <section className="collection-page">
        <div className="section-heading">
            <div><div className="eyebrow section-eyebrow">YOUR COLLECTION</div><h1>My bookmarks</h1>
                <p>Manage the links you’ve saved.</p></div>
            <Link className="btn btn-primary" to="/add"><Icon name="plus" size={18} /> Add bookmark</Link>
        </div>
        <ErrorNotice message={error} />
        <div className="table-panel">
            {loading ? <Loading /> : items.length === 0 ? <div className="empty-state">
                <span className="empty-icon"><Icon name="bookmark" size={25} /></span>
                <h3>Your collection is empty</h3><p>Add a link to get started.</p>
                <Link className="btn btn-primary" to="/add">Add bookmark</Link>
            </div> : <div className="table-responsive">
                <table className="table app-table collection-table">
                    <thead><tr><th scope="col">Title</th><th scope="col">URL</th><th scope="col">Actions</th></tr></thead>
                    <tbody>{items.map(item => <tr key={item.id}>
                        <td>{editing === item.id ?
                            <input className="form-control" aria-label="Bookmark title" value={title} onChange={event => setTitle(event.target.value)}
                                onKeyDown={event => {
                                    if (event.key === 'Enter') { event.preventDefault(); if (!busy) update(item.id); }
                                    if (event.key === 'Escape' && !busy) setEditing(null);
                                }} maxLength={200} disabled={busy} autoFocus /> : <strong>{item.title}</strong>}</td>
                        <td><a href={item.url} target="_blank" rel="noreferrer">{item.url}</a></td>
                        <td><div className="row-actions">
                            {editing === item.id ? <>
                                <button type="button" className="btn btn-primary btn-sm" onClick={() => update(item.id)} disabled={busy || !title.trim()}>Update</button>
                                <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setEditing(null)} disabled={busy}>Cancel</button>
                            </> : <>
                                <button className="btn btn-outline-secondary btn-sm" onClick={() => { setEditing(item.id); setTitle(item.title); }} disabled={busy}>
                                    <Icon name="edit" size={15} /> Edit title</button>
                                <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => { setDeleteError(''); setDeleting(item); }} disabled={busy}>
                                    <Icon name="trash" size={15} /> Delete</button>
                            </>}
                        </div></td>
                    </tr>)}</tbody>
                </table>
            </div>}
        </div>
        {deleting && <DeleteDialog bookmark={deleting} busy={busy} error={deleteError}
            onCancel={() => setDeleting(null)} onConfirm={remove} />}
    </section>;
}
