import { Route, Routes, Link } from 'react-router-dom';
import Layout from './components/Layout';
import Authorize from './components/Authorize';
import Home from './Pages/Home';
import SignIn from './Pages/SignIn';
import SignUp from './Pages/SignUp';
import MyBookmarks from './Pages/MyBookmarks';
import AddBookmark from './Pages/AddBookmark';
import Logout from './Pages/Logout';
import './Styles/site.css';

export default function App() {
    return <Layout><Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/bookmarks" element={<Authorize><MyBookmarks /></Authorize>} />
        <Route path="/add" element={<Authorize><AddBookmark /></Authorize>} />
        <Route path="/logout" element={<Logout />} />
        <Route path="*" element={<div className="content-card"><h1>Page not found</h1><Link to="/">Return home</Link></div>} />
    </Routes></Layout>;
}
