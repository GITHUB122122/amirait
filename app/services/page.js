import Shell from '../components/Shell';
import { Sketch } from '../components/Sketches';
import { moreCapabilities } from '../content';
import { getServices } from '../../lib/site';

export const metadata = {
  title: 'Services',
  description: 'Web development, app development, digital marketing, Google Ads, Meta Ads and graphic design from Amirait in Dehradun.',
  alternates: { canonical: '/services' },
};

const code = (i) => `S ${String(i + 1).padStart(2, '0')}`;

export default async function Services() {
  const services = await getServices();
  return (
    <Shell current="services" className="svc-page">
      <section className="si-head" aria-labelledby="si-title">
        <div className="wrap grid">
          <h1 id="si-title" className="page-title">What we do</h1>
          <p className="si-lede">We solve IT problems with technology. Scroll through the set: each service is one sheet, and each sheet opens into the full brief.</p>
          <ol className="si-toc" aria-label="Sheets in this set">
            {services.map((s, i) => <li key={s.id}><a href={`#${s.id}`}><span>{code(i)}</span>{s.name}</a></li>)}
          </ol>
        </div>
      </section>

      {/* A drawing set: every sheet sticks and the next one slides over it, leaving its tab visible */}
      <ol className="set wrap" aria-label="Services">
        {services.map((s, i) => (
          <li key={s.id} id={s.id} className="sheet" style={{ '--i': i }}>
            <div className="sheet-copy">
              <p className="sheet-code" aria-hidden="true">{code(i)}</p>
              <h2 className="sheet-name"><a href={s.href}>{s.name}</a></h2>
              <p className="sheet-sub">{s.title}</p>
              <p className="sheet-text">{s.text}</p>
              <p className="sheet-scope">{s.scope.join(', ')}</p>
              <a className="btn btn-ink" href={s.href} aria-label={`Open the ${s.name.toLowerCase()} sheet`}>Open the sheet</a>
            </div>
            <figure className="sheet-fig" aria-hidden="true">
              <span className="crop c1"></span><span className="crop c2"></span>
              <span className="crop c3"></span><span className="crop c4"></span>
              <Sketch id={s.sketch} />
              <figcaption className="sketch-cap">sheet {code(i)} of {String(services.length).padStart(2, '0')}</figcaption>
            </figure>
          </li>
        ))}
      </ol>

      <section className="si-more deep" aria-labelledby="more-title">
        <div className="wrap grid">
          <h2 id="more-title" className="section-title">Also from our studio</h2>
          <p className="si-more-list">{moreCapabilities.join(' / ')}</p>
          <a className="btn btn-line si-more-cta" href="/contact">Ask about a project</a>
        </div>
      </section>
    </Shell>
  );
}
