import Shell from '../components/Shell';
import { contact, social, company } from '../content';
import { getServices } from '../../lib/site';

export const metadata = {
  title: 'Contact',
  description: 'Contact Amirait in Dehradun for websites, apps, digital marketing, design and AI. Call, email or send us your project details.',
  alternates: { canonical: '/contact' },
};

const hours = Array.from({ length: 24 }, (_, h) => h);
const nz = contact.phones.find((p) => p.tel.startsWith('+64'));
const india = contact.phones.filter((p) => p !== nz);

export default async function Contact() {
  const services = await getServices();
  return (
    <Shell current="contact" className="ct-page">
      <section className="ct" aria-labelledby="ct-title">
        <div className="wrap grid">
          <div className="ct-intro">
            <h1 id="ct-title" className="page-title">Ready to get started?</h1>
            <p className="ct-lede">
              Whether you have a question, need a consultation or want to know more about our services, get in touch. We
              look forward to hearing from you.
            </p>
          </div>

          {/* Studio clock: 24 hour dial with opening hours marked */}
          <div className="dial-wrap">
            <div className="dial" data-dial aria-hidden="true">
              <svg viewBox="0 0 200 200">
                <circle className="dial-ring" cx="100" cy="100" r="88" />
                {hours.map((h) => {
                  const a = (h / 24) * Math.PI * 2 - Math.PI / 2;
                  const r1 = h % 6 === 0 ? 74 : 80;
                  return <line key={h} x1={100 + Math.cos(a) * r1} y1={100 + Math.sin(a) * r1} x2={100 + Math.cos(a) * 88} y2={100 + Math.sin(a) * 88} />;
                })}
                <circle className="dial-arc" cx="100" cy="100" r="94" pathLength="24" />
                {[0, 6, 12, 18].map((h) => {
                  const a = (h / 24) * Math.PI * 2 - Math.PI / 2;
                  return <text key={h} x={100 + Math.cos(a) * 60} y={104 + Math.sin(a) * 60} textAnchor="middle">{String(h).padStart(2, '0')}</text>;
                })}
              </svg>
              <span className="dial-hand"></span>
            </div>
            <p className="dial-read">
              <span className="dial-time" data-dial-time>{''}</span>
              <span>in Dehradun</span>
            </p>
            <p className="dial-status" data-dial-status>Open {contact.hours.toLowerCase()}, Dehradun time.</p>
          </div>

          <dl className="ct-list">
            <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
            <div><dt>Call</dt><dd>{india.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}</dd></div>
            {nz && (
              <div>
                <dt>New Zealand</dt>
                <dd><a href={`tel:${nz.tel}`}>{nz.label}</a><span className="ct-small">It is <span data-nz-time>{''}</span> in Auckland right now.</span></dd>
              </div>
            )}
            <div><dt>Hours</dt><dd>{contact.hours}</dd></div>
            <div>
              <dt>Studio</dt>
              <dd>
                {contact.address.map((l) => <span key={l}>{l}</span>)}
                <a className="text-link" href={company.maps} rel="noopener" target="_blank">Open in Google Maps</a>
              </dd>
            </div>
            <div><dt>Follow</dt><dd className="ct-social">{social.map((s) => <a key={s.label} href={s.href} rel="noopener" target="_blank">{s.label}</a>)}</dd></div>
          </dl>

          <form className="form ct-form" action="/api/contact" method="post" data-form noValidate>
            <h2 className="ct-form-title">Send us a message</h2>
            <input type="hidden" name="from" value="contact" />
            <div className="field">
              <label htmlFor="c-name">Your name</label>
              <input id="c-name" name="name" autoComplete="name" required maxLength={120} />
            </div>
            <div className="field">
              <label htmlFor="c-email">Email</label>
              <input id="c-email" name="email" type="email" autoComplete="email" required maxLength={200} />
            </div>
            <div className="field">
              <label htmlFor="c-phone">Phone <span className="opt">(optional)</span></label>
              <input id="c-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
            </div>
            <div className="field">
              <label htmlFor="c-service">Service</label>
              <select id="c-service" name="services" defaultValue="">
                <option value="">Not sure yet</option>
                {services.map((s) => <option key={s.id} value={s.name} data-id={s.id}>{s.name}</option>)}
                <option value="AI services" data-id="ai">AI services</option>
              </select>
            </div>
            <div className="field field-wide">
              <label htmlFor="c-msg">Message</label>
              <textarea id="c-msg" name="message" rows={6} required maxLength={4000}></textarea>
            </div>
            <input className="hp" type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="form-foot">
              <button className="btn btn-ink" type="submit">Send message</button>
              <p className="form-status" role="status" data-status></p>
            </div>
          </form>
        </div>
      </section>
    </Shell>
  );
}
