'use client';

import { useState, useEffect } from 'react';

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('rainx-sound');
    if (saved === 'on') setSoundOn(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    localStorage.setItem('rainx-sound', next ? 'on' : 'off');
  };

  const links = [
    { href: '#services', label: 'Services' },
    { href: '#products', label: 'Products' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#pricing', label: 'Pricing' },
  ];

  return (
    <header>
      <nav
        aria-label="Navigasi utama"
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          padding: scrolled ? '10px 0' : '14px 0',
          background: 'var(--bg-nav)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border-light)',
          transition: 'all 0.3s',
        }}
      >
        <div className="container" style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          {/* Logo — linked to top */}
          <a
            href="#"
            aria-label="Rainxstudio — Kembali ke atas"
            className="logo"
            style={{
              fontSize: 22, fontWeight: 800,
              background: 'var(--logo-grad)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.5px', textDecoration: 'none',
            }}
          >
            Rainx<span style={{ WebkitTextFillColor: '#7c3aed' }}>studio</span>
          </a>

          {/* Desktop navigation */}
          <div style={{ display: 'flex', gap: 28, alignItems: 'center' }} role="menubar" aria-label="Menu navigasi">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                style={{
                  color: 'var(--text-muted)', textDecoration: 'none',
                  fontSize: 13, fontWeight: 500, transition: 'color 0.2s',
                  position: 'relative',
                }}
                onMouseEnter={e => { e.target.style.color = 'var(--text)'; e.target.querySelector('span').style.width = '100%'; }}
                onMouseLeave={e => { e.target.style.color = 'var(--text-muted)'; e.target.querySelector('span').style.width = '0'; }}
              >
                {l.label}
                <span aria-hidden="true" style={{
                  position: 'absolute', bottom: -4, left: 0, width: 0, height: 2,
                  background: 'var(--accent)', transition: 'width 0.3s',
                }} />
              </a>
            ))}

            {/* Sound Toggle — satyaxbt.xyz inspired */}
            <button
              onClick={toggleSound}
              aria-label={soundOn ? 'Nonaktifkan efek suara' : 'Aktifkan efek suara'}
              title={soundOn ? 'Sound On' : 'Sound Off'}
              style={{
                background: 'none', border: '1px solid var(--border)',
                borderRadius: 100, width: 38, height: 38,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', fontSize: 15, color: 'var(--text-muted)',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.target.style.borderColor = '#7c3aed'; e.target.style.background = 'var(--accent-bg)'; }}
              onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.background = 'none'; }}
            >
              {soundOn ? '🔊' : '🔇'}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              style={{
                background: 'none', border: '1px solid var(--border)',
                borderRadius: 100, width: 38, height: 38,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', fontSize: 17, color: 'var(--text-muted)',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.target.style.borderColor = '#7c3aed'; e.target.style.background = 'var(--accent-bg)'; }}
              onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.background = 'none'; }}
            >
              {theme === 'dark' ? '🌙' : '☀️'}
            </button>

            {/* Contact CTA */}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              role="menuitem"
              aria-label="Hubungi Rainxstudio"
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
                color: '#fff', padding: '8px 22px', borderRadius: 8,
                fontWeight: 600, fontSize: 13, textDecoration: 'none',
                transition: 'all 0.3s',
              }}
              onMouseEnter={e => { e.target.style.transform = 'translateY(-1px)'; e.target.style.boxShadow = '0 8px 30px rgba(124,58,237,0.3)'; }}
              onMouseLeave={e => { e.target.style.transform = 'none'; e.target.style.boxShadow = 'none'; }}
            >
              Contact
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={open}
              className="mobile-toggle-btn"
              style={{
                display: 'none', flexDirection: 'column', gap: 5,
                background: 'none', border: 'none', cursor: 'pointer', padding: 4,
              }}
            >
              <span style={{ width: 24, height: 2, background: 'var(--text)', borderRadius: 2, transition: '0.3s', transform: open ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
              <span style={{ width: 24, height: 2, background: 'var(--text)', borderRadius: 2, transition: '0.3s', opacity: open ? 0 : 1 }} />
              <span style={{ width: 24, height: 2, background: 'var(--text)', borderRadius: 2, transition: '0.3s', transform: open ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div
            role="menu"
            aria-label="Navigasi mobile"
            style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              background: 'var(--bg-nav)', backdropFilter: 'blur(20px)',
              padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16,
              borderBottom: '1px solid var(--border)',
            }}
          >
            {links.map(l => (
              <a key={l.href} href={l.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                style={{ color: 'var(--text)', fontSize: 15, fontWeight: 500, textDecoration: 'none' }}
              >
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)}
              role="menuitem"
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
                color: '#fff', padding: '10px 20px', borderRadius: 8,
                fontWeight: 600, fontSize: 14, textAlign: 'center', textDecoration: 'none',
              }}
            >
              Contact
            </a>
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .mobile-toggle-btn { display: flex !important; }
          .logo { font-size: 18px; }
        }
      `}</style>
    </header>
  );
}
