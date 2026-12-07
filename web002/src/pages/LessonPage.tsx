import React, { useState } from 'react';
import { Play, Pause, Eye, EyeOff } from 'lucide-react';
import { getTopicByIds } from '../data/curriculum';
import { useApp } from '../context/AppContext';
import { RouteProgressMarker } from '../components/pelajaran/RouteProgressMarker';
import { CheckpointQuiz } from '../components/pelajaran/CheckpointQuiz';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';

interface LessonPageProps {
  regionSlug: string;
  topicId: string;
}

export function LessonPage({ regionSlug, topicId }: LessonPageProps) {
  const { navigate, recordTopicCompletion, dataSaver, toggleDataSaver } = useApp();
  const data = getTopicByIds(regionSlug, topicId);
  const [stage, setStage] = useState<'materi' | 'latihan' | 'kuis'>('materi');
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [revealedHints, setRevealedHints] = useState<Record<number, boolean>>({});
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>({});

  if (!data) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          title="Pulau pelajaran tidak ditemukan."
          description="Pilih topik dari peta wilayah untuk memulai perjalanan belajarmu."
          primaryActionLabel="Jelajah wilayah"
          onPrimaryAction={() => navigate('/jelajah')}
        />
      </div>
    );
  }

  const { region, topic, index } = data;
  const nextTopic = region.topics[index + 1];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Breadcrumb */}
      <nav aria-label="Jalur pelajaran" className="text-sm text-[var(--laut-dalam-muted)] flex flex-wrap items-center gap-2">
        <a
          href="/jelajah"
          onClick={(e) => {
            e.preventDefault();
            navigate('/jelajah');
          }}
          className="hover:text-[var(--laut-dalam)] hover:underline underline-offset-4"
        >
          Jelajah
        </a>
        <span aria-hidden="true">/</span>
        <a
          href={`/wilayah/${region.slug}`}
          onClick={(e) => {
            e.preventDefault();
            navigate(`/wilayah/${region.slug}`);
          }}
          className="hover:text-[var(--laut-dalam)] hover:underline underline-offset-4"
        >
          {region.name}
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[var(--laut-dalam)] font-medium">{topic.title}</span>
      </nav>

      {/* Route Progress Marker */}
      <div className="p-5 rounded-2xl bg-white border border-[var(--laut-dalam-soft)]">
        <RouteProgressMarker region={region} activeTopicId={topic.id} />
      </div>

      {/* Lesson Header + Stage Switcher */}
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-sm text-[var(--laut-dalam-muted)] tabular-nums">
            {region.name} · {topic.gradeDetail} · Pulau 0{index + 1} · Estimasi {topic.minutes} menit
          </p>
          <h1 className="font-display text-3xl sm:text-[44px] font-semibold leading-[1.1] text-[var(--laut-dalam)]">
            {topic.title}
          </h1>
          <p className="text-base text-[var(--laut-dalam-muted)] prose-measure">{topic.summary}</p>
        </div>

        {/* Interactive Stage Tabs */}
        <div
          role="tablist"
          aria-label="Tahap pelajaran"
          className="inline-flex flex-wrap gap-1.5 p-1 rounded-md bg-white border border-[var(--laut-dalam-soft)]"
        >
          {(
            [
              { id: 'materi', label: '1. Ringkasan & Visual' },
              { id: 'latihan', label: '2. Latihan Terpandu' },
              { id: 'kuis', label: '3. Pos Pemeriksaan' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={stage === tab.id}
              onClick={() => setStage(tab.id)}
              className={`px-4 py-2 text-sm font-medium rounded-sm cursor-pointer transition-colors whitespace-nowrap ${
                stage === tab.id
                  ? 'bg-[var(--laut-dalam)] text-white'
                  : 'text-[var(--laut-dalam-muted)] hover:text-[var(--laut-dalam)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stage 1: Ringkasan & Lightweight Video/Visual */}
      {stage === 'materi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            {/* Lightweight Video / Visual Concept Box respecting Mode Hemat Data */}
            <div className="rounded-2xl bg-[var(--laut-dalam)] text-white overflow-hidden border border-[var(--laut-dalam)]">
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between gap-4 text-xs text-white/75 tabular-nums">
                  <span>{dataSaver ? 'Tampilan teks ringan (Mode hemat data)' : `Penjelasan terpandu · ${topic.videoDuration}`}</span>
                  <button
                    type="button"
                    onClick={toggleDataSaver}
                    className="underline underline-offset-4 hover:text-white cursor-pointer"
                  >
                    {dataSaver ? 'Muat visual penuh' : 'Aktifkan hemat data'}
                  </button>
                </div>

                {!dataSaver && (
                  <div className="rounded-xl bg-white/10 p-5 border border-white/15">
                    <svg viewBox="0 0 460 140" fill="none" className="w-full h-auto" aria-hidden="true">
                      <path
                        d="M30 98 C120 35, 220 35, 310 85 C360 112, 405 90, 435 58"
                        stroke="#FFB703"
                        strokeWidth="2.5"
                        strokeDasharray="7 6"
                      />
                      <circle cx="30" cy="98" r="7" fill="#1F8A8A" stroke="#FFFFFF" strokeWidth="2" />
                      <circle cx="220" cy="54" r="8" fill="#FFB703" stroke="#12355B" strokeWidth="2" />
                      <circle cx="435" cy="58" r="7" fill="#FFFFFF" stroke="#1F8A8A" strokeWidth="2" />
                      <text x="30" y="124" fill="#E6F2F3" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
                        Konsep awal
                      </text>
                      <text x="220" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                        Inti gagasan: {topic.title}
                      </text>
                      <text x="435" y="84" textAnchor="end" fill="#E6F2F3" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
                        Pos pemeriksaan
                      </text>
                    </svg>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setVideoPlaying((p) => !p)}
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[var(--fajar)] text-[var(--laut-dalam)] text-sm font-semibold cursor-pointer hover:opacity-95"
                  >
                    {videoPlaying ? <Pause className="w-4 h-4" aria-hidden="true" /> : <Play className="w-4 h-4" aria-hidden="true" />}
                    {videoPlaying ? 'Jeda narasi audio/teks' : 'Putar ringkasan terpandu'}
                  </button>
                  <span className="text-xs text-white/75">
                    {videoPlaying ? 'Sedang berjalan — ikuti 3 poin kunci di samping' : 'Hemat kuota (~180 KB)'}
                  </span>
                </div>
              </div>
            </div>

            {/* Key Concepts List */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[var(--laut-dalam-soft)] space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[var(--laut-dalam)]">
                Poin kunci yang perlu diingat
              </h2>
              <ol className="space-y-4">
                {topic.keyConcepts.map((concept, idx) => (
                  <li key={concept} className="flex items-start gap-4">
                    <span className="font-display text-lg font-bold text-[var(--laguna-dark)] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="text-[15px] text-[var(--laut-dalam)] leading-relaxed prose-measure">
                      {concept}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="pt-4 border-t border-[var(--laut-dalam-soft)] flex justify-end">
                <Button variant="primary" onClick={() => setStage('latihan')}>
                  Lanjut ke latihan terpandu
                </Button>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 p-6 rounded-2xl bg-[var(--pasir)] border border-[var(--laut-dalam-soft)] space-y-4">
            <h2 className="font-display text-xl font-semibold text-[var(--laut-dalam)]">
              Catatan ekspedisi pulau ini
            </h2>
            <p className="text-sm text-[var(--laut-dalam-muted)] leading-relaxed">
              Baca 3 poin kunci di sebelah kiri, uji satu contoh terpandu, lalu selesaikan {topic.quiz.length} soal pos pemeriksaan untuk mencatat rute ini di Rute Saya.
            </p>
            <div className="pt-3 border-t border-[var(--laut-dalam-soft)] flex flex-col gap-2.5">
              <Button variant="secondary" size="sm" onClick={() => setStage('kuis')}>
                Langsung ke pos pemeriksaan
              </Button>
            </div>
          </aside>
        </div>
      )}

      {/* Stage 2: Latihan Terpandu */}
      {stage === 'latihan' && (
        <div className="max-w-3xl space-y-6">
          {topic.guidedSteps.map((step, idx) => (
            <div
              key={step.prompt}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-[var(--laut-dalam-soft)] space-y-4"
            >
              <p className="text-xs text-[var(--laut-dalam-muted)] tabular-nums">
                Latihan terpandu {idx + 1} dari {topic.guidedSteps.length}
              </p>
              <p className="text-lg font-medium text-[var(--laut-dalam)] leading-snug">
                {step.prompt}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setRevealedHints((prev) => ({ ...prev, [idx]: !prev[idx] }))
                  }
                >
                  {revealedHints[idx] ? <EyeOff className="w-4 h-4" aria-hidden="true" /> : <Eye className="w-4 h-4" aria-hidden="true" />}
                  {revealedHints[idx] ? 'Sembunyikan petunjuk' : 'Lihat petunjuk'}
                </Button>
                <Button
                  variant="text"
                  size="sm"
                  onClick={() =>
                    setRevealedAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }))
                  }
                >
                  {revealedAnswers[idx] ? 'Tutup pembahasan' : 'Cocokkan jawaban'}
                </Button>
              </div>

              {revealedHints[idx] && (
                <p className="p-4 rounded-lg bg-[var(--pasir)] border border-[var(--laut-dalam-soft)] text-sm text-[var(--laut-dalam)]">
                  <span className="font-semibold">Petunjuk:</span> {step.hint}
                </p>
              )}

              {revealedAnswers[idx] && (
                <p className="p-4 rounded-lg bg-[var(--laguna-soft)]/50 border border-[var(--laguna)]/40 text-sm text-[var(--laut-dalam)]">
                  <span className="font-semibold">Jawaban:</span> {step.answer}
                </p>
              )}
            </div>
          ))}

          <div className="flex items-center justify-between pt-2">
            <Button variant="secondary" onClick={() => setStage('materi')}>
              Kembali ke ringkasan
            </Button>
            <Button variant="primary" onClick={() => setStage('kuis')}>
              Masuk pos pemeriksaan
            </Button>
          </div>
        </div>
      )}

      {/* Stage 3: Pos Pemeriksaan (Kuis) */}
      {stage === 'kuis' && (
        <div className="max-w-3xl">
          <CheckpointQuiz
            key={`${region.slug}-${topic.id}`}
            questions={topic.quiz}
            onComplete={(score, total) => recordTopicCompletion(region.slug, topic.id, score, total)}
            nextTopicLabel={nextTopic?.title}
            onNextTopic={
              nextTopic
                ? () => {
                    setStage('materi');
                    navigate(`/pelajaran/${region.slug}/${nextTopic.id}`);
                  }
                : undefined
            }
          />
        </div>
      )}
    </div>
  );
}
