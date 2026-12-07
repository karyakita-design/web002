import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useApp, UserProfile } from '../../context/AppContext';
import { Button } from './Button';

export function AuthModal() {
  const { authModalOpen, setAuthModalOpen, signIn, user, signOut } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserProfile['role']>('siswa');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAuthModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [authModalOpen, setAuthModalOpen]);

  if (!authModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Masukkan alamat email yang valid.');
      return;
    }
    if (password.length < 6) {
      setError('Kata sandi minimal 6 karakter.');
      return;
    }
    if (mode === 'register' && name.trim().length < 2) {
      setError('Masukkan nama lengkap minimal 2 karakter.');
      return;
    }

    const displayName =
      mode === 'register'
        ? name.trim()
        : trimmedEmail.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    signIn({
      name: displayName,
      email: trimmedEmail,
      role,
      grade: role === 'siswa' ? 'Kelas 8 SMP' : undefined,
    });
  };

  const handleGoogleDemo = () => {
    signIn({
      name: 'Nadia Putri',
      email: 'nadia.putri@pelajar.id',
      role,
      grade: role === 'siswa' ? 'Kelas 8 SMP' : undefined,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(18,53,91,0.45)]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setAuthModalOpen(false);
      }}
    >
      <div
        style={{ boxShadow: 'var(--shadow-float)' }}
        className="w-full max-w-md rounded-2xl bg-white border border-[var(--laut-dalam-soft)] p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2 id="auth-modal-title" className="font-display text-2xl font-semibold text-[var(--laut-dalam)]">
              {user ? 'Akun Atlas Belajar' : mode === 'login' ? 'Masuk ke Atlas Belajar' : 'Buat akun gratis'}
            </h2>
            <p className="mt-1 text-sm text-[var(--laut-dalam-muted)]">
              {user
                ? 'Progres rute dan pos pemeriksaanmu tersimpan di perangkat ini.'
                : 'Simpan rute belajarmu agar bisa dilanjutkan kapan saja.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAuthModalOpen(false)}
            aria-label="Tutup jendela masuk"
            className="p-2 -mr-2 -mt-2 text-[var(--laut-dalam-muted)] hover:text-[var(--laut-dalam)] cursor-pointer rounded-md"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {user ? (
          <div className="space-y-5">
            <div className="p-4 rounded-lg bg-[var(--pasir)] border border-[var(--laut-dalam-soft)] text-sm">
              <p className="font-semibold text-[var(--laut-dalam)]">{user.name}</p>
              <p className="text-[var(--laut-dalam-muted)] mt-0.5">
                {user.email} · {user.role === 'siswa' ? 'Siswa' : user.role === 'guru' ? 'Guru' : 'Orang Tua'}
              </p>
            </div>
            <div className="flex items-center justify-end gap-3">
              <Button variant="secondary" size="sm" onClick={() => setAuthModalOpen(false)}>
                Tutup
              </Button>
              <Button
                variant="navy"
                size="sm"
                onClick={() => {
                  signOut();
                  setAuthModalOpen(false);
                }}
              >
                Keluar
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-1 p-1 mb-5 rounded-md bg-[var(--air-dangkal)]" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`flex-1 py-2 text-sm font-medium rounded-sm cursor-pointer transition-colors ${
                  mode === 'login'
                    ? 'bg-white text-[var(--laut-dalam)]'
                    : 'text-[var(--laut-dalam-muted)] hover:text-[var(--laut-dalam)]'
                }`}
              >
                Masuk
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className={`flex-1 py-2 text-sm font-medium rounded-sm cursor-pointer transition-colors ${
                  mode === 'register'
                    ? 'bg-white text-[var(--laut-dalam)]'
                    : 'text-[var(--laut-dalam-muted)] hover:text-[var(--laut-dalam)]'
                }`}
              >
                Daftar baru
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label className="block text-sm font-medium text-[var(--laut-dalam)] mb-1.5">
                  Peran akun
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'siswa', label: 'Siswa' },
                      { id: 'guru', label: 'Guru' },
                      { id: 'orang-tua', label: 'Orang Tua' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setRole(item.id)}
                      className={`py-2 px-3 text-sm rounded-md border cursor-pointer transition-colors ${
                        role === item.id
                          ? 'bg-[var(--laut-dalam)] text-white border-[var(--laut-dalam)] font-medium'
                          : 'bg-white text-[var(--laut-dalam)] border-[var(--laut-dalam-soft)] hover:border-[var(--laut-dalam)]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {mode === 'register' && (
                <div>
                  <label htmlFor="auth-name" className="block text-sm font-medium text-[var(--laut-dalam)] mb-1">
                    Nama lengkap
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Misalnya: Nadia Putri"
                    className="w-full rounded-md border border-[var(--laut-dalam-soft)] bg-white px-3.5 py-2.5 text-[15px] text-[var(--laut-dalam)] focus:border-[var(--laguna-dark)]"
                  />
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-sm font-medium text-[var(--laut-dalam)] mb-1">
                  Alamat email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@sekolah.sch.id"
                  className="w-full rounded-md border border-[var(--laut-dalam-soft)] bg-white px-3.5 py-2.5 text-[15px] text-[var(--laut-dalam)] focus:border-[var(--laguna-dark)]"
                />
              </div>

              <div>
                <label htmlFor="auth-password" className="block text-sm font-medium text-[var(--laut-dalam)] mb-1">
                  Kata sandi
                </label>
                <input
                  id="auth-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full rounded-md border border-[var(--laut-dalam-soft)] bg-white px-3.5 py-2.5 text-[15px] text-[var(--laut-dalam)] focus:border-[var(--laguna-dark)]"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-[var(--karang-dark)]">
                  Perhatian: {error}
                </p>
              )}

              <Button type="submit" variant="primary" className="w-full">
                {mode === 'login' ? 'Masuk dengan email' : 'Daftar dan simpan rute'}
              </Button>
            </form>

            <div className="my-4 flex items-center gap-3 text-xs text-[var(--laut-dalam-muted)]">
              <span className="h-px flex-1 bg-[var(--laut-dalam-soft)]" />
              <span>atau</span>
              <span className="h-px flex-1 bg-[var(--laut-dalam-soft)]" />
            </div>

            <Button type="button" variant="secondary" className="w-full" onClick={handleGoogleDemo}>
              Lanjutkan dengan akun Google
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
