import { formatDate } from '../../../lib/admin/modules';
import { sketches } from '../../components/Sketches';

/* A proof of the item in the site's own type and colours. Used live beside the editor and in the list's preview dialog. */
const Hold = ({ value, children }) => (value ? value : <span className="pv-hold">{children}</span>);
const isLink = (v) => /^https:\/\/\S+\.\S+/.test(v);

const proofs = {
  projects: (d) => (
    <article className="pv-project">
      {d.cover ? <img src={d.cover} alt={d.coverAlt} /> : <div className="pv-gap">Main artwork</div>}
      <h3><Hold value={d.client}>Client name</Hold></h3>
      <p className="pv-sub"><Hold value={d.sector}>Sector and place</Hold></p>
      <p><Hold value={d.made}>What we made</Hold></p>
      {d.gallery.length > 0 && <div className="pv-thumbs">{d.gallery.map((src) => <img key={src} src={src} alt="" />)}</div>}
      {d.logo && <img className="pv-logo" src={d.logo} alt={`${d.client} logo`} />}
    </article>
  ),
  'video-testimonials': (d) => (
    <article className="pv-video">
      {isLink(d.video)
        ? <video key={d.video} src={d.video} poster={d.thumb || undefined} controls preload="none" playsInline aria-label={`${d.name || 'Client'} video testimonial`} />
        : d.thumb ? <img src={d.thumb} alt="" /> : <div className="pv-gap">Video</div>}
      <h3><Hold value={d.name}>Client name</Hold></h3>
      {d.role && <p className="pv-sub">{d.role}</p>}
      {d.quote && <p>“{d.quote}”</p>}
    </article>
  ),
  reviews: (d) => (
    <figure className="pv-review">
      <blockquote><p>{d.quote ? `“${d.quote}”` : <span className="pv-hold">The review text</span>}</p></blockquote>
      {d.showHome && d.homeQuote && <p className="pv-sub">On the homepage: “{d.homeQuote}”</p>}
      <figcaption><strong><Hold value={d.name}>Reviewer name</Hold></strong><span><Hold value={d.when}>When it was left</Hold></span></figcaption>
    </figure>
  ),
  services: (d) => (
    <article className="pv-service">
      {sketches[d.sketch] && <svg viewBox="0 0 300 236" className="sketch-svg is-on pv-sketch" aria-hidden="true">{sketches[d.sketch]}</svg>}
      <p className="pv-sub"><Hold value={d.name}>Service name</Hold></p>
      <h3><Hold value={d.title}>Page heading</Hold></h3>
      <p><Hold value={d.intro}>Page introduction</Hold></p>
      {d.scope.some(Boolean) && <ul>{d.scope.filter(Boolean).map((s, i) => <li key={i}>{s}</li>)}</ul>}
      <h4>In lists</h4>
      <p><Hold value={d.summary}>Short summary</Hold></p>
    </article>
  ),
  media: (d) => (
    <figure className="pv-media">
      {d.src ? <img src={d.src} alt={d.alt} /> : <div className="pv-gap">No image yet</div>}
      <figcaption>
        <strong><Hold value={d.name}>File name</Hold></strong>
        {d.width && d.height ? <span>{d.width} by {d.height} pixels</span> : null}
        <span><Hold value={d.alt}>Description</Hold></span>
      </figcaption>
    </figure>
  ),
  enquiries: (d) => (
    <article className="pv-enquiry">
      <h3><Hold value={d.name}>Name</Hold></h3>
      <p className="pv-sub">
        {d.email ? <a href={`mailto:${d.email}`}>{d.email}</a> : <Hold>Email</Hold>}
        {d.phone && <><br /><a href={`tel:${d.phone.replace(/[^+\d]/g, '')}`}>{d.phone}</a></>}
      </p>
      <p className="pv-message"><Hold value={d.message}>Message</Hold></p>
      {d.services.length > 0 && <p>Interested in {d.services.join(', ')}</p>}
      {d.createdAt && <p className="pv-sub">Received {formatDate(d.createdAt)}</p>}
    </article>
  ),
};

export default function Preview({ moduleKey, data }) {
  return (
    <div className="pv">
      <i className="crop c1" /><i className="crop c2" /><i className="crop c3" /><i className="crop c4" />
      {proofs[moduleKey](data)}
    </div>
  );
}
