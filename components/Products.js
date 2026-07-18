'use client';

import { Bot, Brain, Globe, Smartphone, Crosshair, Zap, MessageSquare } from 'lucide-react';

const WA_NUMBER = '6282154359473';

const tagIcons = [Bot, Brain, Globe, Smartphone, Crosshair, Zap];

const products = [
  {
    tag: 'BOT WA',
    tagClass: 'tag tag-purple',
    title: 'BotKu — WhatsApp Business Bot',
    desc: 'Bot WhatsApp siap pakai buat UMKM. Order otomatis, katalog digital, AI auto-reply 24/7, struk pembayaran, laporan omzet real-time. Support bahasa Indonesia & Minang.',
    features: ['Order via WhatsApp', 'AI Auto-Reply 24/7', 'Katalog Digital', 'Laporan Omzet', 'Multi-Admin'],
    waMsg: `https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20order%20BotKu%20(Bot%20WhatsApp%20UMKM)`,
  },
  {
    tag: 'AI AGENT',
    tagClass: 'tag tag-cyan',
    title: 'AI Agent Custom',
    desc: 'AI Agent yang bisa mikir, jawab, dan bertindak buat bisnis Anda. Integrasi database, API, WhatsApp, Telegram, website. Bisa training pake data Anda sendiri.',
    features: ['LLM Integration', 'Knowledge Base', 'Multi-Platform', 'RAG Pipeline', 'Custom Training'],
    waMsg: `https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20buat%20AI%20Agent%20custom`,
  },
  {
    tag: 'WEBSITE',
    tagClass: 'tag tag-blue',
    title: 'Website Landing Page & Full-Stack',
    desc: 'Landing page konversi tinggi atau web app full-stack. SEO, responsive, dark/light mode, admin dashboard, payment gateway. Siap deploy Vercel atau server sendiri.',
    features: ['Responsive Design', 'SEO Optimized', 'Dark/Light Mode', 'Admin Dashboard', 'Deploy Ready'],
    waMsg: `https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20buat%20website`,
  },
  {
    tag: 'ANDROID',
    tagClass: 'tag tag-orange',
    title: 'Aplikasi Android Full-Stack',
    desc: 'Aplikasi Android native + backend lengkap. Firebase Auth, REST API, push notification, payment gateway, kamera, lokasi, admin panel. Siap Play Store.',
    features: ['Android Native', 'Firebase Auth', 'REST API', 'Payment Gateway', 'Play Store Ready'],
    waMsg: `https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20buat%20Aplikasi%20Android`,
  },
  {
    tag: 'CONSULTING',
    tagClass: 'tag tag-green',
    title: 'AI & Digital Consulting',
    desc: 'Bimbingan strategis transformasi digital & AI. Pemilihan model, infrastruktur, integrasi, training tim. Pendampingan penuh dari konsep ke produksi. Cocok buat skala bisnis.',
    features: ['Strategi AI', 'Infrastruktur LLM', 'Integrasi Sistem', 'Training Tim', 'Roadmap Digital'],
    waMsg: `https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20konsultasi%20AI`,
  },
  {
    tag: 'AUTOMATION',
    tagClass: 'tag tag-pink',
    title: 'Automasi Bisnis & Growth',
    desc: 'Kurangi manual 80%. Integrasi WA-Email-CRM-Google Sheets-Payment. Lead tracking otomatis, invoice auto, notifikasi real-time, dashboard monitoring.',
    features: ['Workflow Auto', 'WA + Email + API', 'CRM Integration', 'Invoice Auto', 'Dashboard Real-time'],
    waMsg: `https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20automasi%20bisnis`,
  },
];

export default function Products() {
  return (
    <section id="products" aria-labelledby="products-title">
      <div className="container">
        <p className="section-label">Produk</p>
        <h2 id="products-title" className="section-title">Yang Kami Jual</h2>
        <p className="section-desc">
          Produk siap pakai & solusi custom — dibangun dengan teknologi terkini 
          buat bisnis Indonesia yang mau scale up.
        </p>

        <div
          role="list"
          aria-label="Daftar produk"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 20, marginTop: 48,
          }}
        >
          {products.map((p, i) => {
            const TagIcon = tagIcons[i];
            return (
              <article key={i} role="listitem" className="card" style={{ padding: 32 }}>
                <span className={`${p.tagClass} tag`}>{p.tag}</span>
                <h3 style={{
                  fontSize: 17, fontWeight: 700, color: 'var(--text)',
                  marginBottom: 10,
                }}>
                  {p.title}
                </h3>
                <p style={{
                  fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.7,
                  marginBottom: 20,
                }}>
                  {p.desc}
                </p>

                <div
                  role="list"
                  aria-label={`Fitur ${p.title}`}
                  style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}
                >
                  {p.features.map((f, fi) => (
                    <span key={fi} role="listitem" style={{
                      fontSize: 11, fontWeight: 600, padding: '4px 12px',
                      borderRadius: 100, background: 'var(--tag-bg)', color: 'var(--tag-text)',
                    }}>
                      ✓ {f}
                    </span>
                  ))}
                </div>

                <a
                  href={p.waMsg}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ fontSize: 13, padding: '12px 24px', display: 'inline-flex', alignItems: 'center', gap: 8 }}
                  aria-label={`Pesan ${p.title} via WhatsApp`}
                >
                  <MessageSquare size={16} />
                  Pesan via WhatsApp
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}