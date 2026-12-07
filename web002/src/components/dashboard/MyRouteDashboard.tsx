import React from 'react';
import { REGIONS_DATASET } from '../../data/curriculum';
import { ACHIEVEMENT_BADGES } from '../../data/platformData';
import { useApp } from '../../context/AppContext';
import { EmptyState } from '../ui/EmptyState';
import { AchievementBadge } from '../ui/AchievementBadge';
import { RouteProgressMarker } from '../pelajaran/RouteProgressMarker';
import { Button } from '../ui/Button';

export function MyRouteDashboard() {
  const {
    completedTopics,
    miniLessonCompleted,
    earnedBadgeIds,
    navigate,
    loadSampleProgress,
    resetProgress,
    user,
    setAuthModalOpen,
  } = useApp();

  const records = Object.values(completedTopics);
  const totalSampleTopics = REGIONS_DATASET.regions.reduce((sum, r) => sum + r.topics.length, 0);
  const totalMinutes = records.reduce((sum, rec) => {
    const region = REGIONS_DATASET.regions.find((r) => r.slug === rec.regionSlug);
    const topic = region?.topics.find((t) => t.id === rec.topicId);
    return sum + (topic?.minutes ?? 12);
  }, miniLessonCompleted ? 5 : 0);

  const hasAnyRoute = records.length > 0 || miniLessonCompleted;

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--laut-dalam-soft)]">
        <div className="space-y-2">
          <h1 className="font-display text-4xl sm:text-[48px] font-semibold leading-[1.1] text-[var(--laut-dalam)]">
            {user ? `Rute belajar ${user.name.split(' ')[0]}` : 'Rute Saya'}
          </h1>
          <p className="text-base text-[var(--laut-dalam-muted)] prose-measure">
            Pantau pulau topik yang sudah ditempuh, lencana pencapaian, dan lanjutkan wilayah yang sedang berjalan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!user && (
            <Button variant="secondary" size="sm" onClick={() => setAuthModalOpen(true)}>
              Simpan ke akun
            </Button>
          )}
          {hasAnyRoute && (
            <Button variant="text" size="sm" onClick={resetProgress}>
              Kosongkan catatan
            </Button>
          )}
        </div>
      </div>

      {/* Empty State or Active Progress */}
      {!hasAnyRoute ? (
        <EmptyState
          title="Belum ada rute. Pilih wilayah pertamamu."
          description="Mulai dari pulau pembuka di Matematika, IPA, atau Bahasa. Setiap pos pemeriksaan yang selesai akan langsung tercatat di sini."
          primaryActionLabel="Pilih wilayah pertama"
          onPrimaryAction={() => navigate('/jelajah')}
          secondaryActionLabel="Muat contoh progres siswa"
          onSecondaryAction={loadSampleProgress}
        />
      ) : (
        <>
          {/* Concise Numeric Overview Strip (no cards inside cards, hairline divider) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[var(--laut-dalam-soft)]">
              <p className="text-sm text-[var(--laut-dalam-muted)]">Pulau selesai</p>
              <p className="mt-1 font-display text-4xl font-bold text-[var(--laut-dalam)] tabular-nums">
                {records.length}
                <span className="text-base font-sans font-normal text-[var(--laut-dalam-muted)] ml-1.5">
                  / {totalSampleTopics} pulau sampel
                </span>
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-[var(--laut-dalam-soft)]">
              <p className="text-sm text-[var(--laut-dalam-muted)]">Estimasi waktu ditempuh</p>
              <p className="mt-1 font-display text-4xl font-bold text-[var(--laut-dalam)] tabular-nums">
                {totalMinutes}
                <span className="text-base font-sans font-normal text-[var(--laut-dalam-muted)] ml-1.5">
                  menit
                </span>
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[var(--pasir)] border border-[var(--laut-dalam-soft)]">
              <p className="text-sm text-[var(--laut-dalam-muted)]">Lencana terbuka</p>
              <p className="mt-1 font-display text-4xl font-bold text-[var(--laut-dalam)] tabular-nums">
                {earnedBadgeIds.length}
                <span className="text-base font-sans font-normal text-[var(--laut-dalam-muted)] ml-1.5">
                  / {ACHIEVEMENT_BADGES.length} lencana
                </span>
              </p>
            </div>
          </div>

          {/* Active Region Route Progress List */}
          <section aria-labelledby="active-routes-heading" className="space-y-5">
            <h2 id="active-routes-heading" className="font-display text-2xl sm:text-[28px] font-semibold text-[var(--laut-dalam)]">
              Kemajuan per wilayah
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {REGIONS_DATASET.regions.map((region) => {
                const nextTopic =
                  region.topics.find((t) => !completedTopics[`${region.slug}:${t.id}`]) ??
                  region.topics[0];

                return (
                  <div
                    key={region.slug}
                    className="p-6 rounded-2xl bg-white border border-[var(--laut-dalam-soft)] flex flex-col justify-between gap-5"
                  >
                    <RouteProgressMarker region={region} activeTopicId={nextTopic.id} />

                    <div className="pt-4 border-t border-[var(--laut-dalam-soft)] flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs text-[var(--laut-dalam-muted)]">Pulau berikutnya</p>
                        <p className="text-sm font-semibold text-[var(--laut-dalam)] truncate">
                          {nextTopic.title}
                        </p>
                      </div>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => navigate(`/pelajaran/${region.slug}/${nextTopic.id}`)}
                      >
                        Lanjutkan rute
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      {/* Achievement Badges Section */}
      <section aria-labelledby="badges-heading" className="space-y-5">
        <div className="space-y-1">
          <h2 id="badges-heading" className="font-display text-2xl sm:text-[28px] font-semibold text-[var(--laut-dalam)]">
            Lencana pencapaian
          </h2>
          <p className="text-sm text-[var(--laut-dalam-muted)]">
            Lencana menandai tonggak perjalanan nyata dari pos pemeriksaan yang kamu tuntaskan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ACHIEVEMENT_BADGES.map((badge) => (
            <AchievementBadge
              key={badge.id}
              badge={badge}
              earned={earnedBadgeIds.includes(badge.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
