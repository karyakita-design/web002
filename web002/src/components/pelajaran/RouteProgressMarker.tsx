import React from 'react';
import { Check } from 'lucide-react';
import { RegionData } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';

interface RouteProgressMarkerProps {
  region: RegionData;
  activeTopicId?: string;
}

export function RouteProgressMarker({ region, activeTopicId }: RouteProgressMarkerProps) {
  const { completedTopics, navigate } = useApp();
  const completedCount = region.topics.filter(
    (t) => Boolean(completedTopics[`${region.slug}:${t.id}`])
  ).length;

  return (
    <div className="space-y-3" aria-label={`Progres rute ${region.name}`}>
      <div className="flex items-baseline justify-between gap-4 text-xs text-[var(--laut-dalam-muted)] tabular-nums">
        <span className="font-semibold text-[var(--laut-dalam)]">
          Penanda rute · {region.name}
        </span>
        <span>
          {completedCount} dari {region.topics.length} pulau selesai
        </span>
      </div>

      <div className="relative flex items-center justify-between gap-2">
        <span
          aria-hidden="true"
          className="absolute left-3 right-3 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-[var(--laguna)]/50"
        />
        {region.topics.map((topic, idx) => {
          const isDone = Boolean(completedTopics[`${region.slug}:${topic.id}`]);
          const isCurrent = topic.id === activeTopicId;
          return (
            <button
              key={topic.id}
              type="button"
              title={topic.title}
              aria-label={`Pulau ${idx + 1}: ${topic.title}`}
              onClick={() => navigate(`/pelajaran/${region.slug}/${topic.id}`)}
              className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 cursor-pointer transition-colors ${
                isCurrent
                  ? 'bg-[var(--fajar)] border-[var(--laut-dalam)] text-[var(--laut-dalam)]'
                  : isDone
                  ? 'bg-[var(--laguna-dark)] border-[var(--laguna-dark)] text-white'
                  : 'bg-white border-[var(--laut-dalam-soft)] text-[var(--laut-dalam-muted)] hover:border-[var(--laguna)]'
              }`}
            >
              {isDone && !isCurrent ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : idx + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
