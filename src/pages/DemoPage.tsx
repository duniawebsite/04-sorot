import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

type Platform = 'Semua' | 'Instagram' | 'TikTok' | 'LinkedIn';

interface PostCard {
  id: string;
  day: string;
  platform: Exclude<Platform, 'Semua'>;
  title: string;
  time: string;
  caption: string;
  hashtags: string;
  audience: string;
  score: number;
}

const POSTS: PostCard[] = [
  {
    id: 'p1',
    day: 'Senin',
    platform: 'Instagram',
    title: 'Carousel: 5 Kesalahan Pricing SaaS',
    time: '19:00 WIB',
    caption: 'Jangan cuma jual fitur, jual waktu yang dihemat klien. Ini breakdown struktur harga kami di Q4.',
    hashtags: '#SaaSIndonesia #ProdukDigital #StrategiBisnis',
    audience: 'Founder & Product Manager (24-35 thn)',
    score: 92,
  },
  {
    id: 'p2',
    day: 'Selasa',
    platform: 'TikTok',
    title: 'POV: Setup Meja Kerja Minimalis',
    time: '20:15 WIB',
    caption: 'Rahasia fokus 4 jam tanpa distraksi: pencahayaan hangat dan workflow otomatis.',
    hashtags: '#DeskSetupID #Produktivitas #KreatorLokal',
    audience: 'Kreator & Remote Worker',
    score: 95,
  },
  {
    id: 'p3',
    day: 'Rabu',
    platform: 'LinkedIn',
    title: 'Studi Kasus: Naikkan Retention 30%',
    time: '08:30 WIB',
    caption: 'Kami memotong onboarding dari 7 langkah menjadi 2 langkah. Hasilnya konversi naik signifikan.',
    hashtags: '#GrowthMarketing #B2B #StartupID',
    audience: 'VP Marketing & Head of Growth',
    score: 88,
  },
  {
    id: 'p4',
    day: 'Kamis',
    platform: 'Instagram',
    title: 'Reels: Behind The Scene Produksi',
    time: '18:30 WIB',
    caption: 'Dari skrip 30 detik sampai editing final dalam 45 menit pakai template Sorot.',
    hashtags: '#ContentCreatorID #ReelsTips',
    audience: 'Social Media Specialist',
    score: 90,
  },
  {
    id: 'p5',
    day: 'Jumat',
    platform: 'TikTok',
    title: 'Q&A Tarif Endorse & Rate Card',
    time: '19:45 WIB',
    caption: 'Cara hitung rate card yang adil untuk brand dan kreator pemula.',
    hashtags: '#CreatorEconomy #RateCard',
    audience: 'Nano & Micro Creator',
    score: 94,
  },
];

const FILTERS: Platform[] = ['Semua', 'Instagram', 'TikTok', 'LinkedIn'];

export default function DemoPage() {
  const [filter, setFilter] = useState<Platform>('Semua');
  const [selected, setSelected] = useState<PostCard>(POSTS[0]);

  const filtered = filter === 'Semua' ? POSTS : POSTS.filter((p) => p.platform === filter);

  const badgeColor = (p: PostCard['platform']) =>
    p === 'Instagram'
      ? 'bg-[#FF5733] text-white'
      : p === 'TikTok'
      ? 'bg-[#18181B] text-white'
      : 'bg-[#3B82F6] text-white';

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-block rounded border-2 border-[#18181B] bg-[#FFD166] px-2.5 py-0.5 text-xs font-bold">
            Weekly Content Calendar
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
            Kalender Konten Senin – Jumat
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const isAct = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className="relative min-h-[38px] rounded-lg border-2 border-[#18181B] px-3.5 py-1.5 text-xs font-bold bg-white active:translate-y-0.5 transition-all"
              >
                {isAct && (
                  <motion.span
                    layoutId="sorot-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="absolute inset-0 rounded-md bg-[#FFD166]"
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {filtered.map((post) => (
              <motion.button
                key={post.id}
                layout
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                type="button"
                onClick={() => setSelected(post)}
                className={`text-left rounded-xl border-2 border-[#18181B] p-4 transition-colors ${
                  selected?.id === post.id
                    ? 'bg-[#FFD166] shadow-brutal'
                    : 'bg-white shadow-brutalsm hover:shadow-brutal'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase">{post.day} • {post.time}</span>
                  <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${badgeColor(post.platform)}`}>
                    {post.platform}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-base font-bold">{post.title}</h2>
                <p className="mt-2 text-xs font-medium text-[#18181B]/75">
                  Skor Prediksi: {post.score}/100
                </p>
              </motion.button>
            ))}
        </div>

        <div className="lg:col-span-5">
            {selected && (
              <motion.div
                key={selected.id}
                initial={{ x: 8 }}
                animate={{ x: 0 }}
                transition={{ duration: 0.18 }}
                className="rounded-2xl border-2 border-[#18181B] bg-white p-6 shadow-brutal"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className={`inline-block rounded px-2.5 py-0.5 text-xs font-bold ${badgeColor(selected.platform)}`}>
                      {selected.platform} • {selected.day}
                    </span>
                    <h2 className="mt-2 font-display text-xl font-extrabold">{selected.title}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(filtered[0] ?? POSTS[0])}
                    className="flex h-8 w-8 items-center justify-center rounded border-2 border-[#18181B] hover:bg-[#FFD166]"
                    aria-label="Reset pilihan"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 space-y-4 text-sm">
                  <div>
                    <div className="text-xs font-bold uppercase text-[#18181B]/60">Caption</div>
                    <p className="mt-1 rounded-lg border-2 border-[#18181B] bg-[#FFFDF7] p-3 leading-relaxed">
                      {selected.caption}
                    </p>
                  </div>

                  <div>
                    <div className="text-xs font-bold uppercase text-[#18181B]/60">Tagar</div>
                    <p className="mt-1 font-medium text-[#3B82F6]">{selected.hashtags}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="rounded-lg border-2 border-[#18181B] bg-[#FFFDF7] p-3">
                      <div className="text-[11px] font-bold uppercase text-[#18181B]/60">Target Audiens</div>
                      <div className="mt-1 text-xs font-bold">{selected.audience}</div>
                    </div>
                    <div className="rounded-lg border-2 border-[#18181B] bg-[#FFD166] p-3">
                      <div className="text-[11px] font-bold uppercase">Prediksi Engagement</div>
                      <div className="mt-1 flex items-center gap-1 font-display text-xl font-extrabold">
                        <Sparkles className="h-4 w-4 text-[#FF5733]" />
                        {selected.score}/100
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
        </div>
      </div>
    </div>
  );
}
