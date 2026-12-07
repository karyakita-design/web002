import React from 'react';
import { Check, Compass, Lock } from 'lucide-react';
import { RegionData, TopicIsland } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';

interface RegionTopicMapProps {
  region: RegionData;
}

export function RegionTopicMap({ region }: RegionTopicMapProps) {
  const { completedTopics, navigate, locale } = useApp();

  const getTopicStatus = (topic: TopicIsland) => {
    const key = `${region.slug}:${topic.id}`;
    if (completedTopics[key]) return 'selesai' as const;
    const prereqsMet = topic.prerequisiteIds.every(
      (pid) => Boolean(completedTopics[`${region.slug}:${pid}`])
    );
    return prereqsMet ? ('siap' as const) : ('prasyarat' as const);
  };

  // Build SVG polyline path across topics
  const routePoints = region.topics
    .map((t) => `${t.mapPos.x},${t.mapPos.y}`)
    .join(' ');

  return (
    <div className="space-y-6">
      {/* Desktop / Tablet SVG Topic Island Map */}
      <div className="hidden md:block rounded-[26px_14px_28px_16px] bg-white border border-[var(--laut-dalam-soft)] overflow-hidden">
        <div className="px-6 py-3.5 border-b border-[var(--laut-dalam-soft)] bg-[var(--pasir)]/65 flex items-center justify-between text-xs text-[var(--laut-dalam-muted)]">
          <span className="font-medium text-[var(--laut-dalam)]">
            Peta rute topik — {locale === 'id' ? region.archipelagoName : region.archipelagoNameEn}
          </span>
          <span className="font-mono tabular-nums">{region.coordinates}</span>
        </div>

        <div className="bg-[var(--air-dangkal)]/60 chart-grid-bg p-4">
          <svg
            viewBox="0 0 700 320"
            role="img"
            aria-label={`Peta pulau topik untuk wilayah ${region.name}`}
            className="w-full h-auto block"
          >
            {/* Dashed expedition path connecting topics in order */}
            <polyline
              points={routePoints}
              fill="none"
              stroke="#1F8A8A"
              strokeWidth="3"
              strokeDasharray="8 7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {region.topics.map((topic, idx) => {
              const status = getTopicStatus(topic);
              const { x, y } = topic.mapPos;
              const isDone = status === 'selesai';
              const isReady = status === 'siap';

              return (
                <g
                  key={topic.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Pulau ${idx + 1}: ${topic.title}, ${topic.minutes} menit, status ${
                    isDone ? 'selesai' : isReady ? 'siap dipelajari' : 'prasyarat disarankan'
                  }`}
                  onClick={() => navigate(`/pelajaran/${region.slug}/${topic.id}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/pelajaran/${region.slug}/${topic.id}`);
                    }
                  }}
                  className="cursor-pointer outline-none group"
                >
                  {/* Island landmass blob */}
                  <ellipse
                    cx={x}
                    cy={y}
                    rx="54"
                    ry="32"
                    fill={isDone ? '#D5ECEC' : isReady ? '#F7F3EA' : '#FFFFFF'}
                    stroke={isDone ? '#1F8A8A' : isReady ? '#12355B' : '#8BA1B7'}
                    strokeWidth={isReady ? '2.2' : '1.6'}
                    strokeDasharray={status === 'prasyarat' ? '4 3' : undefined}
                  />
                  {/* Waypoint marker */}
                  <circle
                    cx={x}
                    cy={y - 4}
                    r="11"
                    fill={isDone ? '#156969' : isReady ? '#FFB703' : '#E6F2F3'}
                    stroke="#12355B"
                    strokeWidth="1.6"
                  />
                  <text
                    x={x}
                    y={y}
                    textAnchor="middle"
                    fill={isDone ? '#FFFFFF' : '#12355B'}
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {idx + 1}
                  </text>
                  <text
                    x={x}
                    y={y + 48}
                    textAnchor="middle"
                    fill="#12355B"
                    fontSize="12.5"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {topic.title.length > 26 ? `${topic.title.slice(0, 24)}…` : topic.title}
                  </text>
                  <text
                    x={x}
                    y={y + 64}
                    textAnchor="middle"
                    fill="#395575"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {topic.minutes} mnt · {isDone ? 'Selesai' : isReady ? 'Siap dimulai' : 'Prasyarat'}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Detailed Sequential Island List (always accessible + mobile-first vertical route) */}
      <ol className="relative space-y-4">
        <span
          aria-hidden="true"
          className="hidden sm:block absolute left-6 top-8 bottom-8 w-px border-l-2 border-dashed border-[var(--laguna)]/50"
        />
        {region.topics.map((topic, index) => {
          const status = getTopicStatus(topic);
          const completion = completedTopics[`${region.slug}:${topic.id}`];

          return (
            <li
              key={topic.id}
              className="relative sm:pl-14"
            >
              {/* Route step node */}
              <span
                aria-hidden="true"
                className={`hidden sm:flex absolute left-2.5 top-6 w-7 h-7 rounded-full items-center justify-center text-xs font-bold border-2 ${
                  status === 'selesai'
                    ? 'bg-[var(--laguna-dark)] border-[var(--laguna-dark)] text-white'
                    : status === 'siap'
                    ? 'bg-[var(--fajar)] border-[var(--laut-dalam)] text-[var(--laut-dalam)]'
                    : 'bg-white border-[var(--laut-dalam-soft)] text-[var(--laut-dalam-muted)]'
                }`}
              >
                {status === 'selesai' ? <Check className="w-3.5 h-3.5" /> : index + 1}
              </span>

              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[var(--laut-dalam-soft)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--laut-dalam-muted)] tabular-nums">
                    <span className="font-semibold text-[var(--laut-dalam)]">Pulau 0{index + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{topic.gradeDetail}</span>
                    <span aria-hidden="true">·</span>
                    <span>Estimasi {topic.minutes} menit</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-medium text-[var(--laut-dalam)]">
                      {status === 'selesai' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[var(--laguna-dark)]" aria-hidden="true" />
                          <span>Selesai ({completion?.score}/{completion?.totalQuestions})</span>
                        </>
                      ) : status === 'siap' ? (
                        <>
                          <Compass className="w-3.5 h-3.5 text-[var(--laguna-dark)]" aria-hidden="true" />
                          <span>Siap dipelajari</span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-3.5 h-3.5 text-[var(--laut-dalam-muted)]" aria-hidden="true" />
                          <span>Prasyarat disarankan</span>
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[var(--laut-dalam)]">
                    {locale === 'id' ? topic.title : topic.titleEn}
                  </h3>
                  <p className="text-sm text-[var(--laut-dalam-muted)] prose-measure">
                    {locale === 'id' ? topic.summary : topic.summaryEn}
                  </p>
                </div>

                <div className="shrink-0">
                  <Button
                    variant={status === 'siap' ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => navigate(`/pelajaran/${region.slug}/${topic.id}`)}
                  >
                    {status === 'selesai' ? 'Ulangi pulau' : 'Mulai pelajaran'}
                  </Button>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
