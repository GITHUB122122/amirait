import Image from 'next/image';
import Shell from '../components/Shell';
import { testimonials, testimonialTags, reels, company } from '../content';

export const metadata = {
  title: 'Testimonials',
  description: `What clients say about Amirait: rated ${company.rating.score} from ${company.rating.count} Google reviews, plus video reviews from clients.`,
  alternates: { canonical: '/testimonials' },
};

export default function Testimonials() {
  return (
    <Shell current="testimonials" className="ts-page">
      <section className="ts-head" aria-labelledby="ts-title">
        <div className="wrap grid">
          <h1 id="ts-title" className="page-title">What our clients say</h1>
          <p className="ts-rating">
            <span className="ts-score">{company.rating.score}</span>
            <span>
              average from {company.rating.count} reviews on Google.{' '}
              <a className="text-link" href={company.googleReviews} rel="noopener" target="_blank">Read them on Google</a>
            </span>
          </p>
        </div>
      </section>

      <section className="ts-wall" aria-label="Google reviews">
        <div className="wrap grid">
          <div className="ts-filter" role="group" aria-label="Filter reviews by what the client hired us for">
            {testimonialTags.map((t, i) => (
              <button key={t.id} type="button" aria-pressed={i === 0} data-filter={t.id}>{t.label}</button>
            ))}
            <p className="ts-count" aria-live="polite" data-filter-count>{testimonials.length} reviews shown</p>
          </div>
          <ul className="ts-list">
            {testimonials.map((t) => (
              <li key={t.name} className="ts-item" data-tags={t.tags.join(' ')}>
                <figure>
                  <blockquote><p>&ldquo;{t.quote}&rdquo;</p></blockquote>
                  <figcaption><span className="ts-name">{t.name}</span> Google review, {t.when}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ts-reels" aria-labelledby="reels-title">
        <div className="wrap grid">
          <h2 className="section-title" id="reels-title">Video reviews</h2>
          <p className="ts-reels-text">Clients talking about working with us, in their own words. Videos load only when you press play.</p>
          <ul className="reel-row ts-reel-row">
            {reels.map((r) => (
              <li key={r.name} className="reel">
                <a href={r.video} className="reel-btn" data-reel={r.video} aria-label={`Play video review from ${r.name}`}>
                  <Image src={r.thumb} width={480} height={680} alt="" sizes="(max-width: 600px) 60vw, 22vw" />
                  <span className="reel-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" /></svg></span>
                </a>
                <p className="reel-name">{r.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ts-cta" aria-label="Start a project">
        <div className="wrap grid">
          <p className="pj-cta-text">Become the next review on this page.</p>
          <a className="btn btn-ink" href="/contact">Start a project</a>
        </div>
      </section>
    </Shell>
  );
}
