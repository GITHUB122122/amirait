import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import Site from './Site';

/* Frame for every inner page: header, main, footer and the shared behaviour script. */
export default function Shell({ current, className = '', children }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader current={current} />
      <main id="main" className={`page ${className}`}>{children}</main>
      <SiteFooter />
      <Site />
    </>
  );
}
