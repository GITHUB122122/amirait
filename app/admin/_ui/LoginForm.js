'use client';

import { useState } from 'react';

export default function LoginForm() {
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/admin/session', { method: 'POST', body: new FormData(form) });
      if (res.ok) return window.location.assign('/admin');
      setError((await res.json()).message);
    } catch {
      setError('Could not reach the server. Check your connection and try again.');
    }
    setBusy(false);
  }

  // method="post" keeps the password out of the address bar if JavaScript has not loaded.
  return (
    <form className="adm-form" method="post" action="/api/admin/session" onSubmit={submit}>
      <div className="adm-field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="username" required />
      </div>
      <div className="adm-field">
        <label htmlFor="password">Password</label>
        <div className="adm-password">
          <input id="password" name="password" type={show ? 'text' : 'password'} autoComplete="current-password" required />
          <button type="button" className="adm-act" aria-pressed={show} onClick={() => setShow(!show)}>
            {show ? 'Hide' : 'Show'}<span className="sr-only"> password</span>
          </button>
        </div>
      </div>
      <p className="adm-form-error" role="alert">{error}</p>
      <button className="btn btn-ink" type="submit" disabled={busy}>Sign in</button>
    </form>
  );
}
