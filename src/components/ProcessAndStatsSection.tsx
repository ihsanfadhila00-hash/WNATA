import React from 'react';
import { IMPACT_STATS, PROCESS_STEPS } from '../data/wnataData';
import { LiquidGlassCard } from './LiquidGlassCard';

export const ProcessAndStatsSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-white dark:bg-[#09090C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-orange-600 dark:text-orange-400 uppercase mb-2">
              Alur Implementasi
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
              Proses Adopsi Cepat &amp; Terarah.
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-md">
            Tim implementasi WNATA mendampingi sekolah mulai dari pemetaan data hingga siap
            digunakan oleh seluruh guru, siswa, dan orang tua.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PROCESS_STEPS.map((step) => (
            <LiquidGlassCard key={step.number} className="rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-num text-xs font-bold text-orange-600 dark:text-orange-400">
                    Langkah {step.number}
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </LiquidGlassCard>
          ))}
        </div>

        <LiquidGlassCard variant="orange" interactive={false} className="rounded-3xl p-8 sm:p-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center lg:text-left">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-mono-num text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm sm:text-base font-semibold text-white mt-1">
                  {stat.label}
                </div>
                <div className="text-xs text-orange-50/90 mt-1">{stat.context}</div>
              </div>
            ))}
          </div>
        </LiquidGlassCard>
      </div>
    </section>
  );
};
