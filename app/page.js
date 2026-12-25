import { nav, services, steps, reviews, contact, social, policies, ORIGIN } from './content';
import Interactions from './components/Interactions';

/* Line sketches for each service, drawn in the blueprint style. */
const sketches = {
  web: (
    <>
      <rect x="20" y="30" width="260" height="180" rx="6" />
      <path d="M20 56h260M36 43h0M48 43h0M60 43h0" />
      <path d="M44 84h120M44 100h84" />
      <rect x="44" y="120" width="96" height="66" />
      <rect x="156" y="120" width="100" height="30" />
      <rect x="156" y="158" width="100" height="28" />
    </>
  ),
  app: (
    <>
      <rect x="104" y="18" width="92" height="196" rx="16" />
      <path d="M136 30h28M118 60h64M118 76h40" />
      <rect x="118" y="94" width="64" height="64" rx="8" />
      <circle cx="150" cy="196" r="7" />
    </>
  ),
  marketing: (
    <>
      <path d="M30 200h240M30 200V30" />
      <path d="M40 180l50-40 40 20 60-70 70-40" />
      <path d="M240 50h20v20" />
      <circle cx="90" cy="140" r="4" /><circle cx="130" cy="160" r="4" /><circle cx="190" cy="90" r="4" />
    </>
  ),
  google: (
    <>
      <rect x="30" y="40" width="240" height="40" rx="20" />
      <circle cx="58" cy="60" r="8" /><path d="M64 66l8 8" />
      <path d="M30 110h40M80 110h150" />
      <path d="M30 140h190M30 160h160M30 190h40M80 190h120" />
    </>
  ),
  meta: (
    <>
      <rect x="70" y="20" width="160" height="196" rx="10" />
      <circle cx="96" cy="44" r="10" /><path d="M114 40h60M114 50h36" />
      <rect x="82" y="66" width="136" height="100" />
      <path d="M96 186c6-8 14-8 20 0 6-8 14-8 20 0M164 186h40" />
    </>
  ),
  graphic: (
    <>
      <circle cx="150" cy="118" r="78" />
      <path d="M72 118h156M150 40v156" />
      <path d="M150 62l34 92h-68z" />
      <path d="M128 128h44" />
    </>
  ),
};

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="site-header" data-header>
        <div className="wrap header-row">
          <a href="#top" className="wordmark" aria-label="Amirait, back to top">amirait</a>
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
      </header>

      <main id="main">
        {/* HERO: drag between blueprint and finished build */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="wrap">
            <div className="stage" data-stage style={{ '--reveal': 0.58 }}>
              <div className="layer layer-plan" aria-hidden="true">
                <p className="headline">
                  <span className="l l1">Designed<i className="note n1">H1 / Anybody 820 / wdth 118</i></span>
                  <span className="l l2">with care,<i className="note n2">lead 0.86</i></span>
                  <span className="l l3">built to<i className="note n3">tracking −0.035em</i></span>
                  <span className="l l4">perform.<i className="note n4">grid 12 col, gutter 24</i></span>
                </p>
              </div>
              <div className="layer layer-build">
                <h1 className="headline" id="hero-title">
                  <span className="l l1">Designed</span>
                  <span className="l l2">with care,</span>
                  <span className="l l3">built to</span>
                  <span className="l l4">perform<svg className="swash" viewBox="0 0 300 40" aria-hidden="true" preserveAspectRatio="none"><path d="M4 30 C 80 6, 200 4, 296 22" /></svg>.</span>
                </h1>
              </div>
              <div className="handle" aria-hidden="true">
                <span className="handle-knob">
                  <svg viewBox="0 0 24 24"><path d="M9 6l-5 6 5 6M15 6l5 6-5 6" /></svg>
                </span>
              </div>
              <label className="sr-only" htmlFor="reveal">Blueprint to finished design</label>
              <input id="reveal" className="reveal-input" type="range" min="0" max="100" defaultValue="58" data-reveal />
            </div>

            <div className="hero-foot">
              <p className="hero-hint" aria-hidden="true">Drag across the headline to build it</p>
              <div className="hero-copy">
                <p className="lede">
                  Amirait is a website design and development company in Dehradun, India. We plan, design, build and
                  market websites and apps for businesses that want to grow online.
                </p>
                <div className="actions">
                  <a className="btn btn-ink" href="#contact">Get a quote</a>
                  <a className="btn btn-line" href="#services">See what we do</a>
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
          </div>
        </section>

        {/* SERVICES: typographic index with a live sketch */}
        <section className="services" id="services" aria-labelledby="services-title">
          <div className="wrap grid">
            <div className="services-aside">
              <h2 id="services-title" className="section-title">What we do</h2>
              <p className="aside-text">We solve IT problems with technology. Open any service to read more.</p>
              <figure className="sketch" aria-hidden="true">
                {services.map((s, i) => (
                  <svg key={s.id} viewBox="0 0 300 236" className={`sketch-svg${i === 0 ? ' is-on' : ''}`} data-sketch={s.id}>
                    {sketches[s.id]}
                  </svg>
                ))}
                <figcaption className="sketch-cap" data-sketch-cap>fig. {services[0].name.toLowerCase()}</figcaption>
              </figure>
            </div>
            <ul className="svc-list">
              {services.map((s, i) => (
                <li key={s.id} className="svc">
                  <details data-svc={s.id} open={i === 0}>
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

        {/* AI */}
        <section className="ai" aria-labelledby="ai-title">
          <div className="wrap grid">
            <h2 className="ai-title" id="ai-title">Transform your business with artificial intelligence.</h2>
            <div className="ai-body">
              <div className="ai-copy">
                <p>
                  Intelligent automation, AI chatbots, workflow optimisation, content generation, predictive analytics and
                  custom AI solutions tailored to how your business runs.
                </p>
                <a className="btn btn-marigold" href="https://ai.amirait.com/">Explore AI services</a>
              </div>
              <ul className="ai-list">
                <li>AI chatbots</li>
                <li>Machine learning</li>
                <li>Business automation</li>
                <li>Predictive analytics</li>
              </ul>
            </div>
          </div>
        </section>

        {/* PROCESS: four steps that rise */}
        <section className="process" id="process" aria-labelledby="process-title">
          <div className="wrap">
            <h2 className="section-title" id="process-title">How we work</h2>
            <p className="process-intro">Four steps from first idea to a finished project, each one a little higher than the last.</p>
            <div className="stairs" data-stairs>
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
              <a className="text-link" href={`${ORIGIN}/testimonials`}>Read and watch more testimonials</a>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="wrap grid">
            <div className="contact-aside">
              <h2 className="contact-title" id="contact-title">Tell us what you want to build.</h2>
              <dl className="details">
                <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
                <div>
                  <dt>Call</dt>
                  <dd>{contact.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}</dd>
                </div>
                <div><dt>Visit</dt><dd>{contact.address.map((l) => <span key={l}>{l}</span>)}</dd></div>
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
            <p className="footer-about">
              Amirait is a brand of Dev Rise Global Technologies Private Limited. We help businesses grow with web
              development, apps, marketing and design.
            </p>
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
          <p className="giant" aria-hidden="true" data-giant>amirait</p>
          <p className="copyright">© 2026 Dev Rise Global Technologies Private Limited</p>
        </div>
      </footer>

      <Interactions />
    </>
  );
}
