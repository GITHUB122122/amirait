/* Line sketches for each service. Strokes draw first, then shapes marked .f fill in. */
export const sketches = {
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

/* Inline SVG drawing for one service. `draw` makes the strokes draw in on load. */
export function Sketch({ id, className = '', draw = false }) {
  return (
    <svg viewBox="0 0 300 236" className={`sketch-svg is-on${draw ? ' is-draw' : ''} ${className}`} aria-hidden="true">
      {sketches[id]}
    </svg>
  );
}
