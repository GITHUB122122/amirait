import { notFound } from 'next/navigation';
import Image from 'next/image';
import Shell from '../../components/Shell';
import { Sketch } from '../../components/Sketches';
import { steps } from '../../content';
import { getServices, getWork } from '../../../lib/site';

// Services published after the build are rendered on their first visit.
export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = (await getServices()).find((x) => x.slug === slug);
  if (!s) return {};
  return { title: s.name, description: `${s.title}. ${s.text}`, alternates: { canonical: s.href } };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const [services, work] = await Promise.all([getServices(), getWork()]);
  const i = services.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = services[i];
  const prev = services[(i + services.length - 1) % services.length];
  const next = services[(i + 1) % services.length];
  const code = (n) => `S ${String(n + 1).padStart(2, '0')}`;

  return (
    <Shell current="services" className="sd-page">
      <section className="sd-hero" aria-labelledby="sd-title">
        <div className="wrap grid">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/services">Services</a><span aria-hidden="true">/</span><span aria-current="page">{s.name}</span>
          </nav>
          <div className="sd-copy">
            <h1 id="sd-title" className="page-title">{s.name}</h1>
            <p className="sd-sub">{s.title}</p>
            <p className="sd-intro">{s.intro}</p>
          </div>
          <figure className="sd-fig sketch" aria-hidden="true">
            <span className="crop c1"></span><span className="crop c2"></span>
            <span className="crop c3"></span><span className="crop c4"></span>
            <Sketch id={s.sketch} draw />
            <figcaption className="sketch-cap">sheet {code(i)} of {String(services.length).padStart(2, '0')}</figcaption>
          </figure>
          <dl className="titleblock sd-tb">
            <div><dt>Service</dt><dd>{s.name}</dd></div>
            <div><dt>Sheet</dt><dd>{code(i)}</dd></div>
            <div className="tb-wide"><dt>Covers</dt><dd>{s.scope.join(', ')}</dd></div>
          </dl>
        </div>
      </section>

      {/* Brief builder: the chosen scope travels to the contact form */}
      <section className="sd-brief" aria-labelledby="brief-title">
        <div className="wrap grid">
          <div className="brief-head">
            <h2 className="section-title" id="brief-title">Put your brief together</h2>
            <p>Tick what you need. We will carry it into the contact form so you do not have to explain it twice.</p>
          </div>
          <fieldset className="brief" data-scope={s.id}>
            <legend className="sr-only">What do you need from {s.name.toLowerCase()}?</legend>
            {s.scope.map((item) => (
              <label key={item} className="check">
                <input type="checkbox" value={item} />
                <span className="check-box" aria-hidden="true"></span>
                <span>{item}</span>
              </label>
            ))}
          </fieldset>
          <div className="brief-foot">
            <p className="brief-count" aria-live="polite" data-brief-count>Nothing on your brief yet</p>
            <a className="btn btn-ink" href={`/contact?service=${s.id}`} data-brief-link>Request a quote</a>
          </div>
        </div>
      </section>

      <section className="sd-steps deep" aria-labelledby="steps-title">
        <div className="wrap grid">
          <h2 className="section-title" id="steps-title">How we work</h2>
          <ol className="line-steps">
            {steps.map((st, n) => (
              <li key={st.title}>
                <span className="ls-num">{n + 1}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {s.work && work.length > 0 && (
        <section className="sd-work" aria-labelledby="sd-work-title">
          <div className="wrap grid">
            <h2 className="section-title" id="sd-work-title">From the portfolio</h2>
            <ul className="mini-prints">
              {work.slice(0, 4).map((w, n) => (
                <li key={w.slug} style={{ '--tilt': `${[-2, 1.5, -1, 2][n]}deg` }}>
                  <a href={`/work/${w.slug}`}>
                    <span className="mini-sheet"><Image src={w.img.src} width={w.img.w} height={w.img.h} alt="" sizes="(max-width: 600px) 45vw, 22vw" /></span>
                    <span className="mini-name">{w.client}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {services.length > 1 && (
      <nav className="sheet-nav" aria-label="Other services">
        <div className="wrap">
          <a href={prev.href} rel="prev"><span>Previous sheet</span>{prev.name}</a>
          <a href={next.href} rel="next"><span>Next sheet</span>{next.name}</a>
        </div>
      </nav>
      )}
    </Shell>
  );
}
