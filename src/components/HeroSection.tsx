import React, { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { HERO_MEDIA, PARTNER_TRUST_NAMES } from '../data/wnataData';
import { LiquidGlassCard } from './LiquidGlassCard';

interface HeroSectionProps {
  onOpenDemo: (planName?: string) => void;
  onExploreEcosystem: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenDemo,
  onExploreEcosystem,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="beranda"
      className="relative pt-28 sm:pt-36 pb-16 sm:pb-20 overflow-hidden bg-slate-50 dark:bg-[#070709]"
    >
      {/* Ambient Liquid Orange Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[560px] h-[560px] rounded-full bg-orange-400/20 dark:bg-orange-600/18 blur-[140px] animate-liquid-float"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-32 w-[420px] h-[420px] rounded-full bg-amber-300/20 dark:bg-amber-500/10 blur-[120px] animate-liquid-float-delayed"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs sm:text-sm font-semibold text-orange-600 dark:text-orange-400 tracking-wide">
              One Platform for Better Education
            </p>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.08] tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
              Bangun Ekosistem{' '}
              <span className="text-wnata-gradient">Sekolah Digital</span>{' '}
              yang Terintegrasi.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed max-w-xl">
              Platform manajemen pendidikan terpadu untuk menghubungkan Kepala Sekolah, Guru,
              Siswa, dan Wali Murid—mulai dari PPDB, akademik, ujian CBT, hingga keuangan SPP
              dalam satu sistem yang responsif.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenDemo('Growth Terpadu')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-wnata-gradient text-white text-sm sm:text-base font-semibold shadow-xl shadow-orange-600/25 hover:brightness-110 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer liquid-pill-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                <span>Ajukan Demo Sekolah</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreEcosystem}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl liquid-glass text-slate-800 dark:text-zinc-100 text-sm sm:text-base font-medium hover:text-slate-950 dark:hover:text-white active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                <Play className="w-4 h-4 text-orange-500 fill-orange-500 dark:text-orange-400 dark:fill-orange-400" aria-hidden="true" />
                <span>Simulasi Ekosistem</span>
              </button>
            </div>
          </div>

          {/* Right Hero Sculptural Liquid Glass Visual */}
          <div className="lg:col-span-6">
            <LiquidGlassCard
              interactive={false}
              className="rounded-3xl p-2 sm:p-3 overflow-hidden"
            >
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-zinc-950">
                {!imgError ? (
                  <img
                    src={HERO_MEDIA.sculpture}
                    alt="Visualisasi lensa kaca cair oranye gelap platform terpadu WNATA"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-orange-950/40">
                    <span className="font-display text-2xl font-bold text-wnata-gradient">
                      WNATA Digital Core
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent pointer-events-none"
                />

                {/* High-contrast dark glass overlay over dark sculpture photo */}
                <div className="absolute bottom-4 left-4 right-4 sm:left-5 sm:right-5 rounded-2xl bg-black/65 backdrop-blur-xl border border-white/15 px-4 py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-zinc-300">Ekosistem Terpadu</p>
                    <p className="text-sm font-semibold text-white">
                      Web Portal &amp; Aplikasi Android 4 Peran
                    </p>
                  </div>
                  <span className="font-mono-num text-xs font-semibold text-orange-300 shrink-0">
                    4-in-1 Sync
                  </span>
                </div>
              </div>
            </LiquidGlassCard>
          </div>
        </div>

        {/* Partner Trust Strip */}
        <LiquidGlassCard interactive={false} className="mt-12 sm:mt-16 rounded-2xl px-6 py-6">
          <p className="text-xs font-medium text-slate-600 dark:text-zinc-400 text-center mb-5">
            Dipercaya oleh institusi pendidikan, sekolah swasta, negeri, dan yayasan di Indonesia
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center text-center">
            {PARTNER_TRUST_NAMES.map((name) => (
              <div
                key={name}
                className="text-sm font-display font-semibold text-slate-700 dark:text-zinc-300/85 hover:text-orange-600 dark:hover:text-orange-300 transition-colors py-1"
              >
                {name}
              </div>
            ))}
          </div>
        </LiquidGlassCard>
      </div>
    </section>
  );
};
