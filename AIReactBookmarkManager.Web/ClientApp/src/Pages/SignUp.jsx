import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { send } from '../api';
import { ErrorNotice } from '../components/UI';
import PasswordField from '../components/PasswordField';

export default function SignUp() {
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    async function submit(event) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setBusy(true); setError('');
        try {
            await send('/auth/signup', 'POST', Object.fromEntries(form));
            navigate('/signin', { state: { created: true } });
        } catch (err) { setError(err.message); }
        finally { setBusy(false); }
    }
    return <div className="form-card">
        <div className="eyebrow section-eyebrow">ACCOUNT</div><h1>Create an account</h1>
        <p className="form-intro">Sign up to start saving your own links.</p>
        <ErrorNotice message={error} />
        <form onSubmit={submit}>
            <div className="name-fields">
                <label className="field">First name<input className="form-control" name="firstName" autoComplete="given-name" maxLength={100} required /></label>
                <label className="field">Last name<input className="form-control" name="lastName" autoComplete="family-name" maxLength={100} required /></label>
            </div>
            <label className="field">Email<input className="form-control" type="email" name="email" autoComplete="email" maxLength={254} required /></label>
            <PasswordField autoComplete="new-password" minLength={8} maxLength={72} hint="At least 8 characters." />
            <button className="btn btn-primary w-100" disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button>
        </form>
        <p className="form-switch">Already have an account? <Link to="/signin">Sign in</Link></p>
    </div>;
}
