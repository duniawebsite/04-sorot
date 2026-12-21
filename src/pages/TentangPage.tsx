import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Raka Pratama',
    handle: '@rakapratama.id',
    role: 'Tech Creator • 280K Followers',
    quote: 'Sejak pakai kalender mingguan dan skor prediksi Sorot, rata-rata views TikTok dan Reels kami naik 2,3x lipat dalam sebulan.',
  },
  {
    name: 'Salsa Wijaya',
    handle: '@salsabuilds',
    role: 'Founder Brand Skincare Lokal',
    quote: 'Unified Inbox-nya penyelamat tim admin kami. Semua pertanyaan harga di IG dan TikTok langsung kebalas rapi.',
  },
  {
    name: 'Bagus Santoso',
    handle: '@bagus.visual',
    role: 'Creative Director Agensi',
    quote: 'Klien kami suka banget laporan performanya karena langsung nunjukkin jam posting terbaik tanpa grafik yang bikin pusing.',
  },
];

export default function TentangPage() {
  const [idx, setIdx] = useState(0);
  const current = TESTIMONIALS[idx];

  const prev = () => setIdx((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () => setIdx((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-12">
      <div>
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Jaringan Kreator Sorot</h1>
        <p className="mt-2 text-sm text-[#18181B]/75">Cerita nyata dari kreator dan tim brand yang tumbuh bersama Sorot.</p>
      </div>

      <div className="rounded-2xl border-2 border-[#18181B] bg-white p-8 shadow-brutal overflow-hidden">
        <div className="flex items-center gap-1 text-[#FF5733]">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <motion.div
          key={current.name}
          initial={{ x: 12 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.2 }}
        >
          <p className="mt-4 font-display text-xl font-bold leading-snug sm:text-2xl">
            "{current.quote}"
          </p>
          <div className="mt-6">
            <div className="font-bold">{current.name} <span className="text-[#3B82F6]">{current.handle}</span></div>
            <div className="text-xs text-[#18181B]/70">{current.role}</div>
          </div>
        </motion.div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={prev}
            className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FFFDF7] shadow-brutalsm active:translate-y-0.5"
            aria-label="Testimoni sebelumnya"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FFD166] shadow-brutalsm active:translate-y-0.5"
            aria-label="Testimoni berikutnya"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="rounded-2xl border-2 border-[#18181B] bg-[#FF5733] p-8 text-white shadow-brutal flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-extrabold">Siap bikin kontenmu makin teratur?</h2>
          <p className="mt-1 text-sm text-white/90">Coba kalender mingguan interaktif sekarang tanpa kartu kredit.</p>
        </div>
        <Link
          to="/demo"
          className="inline-flex min-h-[44px] items-center justify-center shrink-0 rounded-xl border-2 border-[#18181B] bg-[#FFD166] px-5 py-3 text-sm font-bold text-[#18181B] shadow-brutalsm active:translate-y-0.5"
        >
          Mulai Sekarang
        </Link>
      </div>
    </div>
  );
}
