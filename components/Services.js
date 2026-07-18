'use client';

import { Bot, Brain, Globe, Smartphone, Crosshair, Zap } from 'lucide-react';

const WA_NUMBER = '6282154359473';

const iconMap = [Bot, Brain, Globe, Smartphone, Crosshair, Zap];

const services = [
  {
    title: 'WhatsApp Bot UMKM',
    desc: 'Bot order otomatis, katalog digital, AI auto-reply, laporan omzet, struk pembayaran. Udah dipakai 30+ UMKM Sumbar. Naik omzet 40% rata-rata 3 bulan.',
    waMsg: `https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20order%20Bot%20WhatsApp%20UMKM`,
  },
  {
    title: 'AI Agent & Chatbot',
    desc: 'AI Agent custom buat CS 24/7, lead generation, database integration. Bisa dipasang di WhatsApp, Telegram, website. Skalabel dari 1jt request/bln sampai unlimited.',
    waMsg: `https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20konsultasi%20tentang%20AI%20Agent`,
  },
  {
    title: 'Website Landing Page & Web App',
    desc: 'Landing page konversi tinggi atau full-stack web app dengan dashboard, database, payment gateway. Next.js, Express, PostgreSQL. Siap scale ke ribuan user.',
    waMsg: `https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20buat%20website`,
  },
  {
    title: 'Aplikasi Android Full-Stack',
    desc: 'Android native + Firebase Auth + REST API + payment gateway. Push notification, admin panel, integrasi WhatsApp. Siap publish ke Play Store.',
    waMsg: `https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20buat%20Aplikasi%20Android`,
  },
  {
    title: 'AI Consulting & Strategy',
    desc: 'Bantu bisnis Anda terapkan AI: strategi, pemilihan model, infrastruktur server, integrasi sistem existing, training tim. Dari konsep ke produksi.',
    waMsg: `https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20konsultasi%20AI`,
  },
  {
    title: 'Automasi Bisnis & Growth',
    desc: 'Otomasi workflow: WA+Email+CRM+Payment+Google Sheets. Kurangi manual 80%. Tracking leads, invoice auto, notifikasi, laporan real-time.',
    waMsg: `https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20automasi%20bisnis`,
  },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" style={{ background: 'var(--bg-section-alt)' }}>
      <div className="container">
        <p className="section-label">Layanan</p>
        <h2 id="services-title" className="section-title">Apa yang Kami Buat</h2>
        <p className="section-desc">
          Solusi digital dari konsep hingga deployment — dikerjakan tim yang paham 
          teknologi dan kebutuhan bisnis Indonesia.
        </p>

        <div
          role="list"
          aria-label="Daftar layanan"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 20, marginTop: 48,
          }}
        >
          {services.map((s, i) => {
            const Icon = iconMap[i];
            return (
              <article key={i} role="listitem" className="card" style={{ padding: 32 }}>
                <div aria-hidden="true" style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: 'var(--accent-bg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 16, color: 'var(--accent-light)',
                }}>
                  <Icon size={24} />
                </div>
                <h3 style={{
                  fontSize: 17, fontWeight: 700, color: 'var(--text)',
                  marginBottom: 10,
                }}>
                  {s.title}
                </h3>
                <p style={{
                  fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.7,
                  marginBottom: 20,
                }}>
                  {s.desc}
                </p>
                <a
                  href={s.waMsg}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{ fontSize: 12.5, padding: '10px 20px' }}
                  aria-label={`Konsultasi ${s.title} via WhatsApp`}
                >
                  Konsultasi via WA →
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}