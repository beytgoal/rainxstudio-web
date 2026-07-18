'use client';

import { Bot, Brain, Smartphone, Globe, MessageSquare } from 'lucide-react';

const projects = [
  {
    icon: Bot,
    title: 'BotKu — WhatsApp UMKM Bot',
    desc: 'Bot WhatsApp production buat UMKM Indonesia. Auto-reply AI, order management, katalog digital, laporan omzet. Dipakai 30+ UMKM di Sumatera Barat — rata-rata omzet naik 40% dalam 3 bulan.',
    tags: ['Node.js', 'whatsapp-web.js', 'AI', 'WhatsApp', 'SQLite'],
  },
  {
    icon: Brain,
    title: 'AI Agent Hermes Node',
    desc: 'Private AI server dengan Hermes Agent + 9router di Oracle Cloud ARM. Full LLM API endpoint, multi-profile, skills & memory persistent. Siap scale.',
    tags: ['Docker', 'Oracle', 'LLM', 'ARM', 'Express'],
  },
  {
    icon: Smartphone,
    title: 'WhatsApp OTP System',
    desc: 'Sistem OTP via WhatsApp buat autentikasi aplikasi. Firebase Custom Token, REST API, SQLite, auto-expiry, integrasi Android & Web.',
    tags: ['Node.js', 'Firebase', 'Auth', 'API', 'SQLite'],
  },
  {
    icon: Globe,
    title: 'Rainxstudio Website',
    desc: 'Company profile + growth platform. Dark/light theme, grid animation, produk & pricing. Next.js + Express.js, responsive. Deployed on Vercel.',
    tags: ['Next.js', 'Express', 'CSS', 'Responsive', 'Vercel'],
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-title" style={{ background: 'var(--bg-section-alt)' }}>
      <div className="container">
        <p className="section-label">Portfolio</p>
        <h2 id="portfolio-title" className="section-title">Proyek Terbaru</h2>
        <p className="section-desc">
          Beberapa proyek yang udah kami ship ke produksi — dari UMKM sampai enterprise.
        </p>

        <div
          role="list"
          aria-label="Portfolio proyek"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20, marginTop: 48,
          }}
        >
          {projects.map((p, i) => {
            const Icon = p.icon;
            return (
              <article key={i} role="listitem" className="card">
                <div aria-hidden="true" style={{
                  height: 180,
                  background: 'linear-gradient(135deg, var(--accent-bg), transparent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderBottom: '1px solid var(--border)',
                  color: 'var(--accent-light)',
                }}>
                  <Icon size={52} strokeWidth={1.5} />
                </div>
                <div style={{ padding: 24 }}>
                  <h3 style={{
                    fontSize: 15.5, fontWeight: 700,
                    color: 'var(--text)', margin: '0 0 8px',
                  }}>
                    {p.title}
                  </h3>
                  <p style={{
                    fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.65,
                    marginBottom: 14,
                  }}>
                    {p.desc}
                  </p>
                  <div
                    role="list"
                    aria-label={`Teknologi ${p.title}`}
                    style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}
                  >
                    {p.tags.map((t, ti) => (
                      <span key={ti} role="listitem" style={{
                        fontSize: 10, fontWeight: 600, padding: '4px 10px',
                        borderRadius: 100, background: 'var(--tag-bg)', color: 'var(--tag-text)',
                        textTransform: 'uppercase', letterSpacing: '0.5px',
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}