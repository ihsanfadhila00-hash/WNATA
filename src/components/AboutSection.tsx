import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA } from '../data/wnataData';
import { LiquidGlassCard } from './LiquidGlassCard';

interface AboutSectionProps {
  onOpenDemo: (planName?: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenDemo }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section className="py-20 sm:py-24 bg-white dark:bg-[#09090C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold tracking-wider text-orange-600 dark:text-orange-400 uppercase">
              Tentang WNATA
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
              Dirancang Bersama Praktisi Pendidikan Indonesia.
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-zinc-300 leading-relaxed">
              Kami memahami tantangan nyata di ruang tata usaha, ruang guru, hingga meja kepala
              sekolah. WNATA menyederhanakan pencatatan presensi, pelaporan nilai Kurikulum Merdeka,
              serta transparansi keuangan agar pendidik dapat kembali berfokus pada siswa.
            </p>
            <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
              Mendukung jenjang SD, SMP, SMA, SMK (termasuk modul E-PKL industri), hingga sekolah
              berbasis yayasan dan pesantren dengan layanan web serta aplikasi seluler.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenDemo('Konsultasi Sekolah')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-300 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 rounded"
              >
                <span>Konsultasikan Kebutuhan Sekolah Anda</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <LiquidGlassCard className="col-span-2 rounded-2xl p-2 overflow-hidden">
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-slate-200 dark:bg-zinc-900">
                {!failedImages.team ? (
                  <img
                    src={HERO_MEDIA.educatorsTeam}
                    alt="Kolaborasi pimpinan sekolah dan tim kurikulum menggunakan dasbor WNATA"
                    referrerPolicy="no-referrer"
                    onError={() => markFailed('team')}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-100 to-orange-100 dark:from-zinc-900 dark:to-orange-950/30 flex items-center justify-center text-sm text-slate-600 dark:text-zinc-400">
                    Kolaborasi Pimpinan &amp; Tim Kurikulum
                  </div>
                )}
              </div>
            </LiquidGlassCard>

            <LiquidGlassCard className="rounded-2xl p-2 overflow-hidden">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-200 dark:bg-zinc-900">
                {!failedImages.classroom ? (
                  <img
                    src={HERO_MEDIA.smartClassroom}
                    alt="Pembelajaran kelas digital interaktif bersama guru dan siswa"
                    referrerPolicy="no-referrer"
                    onError={() => markFailed('classroom')}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-100 to-orange-100 dark:from-zinc-900 dark:to-orange-950/30 flex items-center justify-center text-xs text-slate-600 dark:text-zinc-400">
                    Pembelajaran Kelas Digital
                  </div>
                )}
              </div>
            </LiquidGlassCard>

            <LiquidGlassCard className="rounded-2xl p-2 overflow-hidden">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-200 dark:bg-zinc-900">
                {!failedImages.campus ? (
                  <img
                    src={HERO_MEDIA.digitalCampus}
                    alt="Perpustakaan dan pusat belajar digital sekolah modern"
                    referrerPolicy="no-referrer"
                    onError={() => markFailed('campus')}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-100 to-orange-100 dark:from-zinc-900 dark:to-orange-950/30 flex items-center justify-center text-xs text-slate-600 dark:text-zinc-400">
                    Lingkungan Sekolah Digital
                  </div>
                )}
              </div>
            </LiquidGlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};
