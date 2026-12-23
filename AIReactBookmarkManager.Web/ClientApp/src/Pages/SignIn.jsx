import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { ErrorNotice } from '../components/UI';
import PasswordField from '../components/PasswordField';

export default function SignIn() {
    const { signIn } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    async function submit(event) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setBusy(true); setError('');
        try {
            await signIn(Object.fromEntries(form));
            const from = location.state?.from;
            navigate(['/bookmarks', '/add'].includes(from) ? from : '/bookmarks', { replace: true });
        } catch (err) { setError(err.message); }
        finally { setBusy(false); }
    }
    return <div className="form-card">
        <div className="eyebrow section-eyebrow">ACCOUNT</div><h1>Sign in</h1>
        <p className="form-intro">Access your saved bookmarks.</p>
        {location.state?.created && <div className="alert alert-success" role="status">Account created. You can now sign in.</div>}
        <ErrorNotice message={error} />
        <form onSubmit={submit}>
            <label className="field">Email<input className="form-control" name="email" type="email" autoComplete="email" required /></label>
            <PasswordField autoComplete="current-password" />
            <button className="btn btn-primary w-100" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        </form>
        <p className="form-switch">New to BookmarkHub? <Link to="/signup">Create an account</Link></p>
    </div>;
}
