import React from 'react';
import { FAQ_ITEMS } from '../data/platformData';
import { PricingSection } from '../components/ui/PricingSection';
import { Accordion } from '../components/ui/Accordion';

export function PricingPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
      <PricingSection />

      <section aria-labelledby="pricing-faq-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4">
          <h2 id="pricing-faq-heading" className="font-display text-[28px] font-semibold text-[var(--laut-dalam)]">
            Pertanyaan umum tentang paket
          </h2>
          <p className="mt-2.5 text-[15px] text-[var(--laut-dalam-muted)]">
            Semua paket dapat dibatalkan kapan saja tanpa biaya tersembunyi.
          </p>
        </div>
        <div className="lg:col-span-8">
          <Accordion items={FAQ_ITEMS} />
        </div>
      </section>
    </div>
  );
}
