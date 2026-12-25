import Image from 'next/image';
import { nav } from '../content';

/* Shared header. `current` marks the active section; `home` keeps the homepage's in-page shortcuts. */
export default function SiteHeader({ current, home = false }) {
  return (
    <header className="site-header" data-header>
      <div className="wrap header-row">
        <a href={home ? '#top' : '/'} className="brand" aria-label={home ? 'Amirait, back to top' : 'Amirait home'}>
          <Image src="/brand/amirait-logo.png" width={640} height={170} alt="Amirait" priority />
        </a>
        <nav id="site-nav" className="site-nav" aria-label="Main">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} aria-current={current === n.id ? 'page' : undefined}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-ink header-cta" href={home ? '#contact' : '/contact'}>Get a quote</a>
        <button className="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" data-menu>
          <span className="menu-icon" aria-hidden="true"></span>
          <span className="menu-label">Menu</span>
        </button>
      </div>
      <span className="progress" aria-hidden="true"></span>
    </header>
  );
}
