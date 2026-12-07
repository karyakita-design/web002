import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { PRICING_PLANS, COMPARISON_ROWS } from '../../data/platformData';
import { useApp } from '../../context/AppContext';
import { Button } from './Button';

interface PricingSectionProps {
  compactHeading?: boolean;
}

export function PricingSection({ compactHeading = false }: PricingSectionProps) {
  const { t, navigate, setAuthModalOpen, pushToast } = useApp();
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  const handlePlanSelect = (planId: 'gratis' | 'pelajar' | 'sekolah') => {
    if (planId === 'gratis') {
      navigate('/pelajaran/matematika/pecahan-perbandingan');
      return;
    }
    if (planId === 'pelajar') {
      setAuthModalOpen(true);
      pushToast('Masuk atau daftar akun terlebih dahulu untuk mengaktifkan paket Pelajar.', 'info');
      return;
    }
    navigate('/bantuan');
    pushToast('Silakan isi formulir kontak sekolah agar tim kami menghubungi sekolahmu.', 'info');
  };

  return (
    <div className="space-y-12">
      {/* Header + Billing Period Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          {compactHeading ? (
            <h2 className="font-display text-3xl sm:text-[40px] font-semibold leading-[1.15] text-[var(--laut-dalam)]">
              {t.pricing.heading}
            </h2>
          ) : (
            <h1 className="font-display text-4xl sm:text-[52px] font-semibold leading-[1.1] text-[var(--laut-dalam)]">
              {t.pricing.heading}
            </h1>
          )}
          <p className="text-base text-[var(--laut-dalam-muted)] prose-measure">
            {t.pricing.subtitle}
          </p>
        </div>

        {/* Interactive Billing Segmented Control (functional button group, never in top header) */}
        <div
          role="group"
          aria-label="Periode tagihan"
          className="inline-flex self-start p-1 rounded-md bg-white border border-[var(--laut-dalam-soft)]"
        >
          <button
            type="button"
            aria-pressed={billing === 'monthly'}
            onClick={() => setBilling('monthly')}
            className={`px-4 py-2 text-sm font-medium rounded-sm cursor-pointer transition-colors whitespace-nowrap ${
              billing === 'monthly'
                ? 'bg-[var(--laut-dalam)] text-white'
                : 'text-[var(--laut-dalam-muted)] hover:text-[var(--laut-dalam)]'
            }`}
          >
            {t.pricing.monthly}
          </button>
          <button
            type="button"
            aria-pressed={billing === 'yearly'}
            onClick={() => setBilling('yearly')}
            className={`px-4 py-2 text-sm font-medium rounded-sm cursor-pointer transition-colors whitespace-nowrap ${
              billing === 'yearly'
                ? 'bg-[var(--laut-dalam)] text-white'
                : 'text-[var(--laut-dalam-muted)] hover:text-[var(--laut-dalam)]'
            }`}
          >
            {t.pricing.yearly}
          </button>
        </div>
      </div>

      {/* 3 Plan Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {PRICING_PLANS.map((plan) => {
          const price = billing === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
          const isPelajar = Boolean(plan.highlighted);

          return (
            <div
              key={plan.id}
              className={`flex flex-col justify-between p-7 rounded-2xl border ${
                isPelajar
                  ? 'bg-[var(--pasir)] border-[var(--laut-dalam)]'
                  : 'bg-white border-[var(--laut-dalam-soft)]'
              }`}
            >
              <div>
                <p className="text-xs text-[var(--laut-dalam-muted)] mb-1">
                  {plan.audience}{isPelajar ? ' · Pilihan paling umum' : ''}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[var(--laut-dalam)]">
                  {plan.name}
                </h3>

                <div className="mt-5 pb-5 border-b border-[var(--laut-dalam-soft)]">
                  <p className="font-display text-4xl font-bold text-[var(--laut-dalam)] tabular-nums">
                    {price}
                  </p>
                  <p className="text-sm text-[var(--laut-dalam-muted)] mt-1">
                    {plan.periodNote}
                    {billing === 'yearly' && plan.id !== 'gratis' ? ' · ditagih tahunan' : ''}
                  </p>
                </div>

                <p className="mt-5 text-[15px] text-[var(--laut-dalam-muted)] leading-relaxed">
                  {plan.description}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-[var(--laut-dalam)]">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-[var(--laguna-dark)]" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  variant={isPelajar ? 'primary' : 'secondary'}
                  className="w-full"
                  onClick={() => handlePlanSelect(plan.id)}
                >
                  {plan.ctaLabel}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Clear Comparison Table */}
      <div className="space-y-4">
        <h3 className="font-display text-2xl font-semibold text-[var(--laut-dalam)]">
          {t.pricing.compareHeading}
        </h3>
        <div className="overflow-x-auto rounded-2xl bg-white border border-[var(--laut-dalam-soft)]">
          <table className="w-full text-left border-collapse min-w-[620px]">
            <thead>
              <tr className="border-b border-[var(--laut-dalam-soft)] bg-[var(--pasir)]/65 text-sm font-semibold text-[var(--laut-dalam)]">
                <th scope="col" className="py-3.5 px-5">Fitur belajar</th>
                <th scope="col" className="py-3.5 px-5">Gratis</th>
                <th scope="col" className="py-3.5 px-5">Pelajar</th>
                <th scope="col" className="py-3.5 px-5">Sekolah</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--laut-dalam-soft)] text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <th scope="row" className="py-4 px-5 font-medium text-[var(--laut-dalam)]">
                    {row.feature}
                  </th>
                  <td className="py-4 px-5 text-[var(--laut-dalam-muted)] tabular-nums">{row.gratis}</td>
                  <td className="py-4 px-5 font-medium text-[var(--laut-dalam)] tabular-nums">{row.pelajar}</td>
                  <td className="py-4 px-5 text-[var(--laut-dalam-muted)] tabular-nums">{row.sekolah}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
