import Image from 'next/image';
import { nav, social, policies } from '../content';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-cols">
          <div className="footer-about">
            <Image className="footer-logo" src="/brand/amirait-logo-light.png" width={640} height={170} alt="Amirait" sizes="200px" />
            <p>
              Amirait is a brand of Dev Rise Global Technologies Private Limited. We help businesses grow with web
              development, apps, marketing and design.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              {nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}
            </ul>
          </nav>
          <ul className="footer-links" aria-label="Social">
            {social.map((s) => <li key={s.label}><a href={s.href} rel="noopener" target="_blank">{s.label}</a></li>)}
          </ul>
          <ul className="footer-links" aria-label="Policies">
            {policies.map((p) => <li key={p.label}><a href={p.href}>{p.label}</a></li>)}
          </ul>
        </div>
        <p className="giant" aria-hidden="true" data-giant>
          <span>Your vision,</span>
          <span>our technology.</span>
        </p>
        <p className="copyright">© 2026 Dev Rise Global Technologies Private Limited</p>
      </div>
    </footer>
  );
}
