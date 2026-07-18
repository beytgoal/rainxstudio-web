// https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image
// This generates dynamic OG images for the site.
// For a static approach, create /public/og.png manually.
// This file enables auto-generation.

import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Rainxstudio — Bangun Masa Depan Digitalmu';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0a0a0f',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 80,
          position: 'relative',
        }}
      >
        {/* Grid background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(124,58,237,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.06) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* Gradient glow */}
        <div
          style={{
            position: 'absolute',
            top: -100,
            left: '20%',
            width: 600,
            height: 600,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(124,58,237,0.15), transparent 70%)',
          }}
        />

        {/* Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* Logo */}
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              letterSpacing: -2,
              color: '#fff',
              marginBottom: 16,
            }}
          >
            Rainx
            <span style={{ color: '#7c3aed' }}>studio</span>
          </div>

          {/* Tagline */}
          <div
            style={{
              fontSize: 32,
              fontWeight: 700,
              color: '#a78bfa',
              letterSpacing: 1,
              marginBottom: 24,
            }}
          >
            BANGUN MASA DEPAN DIGITALMU
          </div>

          {/* Divider */}
          <div
            style={{
              width: 80,
              height: 3,
              background: 'linear-gradient(90deg, #7c3aed, #a855f7)',
              borderRadius: 2,
              marginBottom: 24,
            }}
          />

          {/* Products */}
          <div
            style={{
              fontSize: 18,
              color: '#999',
              letterSpacing: 0.5,
              textAlign: 'center',
              lineHeight: 1.8,
            }}
          >
            AI Agent · Bot WhatsApp · Website Full-Stack
            <br />
            Aplikasi Android · AI Consulting · Automasi
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
