import React, { useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { WnataLogo } from './WnataLogo';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenDemo: (planName?: string) => void;
  onOpenAdmin: () => void;
}

const NAV_LINKS = [
  { href: '#solusi', label: 'Solusi' },
  { href: '#ekosistem', label: 'Ekosistem' },
  { href: '#modul', label: 'Modul' },
  { href: '#paket', label: 'Paket' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenDemo,
  onOpenAdmin,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <div className="liquid-glass-nav rounded-2xl px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#beranda"
            aria-label="WNATA Beranda"
            className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-lg"
          >
            <WnataLogo size="sm" showTagline={false} />
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-6 lg:gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-700 hover:text-slate-950 dark:text-zinc-300 dark:hover:text-white whitespace-nowrap shrink-0 py-1 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-wnata-gradient hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-sm font-semibold text-orange-600 hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-300 whitespace-nowrap shrink-0 py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded"
            >
              Admin
            </button>
          </nav>

          {/* Zone 3: Theme Toggle + 1 primary CTA button + mobile menu trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Aktifkan mode cerah' : 'Aktifkan mode gelap'}
              title={theme === 'dark' ? 'Mode Cerah' : 'Mode Gelap'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-white/70 text-slate-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-orange-400" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenDemo('Growth Terpadu')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-wnata-gradient text-white text-sm font-semibold shadow-lg shadow-orange-600/25 hover:brightness-110 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer liquid-pill-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              <span>Jadwalkan Demo</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-white/70 text-slate-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Navigasi Mobile"
            className="md:hidden mt-2 liquid-glass-nav rounded-2xl p-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-zinc-200 dark:hover:bg-white/8 dark:hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-orange-600 hover:bg-orange-50 dark:text-orange-400 dark:hover:bg-white/8 transition-colors whitespace-nowrap cursor-pointer"
            >
              Halaman Admin (CRUD)
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDemo('Growth Terpadu');
              }}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-wnata-gradient text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              <span>Jadwalkan Demo</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};
