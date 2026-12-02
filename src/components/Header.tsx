'use client';

import { useTranslations, useLocale } from 'next-intl';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';
import { useState, useEffect } from 'react';

export default function Header({ nearbyLabel }: { nearbyLabel?: string }) {
  const t = useTranslations('header');
  const locale = useLocale();
  const prefix = locale === 'en' ? '' : `/${locale}`;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const linkColor = scrolled ? 'var(--text-secondary)' : 'rgba(255,255,255,0.85)';

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'var(--bg-secondary)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--border-color)' : 'none',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href={prefix || '/'} className="font-display text-lg font-semibold tracking-tight" style={{ color: scrolled ? 'var(--text-primary)' : '#fff' }}>
          The King's Garden
        </a>

        <nav className="hidden lg:flex items-center gap-5">
          {(['gallery', 'reviews', 'map'] as const).map((section) => (
            <a
              key={section}
              href={`${prefix || '/'}#${section}`}
              className="text-sm font-medium transition-colors"
              style={{ color: linkColor }}
            >
              {t(section)}
            </a>
          ))}
          {nearbyLabel && (
            <a href={`${prefix}/nearby`} className="text-sm font-medium transition-colors" style={{ color: linkColor }}>
              {nearbyLabel}
            </a>
          )}
          <a href={`${prefix}/picnic-spots`} className="text-sm font-medium transition-colors" style={{ color: linkColor }}>
            {t('picnic')}
          </a>
          <a href={`${prefix}/things-to-do`} className="text-sm font-medium transition-colors" style={{ color: linkColor }}>
            {t('thingsToDo')}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
