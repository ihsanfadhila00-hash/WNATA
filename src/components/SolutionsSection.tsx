import React, { useState } from 'react';
import { ArrowRight, BookOpen, CreditCard, FileCheck2, UserCheck } from 'lucide-react';
import { CORE_SOLUTIONS } from '../data/wnataData';
import { LiquidGlassCard } from './LiquidGlassCard';

interface SolutionsSectionProps {
  onSelectModule: (moduleId: string) => void;
}

const SOLUTION_ICONS: Record<string, React.ReactNode> = {
  akademik: <BookOpen className="w-5 h-5" aria-hidden="true" />,
  cbt: <FileCheck2 className="w-5 h-5" aria-hidden="true" />,
  keuangan: <CreditCard className="w-5 h-5" aria-hidden="true" />,
  ppdb: <UserCheck className="w-5 h-5" aria-hidden="true" />,
};

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ onSelectModule }) => {
  const [activeId, setActiveId] = useState<string>('ppdb');

  return (
    <section
      id="solusi"
      className="scroll-mt-20 py-20 sm:py-24 relative bg-white dark:bg-[#09090C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-orange-600 dark:text-orange-400 uppercase mb-2">
              Solusi Utama WNATA
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
              Infrastruktur Cerdas Untuk Sekolah Modern
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
              Menggabungkan administrasi sekolah, proses belajar mengajar, asesmen digital, dan
              komunikasi wali murid dalam satu alur kerja tanpa duplikasi data.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CORE_SOLUTIONS.map((item) => {
            const isHighlighted = activeId === item.id;
            return (
              <LiquidGlassCard
                key={item.id}
                variant={isHighlighted ? 'orange' : 'default'}
                className="rounded-2xl p-6 flex flex-col justify-between min-h-[260px]"
              >
                <div
                  onMouseEnter={() => setActiveId(item.id)}
                  className="flex flex-col h-full justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                          isHighlighted
                            ? 'bg-white/20 text-white border border-white/30'
                            : 'bg-orange-500/10 text-orange-600 border border-orange-500/20 dark:bg-orange-500/12 dark:text-orange-400'
                        }`}
                      >
                        {SOLUTION_ICONS[item.id]}
                      </div>
                      <span
                        className={`font-mono-num text-xs font-semibold ${
                          isHighlighted ? 'text-white/90' : 'text-slate-500 dark:text-zinc-500'
                        }`}
                      >
                        {item.number}
                      </span>
                    </div>

                    <h3
                      className={`font-display font-bold text-lg mb-2.5 ${
                        isHighlighted ? 'text-white' : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isHighlighted ? 'text-orange-50/95' : 'text-slate-600 dark:text-zinc-400'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-auto">
                    <button
                      type="button"
                      onClick={() => onSelectModule(item.targetModuleId)}
                      className={`inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap cursor-pointer transition-transform duration-150 hover:translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 rounded ${
                        isHighlighted
                          ? 'text-white'
                          : 'text-orange-600 hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-300'
                      }`}
                    >
                      <span>Lihat Modul</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </LiquidGlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
