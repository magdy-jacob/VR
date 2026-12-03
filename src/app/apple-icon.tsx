import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#070302',
          borderRadius: 40,
        }}
      >
        <div
          style={{
            width: 128,
            height: 128,
            borderRadius: 32,
            border: '8px solid #ff7a26',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 36px rgba(255, 122, 38, 0.45)',
            background: 'radial-gradient(circle, rgba(255,122,38,0.22) 0%, #070302 75%)',
          }}
        >
          <div
            style={{
              width: 78,
              height: 26,
              borderRadius: 13,
              background: 'linear-gradient(90deg, #ff7a26 0%, #fff1e0 50%, #ff7a26 100%)',
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
