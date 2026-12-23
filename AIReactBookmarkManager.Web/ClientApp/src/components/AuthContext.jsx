import { createContext, useContext, useEffect, useState } from 'react';
import { api, send } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;
        api('/auth/me').then(value => { if (active) setUser(value); })
            .catch(() => { if (active) setUser(null); })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, []);

    async function signIn(credentials) {
        const current = await send('/auth/signin', 'POST', credentials);
        setUser(current);
    }

    async function signOut() {
        await send('/auth/logout', 'POST');
        setUser(null);
    }

    return <AuthContext.Provider value={{ user, loading, signIn, signOut, clearUser: () => setUser(null) }}>
        {children}
    </AuthContext.Provider>;
}

export function useAuth() {
    return useContext(AuthContext);
}
