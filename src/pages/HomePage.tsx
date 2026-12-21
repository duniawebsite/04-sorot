import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';

const PLATFORMS = [
  { name: 'Instagram', bg: 'bg-[#FF5733] text-white' },
  { name: 'TikTok', bg: 'bg-[#18181B] text-white' },
  { name: 'LinkedIn', bg: 'bg-[#3B82F6] text-white' },
  { name: 'X', bg: 'bg-white text-[#18181B]' },
  { name: 'YouTube Shorts', bg: 'bg-[#FFD166] text-[#18181B]' },
];

const TICKER = [
  'INSTAGRAM REELS • PEAK 19:00 WIB',
  'TIKTOK HOOK SCORE • +42% REACH',
  'LINKEDIN B2B • 08:30 WIB',
  'UNIFIED INBOX • BALAS CEPAT 1-KLIK',
  'SHORTS & THREAD • AUTO SCHEDULE',
];

export default function HomePage() {
  return (
    <div>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ y: 10 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-7"
          >
            <motion.span
              whileHover={{ rotate: -2 }}
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#18181B] bg-[#FFD166] px-3.5 py-1 text-xs font-bold shadow-brutalsm"
            >
              <Flame className="h-3.5 w-3.5" />
              Dipakai 12.000+ Kreator & Brand Lokal
            </motion.span>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
              Jadwalkan sekali. Tembus algoritma di semua platform.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#18181B]/80 sm:text-lg">
              Rencanakan kalender mingguan, prediksi jam tayang terbaik audiens Indonesia, dan balas
              semua komentar viral dari satu inbox terpadu.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/demo"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#18181B] bg-[#FF5733] px-6 py-3.5 text-sm font-bold text-white shadow-brutal hover:brightness-105 active:translate-y-0.5 transition-all"
              >
                Coba Kalender Mingguan
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/fitur"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#18181B] bg-white px-6 py-3.5 text-sm font-bold text-[#18181B] shadow-brutal hover:bg-[#FFD166] active:translate-y-0.5 transition-all"
              >
                Lihat Heatmap & Inbox
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-2.5">
              {PLATFORMS.map((p) => (
                <motion.span
                  key={p.name}
                  whileHover={{ y: -3, rotate: -1.5 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                  className={`cursor-default rounded-lg border-2 border-[#18181B] px-3 py-1.5 text-xs font-bold shadow-brutalsm ${p.bg}`}
                >
                  {p.name}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border-2 border-[#18181B] bg-white p-6 shadow-brutal">
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-extrabold">Prediksi Reach Pekan Ini</span>
                <motion.span
                  animate={{ scale: [1, 1.07, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity }}
                  className="rounded-md border-2 border-[#18181B] bg-[#FFD166] px-2.5 py-0.5 text-xs font-bold"
                >
                  +42%
                </motion.span>
              </div>

              <div className="mt-5 space-y-3.5">
                {[
                  { label: 'TikTok Hook Carousel', score: 94, color: 'bg-[#FF5733]' },
                  { label: 'IG Reels Breakdown', score: 89, color: 'bg-[#3B82F6]' },
                  { label: 'LinkedIn Thread B2B', score: 85, color: 'bg-[#FFD166]' },
                ].map((item, idx) => (
                  <div
                    key={item.label}
                    className="rounded-xl border-2 border-[#18181B] bg-[#FFFDF7] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold">{item.label}</span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold">
                        <Sparkles className="h-3.5 w-3.5 text-[#FF5733]" />
                        {item.score}/100
                      </span>
                    </div>
                    <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full border border-[#18181B] bg-white">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.score}%` }}
                        transition={{ duration: 0.9, delay: 0.25 + idx * 0.15, ease: 'easeOut' }}
                        className={`h-full ${item.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="border-y-2 border-[#18181B] bg-[#FFD166] py-3 overflow-hidden">
        <div className="animate-sorot-marquee gap-8">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={`${t}-${i}`} className="font-display text-xs font-extrabold tracking-wide text-[#18181B] shrink-0">
              ★ {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
