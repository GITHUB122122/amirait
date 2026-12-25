import Shell from './components/Shell';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <Shell className="nf-page">
      <section className="nf" aria-labelledby="nf-title">
        <div className="wrap grid">
          <p className="nf-code" aria-hidden="true">404</p>
          <div className="nf-copy">
            <h1 id="nf-title" className="page-title">This sheet is missing from the set.</h1>
            <p>The page you asked for does not exist or has moved. Try one of these instead.</p>
            <div className="actions">
              <a className="btn btn-ink" href="/">Go to the homepage</a>
              <a className="btn btn-line" href="/services">Browse services</a>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
