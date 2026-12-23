import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Loading } from './UI';

export default function Authorize({ children }) {
    const { user, loading } = useAuth();
    const location = useLocation();
    if (loading) return <Loading />;
    if (!user) return <Navigate to="/signin" replace state={{ from: location.pathname }} />;
    return children;
}
