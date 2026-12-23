export function Icon({ name, size = 20 }) {
    const paths = {
        bookmark: <path d="M6 3.5h12v17l-6-4-6 4z" />,
        globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18z" /></>,
        arrow: <><path d="M5 12h14M14 7l5 5-5 5" /></>,
        plus: <path d="M12 5v14M5 12h14" />,
        link: <><path d="M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2" /></>,
        edit: <><path d="m4 20 5-1 11-11-4-4L5 15zM13 7l4 4" /></>,
        trash: <><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 10v7M14 10v7" /></>
    };
    return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export function Loading() {
    return <div className="loading-state" role="status"><span className="spinner-border spinner-border-sm" /> Loading…</div>;
}

export function ErrorNotice({ message }) {
    return message ? <div className="alert alert-danger" role="alert">{message}</div> : null;
}
