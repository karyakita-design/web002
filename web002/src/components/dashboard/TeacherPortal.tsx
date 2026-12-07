import React, { useState } from 'react';
import { Check, AlertTriangle, Plus, Download, X } from 'lucide-react';
import {
  INITIAL_TEACHER_CLASSES,
  INITIAL_TEACHER_STUDENTS,
  INITIAL_ASSIGNMENTS,
  ClassAssignment,
} from '../../data/platformData';
import { REGIONS_DATASET } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';

export function TeacherPortal() {
  const { pushToast } = useApp();
  const [selectedClassId, setSelectedClassId] = useState<string>(INITIAL_TEACHER_CLASSES[0].id);
  const [assignments, setAssignments] = useState<ClassAssignment[]>(INITIAL_ASSIGNMENTS);
  const [modalOpen, setModalOpen] = useState(false);

  // New assignment form state
  const [formRegionSlug, setFormRegionSlug] = useState('matematika');
  const [formTopicTitle, setFormTopicTitle] = useState(REGIONS_DATASET.regions[0].topics[0].title);
  const [formDueDate, setFormDueDate] = useState('Senin, 16 Des · 20.00 WIB');

  const activeClass =
    INITIAL_TEACHER_CLASSES.find((c) => c.id === selectedClassId) ?? INITIAL_TEACHER_CLASSES[0];
  const classStudents = INITIAL_TEACHER_STUDENTS.filter((s) => s.classId === selectedClassId);
  const classAssignments = assignments.filter((a) => a.classId === selectedClassId);
  const needHelpCount = classStudents.filter((s) => s.status === 'perlu-bantuan').length;
  const avgScore = Math.round(
    classStudents.reduce((acc, s) => acc + s.avgCheckpoint, 0) / Math.max(classStudents.length, 1)
  );

  const selectedRegionObj =
    REGIONS_DATASET.regions.find((r) => r.slug === formRegionSlug) ?? REGIONS_DATASET.regions[0];

  const handleRegionChange = (slug: string) => {
    setFormRegionSlug(slug);
    const region = REGIONS_DATASET.regions.find((r) => r.slug === slug);
    if (region?.topics[0]) {
      setFormTopicTitle(region.topics[0].title);
    }
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formDueDate.trim()) return;
    const newAsg: ClassAssignment = {
      id: `asg-${Date.now()}`,
      classId: selectedClassId,
      regionSlug: formRegionSlug,
      topicTitle: formTopicTitle,
      dueDate: formDueDate.trim(),
      submittedCount: 0,
      totalStudents: activeClass.studentCount,
    };
    setAssignments((prev) => [newAsg, ...prev]);
    setModalOpen(false);
    pushToast(`Tugas rute "${formTopicTitle}" dikirim ke ${activeClass.name}.`, 'success');
  };

  const handleExportSummary = () => {
    const csvRows = [
      'Nama Siswa,Wilayah,Pulau Aktif,Selesai,Rata-rata Pos,Status',
      ...classStudents.map(
        (s) =>
          `"${s.name}","${s.currentRegion}","${s.currentIsland}",${s.completedTopics}/${s.totalAssigned},${s.avgCheckpoint},"${s.status}"`
      ),
    ].join('\n');
    const blob = new Blob([csvRows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `laporan-${selectedClassId}-atlas-belajar.csv`;
    link.click();
    URL.revokeObjectURL(url);
    pushToast(`Laporan perkembangan ${activeClass.name} berhasil diunduh (CSV).`, 'success');
  };

  return (
    <div className="space-y-10">
      {/* Header + Class Selector */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--laut-dalam-soft)]">
        <div className="space-y-2">
          <h1 className="font-display text-4xl sm:text-[48px] font-semibold leading-[1.1] text-[var(--laut-dalam)]">
            Ruang Guru
          </h1>
          <p className="text-base text-[var(--laut-dalam-muted)] prose-measure">
            Tetapkan rute belajar mingguan, kenali pulau yang paling sering terhambat di kelas, dan unduh ringkasan perkembangan tanpa koreksi manual.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="secondary" size="sm" onClick={handleExportSummary}>
            <Download className="w-4 h-4" aria-hidden="true" />
            Unduh laporan CSV
          </Button>
          <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
            <Plus className="w-4 h-4" aria-hidden="true" />
            Tugaskan rute baru
          </Button>
        </div>
      </div>

      {/* Class Filter Segmented Control */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Pilih kelas" className="inline-flex flex-wrap gap-1.5 p-1 rounded-md bg-white border border-[var(--laut-dalam-soft)]">
          {INITIAL_TEACHER_CLASSES.map((cls) => (
            <button
              key={cls.id}
              type="button"
              role="tab"
              aria-selected={selectedClassId === cls.id}
              onClick={() => setSelectedClassId(cls.id)}
              className={`px-4 py-2 text-sm font-medium rounded-sm cursor-pointer transition-colors ${
                selectedClassId === cls.id
                  ? 'bg-[var(--laut-dalam)] text-white'
                  : 'text-[var(--laut-dalam-muted)] hover:text-[var(--laut-dalam)]'
              }`}
            >
              {cls.name}
            </button>
          ))}
        </div>
        <p className="text-sm text-[var(--laut-dalam-muted)] tabular-nums">
          Total {activeClass.studentCount} siswa terdaftar
        </p>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white border border-[var(--laut-dalam-soft)]">
          <p className="text-sm text-[var(--laut-dalam-muted)]">Rata-rata pos pemeriksaan</p>
          <p className="mt-1 font-display text-4xl font-bold text-[var(--laut-dalam)] tabular-nums">
            {avgScore}%
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-white border border-[var(--laut-dalam-soft)]">
          <p className="text-sm text-[var(--laut-dalam-muted)]">Tugas rute aktif</p>
          <p className="mt-1 font-display text-4xl font-bold text-[var(--laut-dalam)] tabular-nums">
            {classAssignments.length}
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-[var(--pasir)] border border-[var(--laut-dalam-soft)]">
          <p className="text-sm text-[var(--laut-dalam-muted)]">Siswa perlu pendampingan</p>
          <p className="mt-1 font-display text-4xl font-bold text-[var(--laut-dalam)] tabular-nums">
            {needHelpCount}
            <span className="text-sm font-sans font-normal text-[var(--karang-dark)] ml-2">
              {needHelpCount > 0 ? 'Fokus di Persamaan Linear' : 'Semua jalur lancar'}
            </span>
          </p>
        </div>
      </div>

      {/* Active Assignments */}
      <section aria-labelledby="assignments-heading" className="space-y-4">
        <h2 id="assignments-heading" className="font-display text-2xl font-semibold text-[var(--laut-dalam)]">
          Penugasan rute berjalan
        </h2>
        <div className="divide-y divide-[var(--laut-dalam-soft)] rounded-2xl bg-white border border-[var(--laut-dalam-soft)]">
          {classAssignments.map((asg) => (
            <div key={asg.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-base text-[var(--laut-dalam)]">
                  {asg.topicTitle}
                </h3>
                <p className="text-sm text-[var(--laut-dalam-muted)] mt-0.5 tabular-nums">
                  Tenggat:{' '}
                  <span className={asg.isUrgent ? 'font-semibold text-[var(--karang-dark)]' : ''}>
                    {asg.dueDate}
                  </span>{' '}
                  · Selesai {asg.submittedCount} dari {asg.totalStudents} siswa
                </p>
              </div>
              <div className="w-full sm:w-44">
                <div className="h-2 rounded-full bg-[var(--air-dangkal)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--laguna)] rounded-full"
                    style={{ width: `${Math.round((asg.submittedCount / asg.totalStudents) * 100)}%` }}
                  />
                </div>
                <p className="text-xs text-[var(--laut-dalam-muted)] tabular-nums mt-1 text-right">
                  {Math.round((asg.submittedCount / asg.totalStudents) * 100)}% tuntas
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Student Progress Table */}
      <section aria-labelledby="students-table-heading" className="space-y-4">
        <h2 id="students-table-heading" className="font-display text-2xl font-semibold text-[var(--laut-dalam)]">
          Perkembangan siswa di kelas
        </h2>
        <div className="overflow-x-auto rounded-2xl bg-white border border-[var(--laut-dalam-soft)]">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-[var(--laut-dalam-soft)] bg-[var(--pasir)]/65 text-sm font-semibold text-[var(--laut-dalam)]">
                <th scope="col" className="py-3.5 px-5">Siswa</th>
                <th scope="col" className="py-3.5 px-5">Pulau terakhir</th>
                <th scope="col" className="py-3.5 px-5">Rute tugas</th>
                <th scope="col" className="py-3.5 px-5">Rata-rata pos</th>
                <th scope="col" className="py-3.5 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--laut-dalam-soft)] text-sm">
              {classStudents.map((student) => (
                <tr key={student.id}>
                  <th scope="row" className="py-4 px-5 font-medium text-[var(--laut-dalam)]">
                    <div>{student.name}</div>
                    <div className="text-xs font-normal text-[var(--laut-dalam-muted)]">{student.lastActive}</div>
                  </th>
                  <td className="py-4 px-5 text-[var(--laut-dalam)]">
                    <div>{student.currentIsland}</div>
                    <div className="text-xs text-[var(--laut-dalam-muted)]">{student.currentRegion}</div>
                  </td>
                  <td className="py-4 px-5 tabular-nums text-[var(--laut-dalam)]">
                    {student.completedTopics} / {student.totalAssigned} pulau
                  </td>
                  <td className="py-4 px-5 tabular-nums font-medium text-[var(--laut-dalam)]">
                    {student.avgCheckpoint}%
                  </td>
                  <td className="py-4 px-5">
                    {student.status === 'perlu-bantuan' ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-[var(--karang-dark)]">
                        <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        Perlu bantuan
                      </span>
                    ) : student.status === 'selesai' ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-[var(--laguna-dark)]">
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        Tugas tuntas
                      </span>
                    ) : (
                      <span className="text-[var(--laut-dalam-muted)]">Berjalan lancar</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Assign Route Floating Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(18,53,91,0.45)]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="assign-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div
            style={{ boxShadow: 'var(--shadow-float)' }}
            className="w-full max-w-md rounded-2xl bg-white border border-[var(--laut-dalam-soft)] p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <h2 id="assign-modal-title" className="font-display text-2xl font-semibold text-[var(--laut-dalam)]">
                  Tugaskan rute baru
                </h2>
                <p className="text-sm text-[var(--laut-dalam-muted)] mt-0.5">{activeClass.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Tutup jendela tugas"
                className="p-2 -mr-2 -mt-2 text-[var(--laut-dalam-muted)] hover:text-[var(--laut-dalam)] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleCreateAssignment} className="space-y-4">
              <div>
                <label htmlFor="asg-region" className="block text-sm font-medium text-[var(--laut-dalam)] mb-1">
                  Wilayah mata pelajaran
                </label>
                <select
                  id="asg-region"
                  value={formRegionSlug}
                  onChange={(e) => handleRegionChange(e.target.value)}
                  className="w-full rounded-md border border-[var(--laut-dalam-soft)] bg-white px-3.5 py-2.5 text-[15px] text-[var(--laut-dalam)]"
                >
                  {REGIONS_DATASET.regions.map((r) => (
                    <option key={r.slug} value={r.slug}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="asg-topic" className="block text-sm font-medium text-[var(--laut-dalam)] mb-1">
                  Pulau topik
                </label>
                <select
                  id="asg-topic"
                  value={formTopicTitle}
                  onChange={(e) => setFormTopicTitle(e.target.value)}
                  className="w-full rounded-md border border-[var(--laut-dalam-soft)] bg-white px-3.5 py-2.5 text-[15px] text-[var(--laut-dalam)]"
                >
                  {selectedRegionObj.topics.map((t) => (
                    <option key={t.id} value={t.title}>
                      {t.title} ({t.gradeDetail})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="asg-due" className="block text-sm font-medium text-[var(--laut-dalam)] mb-1">
                  Tenggat penyelesaian
                </label>
                <input
                  id="asg-due"
                  type="text"
                  value={formDueDate}
                  onChange={(e) => setFormDueDate(e.target.value)}
                  className="w-full rounded-md border border-[var(--laut-dalam-soft)] bg-white px-3.5 py-2.5 text-[15px] text-[var(--laut-dalam)]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <Button variant="secondary" size="sm" onClick={() => setModalOpen(false)}>
                  Batal
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  Kirim tugas rute
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
