import React, { useState } from 'react';
import { Check, AlertCircle, RotateCcw } from 'lucide-react';
import { QuizQuestion } from '../../data/curriculum';
import { Button } from '../ui/Button';

interface CheckpointQuizProps {
  questions: QuizQuestion[];
  onComplete: (score: number, total: number) => void;
  nextTopicLabel?: string;
  onNextTopic?: () => void;
}

export function CheckpointQuiz({
  questions,
  onComplete,
  nextTopicLabel,
  onNextTopic,
}: CheckpointQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedMap, setSelectedMap] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const currentQ = questions[currentIdx];
  const selectedForCurrent = selectedMap[currentQ.id];
  const hasAnsweredCurrent = selectedForCurrent !== undefined;
  const isCurrentCorrect = selectedForCurrent === currentQ.correctIndex;

  const answeredCount = Object.keys(selectedMap).length;
  const totalScore = questions.reduce(
    (sum, q) => sum + (selectedMap[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSelect = (optionIdx: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedMap((prev) => ({ ...prev, [currentQ.id]: optionIdx }));
  };

  const handleFinish = () => {
    setSubmitted(true);
    onComplete(totalScore, questions.length);
  };

  const handleRetry = () => {
    setSelectedMap({});
    setCurrentIdx(0);
    setSubmitted(false);
  };

  if (submitted) {
    const passed = totalScore >= Math.ceil(questions.length * 0.65);
    return (
      <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[var(--laut-dalam-soft)] space-y-5">
        <div className="space-y-1.5">
          <p className="text-xs text-[var(--laut-dalam-muted)] tabular-nums">
            Hasil pos pemeriksaan · {totalScore} dari {questions.length} soal tepat
          </p>
          <h3 className="font-display text-2xl font-semibold text-[var(--laut-dalam)]">
            {passed ? 'Pos pemeriksaan berhasil dilalui' : 'Coba ulangi pos ini sekali lagi'}
          </h3>
          <p className="text-[15px] text-[var(--laut-dalam-muted)] prose-measure">
            {passed
              ? 'Pemahamanmu sudah cukup kuat untuk melanjutkan ke pulau berikutnya. Catatan rute telah diperbarui di Rute Saya.'
              : 'Tidak masalah—ulangi penjelasan singkat di atas lalu coba pos pemeriksaan ini lagi tanpa batasan percobaan.'}
          </p>
        </div>

        <div className="divide-y divide-[var(--laut-dalam-soft)] border-t border-b border-[var(--laut-dalam-soft)]">
          {questions.map((q, idx) => {
            const correct = selectedMap[q.id] === q.correctIndex;
            return (
              <div key={q.id} className="py-3.5 flex items-start justify-between gap-4 text-sm">
                <div className="min-w-0">
                  <p className="font-medium text-[var(--laut-dalam)]">
                    {idx + 1}. {q.question}
                  </p>
                  <p className="mt-1 text-[var(--laut-dalam-muted)]">{q.explanation}</p>
                </div>
                <span
                  className={`shrink-0 inline-flex items-center gap-1 text-xs font-semibold ${
                    correct ? 'text-[var(--laguna-dark)]' : 'text-[var(--karang-dark)]'
                  }`}
                >
                  {correct ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      Benar
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4" aria-hidden="true" />
                      Keliru
                    </>
                  )}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {nextTopicLabel && onNextTopic && (
            <Button variant="primary" onClick={onNextTopic}>
              Lanjut: {nextTopicLabel}
            </Button>
          )}
          <Button variant="secondary" onClick={handleRetry}>
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Ulangi kuis
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[var(--laut-dalam-soft)] space-y-6">
      <div className="flex items-center justify-between gap-4 text-xs text-[var(--laut-dalam-muted)] tabular-nums">
        <span className="font-semibold text-[var(--laut-dalam)]">
          Pos pemeriksaan · Soal {currentIdx + 1} dari {questions.length}
        </span>
        <span>Terjawab {answeredCount}/{questions.length}</span>
      </div>

      <h3 className="text-lg sm:text-xl font-semibold text-[var(--laut-dalam)] leading-snug">
        {currentQ.question}
      </h3>

      <div className="space-y-2.5" role="radiogroup" aria-label="Pilihan jawaban pos pemeriksaan">
        {currentQ.options.map((opt, idx) => {
          const isSelected = selectedForCurrent === idx;
          const isCorrectOption = idx === currentQ.correctIndex;
          let classes = 'border-[var(--laut-dalam-soft)] bg-white hover:border-[var(--laguna)]';

          if (hasAnsweredCurrent) {
            if (isCorrectOption) {
              classes = 'border-[var(--laguna-dark)] bg-[var(--laguna-soft)]/55';
            } else if (isSelected && !isCorrectOption) {
              classes = 'border-[var(--karang)] bg-[var(--karang-soft)]/60';
            } else {
              classes = 'border-[var(--laut-dalam-soft)] bg-white opacity-70';
            }
          }

          return (
            <button
              key={opt}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={hasAnsweredCurrent}
              onClick={() => handleSelect(idx)}
              className={`w-full text-left px-4 py-3.5 rounded-lg border text-[15px] font-medium text-[var(--laut-dalam)] transition-colors flex items-center justify-between gap-3 ${
                hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
              } ${classes}`}
            >
              <span>{opt}</span>
              {hasAnsweredCurrent && isCorrectOption && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--laguna-dark)] shrink-0">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Jawaban tepat
                </span>
              )}
              {hasAnsweredCurrent && isSelected && !isCorrectOption && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--karang-dark)] shrink-0">
                  <AlertCircle className="w-4 h-4" aria-hidden="true" />
                  Belum tepat
                </span>
              )}
            </button>
          );
        })}
      </div>

      {hasAnsweredCurrent && (
        <div
          role="status"
          className={`p-4 rounded-lg text-sm leading-relaxed border ${
            isCurrentCorrect
              ? 'bg-[var(--laguna-soft)]/45 border-[var(--laguna)]/40 text-[var(--laut-dalam)]'
              : 'bg-[var(--karang-soft)]/55 border-[var(--karang)]/40 text-[var(--laut-dalam)]'
          }`}
        >
          <p className="font-semibold mb-0.5">
            {isCurrentCorrect ? 'Langkahmu tepat.' : 'Penjelasan langkah yang benar:'}
          </p>
          <p>{currentQ.explanation}</p>
        </div>
      )}

      <div className="pt-4 border-t border-[var(--laut-dalam-soft)] flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          className="text-sm font-medium text-[var(--laut-dalam-muted)] hover:text-[var(--laut-dalam)] disabled:opacity-40 cursor-pointer"
        >
          Soal sebelumnya
        </button>

        {currentIdx < questions.length - 1 ? (
          <Button
            variant="primary"
            size="sm"
            disabled={!hasAnsweredCurrent}
            onClick={() => setCurrentIdx((i) => i + 1)}
          >
            Soal berikutnya
          </Button>
        ) : (
          <Button
            variant="primary"
            size="sm"
            disabled={answeredCount < questions.length}
            onClick={handleFinish}
          >
            Selesaikan pos pemeriksaan
          </Button>
        )}
      </div>
    </div>
  );
}
