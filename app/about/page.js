import Image from 'next/image';
import Shell from '../components/Shell';
import { moreCapabilities, brands } from '../content';
import { getReviews, getServices } from '../../lib/site';

export const metadata = {
  title: 'About us',
  description: 'Amirait goes beyond standard IT services to build tailored solutions for growing businesses: websites, apps, marketing and design from one team in Dehradun.',
  alternates: { canonical: '/about' },
};

const COUNT = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

export default async function About() {
  const [services, reviews] = await Promise.all([getServices(), getReviews()]);
  const schedule = [
    ...services.map((s, i) => ({ code: `S ${String(i + 1).padStart(2, '0')}`, name: s.name, text: s.text, href: s.href })),
    ...moreCapabilities.map((name) => ({ code: 'On request', name })),
  ];
  const quote = reviews.find((r) => r.name === 'Artistic World Of Leather') || reviews[0];

  return (
    <Shell current="about" className="about-page">
      {/* Hero: a drawing revision. "services" is struck out and replaced on load. */}
      <section className="ab-hero" aria-labelledby="ab-title">
        <div className="wrap grid">
          <h1 id="ab-title" className="sr-only">We deliver solutions, not just services.</h1>
          <p className="ab-head" aria-hidden="true">
            <span className="ab-line">We deliver</span>
            <span className="ab-line ab-rev">
              <span className="ab-old">services</span>
              <span className="ab-new">solutions,</span>
              <span className="ab-strike"></span>
              <span className="ab-tri"><svg viewBox="0 0 40 36"><path d="M20 3l17 30H3z" /></svg><b>A</b></span>
            </span>
            <span className="ab-line ab-tail">not just services.</span>
          </p>
          <div className="ab-intro">
            <p className="ab-lede">
              At Amirait we go beyond standard IT services to build tailored solutions that line up with your business
              goals and help it grow.
            </p>
            <p className="ab-note">
              Revision A. Since we started, that has meant 200+ finished projects for 150+ clients, delivered by a team of
              12+ specialists in design, development and marketing.
            </p>
          </div>
        </div>
      </section>

      {/* Two statements joined by a dimension line that draws as you scroll */}
      <section className="ab-elev deep" aria-label="What we stand for" data-scrub data-start="0.9" data-end="0.35">
        <div className="wrap grid">
          <div className="ab-block ab-block-a">
            <h2>Empowering businesses with digital excellence</h2>
            <p>Our team crafts digital strategies and builds what they call for, from a first website to a full mobile app.</p>
          </div>
          <span className="ab-dim" aria-hidden="true"><i></i></span>
          <div className="ab-block ab-block-b">
            <h2>Your partner in digital transformation</h2>
            <p>We help businesses evolve online through website design, development and digital marketing, and we stay with them after launch.</p>
          </div>
        </div>
      </section>

      {/* Capability schedule, set like a drawing index */}
      <section className="ab-sched" aria-labelledby="sched-title">
        <div className="wrap grid">
          <div className="sched-head">
            <h2 className="section-title" id="sched-title">What we take on</h2>
            <p>Everything we take on, under one roof. The first {COUNT[services.length] || services.length} each have their own sheet.</p>
          </div>
          <table className="sched">
            <thead>
              <tr><th scope="col">Sheet</th><th scope="col">Capability</th><th scope="col">Scope</th></tr>
            </thead>
            <tbody>
              {schedule.map((r) => (
                <tr key={r.name} className={r.href ? 'has-link' : ''}>
                  <td className="sched-code">{r.code}</td>
                  <th scope="row">{r.href ? <a href={r.href}>{r.name}</a> : r.name}</th>
                  <td>{r.text || 'Ask us about it when you get in touch.'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Brands, pressed like approval stamps */}
      <section className="ab-stamps" aria-labelledby="stamps-title">
        <div className="wrap grid">
          <h2 className="section-title" id="stamps-title">Brands that trust us</h2>
          <p className="stamps-text">A few of the brands that trust us with their websites, campaigns and artwork.</p>
          <ul className="stamp-row">
            {brands.map((b, i) => (
              <li key={b.name} className="stamp" style={{ '--r': `${[-6, 4, -3, 7, -5, 3][i]}deg` }}>
                <Image src={b.src} width={b.w} height={b.h} alt={b.name} sizes="140px" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ab-close" aria-label="Get in touch">
        <div className="wrap grid">
          {quote && <figure className="ab-quote">
            <blockquote><p>&ldquo;{quote.quote}&rdquo;</p></blockquote>
            <figcaption>{quote.name}, Google review</figcaption>
          </figure>}
          <div className="ab-cta">
            <a className="btn btn-ink" href="/contact">Start a project</a>
            <a className="text-link" href="/work">See our work</a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
