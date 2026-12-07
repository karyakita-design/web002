import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/platformData';
import { useApp } from '../context/AppContext';
import { Accordion } from '../components/ui/Accordion';
import { Button } from '../components/ui/Button';

interface AboutContactPageProps {
  initialSection?: 'about' | 'help';
}

export function AboutContactPage({ initialSection = 'about' }: AboutContactPageProps) {
  const { pushToast, dataSaver, toggleDataSaver } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Paket Sekolah');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (name.trim().length < 2) {
      setFormError('Masukkan namamu terlebih dahulu.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Masukkan alamat email yang valid agar kami bisa membalas.');
      return;
    }
    if (message.trim().length < 10) {
      setFormError('Tuliskan pertanyaan atau kebutuhanmu minimal 10 karakter.');
      return;
    }
    setSubmitted(true);
    pushToast('Pesanmu telah diterima. Tim Atlas Belajar akan membalas dalam 1 hari kerja.', 'success');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* About Section */}
      <section aria-labelledby="about-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[var(--laut-dalam-soft)]">
        <div className="lg:col-span-7 space-y-4">
          <h1 id="about-heading" className="font-display text-4xl sm:text-[52px] font-semibold leading-[1.08] text-[var(--laut-dalam)]">
            {initialSection === 'help' ? 'Kontak & Bantuan' : 'Tentang Atlas Belajar'}
          </h1>
          <p className="text-base sm:text-lg text-[var(--laut-dalam-muted)] leading-relaxed prose-measure">
            Banyak siswa SMP dan SMA sebenarnya bukan tidak mampu memahami pelajaran—mereka hanya sering kehilangan arah harus mulai dari bab mana ketika tertinggal satu konsep dasar.
          </p>
          <p className="text-[15px] text-[var(--laut-dalam)] leading-relaxed prose-measure">
            Atlas Belajar menyusun ulang materi sekolah menjadi peta ekspedisi: mata pelajaran adalah wilayah, topik adalah pulau, prasyarat adalah garis rute, dan kuis singkat menjadi pos pemeriksaan yang memberi kejelasan langkah demi langkah.
          </p>
        </div>

        <aside className="lg:col-span-5 p-6 sm:p-7 rounded-[24px_14px_26px_16px] bg-[var(--pasir)] border border-[var(--laut-dalam-soft)] space-y-4">
          <h2 className="font-display text-xl font-semibold text-[var(--laut-dalam)]">
            Dirancang untuk jaringan di Indonesia
          </h2>
          <p className="text-sm text-[var(--laut-dalam-muted)] leading-relaxed">
            Seluruh peta menggunakan grafis vektor ringan dan menyediakan Mode Hemat Data agar siswa tetap lancar belajar di koneksi seluler terbatas.
          </p>
          <div className="pt-2">
            <Button variant="secondary" size="sm" onClick={toggleDataSaver}>
              {dataSaver ? 'Matikan mode hemat data' : 'Coba aktifkan mode hemat data'}
            </Button>
          </div>
        </aside>
      </section>

      {/* Contact Form & FAQ */}
      <section aria-labelledby="contact-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 p-7 rounded-2xl bg-white border border-[var(--laut-dalam-soft)] space-y-5">
          <div>
            <h2 id="contact-heading" className="font-display text-2xl font-semibold text-[var(--laut-dalam)]">
              Kirim pesan ke tim kami
            </h2>
            <p className="mt-1.5 text-sm text-[var(--laut-dalam-muted)]">
              Untuk pertanyaan akun siswa, uji coba paket sekolah, atau kendala teknis.
            </p>
          </div>

          {submitted ? (
            <div className="p-5 rounded-xl bg-[var(--laguna-soft)]/50 border border-[var(--laguna)]/40 space-y-3 text-sm text-[var(--laut-dalam)]">
              <p className="font-semibold">Terima kasih, {name}. Pesanmu sudah tercatat.</p>
              <p className="text-[var(--laut-dalam-muted)]">
                Kami akan mengirimkan balasan ke <span className="font-medium text-[var(--laut-dalam)]">{email}</span> secepatnya.
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
              >
                Kirim pesan lain
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-[var(--laut-dalam)] mb-1">
                  Nama lengkap
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama siswa, guru, atau orang tua"
                  className="w-full rounded-md border border-[var(--laut-dalam-soft)] bg-white px-3.5 py-2.5 text-sm text-[var(--laut-dalam)]"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--laut-dalam)] mb-1">
                  Email aktif
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.id"
                  className="w-full rounded-md border border-[var(--laut-dalam-soft)] bg-white px-3.5 py-2.5 text-sm text-[var(--laut-dalam)]"
                />
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-medium text-[var(--laut-dalam)] mb-1">
                  Keperluan
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-md border border-[var(--laut-dalam-soft)] bg-white px-3.5 py-2.5 text-sm text-[var(--laut-dalam)]"
                >
                  <option value="Paket Sekolah">Uji coba paket Sekolah</option>
                  <option value="Bantuan Akun">Bantuan akun &amp; progres</option>
                  <option value="Saran Materi">Usulan topik pelajaran</option>
                  <option value="Lainnya">Pertanyaan lainnya</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-sm font-medium text-[var(--laut-dalam)] mb-1">
                  Pesan
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan kebutuhan atau kendala yang kamu temui..."
                  className="w-full rounded-md border border-[var(--laut-dalam-soft)] bg-white px-3.5 py-2.5 text-sm text-[var(--laut-dalam)]"
                />
              </div>

              {formError && (
                <p role="alert" className="text-sm font-medium text-[var(--karang-dark)]">
                  Perhatian: {formError}
                </p>
              )}

              <Button type="submit" variant="primary" className="w-full">
                Kirim pesan
              </Button>
            </form>
          )}
        </div>

        <div className="lg:col-span-7 space-y-5">
          <h2 className="font-display text-2xl font-semibold text-[var(--laut-dalam)]">
            Pusat bantuan &amp; pertanyaan umum
          </h2>
          <Accordion items={FAQ_ITEMS} />
        </div>
      </section>
    </div>
  );
}
