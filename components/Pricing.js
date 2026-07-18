'use client';

import { MessageSquare, Check } from 'lucide-react';

const WA_NUMBER = '6282154359473';

const plans = [
  {
    name: 'Basic',
    price: '200K',
    period: 'sekali',
    sub: 'Mulai digitalisasi',
    featured: false,
    waMsg: `https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20order%20paket%20Basic%20(Bot%20WA%20-%20keyword%20based)%20sebesar%20200K`,
    features: ['Bot WhatsApp/Telegram', 'Katalog digital', 'Auto-reply keyword', '1 UMKM', 'Zero AI cost'],
  },
  {
    name: 'Pro',
    price: '500K',
    period: 'sekali',
    sub: 'Scale up bisnis',
    featured: true,
    waMsg: `https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20order%20paket%20Pro%20(Bot%20WA%20%2B%20AI%20limited)%20sebesar%20500K`,
    features: ['Semua Basic + AI reply', 'Struk digital otomatis', 'Laporan penjualan', '1 UMKM', 'Omzet tracking real-time'],
  },
  {
    name: 'Premium',
    price: '800K',
    period: ' + 100K/bln',
    sub: 'Enterprise growth',
    featured: false,
    waMsg: `https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20order%20paket%20Premium%20(Bot%20WA%20%2B%20AI%20unlimited)%20sebesar%20800K`,
    features: ['AI unlimited 24/7', 'Laporan keuangan omzet', 'AI konsultan bisnis', 'Multi-platform', 'Support prioritas 24/7'],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" style={{ background: 'var(--bg-section-alt)' }}>
      <div className="container">
        <p className="section-label">Harga</p>
        <h2 id="pricing-title" className="section-title">Pilihan Paket</h2>
        <p className="section-desc">
          Harga transparan tanpa biaya tersembunyi. Semua paket include setup & pelatihan. 
          Mulai dari yang paling sederhana sampai enterprise.
        </p>

        <div
          role="list"
          aria-label="Paket harga"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 24, marginTop: 48,
          }}
        >
          {plans.map((p, i) => (
            <article
              key={i}
              role="listitem"
              className="card"
              aria-label={`Paket ${p.name}`}
              style={{
                padding: '40px 32px',
                position: 'relative',
                borderColor: p.featured ? 'rgba(124,58,237,0.3)' : undefined,
                background: p.featured ? 'var(--accent-bg)' : undefined,
                transform: p.featured ? 'scale(1.02)' : 'none',
              }}
            >
              {p.featured && (
                <div aria-label="Paket paling populer" style={{
                  position: 'absolute', top: -1, left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
                  color: '#fff', fontSize: 10, fontWeight: 700,
                  letterSpacing: 1, padding: '4px 18px',
                  borderRadius: '0 0 8px 8px',
                }}>
                  BEST SELLER
                </div>
              )}

              <h3 style={{ fontSize: 19, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>
                {p.name}
              </h3>

              <div style={{ marginBottom: 20 }}>
                <span style={{
                  fontSize: 38, fontWeight: 800,
                  background: 'var(--accent-grad)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                  {p.price}
                </span>
                <span style={{ fontSize: 14, color: 'var(--text-muted)', marginLeft: 4 }}>
                  {p.period}
                </span>
              </div>

              <p style={{
                fontSize: 13, color: 'var(--text-muted)',
                marginBottom: 24, paddingBottom: 24,
                borderBottom: '1px solid var(--border)',
              }}>
                {p.sub}
              </p>

              <div
                role="list"
                aria-label={`Fitur paket ${p.name}`}
                style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}
              >
                {p.features.map((f, fi) => (
                  <div key={fi} role="listitem" style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    fontSize: 13, color: 'var(--text-muted)',
                  }}>
                    <span style={{ color: '#22c55e', fontWeight: 700, fontSize: 14 }}>
                      <Check size={14} strokeWidth={3} />
                    </span>
                    {f}
                  </div>
                ))}
              </div>

              <a
                href={p.waMsg}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-${p.featured ? 'primary' : 'secondary'}`}
                style={{ width: '100%', justifyContent: 'center' }}
                aria-label={`Pesan paket ${p.name}`}
              >
                <MessageSquare size={16} />
                Pesan via WhatsApp
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}