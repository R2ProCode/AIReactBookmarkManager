import { useId, useState } from 'react';

export default function PasswordField({ autoComplete, minLength, maxLength, hint }) {
    const id = useId();
    const [visible, setVisible] = useState(false);
    return <div className="field">
        <label htmlFor={id}>Password</label>
        <div className="password-input">
            <input id={id} className="form-control" type={visible ? 'text' : 'password'} name="password"
                autoComplete={autoComplete} minLength={minLength} maxLength={maxLength} required
                aria-describedby={hint ? `${id}-hint` : undefined} />
            <button type="button" className="password-toggle" onClick={() => setVisible(value => !value)}
                aria-label={visible ? 'Hide password' : 'Show password'} aria-pressed={visible}>
                <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    {visible ? <path d="M13.359 11.238C14.8 9.75 15.5 8 15.5 8s-3-5.5-7.5-5.5a7.4 7.4 0 0 0-2.19.34l1.57 1.57A4 4 0 0 1 11.59 9.63l1.77 1.608zM10.97 9.93a3.5 3.5 0 0 0-4.9-4.9L10.97 9.93zM3.35 4.19C1.65 5.42.5 8 .5 8s3 5.5 7.5 5.5c1.07 0 2.08-.3 2.98-.77l-1.5-1.5A4 4 0 0 1 4.77 6.52L3.35 4.19zM1.1 1.8l12.8 12.8.9-.9L2 0.9l-.9.9z" /> :
                        <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.73 8a13 13 0 0 1 2.12-2.64C4.98 4.29 6.4 3.5 8 3.5s3.02.79 4.15 1.86A13 13 0 0 1 14.27 8a13 13 0 0 1-2.12 2.64C11.02 11.71 9.6 12.5 8 12.5s-3.02-.79-4.15-1.86A13 13 0 0 1 1.73 8zM8 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />}
                </svg>
            </button>
        </div>
        {hint && <small id={`${id}-hint`}>{hint}</small>}
    </div>;
}
