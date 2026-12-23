import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../components/AuthContext';
import { ErrorNotice, Icon, Loading } from '../components/UI';
import '../Styles/Home.css';

function HeroArtwork() {
    return <div className="hero-art" aria-hidden="true">
        <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
        <div className="art-card art-back" /><div className="art-card art-middle" />
        <div className="art-card art-front">
            <span className="art-bookmark"><Icon name="bookmark" size={34} /></span>
            <span className="art-line long" /><span className="art-line short" />
        </div>
    </div>;
}

export default function Home() {
    const { user } = useAuth();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    useEffect(() => {
        let active = true;
        api('/bookmarks/top').then(data => { if (active) setItems(data); })
            .catch(err => { if (active) setError(err.message); })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, []);
    return <>
        <section className="home-hero">
            <div className="hero-copy">
                <div className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> LINK COLLECTION</div>
                <h1>A home for your bookmarks.</h1>
                <p>Save the links you love and discover the URLs people bookmark most.</p>
                <Link className="hero-action" to={user ? '/add' : '/signup'}>
                    <Icon name="plus" size={18} /> {user ? 'Add a bookmark' : 'Create an account'} <Icon name="arrow" size={17} />
                </Link>
            </div>
            <HeroArtwork />
        </section>
        <section className="ranking-section" aria-labelledby="ranking-title">
            <div className="section-heading">
                <div><div className="eyebrow section-eyebrow">COMMUNITY</div>
                    <h2 id="ranking-title">Top bookmarked URLs</h2>
                    <p>The five most saved links across all accounts.</p></div>
                <span className="ranking-badge"><Icon name="globe" size={16} /> Public ranking</span>
            </div>
            <div className="table-panel">
                {loading ? <Loading /> : error ? <div className="panel-padding"><ErrorNotice message={error} /></div> :
                    items.length === 0 ? <div className="empty-state">
                        <span className="empty-icon"><Icon name="bookmark" size={25} /></span>
                        <h3>No bookmarks yet</h3><p>Saved URLs will appear here as people add bookmarks.</p>
                    </div> : <div className="table-responsive">
                        <table className="table app-table ranking-table">
                            <thead><tr><th scope="col">Rank</th><th scope="col">URL</th><th scope="col">Bookmarks</th></tr></thead>
                            <tbody>{items.map((item, index) => <tr key={item.url}>
                                <td><span className={'rank-number ' + (index === 0 ? 'rank-first' : '')}>{String(index + 1).padStart(2, '0')}</span></td>
                                <td><div className="url-cell"><span className="url-icon"><Icon name="link" size={17} /></span>
                                    <a href={item.url} target="_blank" rel="noreferrer">{item.url}</a></div></td>
                                <td><span className="count-pill">{item.count}</span></td>
                            </tr>)}</tbody>
                        </table>
                    </div>}
            </div>
        </section>
    </>;
}
