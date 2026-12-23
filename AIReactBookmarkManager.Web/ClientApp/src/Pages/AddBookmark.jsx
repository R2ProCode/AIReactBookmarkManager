import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { send } from '../api';
import { ErrorNotice } from '../components/UI';

export default function AddBookmark() {
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    async function submit(event) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setBusy(true); setError('');
        try {
            await send('/bookmarks', 'POST', Object.fromEntries(form));
            navigate('/bookmarks');
        } catch (err) { setError(err.message); }
        finally { setBusy(false); }
    }
    return <div className="form-card">
        <div className="eyebrow section-eyebrow">YOUR COLLECTION</div><h1>Add bookmark</h1>
        <p className="form-intro">Give your link a title and save its URL.</p>
        <ErrorNotice message={error} />
        <form onSubmit={submit}>
            <label className="field">Title<input className="form-control" name="title" maxLength={200} required placeholder="e.g. React documentation" /></label>
            <label className="field">URL<input className="form-control" name="url" type="url" maxLength={2000} required placeholder="https://example.com" /></label>
            <div className="form-actions"><button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save bookmark'}</button>
                <Link className="btn btn-outline-secondary" to="/bookmarks">Cancel</Link></div>
        </form>
    </div>;
}
