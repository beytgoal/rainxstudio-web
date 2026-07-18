'use client';

import { Star } from 'lucide-react';

const WA_NUMBER = '6282154359473';

export default function Hero() {
  return (
    <section aria-label="Hero section" style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center',
      paddingTop: 100, paddingBottom: 80,
      position: 'relative',
    }}>
      <div className="container">
        <div style={{ maxWidth: 820 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'var(--accent-bg)',
            border: '1px solid rgba(124,58,237,0.2)',
            padding: '6px 18px', borderRadius: 100,
            fontSize: 12, color: 'var(--accent-light)',
            letterSpacing: '0.5px', marginBottom: 28,
          }}>
            <Star size={14} fill="currentColor" /> Founded 2025 · Growth & Scaling Agency
          </div>

          <h1 style={{
            fontSize: 'clamp(44px, 7.5vw, 78px)',
            fontWeight: 900, lineHeight: 1,
            letterSpacing: '-2.5px',
            marginBottom: 28, color: 'var(--text)', margin: 0,
          }}>
            Scale Your Business<br />
            <span style={{
              background: 'linear-gradient(135deg, #fff 15%, #7c3aed 45%, #a855f7 80%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              With AI & Digital.
            </span>
          </h1>

          <p style={{
            fontSize: 17, color: 'var(--text-muted)',
            maxWidth: 580, lineHeight: 1.8,
            marginBottom: 40,
          }}>
            Dari Bot WhatsApp UMKM hingga AI Agent Enterprise — kami bangun solusi digital 
            yang <strong style={{color: 'var(--text)'}}>naikkin omzet</strong> bisnis Anda. 
            Udah dipakai 50+ UMKM di Sumatera Barat.
          </p>

          <nav aria-label="Call to action">
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <a href="#products" className="btn-primary" aria-label="Lihat produk Rainxstudio">
                Lihat Produk →
              </a>
              <a
                href={`https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20konsultasi%20gratis`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                aria-label="Konsultasi gratis via WhatsApp"
              >
                Konsultasi Gratis via WA
              </a>
            </div>
          </nav>

          <div
            style={{
              display: 'flex', gap: 56, marginTop: 60,
              paddingTop: 40, borderTop: '1px solid var(--border)',
            }}
            role="list"
            aria-label="Statistik perusahaan"
          >
            {[
              { n: '50+', l: 'Klien Bisnis' },
              { n: '30+', l: 'Bot WA Production' },
              { n: '200K+', l: 'Omzet Terproses' },
              { n: '2+', l: 'Tahun Berjalan' },
            ].map(s => (
              <div
                key={s.l}
                role="listitem"
                style={{
                  display: 'flex', flexDirection: 'column', gap: 0,
                }}
              >
                <span style={{
                  fontSize: 32, fontWeight: 800, color: 'var(--accent-light)',
                  letterSpacing: '-1px',
                }}>
                  {s.n}
                </span>
                <span style={{
                  fontSize: 12, color: 'var(--text-dim)', marginTop: 4,
                  letterSpacing: '0.3px',
                }}>
                  {s.l}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}