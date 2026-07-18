'use client';

import { useState } from 'react';
import { MessageSquare, Send } from 'lucide-react';

const WA_NUMBER = '6282154359473';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', product: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', product: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const products = [
    'Bot WhatsApp',
    'AI Agent',
    'Website',
    'Aplikasi Android',
    'AI Consulting',
    'Automasi',
    'Lainnya',
  ];

  return (
    <section id="contact" style={{
      textAlign: 'center', padding: '110px 0',
      background: 'var(--bg-section-alt)',
    }}>
      <div className="container">
        <p className="section-label">Kontak</p>
        <h2 className="section-title">Mulai Proyek Anda</h2>
        <p className="section-desc" style={{ margin: '0 auto 48px' }}>
          Langsung chat WA untuk respon cepat, atau isi form di bawah.
        </p>

        <a
          href={`https://wa.me/${WA_NUMBER}?text=Halo%20Rainxstudio%2C%20saya%20mau%20mulai%20proyek`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat via WhatsApp"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: 'linear-gradient(135deg, #25D366, #128C7E)',
            color: '#fff', padding: '16px 36px', borderRadius: 12,
            fontWeight: 700, fontSize: 16, textDecoration: 'none',
            marginBottom: 40, transition: 'all 0.3s',
          }}
          onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 12px 40px rgba(37,211,102,0.35)'; }}
          onMouseLeave={e => { e.target.style.transform = 'none'; e.target.style.boxShadow = 'none'; }}
        >
          <MessageSquare size={20} />
          Chat via WhatsApp (respon cepat)
        </a>

        <div className="card" style={{
          maxWidth: 560, margin: '0 auto', padding: 40, textAlign: 'left',
        }}>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 24, textAlign: 'center' }}>
            — Atau isi form di bawah —
          </p>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6, display: 'block' }}>
                Nama
              </label>
              <input
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                style={{
                  width: '100%', padding: '12px 16px', borderRadius: 8,
                  border: '1px solid var(--border)', background: 'var(--bg)',
                  color: 'var(--text)', fontSize: 14, outline: 'none',
                }}
                placeholder="Nama Anda"
              />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6, display: 'block' }}>
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                style={{
                  width: '100%', padding: '12px 16px', borderRadius: 8,
                  border: '1px solid var(--border)', background: 'var(--bg)',
                  color: 'var(--text)', fontSize: 14, outline: 'none',
                }}
                placeholder="email@anda.com"
              />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6, display: 'block' }}>
                Produk yang Diminati
              </label>
              <select
                value={form.product}
                onChange={e => setForm({ ...form, product: e.target.value })}
                style={{
                  width: '100%', padding: '12px 16px', borderRadius: 8,
                  border: '1px solid var(--border)', background: 'var(--bg)',
                  color: 'var(--text)', fontSize: 14, outline: 'none',
                }}
              >
                <option value="">— Pilih produk —</option>
                {products.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6, display: 'block' }}>
                Pesan
              </label>
              <textarea
                required
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                rows={4}
                style={{
                  width: '100%', padding: '12px 16px', borderRadius: 8,
                  border: '1px solid var(--border)', background: 'var(--bg)',
                  color: 'var(--text)', fontSize: 14, outline: 'none',
                  resize: 'vertical',
                }}
                placeholder="Ceritakan kebutuhan Anda..."
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', gap: 8 }}
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Mengirim...' : <><Send size={16} /> Kirim Pesan</>}
            </button>

            {status === 'sent' && (
              <p style={{ color: '#22c55e', marginTop: 12, fontSize: 13, textAlign: 'center' }}>
                ✅ Pesan terkirim! Kami akan hubungi Anda segera.
              </p>
            )}
            {status === 'error' && (
              <p style={{ color: '#ef4444', marginTop: 12, fontSize: 13, textAlign: 'center' }}>
                ❌ Gagal mengirim. Coba langsung chat WA ya.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}