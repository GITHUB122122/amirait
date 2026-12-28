'use client';

import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';

const Play = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg>;

/*
  Featured client video with a rail of thumbnails. Used on the homepage and Testimonials.
  `items` uses the same fields as the admin's Video testimonials module:
  { id?, name, video, thumb, role?, quote? }, so either source can feed it.
  Nothing plays or downloads until a visitor presses play; switching stops and drops the last video.
  Stills are plain <img> because admin images may come from any https host.
*/
export default function VideoStories({ items }) {
  const [now, setNow] = useState(0);
  const [last, setLast] = useState(null); // stays underneath while the new still fades in
  const [state, setState] = useState('still'); // still, playing, failed
  const [wide, setWide] = useState(false);
  const video = useRef(null);
  const rail = useRef(null);

  if (!items?.length) return null;
  const story = items[now];

  function stop() {
    const v = video.current;
    if (!v) return;
    v.pause();
    v.removeAttribute('src');
    v.load(); // cancels whatever is still downloading
  }

  function select(i, el) {
    const r = rail.current;
    r.scrollTo({ left: el.offsetLeft - (r.clientWidth - el.offsetWidth) / 2, top: el.offsetTop - (r.clientHeight - el.offsetHeight) / 2 });
    if (i === now) return;
    stop();
    setLast(now);
    setNow(i);
    setState('still');
    setWide(false);
  }

  function play() {
    // The video must exist inside the click itself, or iOS refuses to start it with sound.
    flushSync(() => setState('playing'));
    video.current.focus();
    video.current.play().catch(() => {}); // the visible controls remain if the browser declines
  }

  return (
    <div className="story">
      <div className="story-stage">
        <i className="crop c1" /><i className="crop c2" /><i className="crop c3" /><i className="crop c4" />
        <div className="story-frame">
          {last !== null && <img src={items[last].thumb} alt="" />}
          <img key={now} className="story-still" src={story.thumb} alt="" loading="lazy" />
          {state === 'playing' && (
            <video
              key={story.video}
              ref={video}
              src={story.video}
              poster={story.thumb}
              controls
              playsInline
              preload="none"
              className={wide ? 'is-wide' : undefined}
              aria-label={`Video review from ${story.name}`}
              onLoadedMetadata={(e) => setWide(e.currentTarget.videoWidth > e.currentTarget.videoHeight)}
              onError={(e) => e.currentTarget.getAttribute('src') && setState('failed')}
            />
          )}
          {state === 'still' && (
            <button type="button" className="story-play" onClick={play}>
              <span><Play /> Play video<span className="sr-only"> from {story.name}</span></span>
            </button>
          )}
          {state === 'failed' && (
            <p className="story-error" role="alert">
              This video could not be loaded. <a href={story.video} target="_blank" rel="noopener">Open it in a new tab</a>
            </p>
          )}
        </div>
      </div>

      {items.length > 1 && (
        <div className="story-rail">
          <ul ref={rail} aria-label="Choose a client video">
            {items.map((s, i) => (
              <li key={s.id ?? s.video}>
                <button type="button" aria-pressed={i === now} aria-label={`Show ${s.name}`} onClick={(e) => select(i, e.currentTarget)}>
                  <span className="story-thumb"><img src={s.thumb} alt="" loading="lazy" /><Play /></span>
                  <span className="story-cap">{s.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="story-info" aria-live="polite">
        <div key={now}>
          <p className="story-name">{story.name}</p>
          {story.role && <p className="story-role">{story.role}</p>}
          {story.quote && (
            <figure>
              <blockquote><p>&ldquo;{story.quote}&rdquo;</p></blockquote>
              <figcaption>From their Google review</figcaption>
            </figure>
          )}
        </div>
      </div>
    </div>
  );
}
