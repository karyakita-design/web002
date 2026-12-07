export interface StudentStory {
  id: string;
  name: string;
  grade: string;
  city: string;
  quote: string;
}

export interface PricingPlan {
  id: 'gratis' | 'pelajar' | 'sekolah';
  name: string;
  audience: string;
  monthlyPrice: string;
  yearlyPrice: string;
  periodNote: string;
  description: string;
  highlighted?: boolean;
  ctaLabel: string;
  features: string[];
}

export interface ComparisonRow {
  feature: string;
  gratis: string;
  pelajar: string;
  sekolah: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AchievementBadgeDef {
  id: string;
  title: string;
  description: string;
  symbol: 'compass' | 'anchor' | 'island' | 'lighthouse';
}

export interface TeacherStudentRow {
  id: string;
  name: string;
  classId: string;
  currentRegion: string;
  currentIsland: string;
  completedTopics: number;
  totalAssigned: number;
  avgCheckpoint: number;
  status: 'lancar' | 'perlu-bantuan' | 'selesai';
  lastActive: string;
}

export interface ClassAssignment {
  id: string;
  classId: string;
  regionSlug: string;
  topicTitle: string;
  dueDate: string;
  submittedCount: number;
  totalStudents: number;
  isUrgent?: boolean;
}

export const STUDENT_STORIES: StudentStory[] = [
  {
    id: 'nadia',
    name: 'Nadia Putri',
    grade: 'Kelas 8 SMP',
    city: 'Bandung',
    quote:
      'Dulu saya bingung harus mengulang Matematika dari bab mana sebelum PTS. Lewat peta rute, saya langsung melihat dua pulau prasyarat yang perlu dibereskan lebih dulu.',
  },
  {
    id: 'raka',
    name: 'Raka Pratama',
    grade: 'Kelas 10 SMA',
    city: 'Surabaya',
    quote:
      'Mode hemat data sangat membantu saat belajar di rumah pakai paket kuota. Kuis pos pemeriksaannya singkat, jadi mudah diselesaikan setiap sore setelah pulang sekolah.',
  },
  {
    id: 'alya',
    name: 'Alya Salsabila',
    grade: 'Kelas 9 SMP',
    city: 'Makassar',
    quote:
      'Bagian yang paling membantu adalah penjelasan saat salah menjawab di materi IPA. Langsung ditunjukkan bagian mana yang keliru, bukan hanya tanda silang merah.',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'gratis',
    name: 'Gratis',
    audience: 'Untuk mulai menjelajah',
    monthlyPrice: 'Rp 0',
    yearlyPrice: 'Rp 0',
    periodNote: 'Selamanya',
    description: 'Coba pulau awal di setiap wilayah mata pelajaran lengkap dengan latihan dan pos pemeriksaan dasar.',
    ctaLabel: 'Mulai gratis',
    features: [
      'Akses 3 pulau pembuka di setiap wilayah',
      'Latihan interaktif dan pos pemeriksaan dasar',
      'Mode hemat data untuk koneksi 4G/3G',
      'Catatan rute tersimpan di akun siswa',
    ],
  },
  {
    id: 'pelajar',
    name: 'Pelajar',
    audience: 'Untuk siswa SMP & SMA',
    monthlyPrice: 'Rp 49.000',
    yearlyPrice: 'Rp 39.000',
    periodNote: 'per bulan',
    description: 'Akses penuh seluruh peta wilayah SMP–SMA, rute personal persiapan ujian, dan ringkasan mingguan untuk orang tua.',
    highlighted: true,
    ctaLabel: 'Pilih paket Pelajar',
    features: [
      'Seluruh wilayah Matematika, IPA, Bahasa, dan IPS',
      'Rute belajar adaptif sesuai hasil pos pemeriksaan',
      'Ringkasan mingguan otomatis untuk orang tua',
      'Lencana pencapaian & riwayat latihan tanpa batas',
    ],
  },
  {
    id: 'sekolah',
    name: 'Sekolah',
    audience: 'Minimal 30 siswa',
    monthlyPrice: 'Rp 18.000',
    yearlyPrice: 'Rp 14.500',
    periodNote: 'per siswa / bulan',
    description: 'Dilengkapi ruang guru untuk menugaskan rute kelas, memantau hambatan topik, dan laporan perkembangan semester.',
    ctaLabel: 'Ajukan paket Sekolah',
    features: [
      'Semua fitur paket Pelajar untuk setiap siswa',
      'Dashboard ruang guru, kelas, dan penugasan rute',
      'Deteksi topik yang paling sering terhambat di kelas',
      'Pendampingan onboarding untuk tim guru sekolah',
    ],
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Akses pulau topik & peta wilayah',
    gratis: '3 pulau awal / wilayah',
    pelajar: 'Semua wilayah (56+ topik)',
    sekolah: 'Semua wilayah + modul kelas',
  },
  {
    feature: 'Pos pemeriksaan & umpan balik langkah',
    gratis: 'Tersedia',
    pelajar: 'Tanpa batas percobaan',
    sekolah: 'Tanpa batas + rekap kelas',
  },
  {
    feature: 'Mode hemat data & tampilan ringan',
    gratis: 'Tersedia',
    pelajar: 'Tersedia',
    sekolah: 'Tersedia',
  },
  {
    feature: 'Ringkasan mingguan untuk orang tua',
    gratis: 'Tidak termasuk',
    pelajar: 'Tersedia setiap Minggu',
    sekolah: 'Tersedia setiap Minggu',
  },
  {
    feature: 'Ruang guru, tugas rute & laporan kelas',
    gratis: 'Tidak termasuk',
    pelajar: 'Tidak termasuk',
    sekolah: 'Tersedia penuh',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-kurikulum',
    question: 'Apakah materi Atlas Belajar sesuai dengan kurikulum SMP dan SMA di Indonesia?',
    answer:
      'Ya. Seluruh pulau topik disusun mengikuti capaian pembelajaran Kurikulum Merdeka dan dapat dipetakan dengan mudah ke bab buku teks SMP kelas 7–9 maupun SMA kelas 10–12.',
  },
  {
    id: 'faq-kuota',
    question: 'Bagaimana jika koneksi internet di rumah kurang stabil?',
    answer:
      'Aktifkan Mode Hemat Data di bagian bawah halaman. Atlas Belajar akan mematikan elemen dekoratif, menyajikan diagram vektor ringan, dan memprioritaskan ringkasan teks terstruktur agar tetap lancar di jaringan 4G terbatas.',
  },
  {
    id: 'faq-coba',
    question: 'Apakah saya harus membuat akun untuk mencoba pelajaran?',
    answer:
      'Tidak. Kamu bisa langsung mencoba mini-pelajaran di beranda atau membuka pulau pembuka di halaman Jelajah. Akun hanya diperlukan bila kamu ingin menyimpan rute lintas perangkat atau menghubungkan laporan orang tua.',
  },
  {
    id: 'faq-ortu',
    question: 'Informasi apa saja yang diterima orang tua setiap pekan?',
    answer:
      'Orang tua menerima ringkasan singkat berbahasa sehari-hari: topik yang dipelajari pekan itu, hari belajar yang konsisten, satu hal yang sudah kuat, dan saran pertanyaan ringan untuk diajak berdiskusi bersama anak.',
  },
];

export const ACHIEVEMENT_BADGES: AchievementBadgeDef[] = [
  {
    id: 'pelaut-pertama',
    title: 'Pelaut Pertama',
    description: 'Menyelesaikan pulau pelajaran atau mini-pelajaran pertamamu.',
    symbol: 'compass',
  },
  {
    id: 'penjelajah-aljabar',
    title: 'Penjelajah Matematika',
    description: 'Menuntaskan minimal dua pos pemeriksaan di Kepulauan Matematika.',
    symbol: 'island',
  },
  {
    id: 'pengamat-alam',
    title: 'Pengamat Alam',
    description: 'Lulus pos pemeriksaan pertama di wilayah IPA.',
    symbol: 'lighthouse',
  },
  {
    id: 'rute-lintas-wilayah',
    title: 'Navigator Lintas Wilayah',
    description: 'Menyelesaikan topik di dua wilayah mata pelajaran berbeda.',
    symbol: 'anchor',
  },
];

export const INITIAL_TEACHER_CLASSES = [
  { id: '8a', name: 'Kelas 8A — SMPN 2 Bandung', studentCount: 32 },
  { id: '10ipa1', name: 'Kelas 10 IPA 1 — SMAN 5 Surabaya', studentCount: 34 },
];

export const INITIAL_TEACHER_STUDENTS: TeacherStudentRow[] = [
  {
    id: 's1',
    name: 'Nadia Putri',
    classId: '8a',
    currentRegion: 'Matematika',
    currentIsland: 'Teorema Pythagoras & Jarak',
    completedTopics: 3,
    totalAssigned: 3,
    avgCheckpoint: 92,
    status: 'selesai',
    lastActive: 'Hari ini, 16.20',
  },
  {
    id: 's2',
    name: 'Bagas Mahendra',
    classId: '8a',
    currentRegion: 'Matematika',
    currentIsland: 'Persamaan Linear Satu Variabel',
    completedTopics: 1,
    totalAssigned: 3,
    avgCheckpoint: 64,
    status: 'perlu-bantuan',
    lastActive: 'Kemarin, 19.05',
  },
  {
    id: 's3',
    name: 'Citra Lestari',
    classId: '8a',
    currentRegion: 'IPA',
    currentIsland: 'Gerak Lurus & Kecepatan',
    completedTopics: 2,
    totalAssigned: 3,
    avgCheckpoint: 86,
    status: 'lancar',
    lastActive: 'Hari ini, 15.10',
  },
  {
    id: 's4',
    name: 'Dimas Prakoso',
    classId: '8a',
    currentRegion: 'Matematika',
    currentIsland: 'Persamaan Linear Satu Variabel',
    completedTopics: 1,
    totalAssigned: 3,
    avgCheckpoint: 67,
    status: 'perlu-bantuan',
    lastActive: '2 hari lalu',
  },
  {
    id: 's5',
    name: 'Raka Pratama',
    classId: '10ipa1',
    currentRegion: 'Matematika',
    currentIsland: 'Fungsi Kuadrat & Parabola',
    completedTopics: 4,
    totalAssigned: 4,
    avgCheckpoint: 90,
    status: 'selesai',
    lastActive: 'Hari ini, 17.45',
  },
  {
    id: 's6',
    name: 'Siti Rahmawati',
    classId: '10ipa1',
    currentRegion: 'IPA',
    currentIsland: 'Persamaan Reaksi & Mol',
    completedTopics: 2,
    totalAssigned: 4,
    avgCheckpoint: 78,
    status: 'lancar',
    lastActive: 'Hari ini, 14.30',
  },
];

export const INITIAL_ASSIGNMENTS: ClassAssignment[] = [
  {
    id: 'asg-1',
    classId: '8a',
    regionSlug: 'matematika',
    topicTitle: 'Persamaan Linear Satu Variabel',
    dueDate: 'Besok, 20.00 WIB',
    submittedCount: 26,
    totalStudents: 32,
    isUrgent: true,
  },
  {
    id: 'asg-2',
    classId: '8a',
    regionSlug: 'ipa',
    topicTitle: 'Gerak Lurus & Kecepatan',
    dueDate: 'Jumat, 13 Des',
    submittedCount: 19,
    totalStudents: 32,
  },
  {
    id: 'asg-3',
    classId: '10ipa1',
    regionSlug: 'matematika',
    topicTitle: 'Fungsi Kuadrat & Parabola',
    dueDate: 'Kamis, 12 Des',
    submittedCount: 30,
    totalStudents: 34,
  },
];

export interface ParentWeeklyDigest {
  id: string;
  weekLabel: string;
  studentName: string;
  grade: string;
  daysActive: number;
  totalMinutes: number;
  summaryParagraph: string;
  highlights: string[];
  currentFocus: string;
  homePrompts: string[];
}

export const PARENT_WEEKLY_DIGESTS: ParentWeeklyDigest[] = [
  {
    id: 'this-week',
    weekLabel: 'Pekan ini (30 Nov – 6 Des)',
    studentName: 'Nadia Putri',
    grade: 'Kelas 8 SMP',
    daysActive: 4,
    totalMinutes: 95,
    summaryParagraph:
      'Pekan ini Nadia belajar secara teratur di sore hari sekitar 20–25 menit per sesi. Ia menuntaskan dua pulau baru di Matematika dan mencoba satu topik gerak di IPA tanpa terburu-buru.',
    highlights: [
      'Menyelesaikan pos pemeriksaan Pecahan & Perbandingan Senilai pada percobaan pertama.',
      'Sudah memahami cara menjaga keseimbangan dua ruas pada Persamaan Linear.',
    ],
    currentFocus:
      'Sedang berlatih soal cerita pada Teorema Pythagoras. Ia biasanya hanya perlu menggambar sketsa segitiga sederhana sebelum menghitung.',
    homePrompts: [
      'Tanyakan: "Minggu ini di pulau Matematika, bagian mana yang paling gampang dibayangkan?"',
      'Saat berkendara atau melihat peta kota, ajak Nadia memperkirakan jarak lurus dibanding jalan berbelok.',
    ],
  },
  {
    id: 'last-week',
    weekLabel: 'Pekan lalu (23 Nov – 29 Nov)',
    studentName: 'Nadia Putri',
    grade: 'Kelas 8 SMP',
    daysActive: 3,
    totalMinutes: 70,
    summaryParagraph:
      'Pekan lalu Nadia baru memulai rute Bahasa dan mengulang dasar pecahan. Ritmenya cukup ringan dan stabil di hari Senin, Rabu, dan Sabtu.',
    highlights: [
      'Menyelesaikan pulau Ide Pokok & Kalimat Efektif dengan catatan rapi.',
      'Konsisten menyelesaikan satu pos pemeriksaan sebelum menutup sesi.',
    ],
    currentFocus: 'Memantapkan penjumlahan pecahan berbeda penyebut sebelum masuk ke aljabar.',
    homePrompts: [
      'Ajak membaca satu berita pendek lalu tebak bersama kalimat mana yang jadi inti paragrafnya.',
      'Berikan apresiasi pada keteraturan jadwal belajarnya daripada hanya menanyakan nilai kuis.',
    ],
  },
];
