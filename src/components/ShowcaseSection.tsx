import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ModuleCategory, PLATFORM_MODULES, PlatformModule } from '../data/wnataData';
import { filterModulesByCategory } from '../utils/wnataLogic';
import { LiquidGlassCard } from './LiquidGlassCard';

interface ShowcaseSectionProps {
  onOpenModule: (module: PlatformModule) => void;
}

const FILTER_TABS: { id: ModuleCategory; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'academic', label: 'Akademik & CBT' },
  { id: 'finance', label: 'Keuangan & PPDB' },
  { id: 'mobile', label: 'Aplikasi Mobile' },
];

export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({ onOpenModule }) => {
  const [activeCategory, setActiveCategory] = useState<ModuleCategory>('all');
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const filteredModules = filterModulesByCategory(PLATFORM_MODULES, activeCategory);

  return (
    <section
      id="modul"
      className="scroll-mt-20 py-20 sm:py-24 bg-slate-50 dark:bg-[#070709]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-orange-600 dark:text-orange-400 uppercase mb-2">
              Ekosistem Aplikasi
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
              Modul Unggulan Sekolah Digital.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter Modul WNATA"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl liquid-glass"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
                    isSelected
                      ? 'bg-wnata-gradient text-white shadow-md shadow-orange-600/25'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-200/70 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredModules.map((mod) => (
            <LiquidGlassCard key={mod.id} className="rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-950 mb-5 border border-slate-200 dark:border-white/10">
                  {mod.image && !failedImgs[mod.id] ? (
                    <img
                      src={mod.image}
                      alt={mod.imageAlt ?? mod.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImgs((prev) => ({ ...prev, [mod.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-zinc-900 via-zinc-950 to-orange-950/40 flex items-center justify-center p-6">
                      <span className="font-display text-lg font-bold text-wnata-gradient">
                        {mod.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-[#070709]/25 to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-3 left-3 right-3 grid grid-cols-3 gap-2">
                    {mod.previewStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl bg-black/60 backdrop-blur-md border border-white/15 px-3 py-2"
                      >
                        <div className="text-[10px] text-zinc-300 truncate">{stat.label}</div>
                        <div className="font-mono-num text-xs sm:text-sm font-bold text-white truncate">
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-zinc-400 mb-2">
                  <span className="text-orange-600 dark:text-orange-400 font-semibold">
                    {mod.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{mod.metrics}</span>
                </div>

                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">
                  {mod.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed mb-5">
                  {mod.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-500 dark:text-zinc-400">{mod.subtitle}</span>
                <button
                  type="button"
                  onClick={() => onOpenModule(mod)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-wnata-gradient dark:bg-white/8 dark:hover:bg-wnata-gradient text-xs sm:text-sm font-semibold border border-transparent dark:border-white/10 dark:hover:border-transparent transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                >
                  <span>Detail Modul</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </LiquidGlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};
