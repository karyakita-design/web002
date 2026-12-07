import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { DICTIONARY, Locale, CopyDictionary } from '../data/i18n';
import { REGIONS_DATASET } from '../data/curriculum';

export interface UserProfile {
  name: string;
  email: string;
  role: 'siswa' | 'guru' | 'orang-tua';
  grade?: string;
}

export interface CompletedTopicRecord {
  regionSlug: string;
  topicId: string;
  score: number;
  totalQuestions: number;
  completedAt: string;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: 'info' | 'success' | 'warning';
}

interface AppContextValue {
  pathname: string;
  navigate: (to: string) => void;
  locale: Locale;
  setLocale: (loc: Locale) => void;
  t: CopyDictionary;
  dataSaver: boolean;
  toggleDataSaver: () => void;
  user: UserProfile | null;
  signIn: (profile: UserProfile) => void;
  signOut: () => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  completedTopics: Record<string, CompletedTopicRecord>;
  miniLessonCompleted: boolean;
  markMiniLessonCompleted: () => void;
  recordTopicCompletion: (regionSlug: string, topicId: string, score: number, totalQuestions: number) => void;
  loadSampleProgress: () => void;
  resetProgress: () => void;
  earnedBadgeIds: string[];
  toasts: ToastItem[];
  pushToast: (message: string, tone?: 'info' | 'success' | 'warning') => void;
  dismissToast: (id: string) => void;
}

const STORAGE_KEY = 'atlas_belajar_state_v1';

interface PersistedState {
  locale: Locale;
  dataSaver: boolean;
  user: UserProfile | null;
  completedTopics: Record<string, CompletedTopicRecord>;
  miniLessonCompleted: boolean;
}

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        locale: parsed.locale === 'en' ? 'en' : 'id',
        dataSaver: Boolean(parsed.dataSaver),
        user: parsed.user ?? null,
        completedTopics: parsed.completedTopics ?? {},
        miniLessonCompleted: Boolean(parsed.miniLessonCompleted),
      };
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return {
    locale: 'id',
    dataSaver: false,
    user: null,
    completedTopics: {},
    miniLessonCompleted: false,
  };
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const initial = loadInitialState();
  const [pathname, setPathname] = useState<string>(() => window.location.pathname || '/');
  const [locale, setLocaleState] = useState<Locale>(initial.locale);
  const [dataSaver, setDataSaver] = useState<boolean>(initial.dataSaver);
  const [user, setUser] = useState<UserProfile | null>(initial.user);
  const [completedTopics, setCompletedTopics] = useState<Record<string, CompletedTopicRecord>>(
    initial.completedTopics
  );
  const [miniLessonCompleted, setMiniLessonCompleted] = useState<boolean>(initial.miniLessonCompleted);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Persist state safely to localStorage
  useEffect(() => {
    try {
      const payload: PersistedState = {
        locale,
        dataSaver,
        user,
        completedTopics,
        miniLessonCompleted,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write errors
    }
  }, [locale, dataSaver, user, completedTopics, miniLessonCompleted]);

  // Apply data-saver class on html element
  useEffect(() => {
    document.documentElement.classList.toggle('data-saver-mode', dataSaver);
    document.documentElement.lang = locale;
  }, [dataSaver, locale]);

  // Listen to browser history navigation
  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update page title dynamically per route for SEO & accessibility
  useEffect(() => {
    const cleanPath = pathname.replace(/\/+$/, '') || '/';
    if (cleanPath === '/') {
      document.title = 'Atlas Belajar — Platform Ekspedisi Belajar SMP & SMA';
    } else if (cleanPath === '/jelajah') {
      document.title = 'Jelajah Wilayah — Atlas Belajar';
    } else if (cleanPath.startsWith('/wilayah/')) {
      const slug = cleanPath.replace('/wilayah/', '');
      const region = REGIONS_DATASET.regions.find((r) => r.slug === slug);
      document.title = region
        ? `Wilayah ${region.name} — Atlas Belajar`
        : 'Wilayah Belajar — Atlas Belajar';
    } else if (cleanPath.startsWith('/pelajaran/')) {
      document.title = 'Pelajaran — Atlas Belajar';
    } else if (cleanPath === '/rute-saya') {
      document.title = 'Rute Saya — Atlas Belajar';
    } else if (cleanPath === '/untuk-guru') {
      document.title = 'Untuk Guru — Atlas Belajar';
    } else if (cleanPath === '/untuk-orang-tua') {
      document.title = 'Untuk Orang Tua — Atlas Belajar';
    } else if (cleanPath === '/harga') {
      document.title = 'Harga & Paket — Atlas Belajar';
    } else if (cleanPath === '/tentang' || cleanPath === '/bantuan') {
      document.title = 'Tentang & Bantuan — Atlas Belajar';
    }
  }, [pathname]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, tone: 'info' | 'success' | 'warning' = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast]
  );

  const navigate = useCallback((to: string) => {
    if (to.startsWith('#')) {
      const target = document.getElementById(to.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    if (to !== window.location.pathname) {
      window.history.pushState({}, '', to);
      setPathname(to);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const setLocale = useCallback(
    (loc: Locale) => {
      setLocaleState(loc);
      pushToast(
        loc === 'id' ? 'Bahasa tampilan diatur ke Bahasa Indonesia.' : 'Display language switched to English.',
        'info'
      );
    },
    [pushToast]
  );

  const toggleDataSaver = useCallback(() => {
    setDataSaver((prev) => {
      const next = !prev;
      pushToast(
        next
          ? 'Mode hemat data aktif. Elemen dekoratif dan animasi dimatikan.'
          : 'Mode hemat data dimatikan. Tampilan peta penuh diaktifkan.',
        'info'
      );
      return next;
    });
  }, [pushToast]);

  const signIn = useCallback(
    (profile: UserProfile) => {
      setUser(profile);
      setAuthModalOpen(false);
      pushToast(`Selamat datang kembali, ${profile.name}. Rute belajarmu siap dilanjutkan.`, 'success');
    },
    [pushToast]
  );

  const signOut = useCallback(() => {
    setUser(null);
    pushToast('Kamu telah keluar dari akun.', 'info');
  }, [pushToast]);

  const markMiniLessonCompleted = useCallback(() => {
    setMiniLessonCompleted(true);
    pushToast('Mini-pelajaran selesai. Lencana Pelaut Pertama terbuka.', 'success');
  }, [pushToast]);

  const recordTopicCompletion = useCallback(
    (regionSlug: string, topicId: string, score: number, totalQuestions: number) => {
      const key = `${regionSlug}:${topicId}`;
      setCompletedTopics((prev) => ({
        ...prev,
        [key]: {
          regionSlug,
          topicId,
          score,
          totalQuestions,
          completedAt: new Date().toISOString(),
        },
      }));
      pushToast(`Pos pemeriksaan selesai (${score}/${totalQuestions}). Rute tercatat di Rute Saya.`, 'success');
    },
    [pushToast]
  );

  const loadSampleProgress = useCallback(() => {
    const now = new Date().toISOString();
    setCompletedTopics({
      'matematika:pecahan-perbandingan': {
        regionSlug: 'matematika',
        topicId: 'pecahan-perbandingan',
        score: 3,
        totalQuestions: 3,
        completedAt: now,
      },
      'matematika:persamaan-linear': {
        regionSlug: 'matematika',
        topicId: 'persamaan-linear',
        score: 3,
        totalQuestions: 3,
        completedAt: now,
      },
      'ipa:gerak-kecepatan': {
        regionSlug: 'ipa',
        topicId: 'gerak-kecepatan',
        score: 2,
        totalQuestions: 3,
        completedAt: now,
      },
    });
    setMiniLessonCompleted(true);
    pushToast('Contoh progres siswa dimuat. Kamu bisa melanjutkan rute Matematika atau IPA.', 'info');
  }, [pushToast]);

  const resetProgress = useCallback(() => {
    setCompletedTopics({});
    setMiniLessonCompleted(false);
    pushToast('Catatan rute telah dikosongkan.', 'info');
  }, [pushToast]);

  // Derive earned badges from real completion records
  const records = Object.values(completedTopics);
  const completedRegions = new Set(records.map((r) => r.regionSlug));
  const mathCount = records.filter((r) => r.regionSlug === 'matematika').length;
  const ipaCount = records.filter((r) => r.regionSlug === 'ipa').length;

  const earnedBadgeIds: string[] = [];
  if (miniLessonCompleted || records.length > 0) earnedBadgeIds.push('pelaut-pertama');
  if (mathCount >= 2) earnedBadgeIds.push('penjelajah-aljabar');
  if (ipaCount >= 1) earnedBadgeIds.push('pengamat-alam');
  if (completedRegions.size >= 2) earnedBadgeIds.push('rute-lintas-wilayah');

  const value: AppContextValue = {
    pathname,
    navigate,
    locale,
    setLocale,
    t: DICTIONARY[locale],
    dataSaver,
    toggleDataSaver,
    user,
    signIn,
    signOut,
    authModalOpen,
    setAuthModalOpen,
    completedTopics,
    miniLessonCompleted,
    markMiniLessonCompleted,
    recordTopicCompletion,
    loadSampleProgress,
    resetProgress,
    earnedBadgeIds,
    toasts,
    pushToast,
    dismissToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
