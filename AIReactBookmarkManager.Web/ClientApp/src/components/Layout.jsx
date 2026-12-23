import { Link, NavLink } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Icon } from './UI';

export default function Layout({ children }) {
    const { user, loading } = useAuth();
    const nav = (to, label) => <NavLink className="nav-link" to={to}>{label}</NavLink>;
    return <>
        <header className="site-header">
            <nav className="site-nav" aria-label="Main navigation">
                <Link to="/" className="brand"><span className="brand-mark"><Icon name="bookmark" size={23} /></span>
                    <span>Bookmark<span className="brand-light">Hub</span></span></Link>
                <div className="nav-links">
                    {!loading && (user ? <>
                        {nav('/bookmarks', 'My bookmarks')}
                        {nav('/add', 'Add bookmark')}
                        {nav('/logout', 'Logout')}
                    </> : <>
                        {nav('/signup', 'Sign up')}
                        {nav('/signin', 'Sign in')}
                    </>)}
                </div>
            </nav>
        </header>
        <main className="page-shell">{children}</main>
        <footer className="site-footer"><span>BookmarkHub</span><span>Save and discover links.</span></footer>
    </>;
}
