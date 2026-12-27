import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

export const alt = `${site.name} – Gents tailor & doorstep tailoring in HSR Layout, Bengaluru`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Shared social preview image (WhatsApp, Facebook, X, LinkedIn link previews).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0f3b2e',
          color: '#faf5ea',
          padding: '70px 80px',
          fontFamily: 'serif',
        }}
      >
        <div style={{ display: 'flex', height: 18, width: '100%', background: '#e3a477' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 26, letterSpacing: 6, color: '#e3a477', textTransform: 'uppercase' }}>
            Gents tailor · HSR Layout, Bengaluru
          </div>
          <div style={{ fontSize: 84, lineHeight: 1.05, fontWeight: 700 }}>The tailor who comes to your door.</div>
          <div style={{ fontSize: 32, color: 'rgba(248,244,236,0.75)' }}>
            {`${site.yearsExperience}+ years of stitching · Doorstep measurement & delivery`}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 30 }}>
          <span style={{ fontWeight: 700 }}>{site.name}</span>
          <span style={{ color: '#e3a477' }}>{site.phone.display}</span>
        </div>
      </div>
    ),
    size,
  );
}
