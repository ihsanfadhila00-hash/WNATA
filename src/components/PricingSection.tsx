import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PRICING_TIERS } from '../data/wnataData';
import {
  BillingCycle,
  calculateAnnualSavings,
  calculateTierPrice,
  formatRupiah,
} from '../utils/wnataLogic';
import { LiquidGlassCard } from './LiquidGlassCard';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');

  return (
    <section
      id="paket"
      className="scroll-mt-20 py-20 sm:py-24 bg-slate-50 dark:bg-[#070709]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold tracking-wider text-orange-600 dark:text-orange-400 uppercase mb-2">
              Paket Berlangganan
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
              Skema Fleksibel Sesuai Skala Sekolah.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Pilih Siklus Tagihan"
            className="inline-flex items-center gap-1 p-1.5 rounded-2xl liquid-glass self-start md:self-auto"
          >
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              aria-pressed={billingCycle === 'monthly'}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
                billingCycle === 'monthly'
                  ? 'bg-wnata-gradient text-white shadow-md shadow-orange-600/25'
                  : 'text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              Bulanan
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              aria-pressed={billingCycle === 'annual'}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
                billingCycle === 'annual'
                  ? 'bg-wnata-gradient text-white shadow-md shadow-orange-600/25'
                  : 'text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              Tahunan (Hemat 20%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const effectivePrice = calculateTierPrice(tier.monthlyPrice, billingCycle);
            const annualSavings = calculateAnnualSavings(tier.monthlyPrice);
            const isFeatured = Boolean(tier.featured);

            return (
              <LiquidGlassCard
                key={tier.id}
                variant={isFeatured ? 'orange' : 'default'}
                className="rounded-3xl p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3
                      className={`font-display font-bold text-xl ${
                        isFeatured ? 'text-white' : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {tier.name}
                    </h3>
                    {isFeatured && (
                      <span className="text-xs font-semibold text-white/95">Rekomendasi</span>
                    )}
                  </div>

                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      isFeatured ? 'text-orange-50/95' : 'text-slate-600 dark:text-zinc-400'
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  <div
                    className={`pb-6 mb-6 border-b ${
                      isFeatured ? 'border-white/20' : 'border-slate-200 dark:border-white/15'
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`font-mono-num text-3xl sm:text-4xl font-extrabold tracking-tight ${
                          isFeatured ? 'text-white' : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {formatRupiah(effectivePrice)}
                      </span>
                      {effectivePrice !== null && (
                        <span
                          className={`text-xs sm:text-sm ${
                            isFeatured ? 'text-orange-50/90' : 'text-slate-500 dark:text-zinc-400'
                          }`}
                        >
                          / bulan
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-xs mt-2 ${
                        isFeatured ? 'text-white/90' : 'text-slate-600 dark:text-zinc-400'
                      }`}
                    >
                      {tier.studentLimit}
                      {billingCycle === 'annual' && annualSavings > 0
                        ? ` · Hemat ${formatRupiah(annualSavings)} / tahun`
                        : ''}
                    </p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-sm ${
                          isFeatured ? 'text-white' : 'text-slate-700 dark:text-zinc-300'
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isFeatured ? 'text-white' : 'text-orange-500 dark:text-orange-400'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(tier.name)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer liquid-pill-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
                    isFeatured
                      ? 'bg-zinc-950 text-white hover:bg-zinc-900 shadow-lg'
                      : 'bg-slate-900 text-white hover:bg-wnata-gradient dark:bg-white/10 dark:text-white dark:hover:bg-wnata-gradient border border-transparent dark:border-white/10 dark:hover:border-transparent'
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </LiquidGlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
