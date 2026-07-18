'use client';

import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('rainx-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const t = saved || (prefersDark ? 'dark' : 'light');
    setTheme(t);
    document.documentElement.setAttribute('data-theme', t);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('rainx-theme', next);
  };

  // Prevent flash of unstyled theme
  if (!mounted) {
    return (
      <>
        <div className="bg-grid" />
        <div className="bg-glow" />
        <div className="bg-orb" />
        {children}
      </>
    );
  }

  return (
    <>
      <div className="bg-grid" />
      <div className="bg-glow" />
      <div className="bg-orb" />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      {children}
      <Footer />
    </>
  );
}
