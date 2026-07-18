export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer aria-label="Footer" style={{
      borderTop: '1px solid var(--border)',
      padding: '40px 0',
      textAlign: 'center',
    }}>
      <div className="container">
        <p style={{
          fontSize: 11, letterSpacing: 2, textTransform: 'uppercase',
          color: 'var(--text-dim)', marginBottom: 24,
        }}>
          Dipercaya oleh berbagai bisnis di Indonesia
        </p>
        <div
          aria-label="Kategori bisnis yang dilayani"
          style={{
            display: 'flex', justifyContent: 'center', gap: 32, flexWrap: 'wrap',
            marginBottom: 36, opacity: 0.4,
          }}
        >
          {['Warung', 'Laundry', 'Katering', 'Kuliner', 'Kerajinan'].map(b => (
            <span key={b} style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>
              {b}
            </span>
          ))}
        </div>

        <nav aria-label="Navigasi footer">
          <div style={{
            display: 'flex', justifyContent: 'center', gap: 28, flexWrap: 'wrap',
            marginBottom: 28,
          }}>
            {[
              { href: '#services', label: 'Layanan' },
              { href: '#products', label: 'Produk' },
              { href: '#portfolio', label: 'Portfolio' },
              { href: '#pricing', label: 'Harga' },
              { href: '#contact', label: 'Kontak' },
            ].map(l => (
              <a key={l.href} href={l.href} style={{
                color: 'var(--text-dim)', fontSize: 13, textDecoration: 'none',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.target.style.color = 'var(--text)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-dim)'}
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>

        <p style={{ fontSize: 12, color: 'var(--text-dark)' }}>
          &copy; {year} Rainxstudio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}