'use client';

import { useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

/* Plain links on purpose: every page loads fresh data, and unsaved edits trigger the browser's own warning. */
export default function Nav({ items }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  async function signOut() {
    const res = await fetch('/api/admin/session', { method: 'DELETE' }).catch(() => null);
    if (res?.ok) window.location.assign('/admin/login');
    else setFailed(true);
  }

  return (
    <header className="adm-side" data-open={open} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="adm-side-top">
        <a href="/admin" className="adm-brand" aria-label="Amirait admin, overview">
          <Image src="/brand/amirait-logo-light.png" width={640} height={170} alt="" priority />
        </a>
        <button type="button" className="adm-menu" aria-expanded={open} aria-controls="adm-nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </div>
      <nav id="adm-nav" className="adm-nav" aria-label="Admin">
        <ul>
          <li><a href="/admin" aria-current={path === '/admin' ? 'page' : undefined}>Overview</a></li>
          {items.map((m) => {
            const href = `/admin/${m.key}`;
            const current = path === href ? 'page' : path.startsWith(`${href}/`) ? 'true' : undefined;
            return (
              <li key={m.key}>
                <a href={href} aria-current={current}>
                  {m.label}
                  {m.count > 0 && <span className="adm-count">{m.count}<span className="sr-only"> new</span></span>}
                </a>
              </li>
            );
          })}
        </ul>
        <ul className="adm-nav-foot">
          <li><a href="/" target="_blank" rel="noopener">Open website<span className="sr-only"> in a new tab</span></a></li>
          <li><button type="button" onClick={signOut}>{failed ? 'Could not sign out. Try again' : 'Sign out'}</button></li>
        </ul>
      </nav>
    </header>
  );
}
