import React from 'react';
import { REGIONS_DATASET } from '../data/curriculum';
import { STUDENT_STORIES, FAQ_ITEMS } from '../data/platformData';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { HeroExpeditionMap } from '../components/peta/HeroExpeditionMap';
import { RegionCard } from '../components/peta/RegionCard';
import { InteractiveFractionMiniLesson } from '../components/pelajaran/InteractiveFractionMiniLesson';
import { PricingSection } from '../components/ui/PricingSection';
import { Accordion } from '../components/ui/Accordion';

export function HomePage() {
  const { navigate, t } = useApp();
  const regions = REGIONS_DATASET.regions;

  return (
    <div>
      {/* 1. HERO: Large interactive expedition map + left editorial headline */}
      <section aria-labelledby="hero-heading" className="pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-stretch">
            {/* Left 5 columns: Clear proposition within 5 seconds */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <h1
                id="hero-heading"
                className="font-display text-[40px] sm:text-[52px] lg:text-[60px] font-bold leading-[1.06] tracking-[-0.025em] text-[var(--laut-dalam)]"
              >
                {t.hero.headline}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[var(--laut-dalam-muted)] leading-relaxed prose-measure">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => navigate('#coba-langsung')}
                >
                  {t.hero.ctaPrimary}
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate('/jelajah')}
                >
                  {t.hero.ctaSecondary}
                </Button>
              </div>

              <p className="mt-7 pt-5 border-t border-[var(--laut-dalam-soft)] text-sm text-[var(--laut-dalam-muted)]">
                {t.hero.metaLine}
              </p>
            </div>

            {/* Right 7 columns: The signature interactive cartography map */}
            <div className="lg:col-span-7">
              <HeroExpeditionMap />
            </div>
          </div>
        </div>
      </section>

      {/* 2. CARA KERJA: 3 sequential numbered steps */}
      <section aria-labelledby="steps-heading" className="py-16 sm:py-20 bg-white border-y border-[var(--laut-dalam-soft)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2
              id="steps-heading"
              className="font-display text-[28px] sm:text-[40px] font-semibold leading-[1.15] text-[var(--laut-dalam)]"
            >
              {t.steps.heading}
            </h2>
            <p className="mt-3 text-base text-[var(--laut-dalam-muted)] prose-measure">
              {t.steps.intro}
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
            {t.steps.items.map((step, index) => (
              <li
                key={step.number}
                className="md:col-span-4 pt-6 border-t border-[var(--laut-dalam-soft)] relative"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-[28px] font-bold text-[var(--laguna-dark)] tabular-nums block mb-3"
                >
                  {step.number}
                </span>
                <h3 className="font-display text-xl font-semibold text-[var(--laut-dalam)]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] text-[var(--laut-dalam-muted)] leading-relaxed">
                  {step.body}
                </p>
                {index < 2 && (
                  <span
                    aria-hidden="true"
                    className="hidden md:block absolute top-0 right-0 w-3 h-3 -translate-y-1/2 rounded-full bg-[var(--air-dangkal)] border border-[var(--laguna)]"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. WILAYAH POPULER: Non-uniform organic cards across 12-col asymmetric grid */}
      <section aria-labelledby="popular-heading" className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2
              id="popular-heading"
              className="font-display text-[28px] sm:text-[40px] font-semibold leading-[1.15] text-[var(--laut-dalam)]"
            >
              {t.popular.heading}
            </h2>
            <Button variant="text" onClick={() => navigate('/jelajah')}>
              {t.popular.viewAll}
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <RegionCard region={regions[0]} className="md:col-span-7" />
            <RegionCard region={regions[1]} className="md:col-span-5" />
            <RegionCard region={regions[2]} className="md:col-span-5" />
            <RegionCard region={regions[3]} className="md:col-span-7" />
          </div>
        </div>
      </section>

      {/* 4. CONTOH PELAJARAN LANGSUNG: Playable interactive fraction mini-lesson without login */}
      <section
        id="coba-langsung"
        aria-labelledby="mini-lesson-heading"
        className="py-16 sm:py-20 bg-[var(--air-dangkal-deep)]/55 border-y border-[var(--laut-dalam-soft)]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-9">
            <h2
              id="mini-lesson-heading"
              className="font-display text-[28px] sm:text-[40px] font-semibold leading-[1.15] text-[var(--laut-dalam)]"
            >
              {t.miniLesson.heading}
            </h2>
            <p className="mt-3 text-base text-[var(--laut-dalam-muted)] prose-measure">
              {t.miniLesson.subtitle}
            </p>
          </div>

          <InteractiveFractionMiniLesson />
        </div>
      </section>

      {/* 5. UNTUK GURU & ORANG TUA: Two side-by-side blocks with concrete benefits */}
      <section aria-labelledby="roles-heading" className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2
              id="roles-heading"
              className="font-display text-[28px] sm:text-[40px] font-semibold leading-[1.15] text-[var(--laut-dalam)]"
            >
              {t.roles.heading}
            </h2>
            <p className="mt-3 text-base text-[var(--laut-dalam-muted)] prose-measure">
              {t.roles.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Teacher Block */}
            <div className="lg:col-span-6 p-7 sm:p-9 rounded-[26px_14px_28px_16px] bg-white border border-[var(--laut-dalam-soft)] flex flex-col justify-between gap-7">
              <div className="space-y-4">
                <h3 className="font-display text-[28px] font-semibold text-[var(--laut-dalam)]">
                  {t.roles.teacherTitle}
                </h3>
                <p className="text-base text-[var(--laut-dalam-muted)] leading-relaxed prose-measure">
                  {t.roles.teacherBody}
                </p>
                <ul className="space-y-2.5 pt-2 text-[15px] text-[var(--laut-dalam)] list-disc pl-5">
                  {t.roles.teacherPoints.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
              <div>
                <Button variant="secondary" onClick={() => navigate('/untuk-guru')}>
                  {t.roles.teacherCta}
                </Button>
              </div>
            </div>

            {/* Parent Block */}
            <div className="lg:col-span-6 p-7 sm:p-9 rounded-[14px_26px_16px_28px] bg-[var(--pasir)] border border-[var(--laut-dalam-soft)] flex flex-col justify-between gap-7">
              <div className="space-y-4">
                <h3 className="font-display text-[28px] font-semibold text-[var(--laut-dalam)]">
                  {t.roles.parentTitle}
                </h3>
                <p className="text-base text-[var(--laut-dalam-muted)] leading-relaxed prose-measure">
                  {t.roles.parentBody}
                </p>
                <ul className="space-y-2.5 pt-2 text-[15px] text-[var(--laut-dalam)] list-disc pl-5">
                  {t.roles.parentPoints.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
              <div>
                <Button variant="secondary" onClick={() => navigate('/untuk-orang-tua')}>
                  {t.roles.parentCta}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CERITA SISWA: 3 short attributable quotes */}
      <section aria-labelledby="stories-heading" className="py-16 sm:py-20 bg-white border-y border-[var(--laut-dalam-soft)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="stories-heading"
            className="font-display text-[28px] sm:text-[40px] font-semibold leading-[1.15] text-[var(--laut-dalam)] mb-10"
          >
            {t.stories.heading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {STUDENT_STORIES.map((story) => (
              <figure
                key={story.id}
                className="md:col-span-4 flex flex-col justify-between pt-6 border-t border-[var(--laut-dalam-soft)]"
              >
                <blockquote className="text-[15px] sm:text-base text-[var(--laut-dalam)] leading-relaxed">
                  “{story.quote}”
                </blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold text-[var(--laut-dalam)] block">{story.name}</span>
                  <span className="text-[var(--laut-dalam-muted)]">
                    {story.grade} · {story.city}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HARGA & FAQ: 3 plans, comparison table, and FAQ accordion */}
      <section aria-labelledby="home-pricing" className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <PricingSection compactHeading />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[28px] font-semibold text-[var(--laut-dalam)]">
                Pertanyaan yang sering diajukan
              </h2>
              <p className="mt-2.5 text-[15px] text-[var(--laut-dalam-muted)]">
                Masih ada hal yang ingin ditanyakan tentang sekolah atau jaringan? Hubungi tim kami di halaman Bantuan.
              </p>
              <div className="mt-4">
                <Button variant="text" onClick={() => navigate('/bantuan')}>
                  Buka halaman bantuan
                </Button>
              </div>
            </div>
            <div className="lg:col-span-8">
              <Accordion items={FAQ_ITEMS} />
            </div>
          </div>
        </div>
      </section>

      {/* 8. PENUTUP: Single CTA with subtle contour lines */}
      <section aria-labelledby="closing-heading" className="px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden max-w-[1200px] mx-auto rounded-[32px_16px_36px_18px] bg-[var(--pasir)] border border-[var(--laut-dalam-soft)] px-7 py-12 sm:px-12 sm:py-16">
          {/* Subtle bathymetric contour lines (specific section only) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 300"
            fill="none"
            className="contour-decorative pointer-events-none absolute right-0 top-0 h-full w-auto opacity-45"
          >
            <path d="M460 320 C490 210, 610 150, 740 160 C820 166, 860 220, 840 310" stroke="#1F8A8A" strokeOpacity="0.35" strokeWidth="1.5" />
            <path d="M520 320 C550 230, 645 185, 745 196 C800 202, 830 245, 815 315" stroke="#12355B" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="5 5" />
            <path d="M585 320 C610 255, 680 225, 752 232" stroke="#1F8A8A" strokeOpacity="0.3" strokeWidth="1.2" />
          </svg>

          <div className="relative z-10 max-w-xl space-y-4">
            <h2
              id="closing-heading"
              className="font-display text-[28px] sm:text-[40px] font-semibold leading-[1.15] text-[var(--laut-dalam)]"
            >
              {t.closing.heading}
            </h2>
            <p className="text-base text-[var(--laut-dalam-muted)] prose-measure">
              {t.closing.body}
            </p>
            <div className="pt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/jelajah')}
              >
                {t.closing.cta}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
