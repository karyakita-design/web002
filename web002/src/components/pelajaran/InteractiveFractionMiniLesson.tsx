import React, { useState } from 'react';
import { Check, RotateCcw, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';

interface MiniQuestion {
  id: string;
  prompt: string;
  options: Array<{ label: string; isCorrect: boolean; feedback: string }>;
}

const MINI_QUESTIONS: MiniQuestion[] = [
  {
    id: 'q1',
    prompt: 'Jika 3 dari 4 bagian layar kapal berwarna biru (3/4), berapa bagian yang berwarna biru bila layar dibagi menjadi 8 bagian sama besar?',
    options: [
      {
        label: '4/8 bagian',
        isCorrect: false,
        feedback: 'Belum tepat. 4/8 setara dengan 1/2 (setengah layar), masih lebih kecil dari 3/4.',
      },
      {
        label: '6/8 bagian',
        isCorrect: true,
        feedback: 'Tepat. Karena penyebut dikali 2 (4 × 2 = 8), pembilang juga dikali 2 (3 × 2 = 6), sehingga 3/4 senilai dengan 6/8.',
      },
      {
        label: '7/8 bagian',
        isCorrect: false,
        feedback: 'Hampir. Coba geser pembagian layar di sebelah kiri ke 8 bagian dan hitung blok birunya.',
      },
    ],
  },
  {
    id: 'q2',
    prompt: 'Sebuah perahu menyelesaikan 1/3 rute pagi ini dan 1/6 rute siang ini. Total bagian rute yang sudah ditempuh adalah...',
    options: [
      {
        label: '2/9 rute',
        isCorrect: false,
        feedback: 'Hati-hati: penyebut tidak langsung dijumlahkan (3 + 6). Samakan penyebut terlebih dahulu ke 6.',
      },
      {
        label: '1/2 rute',
        isCorrect: true,
        feedback: 'Tepat. Ubah 1/3 menjadi 2/6, lalu 2/6 + 1/6 = 3/6 yang disederhanakan menjadi 1/2.',
      },
      {
        label: '5/6 rute',
        isCorrect: false,
        feedback: 'Coba periksa lagi: 1/3 = 2/6, jadi 2/6 + 1/6 menghasilkan 3/6, bukan 5/6.',
      },
    ],
  },
];

export function InteractiveFractionMiniLesson() {
  const { markMiniLessonCompleted, miniLessonCompleted, navigate } = useApp();
  // Visual explorer: 3/4 scaled by multiplier 1 (4 parts), 2 (8 parts), or 3 (12 parts)
  const [scaleMultiplier, setScaleMultiplier] = useState<1 | 2 | 3>(1);
  const [activeQIndex, setActiveQIndex] = useState<number>(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);

  const totalSlices = 4 * scaleMultiplier;
  const shadedSlices = 3 * scaleMultiplier;

  const currentQ = MINI_QUESTIONS[activeQIndex];
  const selectedOption = selectedOptionIdx !== null ? currentQ.options[selectedOptionIdx] : null;
  const allSolved = solvedIds.length === MINI_QUESTIONS.length || miniLessonCompleted;

  const handleSelectOption = (optIdx: number) => {
    setSelectedOptionIdx(optIdx);
    const chosen = currentQ.options[optIdx];
    if (chosen.isCorrect && !solvedIds.includes(currentQ.id)) {
      const nextSolved = [...solvedIds, currentQ.id];
      setSolvedIds(nextSolved);
      if (nextSolved.length === MINI_QUESTIONS.length) {
        markMiniLessonCompleted();
      }
    }
  };

  const handleNextQuestion = () => {
    setSelectedOptionIdx(null);
    setActiveQIndex((prev) => (prev + 1) % MINI_QUESTIONS.length);
  };

  const handleReset = () => {
    setScaleMultiplier(1);
    setActiveQIndex(0);
    setSelectedOptionIdx(null);
    setSolvedIds([]);
  };

  return (
    <div className="rounded-[28px_14px_30px_16px] bg-white border border-[var(--laut-dalam-soft)] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Zone: Interactive Visual Fraction Stage */}
        <div className="lg:col-span-6 p-6 sm:p-8 bg-[var(--pasir)]/75 border-b lg:border-b-0 lg:border-r border-[var(--laut-dalam-soft)] flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs text-[var(--laut-dalam-muted)] tabular-nums mb-1.5">
              Matematika · Kelas 7 SMP · Estimasi 3 menit
            </p>
            <h3 className="font-display text-2xl font-semibold text-[var(--laut-dalam)]">
              Pecahan senilai pada layar kapal
            </h3>
            <p className="mt-2 text-sm text-[var(--laut-dalam-muted)] leading-relaxed">
              Ubah jumlah potongan layar di bawah ini. Perhatikan bahwa luas bagian berwarna biru tetap sama meskipun angka pembilang dan penyebut berubah.
            </p>
          </div>

          {/* Interactive SVG Fraction Bar / Sail Visual */}
          <div className="py-2">
            <div className="flex items-baseline justify-between mb-3">
              <span className="text-sm font-medium text-[var(--laut-dalam)]">
                Bagian terarsir
              </span>
              <span className="font-display text-2xl font-bold text-[var(--laut-dalam)] tabular-nums">
                {shadedSlices}/{totalSlices}
                <span className="text-sm font-sans font-normal text-[var(--laut-dalam-muted)] ml-2">
                  (sama dengan 3/4)
                </span>
              </span>
            </div>

            <svg
              viewBox="0 0 480 96"
              role="img"
              aria-label={`Diagram batang pecahan menampilkan ${shadedSlices} dari ${totalSlices} bagian terarsir, senilai dengan tiga per empat.`}
              className="w-full h-auto block"
            >
              {Array.from({ length: totalSlices }).map((_, i) => {
                const segWidth = 464 / totalSlices;
                const x = 8 + i * segWidth;
                const isShaded = i < shadedSlices;
                return (
                  <rect
                    key={i}
                    x={x}
                    y={12}
                    width={Math.max(segWidth - 3, 4)}
                    height={56}
                    rx={4}
                    fill={isShaded ? '#1F8A8A' : '#FFFFFF'}
                    stroke="#12355B"
                    strokeWidth="1.4"
                  />
                );
              })}
              {/* 3/4 reference bracket underneath */}
              <line x1="8" y1="80" x2="354" y2="80" stroke="#12355B" strokeWidth="1.5" />
              <line x1="8" y1="75" x2="8" y2="85" stroke="#12355B" strokeWidth="1.5" />
              <line x1="354" y1="75" x2="354" y2="85" stroke="#12355B" strokeWidth="1.5" />
              <text x="181" y="93" textAnchor="middle" fontSize="11.5" fill="#12355B" fontFamily="Plus Jakarta Sans, sans-serif">
                Luas tetap 75% (3/4 layar)
              </text>
            </svg>

            {/* Interactive Denominator Segmented Controls */}
            <div className="mt-5">
              <span className="block text-xs font-medium text-[var(--laut-dalam-muted)] mb-2">
                Bagi layar menjadi:
              </span>
              <div className="inline-flex items-center gap-1 p-1 rounded-md bg-[var(--air-dangkal)] border border-[var(--laut-dalam-soft)]">
                {([1, 2, 3] as const).map((mult) => {
                  const denom = 4 * mult;
                  const active = scaleMultiplier === mult;
                  return (
                    <button
                      key={mult}
                      type="button"
                      onClick={() => setScaleMultiplier(mult)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 text-sm font-medium rounded-sm cursor-pointer transition-colors tabular-nums ${
                        active
                          ? 'bg-[var(--laut-dalam)] text-white'
                          : 'text-[var(--laut-dalam)] hover:bg-white'
                      }`}
                    >
                      {denom} bagian ({3 * mult}/{denom})
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Zone: Instant-Feedback Checkpoint */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3 text-xs text-[var(--laut-dalam-muted)] tabular-nums">
              <span className="font-semibold text-[var(--laut-dalam)]">
                Pos pemeriksaan mini · Soal {activeQIndex + 1} dari {MINI_QUESTIONS.length}
              </span>
              <span>{solvedIds.length}/{MINI_QUESTIONS.length} selesai</span>
            </div>

            <p className="text-base sm:text-lg font-medium text-[var(--laut-dalam)] leading-snug">
              {currentQ.prompt}
            </p>

            <div className="space-y-2.5" role="radiogroup" aria-label="Pilihan jawaban soal mini">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOptionIdx === idx;
                let borderStyle = 'border-[var(--laut-dalam-soft)] bg-white hover:border-[var(--laguna)]';
                if (isSelected && opt.isCorrect) {
                  borderStyle = 'border-[var(--laguna-dark)] bg-[var(--laguna-soft)]/60';
                } else if (isSelected && !opt.isCorrect) {
                  borderStyle = 'border-[var(--karang)] bg-[var(--karang-soft)]/65';
                }

                return (
                  <button
                    key={opt.label}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left px-4 py-3.5 rounded-lg border text-[15px] font-medium text-[var(--laut-dalam)] cursor-pointer transition-colors flex items-center justify-between gap-3 ${borderStyle}`}
                  >
                    <span>{opt.label}</span>
                    {isSelected && opt.isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--laguna-dark)]">
                        <Check className="w-4 h-4" aria-hidden="true" />
                        Benar
                      </span>
                    )}
                    {isSelected && !opt.isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--karang-dark)]">
                        <AlertCircle className="w-4 h-4" aria-hidden="true" />
                        Perlu diperbaiki
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOption && (
              <div
                role="status"
                className={`p-4 rounded-lg text-sm leading-relaxed border ${
                  selectedOption.isCorrect
                    ? 'bg-[var(--laguna-soft)]/45 border-[var(--laguna)]/40 text-[var(--laut-dalam)]'
                    : 'bg-[var(--karang-soft)]/55 border-[var(--karang)]/40 text-[var(--laut-dalam)]'
                }`}
              >
                {selectedOption.feedback}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[var(--laut-dalam-soft)] flex flex-wrap items-center justify-between gap-3">
            {allSolved ? (
              <div className="w-full flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm text-[var(--laut-dalam)]">
                  <span className="font-semibold">Lencana Pelaut Pertama terbuka.</span>{' '}
                  <span className="text-[var(--laut-dalam-muted)]">Siap lanjut ke peta lengkap?</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => navigate('/wilayah/matematika')}
                  >
                    Lanjutkan rute Matematika
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-sm text-[var(--laut-dalam-muted)] hover:text-[var(--laut-dalam)] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Ulangi
                </button>
                <Button
                  variant={selectedOption?.isCorrect ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={handleNextQuestion}
                >
                  {activeQIndex === 0 ? 'Soal berikutnya' : 'Kembali ke soal 1'}
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
