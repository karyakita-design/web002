import React from 'react';
import { useApp } from '../../context/AppContext';

export function Footer() {
  const { navigate, locale, setLocale, dataSaver, toggleDataSaver, t } = useApp();

  const linkClick = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-[var(--laut-dalam)] text-white mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand & Mission */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={linkClick('/')}
              className="inline-flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight text-white"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" stroke="#FFFFFF" strokeWidth="1.6" />
                <path d="M12 4.5L14.5 12L12 19.5L9.5 12L12 4.5Z" fill="#FFB703" />
              </svg>
              <span>Atlas Belajar</span>
            </a>
            <p className="text-[15px] text-white/80 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
            <p className="text-sm text-white/65">
              Kurikulum SMP &amp; SMA · Dirancang ringan untuk jaringan 4G di seluruh Indonesia.
            </p>
          </div>

          {/* Column 1: Belajar */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-display text-base font-semibold text-white">Belajar</h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="/jelajah" onClick={linkClick('/jelajah')} className="hover:text-white underline-offset-4 hover:underline">
                  Jelajah Wilayah
                </a>
              </li>
              <li>
                <a href="/wilayah/matematika" onClick={linkClick('/wilayah/matematika')} className="hover:text-white underline-offset-4 hover:underline">
                  Matematika
                </a>
              </li>
              <li>
                <a href="/wilayah/ipa" onClick={linkClick('/wilayah/ipa')} className="hover:text-white underline-offset-4 hover:underline">
                  IPA
                </a>
              </li>
              <li>
                <a href="/wilayah/bahasa" onClick={linkClick('/wilayah/bahasa')} className="hover:text-white underline-offset-4 hover:underline">
                  Bahasa
                </a>
              </li>
              <li>
                <a href="/rute-saya" onClick={linkClick('/rute-saya')} className="hover:text-white underline-offset-4 hover:underline">
                  Rute Saya
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Peran */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-display text-base font-semibold text-white">Peran &amp; Paket</h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="/untuk-guru" onClick={linkClick('/untuk-guru')} className="hover:text-white underline-offset-4 hover:underline">
                  Untuk Guru
                </a>
              </li>
              <li>
                <a href="/untuk-orang-tua" onClick={linkClick('/untuk-orang-tua')} className="hover:text-white underline-offset-4 hover:underline">
                  Untuk Orang Tua
                </a>
              </li>
              <li>
                <a href="/harga" onClick={linkClick('/harga')} className="hover:text-white underline-offset-4 hover:underline">
                  Harga &amp; Paket
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Tentang & Preferensi */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-base font-semibold text-white">Tentang &amp; Bantuan</h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="/tentang" onClick={linkClick('/tentang')} className="hover:text-white underline-offset-4 hover:underline">
                  Tentang Atlas Belajar
                </a>
              </li>
              <li>
                <a href="/bantuan" onClick={linkClick('/bantuan')} className="hover:text-white underline-offset-4 hover:underline">
                  Kontak &amp; Bantuan
                </a>
              </li>
            </ul>

            {/* Quiet functional toggles for Data Saver & i18n */}
            <div className="pt-2 space-y-2.5 border-t border-white/15">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-white/80">{t.footer.dataSaver}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={dataSaver}
                  onClick={toggleDataSaver}
                  className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                    dataSaver
                      ? 'bg-[var(--fajar)] text-[var(--laut-dalam)]'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  {dataSaver ? t.footer.dataSaverOn : t.footer.dataSaverOff}
                </button>
              </div>
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-white/80">{t.footer.language}</span>
                <div className="inline-flex rounded-full bg-white/10 p-0.5">
                  <button
                    type="button"
                    onClick={() => setLocale('id')}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer ${
                      locale === 'id' ? 'bg-white text-[var(--laut-dalam)]' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    ID
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale('en')}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer ${
                      locale === 'en' ? 'bg-white text-[var(--laut-dalam)]' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-white/65">
          <p>© 2026 Atlas Belajar. Hak cipta dilindungi.</p>
          <p>Bandung · Surabaya · Makassar</p>
        </div>
      </div>
    </footer>
  );
}
