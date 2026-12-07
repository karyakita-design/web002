import React from 'react';
import { RegionData } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';
import { IslandIcon } from './IslandIcon';

interface RegionCardProps {
  region: RegionData;
  className?: string;
}

const CORNER_SHAPES: Record<RegionData['cardCornerStyle'], string> = {
  'organic-a': 'rounded-[32px_12px_38px_16px]',
  'organic-b': 'rounded-[14px_34px_16px_32px]',
  'organic-c': 'rounded-[34px_20px_14px_34px]',
  'organic-d': 'rounded-[18px_32px_36px_12px]',
};

export function RegionCard({ region, className = '' }: RegionCardProps) {
  const { navigate, locale, t, completedTopics } = useApp();
  const completedInRegion = Object.values(completedTopics).filter(
    (item) => item.regionSlug === region.slug
  ).length;

  const surfaceClass =
    region.cardSurface === 'pasir' ? 'bg-[var(--pasir)]' : 'bg-white';

  return (
    <article
      className={[
        'group flex flex-col justify-between p-6 sm:p-7 border border-[var(--laut-dalam-soft)] transition-colors duration-150 hover:border-[var(--laguna)]',
        CORNER_SHAPES[region.cardCornerStyle],
        surfaceClass,
        className,
      ].join(' ')}
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-xs text-[var(--laut-dalam-muted)] tabular-nums mb-1.5">
              {locale === 'id' ? region.gradeLabel : region.gradeLabelEn} · {region.topicCount}{' '}
              {t.hero.topicsUnit} · {region.estimatedHours} {t.hero.hoursUnit}
            </p>
            <h3 className="font-display text-2xl font-semibold text-[var(--laut-dalam)]">
              {locale === 'id' ? region.name : region.nameEn}
            </h3>
          </div>
          <IslandIcon
            shape={region.islandShape}
            accent={completedInRegion > 0}
            className="w-20 h-14 shrink-0"
          />
        </div>

        <p className="text-[15px] text-[var(--laut-dalam-muted)] leading-relaxed prose-measure mb-5">
          {locale === 'id' ? region.shortSummary : region.shortSummaryEn}
        </p>
      </div>

      <div className="pt-4 border-t border-[var(--laut-dalam-soft)] flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-[var(--laut-dalam-muted)] tabular-nums">
          {completedInRegion > 0
            ? `${completedInRegion} dari ${region.topics.length} pulau sampel selesai`
            : `Mulai dari: ${locale === 'id' ? region.topics[0].title : region.topics[0].titleEn}`}
        </span>
        <button
          type="button"
          onClick={() => navigate(`/wilayah/${region.slug}`)}
          className="text-sm font-semibold text-[var(--laguna-dark)] hover:text-[var(--laut-dalam)] underline decoration-[rgba(21,105,105,0.4)] underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
        >
          {t.popular.openMap}
        </button>
      </div>
    </article>
  );
}
