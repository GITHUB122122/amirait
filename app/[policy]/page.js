import { notFound } from 'next/navigation';
import Shell from '../components/Shell';
import { policyDocs, policies } from '../content';

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(policyDocs).map((policy) => ({ policy }));
}

export async function generateMetadata({ params }) {
  const { policy } = await params;
  const doc = policyDocs[policy];
  if (!doc) return {};
  return { title: doc.title, description: doc.intro, alternates: { canonical: `/${policy}` } };
}

const id = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default async function Policy({ params }) {
  const { policy } = await params;
  const doc = policyDocs[policy];
  if (!doc) notFound();
  return (
    <Shell className="pl-page">
      <article className="pl" aria-labelledby="pl-title">
        <div className="wrap grid">
          <header className="pl-head">
            <h1 id="pl-title" className="page-title pl-title">{doc.title}</h1>
            <p className="pl-date">Effective {doc.effective}</p>
            <p className="pl-intro">{doc.intro}</p>
          </header>
          <nav className="pl-toc" aria-label="On this page" data-toc>
            <ol>
              {doc.sections.map(([t]) => <li key={t}><a href={`#${id(t)}`}>{t}</a></li>)}
            </ol>
          </nav>
          <div className="pl-body">
            {doc.sections.map(([t, paras]) => (
              <section key={t} id={id(t)} data-section>
                <h2>{t}</h2>
                {paras.map((p) => <p key={p}>{p}</p>)}
              </section>
            ))}
            <p className="pl-contact">
              Questions about this policy? Email <a href="mailto:support@amirait.com">support@amirait.com</a>.
            </p>
            <ul className="pl-others" aria-label="Other policies">
              {policies.filter((p) => p.href !== `/${policy}`).map((p) => <li key={p.href}><a className="text-link" href={p.href}>{p.label}</a></li>)}
            </ul>
          </div>
        </div>
      </article>
    </Shell>
  );
}
