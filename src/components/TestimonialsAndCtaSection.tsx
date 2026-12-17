import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/wnataData';
import { wrapCarouselIndex } from '../utils/wnataLogic';
import { LiquidGlassCard } from './LiquidGlassCard';
import { WnataLogo } from './WnataLogo';

interface TestimonialsAndCtaSectionProps {
  onOpenDemo: (planName?: string) => void;
  onOpenAdmin: () => void;
}

export const TestimonialsAndCtaSection: React.FC<TestimonialsAndCtaSectionProps> = ({
  onOpenDemo,
  onOpenAdmin,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const handleStep = (delta: number) => {
    setActiveIndex((prev) => wrapCarouselIndex(prev, delta, TESTIMONIALS.length));
  };

  return (
    <>
      <section
        id="testimoni"
        className="scroll-mt-20 py-20 sm:py-24 bg-white dark:bg-[#09090C]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <LiquidGlassCard
              interactive={false}
              className="lg:col-span-6 rounded-3xl p-7 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-orange-600 dark:text-orange-400 uppercase">
                      Kata Mitra Sekolah
                    </p>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1">
                      Dipercaya Pimpinan Pendidikan.
                    </h2>
                  </div>
                  <Quote
                    className="w-8 h-8 text-orange-500/35 shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <blockquote className="text-base sm:text-lg text-slate-700 dark:text-zinc-200 leading-relaxed min-h-[120px]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <p className="mt-4 text-xs font-semibold text-orange-600 dark:text-orange-300">
                  Hasil Terukur · {current.outcome}
                </p>
              </div>

              <div className="pt-6 mt-8 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {current.author}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-zinc-400">
                    {current.role} · {current.school}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Testimoni sebelumnya"
                    className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 dark:border-white/12 dark:bg-white/5 dark:hover:bg-white/12 dark:text-zinc-200 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Testimoni berikutnya"
                    className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-wnata-gradient text-slate-700 hover:text-white dark:border-white/12 dark:bg-white/5 dark:hover:bg-wnata-gradient dark:text-zinc-200 dark:hover:text-white flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </LiquidGlassCard>

            <LiquidGlassCard
              variant="orange"
              className="lg:col-span-6 rounded-3xl p-7 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold tracking-wider text-white/90 uppercase mb-2">
                  Siap Bertransformasi
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight [text-wrap:balance]">
                  Mari Wujudkan Sekolah Digital Bersama WNATA.
                </h2>
                <p className="mt-4 text-sm sm:text-base text-orange-50/95 leading-relaxed max-w-lg">
                  Jadwalkan sesi demo langsung bersama tim kami untuk melihat alur kerja PPDB,
                  penagihan SPP otomatis, ujian CBT, dan aplikasi mobile sekolah Anda.
                </p>
              </div>

              <div className="pt-8 mt-8 border-t border-white/20 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onOpenDemo('Growth Terpadu')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-950 text-white text-sm font-semibold hover:bg-zinc-900 active:scale-[0.98] transition-all shadow-xl whitespace-nowrap cursor-pointer liquid-pill-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Jadwalkan Demo Gratis</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs text-white/95">
                  Pendampingan migrasi data &amp; uji coba tanpa komitmen awal
                </span>
              </div>
            </LiquidGlassCard>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#060608] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200 dark:border-white/10">
            <div className="md:col-span-5 space-y-4">
              <WnataLogo size="md" showTagline={true} />
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed max-w-sm">
                Platform sistem informasi digital sekolah terpadu untuk tata kelola akademik,
                keuangan, asesmen CBT, dan komunikasi sekolah masa kini.
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider">
                Platform
              </h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-zinc-400">
                <li>
                  <a href="#solusi" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                    Solusi Utama
                  </a>
                </li>
                <li>
                  <a href="#ekosistem" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                    Portal 4 Peran
                  </a>
                </li>
                <li>
                  <a href="#modul" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                    Modul Aplikasi
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenAdmin}
                    className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors cursor-pointer"
                  >
                    Konsol Admin
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider">
                Layanan
              </h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-zinc-400">
                <li>SPMB / PPDB Online</li>
                <li>Ujian Berbasis CBT</li>
                <li>SPP &amp; Cashless</li>
                <li>E-Rapor &amp; E-PKL</li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider">
                Kontak
              </h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400">halo@wnata.id</p>
              <p className="text-sm text-slate-600 dark:text-zinc-400">+62 811-2800-9400</p>
              <p className="text-xs text-slate-500 dark:text-zinc-500">
                Senin – Jumat · 08.00 – 17.00 WIB
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-zinc-500">
            <p>&copy; {new Date().getFullYear()} WNATA Education Platform. Seluruh hak cipta dilindungi.</p>
            <p>Sistem Informasi Digital Sekolah Terpadu</p>
          </div>
        </div>
      </footer>
    </>
  );
};
