import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { REGIONS_DATASET, GradeLevel } from '../data/curriculum';
import { RegionCard } from '../components/peta/RegionCard';
import { EmptyState } from '../components/ui/EmptyState';

export function ExplorePage() {
  const [gradeFilter, setGradeFilter] = useState<'ALL' | GradeLevel>('ALL');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredRegions = REGIONS_DATASET.regions.filter((region) => {
    const matchesGrade = gradeFilter === 'ALL' || region.grades.includes(gradeFilter);
    if (!matchesGrade) return false;
    if (!normalizedQuery) return true;
    const inRegion =
      region.name.toLowerCase().includes(normalizedQuery) ||
      region.shortSummary.toLowerCase().includes(normalizedQuery);
    const inTopics = region.topics.some(
      (topic) =>
        topic.title.toLowerCase().includes(normalizedQuery) ||
        topic.summary.toLowerCase().includes(normalizedQuery)
    );
    return inRegion || inTopics;
  });

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="space-y-3 pb-8 border-b border-[var(--laut-dalam-soft)]">
        <h1 className="font-display text-4xl sm:text-[52px] font-semibold leading-[1.08] text-[var(--laut-dalam)]">
          Jelajah Wilayah Belajar
        </h1>
        <p className="text-base sm:text-lg text-[var(--laut-dalam-muted)] prose-measure">
          Pilih mata pelajaran sesuai jenjang SMP atau SMA. Setiap wilayah menampilkan peta pulau topik, prasyarat, dan estimasi waktu tempuh.
        </p>
      </div>

      {/* Filter Bar: Grade segmented control + small-radius search input */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter jenjang kelas"
          className="inline-flex self-start p-1 rounded-md bg-white border border-[var(--laut-dalam-soft)]"
        >
          {(
            [
              { id: 'ALL', label: 'Semua jenjang' },
              { id: 'SMP', label: 'SMP (Kelas 7–9)' },
              { id: 'SMA', label: 'SMA (Kelas 10–12)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={gradeFilter === tab.id}
              onClick={() => setGradeFilter(tab.id)}
              className={`px-4 py-2 text-sm font-medium rounded-sm cursor-pointer transition-colors whitespace-nowrap ${
                gradeFilter === tab.id
                  ? 'bg-[var(--laut-dalam)] text-white'
                  : 'text-[var(--laut-dalam-muted)] hover:text-[var(--laut-dalam)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-80">
          <label htmlFor="explore-search" className="sr-only">
            Cari wilayah atau topik pelajaran
          </label>
          <Search
            className="w-4 h-4 text-[var(--laut-dalam-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="explore-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari topik, mis. pecahan, gerak..."
            className="w-full rounded-md border border-[var(--laut-dalam-soft)] bg-white pl-10 pr-4 py-2.5 text-sm text-[var(--laut-dalam)] focus:border-[var(--laguna-dark)]"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filteredRegions.length === 0 ? (
        <EmptyState
          title="Tidak ada wilayah yang cocok dengan pencarianmu."
          description="Coba kata kunci lain seperti aljabar, ekosistem, atau tampilkan semua jenjang untuk melihat seluruh peta."
          primaryActionLabel="Tampilkan semua wilayah"
          onPrimaryAction={() => {
            setGradeFilter('ALL');
            setQuery('');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {filteredRegions.map((region, idx) => (
            <RegionCard
              key={region.slug}
              region={region}
              className={idx % 2 === 0 ? 'md:col-span-7' : 'md:col-span-5'}
            />
          ))}
        </div>
      )}
    </div>
  );
}
