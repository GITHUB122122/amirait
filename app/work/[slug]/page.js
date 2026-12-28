import { notFound } from 'next/navigation';
import Image from 'next/image';
import Shell from '../../components/Shell';
import { getServices, getWork } from '../../../lib/site';

// Projects published after the build are rendered on their first visit.
export async function generateStaticParams() {
  return (await getWork()).map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const w = (await getWork()).find((x) => x.slug === slug);
  if (!w) return {};
  return {
    title: w.client,
    description: `${w.made} for ${w.client}, ${w.sector.toLowerCase()}. Artwork by Amirait.`,
    alternates: { canonical: `/work/${w.slug}` },
    openGraph: { images: [{ url: w.img.src, width: w.img.w, height: w.img.h, alt: w.img.alt }] },
  };
}

export default async function Project({ params }) {
  const { slug } = await params;
  const [work, services] = await Promise.all([getWork(), getServices()]);
  const design = services.find((s) => s.id === 'graphic');
  const i = work.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const w = work[i];
  const arts = [w.img, ...w.more];
  const prev = work[(i + work.length - 1) % work.length];
  const next = work[(i + 1) % work.length];

  return (
    <Shell current="work" className="pj-page">
      <section className="pj" aria-labelledby="pj-title">
        <div className="wrap grid">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/work">Work</a><span aria-hidden="true">/</span><span aria-current="page">{w.client}</span>
          </nav>

          <div className="pj-meta">
            {w.logo && <Image className="pj-logo" src={w.logo.src} width={w.logo.w} height={w.logo.h} alt="" sizes="120px" />}
            <h1 id="pj-title" className="pj-title">{w.client}</h1>
            <dl className="pj-facts">
              <div><dt>Client</dt><dd>{w.sector}</dd></div>
              <div><dt>What we made</dt><dd>{w.made}</dd></div>
              {design && <div><dt>Service</dt><dd><a href={design.href}>{design.name}</a></dd></div>}
              <div><dt>Pieces shown</dt><dd>{arts.length}</dd></div>
            </dl>
            <div className="pj-tools">
              <button type="button" className="tool" aria-pressed="false" data-guides>
                <span className="tool-box" aria-hidden="true"></span>Show construction lines
              </button>
              {arts.length > 1 && (
                <div className="pj-thumbs" role="group" aria-label="Choose artwork">
                  {arts.map((a, n) => (
                    <button key={a.src} type="button" className="pj-thumb" aria-pressed={n === 0} data-art-thumb={n} data-ratio={`${a.w} / ${a.h}`} data-ar={(a.w / a.h).toFixed(4)} data-dim={`${a.w} × ${a.h}`}>
                      <Image src={a.src} width={a.w} height={a.h} alt="" sizes="72px" />
                      <span className="sr-only">Artwork {n + 1} of {arts.length}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <figure className="pj-fig">
            <div className="artboard" data-artboard style={{ '--ratio': `${w.img.w} / ${w.img.h}`, '--ar': (w.img.w / w.img.h).toFixed(4) }}>
              <span className="pj-dim pj-dim-w" aria-hidden="true"><span data-art-dim>{w.img.w} × {w.img.h}</span></span>
              {arts.map((a, n) => (
                <Image
                  key={a.src}
                  className={`art${n === 0 ? ' is-on' : ''}`}
                  src={a.src}
                  width={a.w}
                  height={a.h}
                  alt={n === 0 ? a.alt : ''}
                  data-alt={a.alt}
                  data-art
                  priority={n === 0}
                  sizes="(max-width: 900px) 92vw, 56vw"
                />
              ))}
              <svg className="guides" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <rect x="6" y="6" width="88" height="88" />
                <path d="M33.33 0V100M66.67 0V100M0 33.33H100M0 66.67H100" />
                <path className="axis" d="M50 0V100M0 50H100" />
                <path className="diag" d="M0 0L100 100M100 0L0 100" />
              </svg>
            </div>
            <figcaption className="pj-cap">Artwork as published in the Amirait portfolio.</figcaption>
          </figure>
        </div>
      </section>

      {work.length > 1 && (
      <nav className="sheet-nav pj-nav" aria-label="More projects">
        <div className="wrap">
          <a href={`/work/${prev.slug}`} rel="prev"><span>Previous project</span>{prev.client}</a>
          <a href={`/work/${next.slug}`} rel="next"><span>Next project</span>{next.client}</a>
        </div>
      </nav>
      )}

      <section className="pj-cta deep" aria-label="Start a project">
        <div className="wrap grid">
          <p className="pj-cta-text">Want artwork like this for your business?</p>
          <a className="btn btn-ink" href="/contact?service=graphic">Request a quote</a>
        </div>
      </section>
    </Shell>
  );
}
