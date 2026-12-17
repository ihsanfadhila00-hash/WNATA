import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { PlatformModule } from '../data/wnataData';

interface ModulePreviewModalProps {
  module: PlatformModule | null;
  onClose: () => void;
  onBookDemo: (planName?: string) => void;
}

export const ModulePreviewModal: React.FC<ModulePreviewModalProps> = ({
  module,
  onClose,
  onBookDemo,
}) => {
  useEffect(() => {
    if (!module) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [module, onClose]);

  if (!module) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="module-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 dark:bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl liquid-glass-nav rounded-3xl p-6 sm:p-8 text-slate-900 dark:text-zinc-100 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/10">
          <div>
            <p className="text-xs font-semibold text-orange-600 dark:text-orange-400">
              {module.categoryLabel} · {module.subtitle}
            </p>
            <h3
              id="module-modal-title"
              className="font-display font-bold text-2xl text-slate-900 dark:text-white mt-1"
            >
              {module.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau modul"
            className="w-9 h-9 rounded-xl border border-slate-200 bg-white/80 hover:bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:text-zinc-300 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-6 space-y-6">
          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
            {module.description}
          </p>

          <div className="grid grid-cols-3 gap-3">
            {module.previewStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] p-4"
              >
                <div className="text-xs text-slate-500 dark:text-zinc-400">{stat.label}</div>
                <div className="font-mono-num text-lg sm:text-xl font-bold text-wnata-gradient mt-1">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-3">
              Fitur Utama Dalam Modul
            </h4>
            <ul className="space-y-2.5">
              {module.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-zinc-200"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-orange-500 dark:text-orange-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-500 dark:text-zinc-400">{module.metrics}</span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookDemo('Growth Terpadu');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-wnata-gradient text-white text-sm font-semibold shadow-lg shadow-orange-600/25 hover:brightness-110 whitespace-nowrap cursor-pointer liquid-pill-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          >
            <span>Demo Modul Ini</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
