import Image from 'next/image';
import VideoStories from './components/VideoStories';
import { steps, contact, brands, ai } from './content';
import { getReviews, getServices, getVideos, getWork } from '../lib/site';
import Interactions from './components/Interactions';
import { sketches } from './components/Sketches';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';

/* AI network geometry */
const C = 300;
const R = 212;
const nodes = ai.map((a, i) => {
  const t = ((-90 + i * 60) * Math.PI) / 180;
  return { ...a, x: +(C + R * Math.cos(t)).toFixed(1), y: +(C + R * Math.sin(t)).toFixed(1) };
});

export default async function Home() {
  const [allWork, services, allReviews, reels] = await Promise.all([getWork(), getServices(), getReviews(), getVideos()]);
  const work = allWork.slice(0, 8); // the pinned board stays readable; /work shows everything
  const reviews = allReviews.filter((r) => r.home);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <SiteHeader home />

      <main id="main">
        {/* HERO: drag between blueprint outlines and the finished headline */}
        <section className="hero" id="top" aria-labelledby="hero-title" data-hero>
          <div className="stage" data-stage style={{ '--reveal': 0.58 }}>
            <div className="layer layer-build">
              <div className="wrap">
                <h1 className="headline" id="hero-title">
                  <span className="l l1">Designed</span>
                  <span className="l l2">with care,</span>
                  <span className="l l3">built to</span>
                  <span className="l l4">perform<svg className="swash" viewBox="0 0 300 40" aria-hidden="true" preserveAspectRatio="none"><path d="M4 30 C 80 6, 200 4, 296 22" pathLength="1" /></svg>.</span>
                </h1>
              </div>
            </div>
            <div className="layer layer-plan">
              <span className="crop c1"></span><span className="crop c2"></span>
              <span className="crop c3"></span><span className="crop c4"></span>
              <div className="wrap">
                <p className="headline" aria-hidden="true">
                  <span className="l l1">Designed<i className="note n1">H1 / Anybody 820 / wdth 112</i></span>
                  <span className="l l2">with care,<i className="note n2">leading 1.06</i></span>
                  <span className="l l3">built to<i className="note n3">tracking −0.035em</i></span>
                  <span className="l l4">perform.<i className="note n4">12 col grid, 24 gutter</i></span>
                  <span className="dim"><span>1440</span></span>
                </p>
              </div>
            </div>
            <div className="wrap hero-foot">
              <p className="hero-hint">
                <span aria-hidden="true">Drag the handle, or scroll, to finish the build.</span>
                <a href="#reviews" className="hero-rating">Rated 4.6 from 24 Google reviews</a>
              </p>
              <div className="hero-copy">
                <p className="lede">
                  Amirait is a website design and development company in Dehradun, India. We plan, design, build and
                  market websites and apps for businesses that want to grow online.
                </p>
                <div className="actions">
                  <a className="btn btn-ink" href="#contact">Get a quote</a>
                  <a className="btn btn-line" href="#work">See our work</a>
                </div>
              </div>
            </div>
            <div className="xhair" aria-hidden="true" data-xhair>
              <span className="xh-h"></span><span className="xh-v"></span>
              <span className="xh-read" data-xread>x 000 y 000</span>
            </div>
            <div className="handle" aria-hidden="true">
              <span className="handle-tag" data-tag>58% built</span>
              <span className="handle-knob">
                <svg viewBox="0 0 24 24"><path d="M9 6l-5 6 5 6M15 6l5 6-5 6" /></svg>
              </span>
            </div>
            <label className="sr-only" htmlFor="reveal">Blueprint to finished design</label>
            <input id="reveal" className="reveal-input" type="range" min="0" max="100" defaultValue="58" data-reveal />
          </div>
        </section>

        {/* ABOUT */}
        <section className="about" id="about" aria-labelledby="about-title">
          <div className="wrap grid">
            <h2 className="about-title" id="about-title">We deliver solutions, not just services.</h2>
            <div className="about-body">
              <p className="big-serif">
                We go beyond standard IT services to build tailored solutions that line up with your business goals.
                So far that is <strong>200+ finished projects</strong> for <strong>150+ satisfied clients</strong>,
                made by a team of <strong>12+ skilled specialists</strong>.
              </p>
              <p className="about-small">
                Websites, apps, marketing and design sit under one roof, so the people who plan your site are the same
                people who build it, launch it and help it find customers afterwards.
              </p>
            </div>
            <div className="brands">
              <p className="brands-label">Brands that trust us include</p>
              <ul className="brand-row">
                {brands.map((b) => (
                  <li key={b.name}>
                    <Image src={b.src} width={b.w} height={b.h} alt={b.name} sizes="160px" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SERVICES: typographic index with a live drawing */}
        {services.length > 0 && (
        <section className="services" id="services" aria-labelledby="services-title">
          <div className="wrap grid">
            <div className="services-aside">
              <h2 id="services-title" className="section-title">What we do</h2>
              <p className="aside-text">We solve IT problems with technology. Open a service to see how we approach it.</p>
              <figure className="sketch" aria-hidden="true">
                <span className="crop c1"></span><span className="crop c2"></span>
                <span className="crop c3"></span><span className="crop c4"></span>
                {services.map((s, i) => (
                  <svg key={s.id} viewBox="0 0 300 236" className={`sketch-svg${i === 0 ? ' is-on' : ''}`} data-sketch={s.id}>
                    {sketches[s.sketch]}
                  </svg>
                ))}
                <figcaption className="sketch-cap" data-sketch-cap>fig. 1 {services[0].name.toLowerCase()}</figcaption>
              </figure>
            </div>
            <ul className="svc-list">
              {services.map((s, i) => (
                <li key={s.id} className="svc">
                  <details data-svc={s.id} data-fig={i + 1} open={i === 0}>
                    <summary>
                      <span className="svc-name">{s.name}</span>
                      <span className="svc-toggle" aria-hidden="true"></span>
                    </summary>
                    <div className="svc-body">
                      <p>{s.text}</p>
                      <a href={s.href} className="text-link">Read about {s.name.toLowerCase()}</a>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </section>
        )}

        {/* WORK: pinned drafting board of real client prints */}
        {work.length > 0 && (
        <section className="work" id="work" aria-labelledby="work-title" data-work>
          <div className="work-pin" data-work-pin>
            <div className="wrap work-head">
              <h2 className="section-title" id="work-title">Selected work</h2>
              <p className="work-intro">Campaign and brand artwork from our portfolio, made for businesses across Uttarakhand, Himachal and beyond.</p>
              <p className="work-count" aria-hidden="true"><span data-work-index>1</span> of {work.length}</p>
            </div>
            <div className="work-viewport" data-work-viewport>
              <ol className="work-track" data-track>
                {work.map((w, i) => (
                  <li key={w.slug} id={`work-${i + 1}`} className="print" style={{ '--tilt': `${w.tilt}deg` }} data-print={i}>
                    <div className="print-art">
                      {w.back && (
                        <Image className="print-back" src={w.back.src} width={w.back.w} height={w.back.h} alt="" sizes="(max-width: 900px) 70vw, 30vw" />
                      )}
                      <div className="print-sheet">
                        <span className="print-dim" aria-hidden="true">{w.img.w} × {w.img.h}</span>
                        <Image className="print-img" src={w.img.src} width={w.img.w} height={w.img.h} alt={w.img.alt} sizes="(max-width: 900px) 78vw, 34vw" />
                      </div>
                    </div>
                    <div className="print-meta">
                      {w.logo && <Image className="print-logo" src={w.logo.src} width={w.logo.w} height={w.logo.h} alt="" sizes="96px" />}
                      <h3><a href={`/work/${w.slug}`} className="print-link">{w.client}</a></h3>
                      <p className="print-sector">{w.sector}</p>
                      <p className="print-made">{w.made}</p>
                    </div>
                  </li>
                ))}
                <li className="print print-next">
                  <p className="next-title">Next on the board: your project.</p>
                  <p className="next-text">Websites, apps, campaigns and brand identities, planned and built by one team.</p>
                  <a className="btn btn-ink" href="#contact">Start a project</a>
                  <a className="text-link" href="/work">View the full portfolio</a>
                </li>
              </ol>
            </div>
          </div>
        </section>
        )}

        {/* AI: interactive capability network */}
        <section className="ai" aria-labelledby="ai-title" data-ai>
          <div className="wrap grid">
            <div className="ai-copy">
              <h2 className="ai-title" id="ai-title">Transform your business with artificial intelligence.</h2>
              <p className="ai-lede">
                Intelligent automation, workflow optimisation and custom AI tailored to how your business runs.
                Choose a capability to see what it does.
              </p>
              <ul className="ai-list">
                {ai.map((a, i) => (
                  <li key={a.name}>
                    <button type="button" aria-pressed={i === 0} data-ai-btn={i}>{a.name}</button>
                  </li>
                ))}
              </ul>
              <p className="ai-detail" aria-live="polite" data-ai-detail>{ai[0].text}</p>
              <a className="btn btn-marigold" href="/ai-services">Explore AI services</a>
              <script id="ai-data" type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ai.map((a) => a.text)) }} />
            </div>
            <div className="ai-graph" aria-hidden="true">
              <svg viewBox="0 0 600 600" data-ai-svg>
                <circle className="ring" cx={C} cy={C} r={R} />
                <circle className="ring ring-in" cx={C} cy={C} r={R * 0.48} />
                {nodes.map((n, i) => (
                  <g key={n.name} className={`spoke${i === 0 ? ' is-on' : ''}`} data-ai-node={i}>
                    <line x1={C} y1={C} x2={n.x} y2={n.y} />
                    <line className="pulse" x1={C} y1={C} x2={n.x} y2={n.y} pathLength="100" style={{ animationDelay: `${i * 0.45}s` }} />
                    <circle className="node" cx={n.x} cy={n.y} r="22" />
                    <text x={n.x} y={n.y + (n.y > C + 10 ? 50 : n.y < C - 10 ? -36 : 6)} textAnchor="middle">{n.name}</text>
                  </g>
                ))}
                <circle className="core" cx={C} cy={C} r="54" />
                <text className="core-text" x={C} y={C - 4} textAnchor="middle">your</text>
                <text className="core-text" x={C} y={C + 16} textAnchor="middle">business</text>
              </svg>
            </div>
          </div>
        </section>

        {/* PROCESS: four steps that rise, with a marker that climbs */}
        <section className="process" id="process" aria-labelledby="process-title" data-process>
          <div className="wrap process-inner">
            <div className="process-head">
              <h2 className="section-title" id="process-title">How we work</h2>
              <p className="process-intro">Four steps from first idea to a finished project, each one a little higher than the last.</p>
            </div>
            <div className="stairs" data-stairs>
              <span className="marker" aria-hidden="true" data-marker><span>you are here</span></span>
              <ol className="stair-list">
                {steps.map((s, i) => (
                  <li key={s.title} className="stair" style={{ '--i': i }}>
                    {i > 0 && <span className="riser" aria-hidden="true"></span>}
                    <span className="tread" aria-hidden="true"></span>
                    <span className="stair-num">{i + 1}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="reviews" id="reviews" aria-labelledby="reviews-title">
          <div className="wrap grid">
            <div className="reviews-aside">
              <h2 className="section-title" id="reviews-title">In their words</h2>
              <p className="rating">
                <span className="rating-num">4.6</span>
                <span>average from 24 reviews on Google</span>
              </p>
              <ul className="who" aria-label="Choose a reviewer">
                {reviews.map((r, i) => (
                  <li key={r.id}>
                    <button type="button" aria-pressed={i === 0} data-review={i}>{r.name}</button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="quote-wrap" aria-live="polite">
              {reviews.map((r, i) => (
                <figure key={r.id} className="quote" data-quote={i} hidden={i !== 0}>
                  <blockquote><p>&ldquo;{r.homeQuote}&rdquo;</p></blockquote>
                  <figcaption>{r.name}, Google review, {r.when}</figcaption>
                </figure>
              ))}
            </div>
            <div className="reels">
              {reels.length > 0 && <h3 className="reels-title">Video reviews</h3>}
              <VideoStories items={reels} />
              <a className="text-link" href="/testimonials">Read all testimonials</a>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="wrap grid">
            <div className="contact-aside">
              <h2 className="contact-title" id="contact-title">Tell us what you want to build.</h2>
              <dl className="titleblock">
                <div className="tb-wide"><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
                <div className="tb-wide">
                  <dt>Call</dt>
                  <dd>{contact.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}</dd>
                </div>
                <div><dt>Studio</dt><dd>{contact.address.map((l) => <span key={l}>{l}</span>)}</dd></div>
                <div><dt>Hours</dt><dd>{contact.hours}</dd></div>
              </dl>
            </div>

            <form className="form" action="/api/contact" method="post" data-form noValidate>
              <div className="field">
                <label htmlFor="f-name">Your name</label>
                <input id="f-name" name="name" autoComplete="name" required maxLength={120} />
              </div>
              <div className="field">
                <label htmlFor="f-email">Email</label>
                <input id="f-email" name="email" type="email" autoComplete="email" required maxLength={200} />
              </div>
              <div className="field">
                <label htmlFor="f-phone">Phone <span className="opt">(optional)</span></label>
                <input id="f-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
              </div>
              <fieldset className="field chips">
                <legend>What do you need?</legend>
                {services.map((s) => (
                  <label key={s.id} className="chip">
                    <input type="checkbox" name="services" value={s.name} />
                    <span>{s.name}</span>
                  </label>
                ))}
              </fieldset>
              <div className="field field-wide">
                <label htmlFor="f-msg">About your project</label>
                <textarea id="f-msg" name="message" rows={4} required maxLength={4000}></textarea>
              </div>
              <input className="hp" type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <div className="form-foot">
                <button className="btn btn-ink" type="submit">Send message</button>
                <p className="form-status" role="status" data-status></p>
              </div>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />

      <Interactions />
    </>
  );
}
