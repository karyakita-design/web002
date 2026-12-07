import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/ui/ToastContainer';
import { AuthModal } from './components/ui/AuthModal';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { RegionPage } from './pages/RegionPage';
import { LessonPage } from './pages/LessonPage';
import { PricingPage } from './pages/PricingPage';
import { AboutContactPage } from './pages/AboutContactPage';
import { MyRouteDashboard } from './components/dashboard/MyRouteDashboard';
import { TeacherPortal } from './components/dashboard/TeacherPortal';
import { ParentSummary } from './components/dashboard/ParentSummary';

function RouteSwitch() {
  const { pathname } = useApp();
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  if (cleanPath === '/' || cleanPath === '/beranda') {
    return <HomePage />;
  }

  if (cleanPath === '/jelajah') {
    return <ExplorePage />;
  }

  if (cleanPath.startsWith('/wilayah/')) {
    const slug = cleanPath.replace('/wilayah/', '');
    return <RegionPage slug={slug} />;
  }

  if (cleanPath.startsWith('/pelajaran/')) {
    const parts = cleanPath.replace('/pelajaran/', '').split('/');
    const [regionSlug = '', topicId = ''] = parts;
    return <LessonPage regionSlug={regionSlug} topicId={topicId} />;
  }

  if (cleanPath === '/rute-saya') {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <MyRouteDashboard />
      </div>
    );
  }

  if (cleanPath === '/untuk-guru') {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <TeacherPortal />
      </div>
    );
  }

  if (cleanPath === '/untuk-orang-tua') {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <ParentSummary />
      </div>
    );
  }

  if (cleanPath === '/harga') {
    return <PricingPage />;
  }

  if (cleanPath === '/tentang') {
    return <AboutContactPage initialSection="about" />;
  }

  if (cleanPath === '/bantuan' || cleanPath === '/kontak') {
    return <AboutContactPage initialSection="help" />;
  }

  return <HomePage />;
}

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-[var(--air-dangkal)] text-[var(--laut-dalam)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-[var(--laut-dalam)] focus:text-white"
        >
          Lewati ke isi utama
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <RouteSwitch />
        </main>
        <Footer />
        <AuthModal />
        <ToastContainer />
      </div>
    </AppProvider>
  );
}
