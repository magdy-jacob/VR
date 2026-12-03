/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'MetaLeaf — Prism VR Spatial Computing';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const imagePath = join(process.cwd(), 'public', 'sequences', 'man', 'ezgif-frame-030.jpg');
  const imageBuffer = await readFile(imagePath);
  const imageBase64 = `data:image/jpeg;base64,${imageBuffer.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          backgroundColor: '#070302',
          color: '#faf4ee',
          overflow: 'hidden',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Background Hero Image positioned on the right */}
        <img
          src={imageBase64}
          alt=""
          style={{
            position: 'absolute',
            right: -60,
            top: 0,
            width: 960,
            height: 630,
            objectFit: 'cover',
          }}
        />

        {/* Smooth Obsidian Gradient Fade from Left */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, #070302 0%, #070302 36%, rgba(7,3,2,0.82) 56%, rgba(7,3,2,0.18) 100%)',
          }}
        />

        {/* Left Content Column */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '56px 64px',
            width: '68%',
            height: '100%',
          }}
        >
          {/* Brand Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                border: '3px solid #ff7a26',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#120805',
              }}
            >
              <div
                style={{
                  width: 16,
                  height: 6,
                  borderRadius: 3,
                  background: '#fff1e0',
                }}
              />
            </div>
            <span
              style={{
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: '0.02em',
                color: '#faf4ee',
              }}
            >
              MetaLeaf
            </span>
            <span
              style={{
                fontSize: 15,
                color: '#ffb36b',
                marginLeft: 8,
                letterSpacing: '0.14em',
              }}
            >
              PRISM VR
            </span>
          </div>

          {/* Headline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                fontSize: 74,
                fontWeight: 700,
                lineHeight: 0.94,
                letterSpacing: '-0.03em',
              }}
            >
              <span style={{ color: '#faf4ee' }}>FUTURE</span>
              <span style={{ color: '#ff9c42' }}>VISION</span>
            </div>
            <p
              style={{
                fontSize: 22,
                lineHeight: 1.4,
                color: '#d6bfb3',
                maxWidth: 520,
                margin: 0,
              }}
            >
              Dual 4K micro-OLED spatial computing engineered in obsidian carbon and molten amber.
            </p>
          </div>

          {/* Bottom Spec Pills */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '10px 22px',
                borderRadius: 999,
                background: 'linear-gradient(90deg, #ff7a26 0%, #ffb36b 100%)',
                color: '#070302',
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              From $600
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 20px',
                borderRadius: 999,
                border: '1px solid rgba(255, 122, 38, 0.45)',
                background: 'rgba(18, 8, 5, 0.85)',
                color: '#faf4ee',
                fontSize: 17,
                fontWeight: 600,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#ff7a26">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span>4.9 · 750+ Reviews</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
