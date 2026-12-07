import React, { useState } from 'react';
import { PARENT_WEEKLY_DIGESTS } from '../../data/platformData';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';

export function ParentSummary() {
  const { pushToast } = useApp();
  const [selectedWeekId, setSelectedWeekId] = useState<string>(PARENT_WEEKLY_DIGESTS[0].id);
  const [emailInput, setEmailInput] = useState('orangtua.nadia@email.id');
  const [digestDay, setDigestDay] = useState('Minggu sore');

  const digest =
    PARENT_WEEKLY_DIGESTS.find((w) => w.id === selectedWeekId) ?? PARENT_WEEKLY_DIGESTS[0];

  const handleSavePreference = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.trim())) {
      pushToast('Masukkan alamat email orang tua yang valid.', 'warning');
      return;
    }
    pushToast(`Ringkasan mingguan dijadwalkan setiap ${digestDay} ke ${emailInput.trim()}.`, 'success');
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--laut-dalam-soft)]">
        <div className="space-y-2">
          <h1 className="font-display text-4xl sm:text-[48px] font-semibold leading-[1.1] text-[var(--laut-dalam)]">
            Ringkasan Mingguan Orang Tua
          </h1>
          <p className="text-base text-[var(--laut-dalam-muted)] prose-measure">
            Satu halaman tenang yang merangkum perjalanan belajar anak sepekan terakhir dalam bahasa sehari-hari, tanpa deretan skor mentah yang membebani.
          </p>
        </div>

        {/* Week Switcher */}
        <div role="tablist" aria-label="Pilih pekan ringkasan" className="inline-flex self-start p-1 rounded-md bg-white border border-[var(--laut-dalam-soft)]">
          {PARENT_WEEKLY_DIGESTS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selectedWeekId === item.id}
              onClick={() => setSelectedWeekId(item.id)}
              className={`px-4 py-2 text-sm font-medium rounded-sm cursor-pointer transition-colors whitespace-nowrap ${
                selectedWeekId === item.id
                  ? 'bg-[var(--laut-dalam)] text-white'
                  : 'text-[var(--laut-dalam-muted)] hover:text-[var(--laut-dalam)]'
              }`}
            >
              {item.id === 'this-week' ? 'Pekan ini' : 'Pekan lalu'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Calm Narrative Letter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <article className="lg:col-span-8 p-7 sm:p-9 rounded-[28px_14px_30px_16px] bg-white border border-[var(--laut-dalam-soft)] space-y-7">
          <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5 border-b border-[var(--laut-dalam-soft)]">
            <div>
              <h2 className="font-display text-2xl sm:text-[28px] font-semibold text-[var(--laut-dalam)]">
                {digest.studentName}
              </h2>
              <p className="text-sm text-[var(--laut-dalam-muted)] mt-0.5">
                {digest.grade} · {digest.weekLabel}
              </p>
            </div>
            <p className="text-sm text-[var(--laut-dalam)] font-medium tabular-nums">
              {digest.daysActive} hari belajar · ~{digest.totalMinutes} menit total
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-xl font-semibold text-[var(--laut-dalam)]">
              Gambaran pekan ini
            </h3>
            <p className="text-base text-[var(--laut-dalam)] leading-relaxed prose-measure">
              {digest.summaryParagraph}
            </p>
          </div>

          <div className="space-y-3 pt-5 border-t border-[var(--laut-dalam-soft)]">
            <h3 className="font-display text-xl font-semibold text-[var(--laut-dalam)]">
              Hal yang sudah kuat
            </h3>
            <ul className="space-y-2.5 text-[15px] text-[var(--laut-dalam-muted)] list-disc pl-5 prose-measure">
              {digest.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 pt-5 border-t border-[var(--laut-dalam-soft)]">
            <h3 className="font-display text-xl font-semibold text-[var(--laut-dalam)]">
              Topik yang sedang dilatih
            </h3>
            <p className="text-[15px] text-[var(--laut-dalam-muted)] leading-relaxed prose-measure">
              {digest.currentFocus}
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-xl bg-[var(--pasir)] border border-[var(--laut-dalam-soft)] space-y-3">
            <h3 className="font-display text-lg font-semibold text-[var(--laut-dalam)]">
              Ide obrolan santai di rumah
            </h3>
            <ul className="space-y-2.5 text-[15px] text-[var(--laut-dalam)] leading-relaxed">
              {digest.homePrompts.map((prompt) => (
                <li key={prompt}>{prompt}</li>
              ))}
            </ul>
          </div>
        </article>

        {/* Right Column: Weekly Email Digest Preference */}
        <aside className="lg:col-span-4 p-6 sm:p-7 rounded-2xl bg-[var(--pasir)] border border-[var(--laut-dalam-soft)] space-y-5">
          <div>
            <h2 className="font-display text-xl font-semibold text-[var(--laut-dalam)]">
              Atur kiriman mingguan
            </h2>
            <p className="mt-1.5 text-sm text-[var(--laut-dalam-muted)] leading-relaxed">
              Cukup satu ringkasan per pekan lewat email agar tidak memenuhi kotak masuk.
            </p>
          </div>

          <form onSubmit={handleSavePreference} className="space-y-4">
            <div>
              <label htmlFor="parent-email" className="block text-sm font-medium text-[var(--laut-dalam)] mb-1">
                Email penerima
              </label>
              <input
                id="parent-email"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full rounded-md border border-[var(--laut-dalam-soft)] bg-white px-3.5 py-2.5 text-sm text-[var(--laut-dalam)]"
              />
            </div>

            <div>
              <label htmlFor="parent-day" className="block text-sm font-medium text-[var(--laut-dalam)] mb-1">
                Waktu kirim
              </label>
              <select
                id="parent-day"
                value={digestDay}
                onChange={(e) => setDigestDay(e.target.value)}
                className="w-full rounded-md border border-[var(--laut-dalam-soft)] bg-white px-3.5 py-2.5 text-sm text-[var(--laut-dalam)]"
              >
                <option value="Minggu sore">Minggu sore (17.00 WIB)</option>
                <option value="Sabtu pagi">Sabtu pagi (08.00 WIB)</option>
                <option value="Jumat malam">Jumat malam (19.00 WIB)</option>
              </select>
            </div>

            <Button type="submit" variant="primary" className="w-full">
              Simpan jadwal ringkasan
            </Button>
          </form>
        </aside>
      </div>
    </div>
  );
}
