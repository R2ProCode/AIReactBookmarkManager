import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { ErrorNotice } from '../components/UI';

export default function Logout() {
    const { signOut, user } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    async function logout() {
        setBusy(true); setError('');
        try { await signOut(); navigate('/', { replace: true }); }
        catch (err) { setError(err.message); setBusy(false); }
    }
    return <div className="form-card"><h1>Logout</h1>
        <p className="form-intro">{user ? 'Sign out of your account on this device.' : 'You can return to the home page.'}</p>
        <ErrorNotice message={error} />
        <button className="btn btn-primary" onClick={logout} disabled={busy}>{busy ? 'Signing out…' : 'Sign out'}</button>
    </div>;
}
