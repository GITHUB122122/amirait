import { ImageResponse } from 'next/og';

export const alt = 'Amirait. Designed with care, built to perform.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          padding: 72, background: '#EEF0F4', color: '#101C3F',
          backgroundImage:
            'linear-gradient(rgba(47,79,216,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(47,79,216,0.10) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -2 }}>amirait</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 112, fontWeight: 800, lineHeight: 0.92, letterSpacing: -5 }}>
          <span>Designed with care,</span>
          <span style={{ display: 'flex' }}>
            built to <span style={{ marginLeft: 28, borderBottom: '14px solid #F4B23E' }}>perform.</span>
          </span>
        </div>
        <div style={{ fontSize: 28, color: '#2F4FD8' }}>Website design, development and digital marketing. Dehradun, India.</div>
      </div>
    ),
    size
  );
}
