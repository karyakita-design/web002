import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';

export function Header() {
  const { pathname, navigate, t, user, setAuthModalOpen } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: t.nav.explore, path: '/jelajah' },
    { label: t.nav.myRoute, path: '/rute-saya' },
    { label: t.nav.forTeachers, path: '/untuk-guru' },
    { label: t.nav.pricing, path: '/harga' },
  ];

  const isActive = (path: string) =>
    pathname === path || (path === '/jelajah' && (pathname.startsWith('/wilayah/') || pathname.startsWith('/pelajaran/')));

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--air-dangkal)]/95 backdrop-blur-xs border-b border-[var(--laut-dalam-soft)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('/');
          }}
          className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-[var(--laut-dalam)] whitespace-nowrap shrink-0"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
            <circle cx="12" cy="12" r="9.5" stroke="#12355B" strokeWidth="1.6" />
            <path d="M12 4.5L14.5 12L12 19.5L9.5 12L12 4.5Z" fill="#1F8A8A" stroke="#12355B" strokeWidth="1.2" strokeLinejoin="round" />
            <circle cx="12" cy="12" r="1.4" fill="#FFB703" />
          </svg>
          <span>Atlas Belajar</span>
        </a>

        {/* Zone 2: Max 5 clean single-line text nav links */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-7 text-[15px] font-medium">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.path);
                }}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                  active
                    ? 'text-[var(--laut-dalam)] border-[var(--laguna)]'
                    : 'text-[var(--laut-dalam-muted)] border-transparent hover:text-[var(--laut-dalam)] hover:border-[var(--laut-dalam-soft)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="whitespace-nowrap shrink-0 py-1 text-[var(--laut-dalam-muted)] hover:text-[var(--laut-dalam)] border-b-2 border-transparent hover:border-[var(--laut-dalam-soft)] cursor-pointer transition-colors"
          >
            {user ? user.name.split(' ')[0] : t.nav.signIn}
          </button>
        </nav>

        {/* Zone 3: Single primary action always visible */}
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="primary"
            size="sm"
            onClick={() => handleNavClick('/pelajaran/matematika/pecahan-perbandingan')}
          >
            {t.nav.tryFree}
          </Button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[var(--laut-dalam)] hover:bg-[var(--air-dangkal-deep)] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          style={{ boxShadow: 'var(--shadow-float)' }}
          className="md:hidden border-t border-[var(--laut-dalam-soft)] bg-white px-4 py-4"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col divide-y divide-[var(--laut-dalam-soft)]">
            {navItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.path);
                }}
                className="py-3.5 text-base font-medium text-[var(--laut-dalam)] hover:text-[var(--laguna-dark)]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setAuthModalOpen(true);
              }}
              className="py-3.5 text-left text-base font-medium text-[var(--laut-dalam)] hover:text-[var(--laguna-dark)] cursor-pointer"
            >
              {user ? `Akun: ${user.name}` : t.nav.signIn}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
