import Image from 'next/image';
import Shell from '../components/Shell';
import { getWork } from '../../lib/site';

export const metadata = {
  title: 'Work',
  description: 'Campaign and brand artwork made by Amirait for restaurants, tour operators, adventure companies and yoga studios across India.',
  alternates: { canonical: '/work' },
};

// Every published print, laid out across the light table. x, y and w are percentages of the table.
const layout = [
  { x: 6, y: 14, w: 15, r: -4 },
  { x: 25, y: 6, w: 17, r: 2.5 },
  { x: 45, y: 18, w: 19, r: -1.5 },
  { x: 67, y: 8, w: 12, r: 3 },
  { x: 82, y: 22, w: 14, r: -2.5 },
  { x: 9, y: 58, w: 16, r: 2 },
  { x: 30, y: 54, w: 14, r: -3 },
  { x: 52, y: 60, w: 15, r: 1.5 },
];
const order = [0, 2, 4, 5, 6, 1, 3, 7];

export default async function Work() {
  const work = await getWork();
  const prints = work.flatMap((w) => [
    { ...w.img, project: w, main: true },
    ...w.more.map((m) => ({ ...m, project: w, main: false })),
  ]);
  // The arrangement holds eight prints. More prints repeat it further down a taller table.
  const sets = Math.max(1, Math.ceil(prints.length / layout.length));
  const placed = Array.from({ length: sets }, (_, set) =>
    order.map((pi, k) => ({ p: prints[set * layout.length + pi], pos: { ...layout[k], y: (layout[k].y + set * 100) / sets } }))
  ).flat().filter(({ p }) => p);

  return (
    <Shell current="work" className="wk-page">
      <section className="wk-head" aria-labelledby="wk-title">
        <div className="wrap grid">
          <h1 id="wk-title" className="page-title">Selected work</h1>
          <p className="wk-lede">
            Campaign and brand artwork from our portfolio, laid out on the light table. Drag to look around, or pick a
            client from the index below.
          </p>
          <button type="button" className="text-link wk-reset" data-table-reset>Back to the middle</button>
        </div>
      </section>

      <div className="table" data-table tabIndex={0} aria-label="Light table of project artwork. Scroll or drag to explore.">
        <ul className="table-surface" style={sets > 1 ? { '--sets': sets } : undefined}>
          {placed.map(({ p, pos }) => {
            return (
              <li key={`${p.project.slug} ${p.src}`} className="tp" style={{ '--x': `${pos.x}%`, '--y': `${pos.y}%`, '--w': `${pos.w}%`, '--r': `${pos.r}deg` }}>
                <a href={`/work/${p.project.slug}`} tabIndex={p.main ? 0 : -1} aria-hidden={p.main ? undefined : true}>
                  <span className="tp-sheet">
                    <Image src={p.src} width={p.w} height={p.h} alt={p.main ? p.alt : ''} sizes="(max-width: 900px) 40vw, 22vw" draggable={false} />
                  </span>
                  <span className="tp-label">{p.project.client}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <section className="wk-index deep" aria-labelledby="index-title">
        <div className="wrap grid">
          <h2 className="section-title" id="index-title">Index</h2>
          <ol className="wk-list">
            {work.map((w) => (
              <li key={w.slug}>
                <a href={`/work/${w.slug}`}>
                  <span className="wl-client">{w.client}</span>
                  <span className="wl-sector">{w.sector}</span>
                  <span className="wl-made">{w.made}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Shell>
  );
}
