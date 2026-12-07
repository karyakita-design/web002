import React from 'react';
import { getRegionBySlug } from '../data/curriculum';
import { useApp } from '../context/AppContext';
import { RegionTopicMap } from '../components/peta/RegionTopicMap';
import { RouteProgressMarker } from '../components/pelajaran/RouteProgressMarker';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';

interface RegionPageProps {
  slug: string;
}

export function RegionPage({ slug }: RegionPageProps) {
  const { navigate, locale, completedTopics } = useApp();
  const region = getRegionBySlug(slug);

  if (!region) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          title="Wilayah tidak ditemukan di peta."
          description="Silakan pilih salah satu wilayah mata pelajaran yang tersedia di halaman Jelajah."
          primaryActionLabel="Kembali ke Jelajah"
          onPrimaryAction={() => navigate('/jelajah')}
        />
      </div>
    );
  }

  const nextTopic =
    region.topics.find((t) => !completedTopics[`${region.slug}:${t.id}`]) ?? region.topics[0];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Breadcrumb */}
      <nav aria-label="Jalur halaman" className="text-sm text-[var(--laut-dalam-muted)] flex items-center gap-2">
        <a
          href="/jelajah"
          onClick={(e) => {
            e.preventDefault();
            navigate('/jelajah');
          }}
          className="hover:text-[var(--laut-dalam)] underline-offset-4 hover:underline"
        >
          Jelajah Wilayah
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[var(--laut-dalam)] font-medium">
          {locale === 'id' ? region.name : region.nameEn}
        </span>
      </nav>

      {/* Region Header with subtle contour lines */}
      <header className="relative overflow-hidden rounded-[28px_14px_30px_16px] bg-[var(--pasir)] border border-[var(--laut-dalam-soft)] p-7 sm:p-10">
        <svg
          aria-hidden="true"
          viewBox="0 0 600 220"
          fill="none"
          className="contour-decorative pointer-events-none absolute right-0 top-0 h-full w-auto opacity-45"
        >
          <path d="M320 240 C350 140, 460 95, 590 115" stroke="#1F8A8A" strokeOpacity="0.35" strokeWidth="1.5" />
          <path d="M380 240 C405 165, 495 130, 595 148" stroke="#12355B" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="4 4" />
        </svg>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-sm text-[var(--laut-dalam-muted)] tabular-nums">
              {locale === 'id' ? region.gradeLabel : region.gradeLabelEn} · {region.topicCount} topik · Estimasi{' '}
              {region.estimatedHours} jam · {region.coordinates}
            </p>
            <h1 className="font-display text-4xl sm:text-[52px] font-semibold leading-[1.08] text-[var(--laut-dalam)]">
              {locale === 'id' ? region.archipelagoName : region.archipelagoNameEn}
            </h1>
            <p className="text-base text-[var(--laut-dalam-muted)] prose-measure">
              {locale === 'id' ? region.shortSummary : region.shortSummaryEn}
            </p>
            <p className="text-sm text-[var(--laut-dalam)] pt-1">
              <span className="font-semibold">Prasyarat disarankan:</span>{' '}
              <span className="text-[var(--laut-dalam-muted)]">
                {locale === 'id' ? region.prerequisitesSummary : region.prerequisitesSummaryEn}
              </span>
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate(`/pelajaran/${region.slug}/${nextTopic.id}`)}
            >
              Mulai: {nextTopic.title.split(' ').slice(0, 2).join(' ')}
            </Button>
          </div>
        </div>
      </header>

      {/* Route Progress Strip */}
      <div className="p-6 rounded-2xl bg-white border border-[var(--laut-dalam-soft)]">
        <RouteProgressMarker region={region} activeTopicId={nextTopic.id} />
      </div>

      {/* Topic Map + Sequence */}
      <section aria-labelledby="topic-map-heading" className="space-y-5">
        <h2 id="topic-map-heading" className="font-display text-[28px] font-semibold text-[var(--laut-dalam)]">
          Urutan pulau topik
        </h2>
        <RegionTopicMap region={region} />
      </section>
    </div>
  );
}
