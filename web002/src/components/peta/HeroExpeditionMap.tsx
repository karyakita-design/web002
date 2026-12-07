import React, { useState } from 'react';
import { REGIONS_DATASET, RegionData } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';
import { IslandIcon } from './IslandIcon';

export function HeroExpeditionMap() {
  const { navigate, locale, t, completedTopics } = useApp();
  const featuredRegions = REGIONS_DATASET.regions.filter((r) => r.heroFeatured);
  const [activeSlug, setActiveSlug] = useState<string>(featuredRegions[0]?.slug ?? 'matematika');

  const activeRegion: RegionData =
    featuredRegions.find((r) => r.slug === activeSlug) ?? featuredRegions[0];

  const getRegionCompletedCount = (slug: string) =>
    Object.values(completedTopics).filter((rec) => rec.regionSlug === slug).length;

  return (
    <div className="flex flex-col h-full">
      {/* Desktop & Tablet Interactive SVG Cartography Chart */}
      <div className="hidden sm:flex flex-col h-full rounded-[26px_16px_30px_18px] bg-white border border-[var(--laut-dalam-soft)] overflow-hidden">
        {/* Subtle chart coordinate bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--laut-dalam-soft)] bg-[var(--pasir)]/70 text-xs text-[var(--laut-dalam-muted)]">
          <span className="font-medium text-[var(--laut-dalam)]">{t.hero.mapTitle}</span>
          <span className="font-mono tabular-nums">{activeRegion.coordinates}</span>
        </div>

        {/* Main SVG Interactive Ocean Chart */}
        <div className="relative flex-1 bg-[var(--air-dangkal)]/65 chart-grid-bg min-h-[340px]">
          <svg
            viewBox="0 0 680 390"
            role="img"
            aria-label="Peta ekspedisi interaktif Atlas Belajar menampilkan Kepulauan Matematika, Kepulauan IPA, dan Kepulauan Bahasa yang terhubung oleh rute putus-putus."
            className="w-full h-full block select-none"
          >
            {/* Subtle bathymetric ocean contour lines */}
            <g className="contour-decorative" fill="none" stroke="#12355B" strokeOpacity="0.09" strokeWidth="1.2">
              <path d="M 32 300 C 68 205, 165 182, 224 238 C 266 278, 222 355, 118 352 C 55 350, 18 334, 32 300 Z" />
              <path d="M 244 166 C 258 98, 365 76, 424 128 C 464 164, 444 236, 355 246 C 282 254, 232 222, 244 166 Z" />
              <path d="M 454 228 C 468 158, 578 142, 636 196 C 670 228, 646 312, 558 318 C 492 322, 444 282, 454 228 Z" />
            </g>

            {/* Coordinate ticks on chart frame */}
            <g fill="#395575" fillOpacity="0.65" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              <text x="16" y="24">04°S</text>
              <text x="16" y="196">06°S</text>
              <text x="16" y="368">08°S</text>
              <text x="122" y="24" textAnchor="middle">106°E</text>
              <text x="344" y="24" textAnchor="middle">112°E</text>
              <text x="548" y="24" textAnchor="middle">118°E</text>
            </g>

            {/* Single main load animation: Expedition dashed route */}
            <path
              d={REGIONS_DATASET.heroRoutePath}
              fill="none"
              stroke="#1F8A8A"
              strokeOpacity="0.22"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d={REGIONS_DATASET.heroRoutePath}
              fill="none"
              stroke="#1F8A8A"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray="8 7"
            />
            {/* Overlay draw-once stroke that animates smoothly on initial load */}
            <path
              d={REGIONS_DATASET.heroRoutePath}
              fill="none"
              stroke="#12355B"
              strokeOpacity="0.55"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="hero-route-animate"
            />

            {/* Island 1: Matematika (West Archipelago) */}
            {(() => {
              const r = featuredRegions[0];
              const isSelected = activeSlug === r.slug;
              return (
                <g
                  role="button"
                  tabIndex={0}
                  aria-label={`${r.archipelagoName}: ${r.topicCount} topik, ${r.estimatedHours} jam. Tekan Enter untuk membuka wilayah.`}
                  aria-pressed={isSelected}
                  onMouseEnter={() => setActiveSlug(r.slug)}
                  onFocus={() => setActiveSlug(r.slug)}
                  onClick={() => setActiveSlug(r.slug)}
                  onDoubleClick={() => navigate(`/wilayah/${r.slug}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/wilayah/${r.slug}`);
                    }
                  }}
                  className="cursor-pointer transition-transform duration-150 outline-none"
                  style={{
                    transformOrigin: '125px 256px',
                    transform: isSelected ? 'translateY(-3px)' : 'translateY(0)',
                  }}
                >
                  {/* Coastal shallow halo */}
                  <path
                    d="M 54 274 C 46 236, 82 204, 130 202 C 176 200, 208 228, 200 264 C 192 298, 152 316, 108 310 C 74 306, 58 296, 54 274 Z"
                    fill={isSelected ? '#D5ECEC' : '#F7F3EA'}
                    stroke={isSelected ? '#1F8A8A' : '#12355B'}
                    strokeWidth={isSelected ? '2.4' : '1.6'}
                  />
                  {/* Inner elevation contour */}
                  <path
                    d="M 84 266 C 84 242, 108 226, 136 230 C 164 234, 174 256, 162 276 C 148 292, 86 286, 84 266 Z"
                    fill="none"
                    stroke="#1F8A8A"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  {/* Secondary islet */}
                  <path
                    d="M 192 296 C 194 285, 210 282, 219 290 C 225 296, 220 308, 208 308 C 198 308, 191 303, 192 296 Z"
                    fill={isSelected ? '#D5ECEC' : '#F7F3EA'}
                    stroke="#12355B"
                    strokeWidth="1.4"
                  />
                  {/* Main waypoint pin */}
                  <circle
                    cx="122"
                    cy="252"
                    r={isSelected ? '7.5' : '6'}
                    fill={isSelected ? '#FFB703' : '#FFFFFF'}
                    stroke="#12355B"
                    strokeWidth="2"
                  />
                  {/* Topic sub-waypoints */}
                  <circle cx="158" cy="244" r="3" fill="#1F8A8A" />
                  <circle cx="148" cy="276" r="3" fill="#1F8A8A" />
                  {/* Label */}
                  <text
                    x="126"
                    y="334"
                    textAnchor="middle"
                    fill="#12355B"
                    fontSize="15"
                    fontWeight="700"
                    fontFamily="Fraunces, Georgia, serif"
                  >
                    {locale === 'id' ? r.name : r.nameEn}
                  </text>
                  <text
                    x="126"
                    y="351"
                    textAnchor="middle"
                    fill="#395575"
                    fontSize="11.5"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {r.topicCount} {t.hero.topicsUnit} · {r.estimatedHours} {t.hero.hoursUnit}
                  </text>
                </g>
              );
            })()}

            {/* Island 2: IPA (North-Center Archipelago) */}
            {(() => {
              const r = featuredRegions[1];
              const isSelected = activeSlug === r.slug;
              return (
                <g
                  role="button"
                  tabIndex={0}
                  aria-label={`${r.archipelagoName}: ${r.topicCount} topik, ${r.estimatedHours} jam. Tekan Enter untuk membuka wilayah.`}
                  aria-pressed={isSelected}
                  onMouseEnter={() => setActiveSlug(r.slug)}
                  onFocus={() => setActiveSlug(r.slug)}
                  onClick={() => setActiveSlug(r.slug)}
                  onDoubleClick={() => navigate(`/wilayah/${r.slug}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/wilayah/${r.slug}`);
                    }
                  }}
                  className="cursor-pointer transition-transform duration-150 outline-none"
                  style={{
                    transformOrigin: '344px 162px',
                    transform: isSelected ? 'translateY(-3px)' : 'translateY(0)',
                  }}
                >
                  <path
                    d="M 272 174 C 266 136, 302 104, 348 106 C 392 108, 422 138, 412 176 C 402 212, 360 222, 318 214 C 288 208, 276 196, 272 174 Z"
                    fill={isSelected ? '#D5ECEC' : '#F7F3EA'}
                    stroke={isSelected ? '#1F8A8A' : '#12355B'}
                    strokeWidth={isSelected ? '2.4' : '1.6'}
                  />
                  <path
                    d="M 416 144 C 419 131, 438 128, 447 138 C 454 146, 448 161, 434 162 C 422 162, 414 154, 416 144 Z"
                    fill={isSelected ? '#D5ECEC' : '#F7F3EA'}
                    stroke="#12355B"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M 304 168 C 308 144, 336 132, 364 140 C 386 146, 386 176, 358 186 C 330 194, 300 186, 304 168 Z"
                    fill="none"
                    stroke="#1F8A8A"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="344"
                    cy="166"
                    r={isSelected ? '7.5' : '6'}
                    fill={isSelected ? '#FFB703' : '#FFFFFF'}
                    stroke="#12355B"
                    strokeWidth="2"
                  />
                  <circle cx="316" cy="154" r="3" fill="#1F8A8A" />
                  <circle cx="376" cy="176" r="3" fill="#1F8A8A" />
                  <text
                    x="346"
                    y="88"
                    textAnchor="middle"
                    fill="#12355B"
                    fontSize="15"
                    fontWeight="700"
                    fontFamily="Fraunces, Georgia, serif"
                  >
                    {locale === 'id' ? r.name : r.nameEn}
                  </text>
                  <text
                    x="346"
                    y="102"
                    textAnchor="middle"
                    fill="#395575"
                    fontSize="11.5"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {r.topicCount} {t.hero.topicsUnit} · {r.estimatedHours} {t.hero.hoursUnit}
                  </text>
                </g>
              );
            })()}

            {/* Island 3: Bahasa (East Archipelago) */}
            {(() => {
              const r = featuredRegions[2];
              const isSelected = activeSlug === r.slug;
              return (
                <g
                  role="button"
                  tabIndex={0}
                  aria-label={`${r.archipelagoName}: ${r.topicCount} topik, ${r.estimatedHours} jam. Tekan Enter untuk membuka wilayah.`}
                  aria-pressed={isSelected}
                  onMouseEnter={() => setActiveSlug(r.slug)}
                  onFocus={() => setActiveSlug(r.slug)}
                  onClick={() => setActiveSlug(r.slug)}
                  onDoubleClick={() => navigate(`/wilayah/${r.slug}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/wilayah/${r.slug}`);
                    }
                  }}
                  className="cursor-pointer transition-transform duration-150 outline-none"
                  style={{
                    transformOrigin: '548px 232px',
                    transform: isSelected ? 'translateY(-3px)' : 'translateY(0)',
                  }}
                >
                  <path
                    d="M 480 242 C 474 206, 514 176, 560 180 C 606 184, 634 218, 622 254 C 610 288, 566 296, 526 286 C 494 278, 484 264, 480 242 Z"
                    fill={isSelected ? '#D5ECEC' : '#F7F3EA'}
                    stroke={isSelected ? '#1F8A8A' : '#12355B'}
                    strokeWidth={isSelected ? '2.4' : '1.6'}
                  />
                  <path
                    d="M 514 236 C 520 212, 550 202, 578 212 C 596 220, 594 248, 568 256 C 542 264, 508 254, 514 236 Z"
                    fill="none"
                    stroke="#1F8A8A"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                    strokeDasharray="3 2"
                  />
                  <circle
                    cx="548"
                    cy="228"
                    r={isSelected ? '7.5' : '6'}
                    fill={isSelected ? '#FFB703' : '#FFFFFF'}
                    stroke="#12355B"
                    strokeWidth="2"
                  />
                  <circle cx="582" cy="242" r="3" fill="#1F8A8A" />
                  <circle cx="524" cy="252" r="3" fill="#1F8A8A" />
                  <text
                    x="554"
                    y="314"
                    textAnchor="middle"
                    fill="#12355B"
                    fontSize="15"
                    fontWeight="700"
                    fontFamily="Fraunces, Georgia, serif"
                  >
                    {locale === 'id' ? r.name : r.nameEn}
                  </text>
                  <text
                    x="554"
                    y="331"
                    textAnchor="middle"
                    fill="#395575"
                    fontSize="11.5"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {r.topicCount} {t.hero.topicsUnit} · {r.estimatedHours} {t.hero.hoursUnit}
                  </text>
                </g>
              );
            })()}

            {/* Minimalist Nautical Compass Rose (bottom-left) */}
            <g transform="translate(56, 72)" aria-hidden="true">
              <circle cx="0" cy="0" r="22" fill="#FFFFFF" fillOpacity="0.82" stroke="#12355B" strokeOpacity="0.3" strokeWidth="1.2" />
              <path d="M 0 -16 L 3.8 0 L 0 16 L -3.8 0 Z" fill="#12355B" />
              <path d="M 0 -16 L 3.8 0 L 0 0 Z" fill="#1F8A8A" />
              <path d="M -14 0 L 0 -3 L 14 0 L 0 3 Z" fill="#12355B" fillOpacity="0.3" />
              <text x="0" y="-26" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#12355B" fontFamily="Plus Jakarta Sans, sans-serif">
                U
              </text>
            </g>
          </svg>
        </div>

        {/* Docked Cartographer Inspection Strip */}
        <div className="px-5 py-4 bg-white border-t border-[var(--laut-dalam-soft)] flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <h2 className="font-display text-lg font-semibold text-[var(--laut-dalam)]">
                {locale === 'id' ? activeRegion.archipelagoName : activeRegion.archipelagoNameEn}
              </h2>
              <span className="text-xs text-[var(--laut-dalam-muted)] tabular-nums">
                {locale === 'id' ? activeRegion.gradeLabel : activeRegion.gradeLabelEn} · {activeRegion.topicCount}{' '}
                {t.hero.topicsUnit} · {activeRegion.estimatedHours} {t.hero.hoursUnit}
              </span>
            </div>
            <p className="mt-1 text-sm text-[var(--laut-dalam-muted)] truncate">
              {activeRegion.topics
                .slice(0, 3)
                .map((topic) => (locale === 'id' ? topic.title : topic.titleEn))
                .join(' · ')}
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate(`/wilayah/${activeRegion.slug}`)}
          >
            {t.hero.openRegion}
          </Button>
        </div>
      </div>

      {/* Mobile-first (<640px): Vertical Expedition Route List */}
      <div className="sm:hidden rounded-[22px_14px_24px_14px] bg-white border border-[var(--laut-dalam-soft)] p-5">
        <div className="flex items-center justify-between mb-4">
          <span className="font-display text-base font-semibold text-[var(--laut-dalam)]">
            {t.hero.mapTitle}
          </span>
          <span className="text-xs text-[var(--laut-dalam-muted)]">3 wilayah utama</span>
        </div>

        <ol className="relative space-y-4">
          {/* Vertical dashed route spine */}
          <span
            aria-hidden="true"
            className="absolute left-5 top-6 bottom-6 w-px border-l-2 border-dashed border-[var(--laguna)]/60"
          />
          {featuredRegions.map((region) => {
            const doneCount = getRegionCompletedCount(region.slug);
            return (
              <li key={region.slug} className="relative pl-12">
                <span
                  aria-hidden="true"
                  className="absolute left-3 top-3.5 w-4 h-4 rounded-full bg-[var(--fajar)] border-2 border-[var(--laut-dalam)]"
                />
                <button
                  type="button"
                  onClick={() => navigate(`/wilayah/${region.slug}`)}
                  className="w-full text-left p-3.5 rounded-xl bg-[var(--pasir)]/80 border border-[var(--laut-dalam-soft)] hover:border-[var(--laguna)] cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-base font-semibold text-[var(--laut-dalam)]">
                        {locale === 'id' ? region.archipelagoName : region.archipelagoNameEn}
                      </p>
                      <p className="text-xs text-[var(--laut-dalam-muted)] tabular-nums mt-0.5">
                        {region.topicCount} {t.hero.topicsUnit} · {region.estimatedHours} {t.hero.hoursUnit}
                        {doneCount > 0 ? ` · ${doneCount} selesai` : ''}
                      </p>
                    </div>
                    <IslandIcon shape={region.islandShape} className="w-12 h-9 shrink-0" />
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
