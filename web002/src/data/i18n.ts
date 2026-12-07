export type Locale = 'id' | 'en';

export interface CopyDictionary {
  nav: {
    explore: string;
    myRoute: string;
    forTeachers: string;
    pricing: string;
    signIn: string;
    tryFree: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    metaLine: string;
    mapTitle: string;
    mapHint: string;
    openRegion: string;
    topicsUnit: string;
    hoursUnit: string;
  };
  steps: {
    heading: string;
    intro: string;
    items: Array<{ number: string; title: string; body: string }>;
  };
  popular: {
    heading: string;
    viewAll: string;
    openMap: string;
  };
  miniLesson: {
    heading: string;
    subtitle: string;
  };
  roles: {
    heading: string;
    subtitle: string;
    teacherTitle: string;
    teacherBody: string;
    teacherPoints: string[];
    teacherCta: string;
    parentTitle: string;
    parentBody: string;
    parentPoints: string[];
    parentCta: string;
  };
  stories: {
    heading: string;
  };
  pricing: {
    heading: string;
    subtitle: string;
    monthly: string;
    yearly: string;
    compareHeading: string;
  };
  closing: {
    heading: string;
    body: string;
    cta: string;
  };
  footer: {
    tagline: string;
    dataSaver: string;
    dataSaverOn: string;
    dataSaverOff: string;
    language: string;
  };
}

export const DICTIONARY: Record<Locale, CopyDictionary> = {
  id: {
    nav: {
      explore: 'Jelajah',
      myRoute: 'Rute Saya',
      forTeachers: 'Untuk Guru',
      pricing: 'Harga',
      signIn: 'Masuk',
      tryFree: 'Coba gratis',
    },
    hero: {
      headline: 'Pahami pelajaran lewat rute yang terarah.',
      subtitle:
        'Atlas Belajar memetakan materi SMP dan SMA menjadi pulau topik yang saling terhubung. Pilih wilayahmu, selesaikan latihan singkat, dan lihat kemajuanmu setiap hari.',
      ctaPrimary: 'Mulai gratis',
      ctaSecondary: 'Lihat semua wilayah',
      metaLine: 'Matematika · IPA · Bahasa · IPS — Kurikulum SMP & SMA Indonesia',
      mapTitle: 'Peta Ekspedisi Belajar',
      mapHint: 'Pilih pulau wilayah untuk melihat rincian topik',
      openRegion: 'Buka wilayah',
      topicsUnit: 'topik',
      hoursUnit: 'jam',
    },
    steps: {
      heading: 'Tiga langkah menempuh satu topik',
      intro: 'Setiap mata pelajaran disusun berurutan agar kamu selalu tahu harus mulai dari mana.',
      items: [
        {
          number: '01',
          title: 'Pilih wilayah',
          body: 'Tentukan mata pelajaran dan jenjang SMP atau SMA. Peta langsung menampilkan urutan topik dari dasar hingga lanjutan beserta prasyaratnya.',
        },
        {
          number: '02',
          title: 'Tempuh rute',
          body: 'Pelajari satu pulau topik dalam 10–15 menit lewat ringkasan visual, contoh terpandu, dan latihan singkat yang ringan diakses bahkan di jaringan terbatas.',
        },
        {
          number: '03',
          title: 'Capai pos pemeriksaan',
          body: 'Uji pemahaman lewat kuis 3–5 soal dengan penjelasan langsung di setiap langkah. Selesaikan pos untuk mencatat rute dan membuka pulau berikutnya.',
        },
      ],
    },
    popular: {
      heading: 'Wilayah belajar populer',
      viewAll: 'Lihat semua wilayah',
      openMap: 'Buka peta',
    },
    miniLesson: {
      heading: 'Coba satu pulau sekarang, tanpa mendaftar',
      subtitle:
        'Uji cara kerja pelajaran di Atlas Belajar lewat topik Pecahan & Perbandingan Senilai. Geser pembagian layar, jawab soal singkat, dan lihat umpan balik instan.',
    },
    roles: {
      heading: 'Dirancang untuk ruang kelas dan rumah',
      subtitle: 'Siswa tetap memegang kendali belajarnya, sementara guru dan orang tua mendapat gambaran yang jernih.',
      teacherTitle: 'Untuk Guru',
      teacherBody:
        'Tetapkan rute tugas mingguan per kelas dan temukan topik yang paling sering membuat siswa berhenti, tanpa menumpuk koreksi kertas.',
      teacherPoints: [
        'Tugaskan satu atau beberapa pulau topik sesuai jadwal mengajar.',
        'Lihat sebaran penguasaan kelas dan siswa yang butuh pendampingan.',
        'Ekspor ringkasan perkembangan kelas untuk evaluasi tengah semester.',
      ],
      teacherCta: 'Buka ruang guru',
      parentTitle: 'Untuk Orang Tua',
      parentBody:
        'Terima ringkasan mingguan yang tenang dan mudah dibaca—bukan deretan angka mentah yang memicu tekanan di rumah.',
      parentPoints: [
        'Gambaran singkat topik yang sedang dipelajari anak pekan ini.',
        'Catatan konsistensi belajar harian dan estimasi waktu yang sehat.',
        'Dua ide obrolan ringan untuk mendampingi belajar tanpa menggurui.',
      ],
      parentCta: 'Lihat ringkasan orang tua',
    },
    stories: {
      heading: 'Catatan siswa dari berbagai kota',
    },
    pricing: {
      heading: 'Paket belajar yang transparan',
      subtitle: 'Mulai dari paket gratis selamanya untuk mencoba rute dasar, lalu tingkatkan kapan pun dibutuhkan.',
      monthly: 'Bulanan',
      yearly: 'Tahunan (hemat 20%)',
      compareHeading: 'Perbandingan fitur paket',
    },
    closing: {
      heading: 'Mulai perjalanan belajarmu hari ini.',
      body: 'Pilih satu wilayah, tempuh pulau pertamamu dalam sepuluh menit, dan simpan kemajuanmu kapan saja.',
      cta: 'Mulai gratis sekarang',
    },
    footer: {
      tagline: 'Platform ekspedisi belajar untuk siswa SMP dan SMA di Indonesia.',
      dataSaver: 'Mode hemat data',
      dataSaverOn: 'Aktif',
      dataSaverOff: 'Nonaktif',
      language: 'Bahasa',
    },
  },
  en: {
    nav: {
      explore: 'Explore',
      myRoute: 'My Route',
      forTeachers: 'For Teachers',
      pricing: 'Pricing',
      signIn: 'Sign in',
      tryFree: 'Try free',
    },
    hero: {
      headline: 'Master school subjects along a clear route.',
      subtitle:
        'Atlas Belajar maps junior and senior high school lessons into connected topic islands. Pick your region, practice in short sessions, and track real progress every day.',
      ctaPrimary: 'Start free',
      ctaSecondary: 'Browse all regions',
      metaLine: 'Math · Science · Languages · Social Studies — Grades 7–12 Curriculum',
      mapTitle: 'Learning Expedition Chart',
      mapHint: 'Select a region island to preview topics',
      openRegion: 'Open region',
      topicsUnit: 'topics',
      hoursUnit: 'hrs',
    },
    steps: {
      heading: 'Three steps to complete a topic',
      intro: 'Every subject is sequenced clearly so students always know where to begin.',
      items: [
        {
          number: '01',
          title: 'Choose a region',
          body: 'Pick your subject and grade band. The chart lays out foundational to advanced topic islands along with prerequisites.',
        },
        {
          number: '02',
          title: 'Sail the route',
          body: 'Work through a single island in 10–15 minutes using visual summaries, guided examples, and light exercises built for mobile networks.',
        },
        {
          number: '03',
          title: 'Pass the checkpoint',
          body: 'Check understanding with a short quiz and immediate step-by-step explanations to log your route and unlock the next island.',
        },
      ],
    },
    popular: {
      heading: 'Popular learning regions',
      viewAll: 'View all regions',
      openMap: 'Open chart',
    },
    miniLesson: {
      heading: 'Try one island now, no sign-up required',
      subtitle:
        'Experience how an Atlas Belajar lesson works with Fractions & Equivalent Ratios. Adjust the visual sail, answer a quick check, and get instant feedback.',
    },
    roles: {
      heading: 'Built for classrooms and families',
      subtitle: 'Students stay in charge of their pace while teachers and parents receive calm, actionable context.',
      teacherTitle: 'For Teachers',
      teacherBody:
        'Assign weekly topic routes by class and spot where students get stuck without stacks of manual grading.',
      teacherPoints: [
        'Assign specific topic islands aligned with your weekly syllabus.',
        'Spot class mastery patterns and students needing support early.',
        'Download clean class progress summaries for mid-term reviews.',
      ],
      teacherCta: 'Open teacher workspace',
      parentTitle: 'For Parents',
      parentBody:
        'Receive a calm weekly summary in plain language instead of overwhelming raw test numbers.',
      parentPoints: [
        'Clear overview of what your child explored this week.',
        'Healthy study consistency tracking without stressful rankings.',
        'Two simple conversation prompts to support learning at home.',
      ],
      parentCta: 'View parent summary',
    },
    stories: {
      heading: 'Notes from students across Indonesia',
    },
    pricing: {
      heading: 'Clear plans for every learner',
      subtitle: 'Start with the free tier to explore foundational routes and upgrade whenever you need full access.',
      monthly: 'Monthly',
      yearly: 'Annual (save 20%)',
      compareHeading: 'Feature comparison',
    },
    closing: {
      heading: 'Start your learning journey today.',
      body: 'Pick a region, finish your first topic island in ten minutes, and save your progress anytime.',
      cta: 'Start free now',
    },
    footer: {
      tagline: 'Expedition-based learning platform for junior and senior high students in Indonesia.',
      dataSaver: 'Data saver mode',
      dataSaverOn: 'On',
      dataSaverOff: 'Off',
      language: 'Language',
    },
  },
};
