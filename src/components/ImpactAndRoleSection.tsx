import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, GraduationCap, ShieldCheck, Smartphone, Users } from 'lucide-react';
import { IMPACT_STATS, ROLE_ECOSYSTEM, RoleId } from '../data/wnataData';
import { LiquidGlassCard } from './LiquidGlassCard';

interface ImpactAndRoleSectionProps {
  onOpenDemo: (planName?: string) => void;
}

const ROLE_ICONS: Record<RoleId, React.ReactNode> = {
  kepsek: <ShieldCheck className="w-4 h-4" aria-hidden="true" />,
  guru: <Users className="w-4 h-4" aria-hidden="true" />,
  siswa: <GraduationCap className="w-4 h-4" aria-hidden="true" />,
  walimurid: <Smartphone className="w-4 h-4" aria-hidden="true" />,
};

export const ImpactAndRoleSection: React.FC<ImpactAndRoleSectionProps> = ({ onOpenDemo }) => {
  const [selectedRoleId, setSelectedRoleId] = useState<RoleId>('kepsek');
  const activeRole =
    ROLE_ECOSYSTEM.find((role) => role.id === selectedRoleId) ?? ROLE_ECOSYSTEM[0];

  return (
    <section
      id="ekosistem"
      className="scroll-mt-20 py-20 sm:py-24 relative bg-slate-50 dark:bg-[#070709] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[340px] rounded-full bg-orange-400/15 dark:bg-orange-600/10 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <LiquidGlassCard interactive={false} className="rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div>
                <p className="text-xs font-semibold tracking-wider text-orange-600 dark:text-orange-400 uppercase mb-2">
                  Dampak Terukur Ekosistem
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
                  Satu Platform Untuk Seluruh Elemen Sekolah.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
                  Setiap peran mendapatkan antarmuka web dan aplikasi Android yang disesuaikan
                  dengan tugas harian masing-masing.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-200 dark:border-white/10">
                {IMPACT_STATS.map((stat) => (
                  <div key={stat.label} className="pt-4">
                    <div className="font-mono-num text-2xl sm:text-3xl font-bold text-wnata-gradient">
                      {stat.value}
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white mt-1">
                      {stat.label}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-zinc-400 mt-0.5 leading-snug">
                      {stat.context}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onOpenDemo('Growth Terpadu')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-wnata-gradient text-white text-sm font-semibold shadow-lg shadow-orange-600/20 hover:brightness-110 active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer liquid-pill-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                >
                  <span>Coba Simulasi Portal</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div
                role="tablist"
                aria-label="Pilih Peran Pengguna WNATA"
                className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-100/90 border border-slate-200 dark:bg-black/40 dark:border-white/10 mb-5"
              >
                {ROLE_ECOSYSTEM.map((role) => {
                  const isActive = role.id === selectedRoleId;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedRoleId(role.id)}
                      className={`flex-1 min-w-[120px] inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
                        isActive
                          ? 'bg-wnata-gradient text-white shadow-md shadow-orange-600/25'
                          : 'text-slate-600 hover:text-slate-950 hover:bg-white dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/5'
                      }`}
                    >
                      {ROLE_ICONS[role.id]}
                      <span>{role.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex-1 rounded-2xl border border-slate-200 bg-white/85 dark:border-white/10 dark:bg-zinc-950/80 p-5 sm:p-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-white/10">
                    <div>
                      <p className="text-xs font-semibold text-orange-600 dark:text-orange-400">
                        {activeRole.portalName}
                      </p>
                      <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white mt-0.5">
                        {activeRole.headline}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                    {activeRole.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
                    {activeRole.mockMetrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-slate-200 bg-slate-50/90 dark:border-white/10 dark:bg-white/[0.03] p-3.5"
                      >
                        <div className="text-xs text-slate-500 dark:text-zinc-400">{metric.label}</div>
                        <div className="font-mono-num text-lg font-bold text-slate-900 dark:text-white mt-1">
                          {metric.value}
                        </div>
                        <div className="text-xs text-orange-600 dark:text-orange-300/90 mt-0.5">
                          {metric.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-200 dark:border-white/10">
                  <div className="space-y-2.5 pt-2">
                    <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400">
                      Aktivitas Portal Terbaru
                    </p>
                    {activeRole.mockFeed.map((feed) => (
                      <div
                        key={feed.title}
                        className="rounded-xl bg-slate-50 border border-slate-200/80 dark:bg-white/[0.03] dark:border-white/8 px-3.5 py-2.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100 truncate">
                            {feed.title}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-zinc-400 truncate">
                            {feed.meta}
                          </p>
                        </div>
                        <span className="text-[11px] font-semibold text-orange-600 dark:text-orange-300 shrink-0">
                          {feed.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400">
                      Kemampuan Utama
                    </p>
                    <ul className="space-y-2.5">
                      {activeRole.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-zinc-300"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-orange-500 dark:text-orange-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </LiquidGlassCard>
      </div>
    </section>
  );
};
