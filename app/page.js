import Image from 'next/image';
import { nav, services, steps, reviews, contact, social, policies, work, brands, reels, ai, ORIGIN } from './content';
import Interactions from './components/Interactions';

/* Line sketches for each service. Strokes draw first, then shapes marked .f fill in. */
const sketches = {
  web: (
    <>
      <rect x="20" y="30" width="260" height="180" rx="6" />
      <path d="M20 56h260" />
      <circle cx="36" cy="43" r="3" /><circle cx="48" cy="43" r="3" /><circle cx="60" cy="43" r="3" />
      <path d="M44 84h120M44 100h84" />
      <rect className="f f-blue" x="44" y="120" width="96" height="66" />
      <rect className="f f-gold" x="156" y="120" width="100" height="30" />
      <rect x="156" y="158" width="100" height="28" />
    </>
  ),
  app: (
    <>
      <rect x="104" y="18" width="92" height="196" rx="16" />
      <path d="M136 30h28M118 60h64M118 76h40" />
      <rect className="f f-blue" x="118" y="94" width="64" height="64" rx="8" />
      <circle className="f f-gold" cx="150" cy="196" r="7" />
    </>
  ),
  marketing: (
    <>
      <path d="M30 200h240M30 200V30" />
      <rect className="f f-blue" x="50" y="160" width="26" height="40" />
      <rect className="f f-blue" x="110" y="140" width="26" height="60" />
      <rect className="f f-blue" x="170" y="100" width="26" height="100" />
      <rect className="f f-gold" x="230" y="56" width="26" height="144" />
      <path d="M40 150l60-30 60 10 60-70 40-20" />
    </>
  ),
  google: (
    <>
      <rect x="30" y="40" width="240" height="40" rx="20" />
      <circle cx="58" cy="60" r="8" /><path d="M64 66l8 8" />
      <rect className="f f-gold" x="30" y="102" width="36" height="16" rx="2" />
      <path d="M80 110h150" />
      <path d="M30 140h190M30 160h160" />
      <rect className="f f-blue" x="30" y="182" width="36" height="16" rx="2" />
      <path d="M80 190h120" />
    </>
  ),
  meta: (
    <>
      <rect x="70" y="20" width="160" height="196" rx="10" />
      <circle className="f f-gold" cx="96" cy="44" r="10" /><path d="M114 40h60M114 50h36" />
      <rect className="f f-blue" x="82" y="66" width="136" height="100" />
      <path d="M96 186c6-8 14-8 20 0 6-8 14-8 20 0M164 186h40" />
    </>
  ),
  graphic: (
    <>
      <circle cx="150" cy="118" r="78" />
      <path d="M72 118h156M150 40v156" />
      <path className="f f-gold" d="M150 62l34 92h-68z" />
      <circle className="f f-blue" cx="150" cy="118" r="12" />
    </>
  ),
};

/* AI network geometry */
const C = 300;
const R = 212;
const nodes = ai.map((a, i) => {
  const t = ((-90 + i * 60) * Math.PI) / 180;
  return { ...a, x: +(C + R * Math.cos(t)).toFixed(1), y: +(C + R * Math.sin(t)).toFixed(1) };
});

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="site-header" data-header>
        <div className="wrap header-row">
          <a href="#top" className="brand" aria-label="Amirait, back to top">
            <Image src="/brand/amirait-logo.png" width={640} height={170} alt="Amirait" priority />
          </a>
          <nav id="site-nav" className="site-nav" aria-label="Main">
            <ul>
              {nav.map((n) => (
                <li key={n.href}><a href={n.href}>{n.label}</a></li>
              ))}
              <li><a href="https://ai.amirait.com/">AI services</a></li>
            </ul>
          </nav>
          <a className="btn btn-ink header-cta" href="#contact">Get a quote</a>
          <button className="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" data-menu>
            <span className="menu-icon" aria-hidden="true"></span>
            <span className="menu-label">Menu</span>
          </button>
        </div>
        <span className="progress" aria-hidden="true"></span>
      </header>

      <main id="main">
        {/* HERO: drag between blueprint and finished build */}
        <section className="hero" id="top" aria-labelledby="hero-title" data-hero>
          <div className="wrap">
            <div className="stage" data-stage style={{ '--reveal': 0.58 }}>
              <div className="layer layer-plan" aria-hidden="true">
                <span className="crop c1"></span><span className="crop c2"></span>
                <span className="crop c3"></span><span className="crop c4"></span>
                <p className="headline">
                  <span className="l l1">Designed<i className="note n1">H1 / Anybody 820 / wdth 112</i></span>
                  <span className="l l2">with care,<i className="note n2">leading 0.88</i></span>
                  <span className="l l3">built to<i className="note n3">tracking −0.035em</i></span>
                  <span className="l l4">perform.<i className="note n4">12 col grid, 24 gutter</i></span>
                </p>
                <span className="dim" aria-hidden="true"><span>1440</span></span>
              </div>
              <div className="layer layer-build">
                <h1 className="headline" id="hero-title">
                  <span className="l l1">Designed</span>
                  <span className="l l2">with care,</span>
                  <span className="l l3">built to</span>
                  <span className="l l4">perform<svg className="swash" viewBox="0 0 300 40" aria-hidden="true" preserveAspectRatio="none"><path d="M4 30 C 80 6, 200 4, 296 22" pathLength="1" /></svg>.</span>
                </h1>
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

            <div className="hero-foot">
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
                    {sketches[s.id]}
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

        {/* WORK: pinned drafting board of real client prints */}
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
                  <li key={w.client} className="print" style={{ '--tilt': `${w.tilt}deg` }} data-print={i}>
                    <div className="print-art" data-loupe-host>
                      {w.back && (
                        <Image className="print-back" src={w.back.src} width={w.back.w} height={w.back.h} alt="" sizes="(max-width: 900px) 70vw, 30vw" />
                      )}
                      <div className="print-sheet">
                        <span className="print-dim" aria-hidden="true">{w.img.w} × {w.img.h}</span>
                        <Image className="print-img" src={w.img.src} width={w.img.w} height={w.img.h} alt={w.img.alt} sizes="(max-width: 900px) 78vw, 34vw" />
                        <span className="loupe" aria-hidden="true" style={{ backgroundImage: `url(${w.img.src})` }}></span>
                      </div>
                    </div>
                    <div className="print-meta">
                      {w.logo && <Image className="print-logo" src={w.logo.src} width={w.logo.w} height={w.logo.h} alt="" sizes="96px" />}
                      <h3>{w.client}</h3>
                      <p className="print-sector">{w.sector}</p>
                      <p className="print-made">{w.made}</p>
                    </div>
                  </li>
                ))}
                <li className="print print-next">
                  <p className="next-title">Next on the board: your project.</p>
                  <p className="next-text">Websites, apps, campaigns and brand identities, planned and built by one team.</p>
                  <a className="btn btn-ink" href="#contact">Start a project</a>
                  <a className="text-link" href={`${ORIGIN}/portfolio`}>View the full portfolio</a>
                </li>
              </ol>
            </div>
          </div>
        </section>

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
              <a className="btn btn-marigold" href="https://ai.amirait.com/">Explore AI services</a>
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
                  <li key={r.name}>
                    <button type="button" aria-pressed={i === 0} data-review={i}>{r.name}</button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="quote-wrap" aria-live="polite">
              {reviews.map((r, i) => (
                <figure key={r.name} className="quote" data-quote={i} hidden={i !== 0}>
                  <blockquote><p>&ldquo;{r.quote}&rdquo;</p></blockquote>
                  <figcaption>{r.name}, Google review, {r.when}</figcaption>
                </figure>
              ))}
            </div>
            <div className="reels">
              <h3 className="reels-title">Video reviews</h3>
              <ul className="reel-row">
                {reels.map((r) => (
                  <li key={r.name} className="reel">
                    <a href={r.video} className="reel-btn" data-reel={r.video} aria-label={`Play video review from ${r.name}`}>
                      <Image src={r.thumb} width={480} height={680} alt="" sizes="(max-width: 600px) 60vw, 20vw" />
                      <span className="reel-play" aria-hidden="true">
                        <svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" /></svg>
                      </span>
                    </a>
                    <p className="reel-name">{r.name}</p>
                  </li>
                ))}
              </ul>
              <a className="text-link" href={`${ORIGIN}/testimonials`}>Read all testimonials</a>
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
                {nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}
                <li><a href="https://ai.amirait.com/">AI services</a></li>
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

      <Interactions />
    </>
  );
}
