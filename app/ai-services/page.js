import Shell from '../components/Shell';
import { aiSite, contact } from '../content';

export const metadata = {
  title: 'AI services',
  description: 'Generative AI solutions from Amirait: custom AI chatbots, assistants, LLM integration, document AI and workflow automation, built for your business.',
  alternates: { canonical: '/ai-services' },
};

const answer = 'Yes. Your Saturday booking for two at 10am can move to Sunday at 9am. Shall I confirm it?'.split(' ');
const stored = ['To change a booking, call us during office hours.', 'Our opening hours are 9am to 6pm.', 'Bookings can be cancelled up to 24 hours ahead.'];
const phone = contact.phones[0];

export default function AiServices() {
  return (
    <Shell current="ai" className="ai-page">
      <section className="ax-hero" aria-labelledby="ax-title">
        <div className="wrap grid">
          <h1 id="ax-title" className="ax-title">Transform your business with generative AI</h1>
          <div className="ax-intro">
            <p>
              Intelligent AI solutions that automate workflows, improve customer experiences and open new business
              opportunities, engineered by the Amirait AI team.
            </p>
            <div className="actions">
              <a className="btn btn-marigold" href="/contact?service=ai">Book a free consultation</a>
              <a className="btn btn-ghost" href={`tel:${phone.tel}`}>Talk to our experts</a>
            </div>
          </div>
        </div>
      </section>

      {/* Retrieve versus create: an illustration of the difference, not a live model */}
      <section className="ax-what" aria-labelledby="what-title">
        <div className="wrap grid">
          <div className="what-copy">
            <h2 className="section-title" id="what-title">What is generative AI?</h2>
            <p>
              Models trained on large amounts of data that create new content instead of retrieving prewritten
              answers. Your business data goes in, a large language model reasons over it, and a new answer, decision
              or action comes out.
            </p>
          </div>
          <div className="gen" data-gen data-state="retrieve">
            <div className="gen-modes" role="group" aria-label="Compare two systems">
              <button type="button" aria-pressed="true" data-mode="retrieve">Traditional system</button>
              <button type="button" aria-pressed="false" data-mode="create">Generative AI</button>
            </div>
            <p className="gen-ask"><span>Customer</span>Can I move my Saturday booking to Sunday morning?</p>
            <div className="gen-out is-run" data-gen-out aria-live="polite">
              <div className="gen-retrieve">
                <p className="gen-label">Retrieves the closest stored answer</p>
                <ul>
                  {stored.map((s, i) => <li key={s} className={i === 0 ? 'is-pick' : ''}>{s}</li>)}
                </ul>
              </div>
              <div className="gen-create">
                <p className="gen-label">Reads the booking and the calendar, then writes a new answer</p>
                <p className="gen-ctx"><span>Booking: Saturday 10am, 2 guests</span><span>Calendar: Sunday 9am free</span></p>
                <p className="gen-text">
                  {answer.map((w, i) => <span key={i} style={{ '--i': i }}>{w} </span>)}
                </p>
              </div>
            </div>
            <p className="gen-note">An illustration of the idea, not a live AI.</p>
          </div>
        </div>
      </section>

      <section className="ax-services on-paper" aria-labelledby="axs-title">
        <div className="wrap grid">
          <h2 className="section-title" id="axs-title">Generative AI services built for business</h2>
          <div className="ax-groups">
            {aiSite.groups.map((g) => (
              <div key={g.name} className="ax-group">
                <h3>{g.name}</h3>
                <dl>
                  {g.items.map(([n, t]) => (
                    <div key={n}><dt>{n}</dt><dd>{t}</dd></div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ax-solutions on-paper" aria-labelledby="sol-title">
        <div className="wrap grid">
          <h2 className="ax-small-title" id="sol-title">AI solutions we build</h2>
          <ul className="sol-list">
            {aiSite.solutions.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </section>

      <section className="ax-process" aria-labelledby="axp-title">
        <div className="wrap grid">
          <div className="axp-head">
            <h2 className="section-title" id="axp-title">How we build AI</h2>
            <p>Nine stages, from the first conversation to looking after the system once it is live.</p>
          </div>
          <ol className="trace" data-trace>
            {aiSite.process.map(([n, t], i) => (
              <li key={n} data-trace-item>
                <span className="trace-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{n}</h3>
                <p>{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ax-why on-paper" aria-labelledby="why-title">
        <div className="wrap grid">
          <h2 className="ax-small-title" id="why-title">Why businesses choose Amirait for AI</h2>
          <ul className="why-list">
            {aiSite.why.map((w) => <li key={w}>{w}</li>)}
          </ul>
          <h2 className="ax-small-title" id="stack-title">Technology we work with</h2>
          <ul className="stack-list" aria-labelledby="stack-title">
            {aiSite.stack.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </section>

      <section className="ax-faq on-paper" aria-labelledby="faq-title">
        <div className="wrap grid">
          <h2 className="section-title" id="faq-title">Questions</h2>
          <div className="faq">
            {aiSite.faq.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}<span className="svc-toggle" aria-hidden="true"></span></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="ax-cta" aria-labelledby="axc-title">
        <div className="wrap grid">
          <h2 className="ax-title" id="axc-title">Let’s build your AI solution</h2>
          <div className="ax-intro">
            <p>Tell us about your business and we will show you where generative AI can save time, cut costs and grow revenue.</p>
            <div className="actions">
              <a className="btn btn-marigold" href="/contact?service=ai">Book a free consultation</a>
              <a className="text-link on-ink" href={aiSite.url} rel="noopener">Visit ai.amirait.com</a>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
