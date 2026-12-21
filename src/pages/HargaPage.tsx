import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function HargaPage() {
  const [annual, setAnnual] = useState(false);
  const [chosen, setChosen] = useState<string | null>(null);

  const plans = [
    { name: 'Kreator Solo', monthly: 99000, bg: 'bg-white', features: ['3 akun sosial media', 'Jadwal 60 post/bulan', 'Heatmap jam tayang'] },
    { name: 'Tim Konten', monthly: 249000, bg: 'bg-[#FFD166]', features: ['10 akun sosial media', 'Kalender & approval tim', 'Unified Inbox + Balas Cepat'] },
    { name: 'Agensi', monthly: 599000, bg: 'bg-white', features: ['Akun klien tak terbatas', 'Laporan PDF white-label', 'Akses API & webhook'] },
  ];

  const formatRp = (n: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Paket Neo-Pop Tanpa Ribet</h1>

        <div className="inline-flex rounded-xl border-2 border-[#18181B] bg-white p-1 shadow-brutalsm">
          {[
            { label: 'Bulanan', isAnn: false },
            { label: 'Tahunan (-25%)', isAnn: true },
          ].map((opt) => {
            const active = annual === opt.isAnn;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => setAnnual(opt.isAnn)}
                className={`relative min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-bold ${
                  active ? 'text-white' : 'text-[#18181B]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="sorot-billing-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className={`absolute inset-0 rounded-lg ${opt.isAnn ? 'bg-[#FF5733]' : 'bg-[#18181B]'}`}
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {plans.map((p) => {
          const price = annual ? Math.round(p.monthly * 0.75) : p.monthly;
          return (
            <motion.div
              key={p.name}
              whileHover={{ y: -4, x: -2 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              className={`flex flex-col justify-between rounded-2xl border-2 border-[#18181B] p-6 shadow-brutal ${p.bg}`}
            >
              <div>
                <h2 className="font-display text-2xl font-extrabold">{p.name}</h2>
                <motion.div
                  key={price}
                  initial={{ y: 4 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.16 }}
                  className="mt-4 font-display text-3xl font-extrabold"
                >
                  {formatRp(price)} <span className="text-xs font-medium">/bln</span>
                </motion.div>
                <ul className="mt-6 space-y-2.5 text-sm font-medium">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setChosen(p.name)}
                className="mt-8 min-h-[44px] w-full rounded-xl border-2 border-[#18181B] bg-white py-2.5 text-sm font-bold shadow-brutalsm hover:bg-[#18181B] hover:text-white active:translate-y-0.5 transition-all"
              >
                {chosen === p.name ? `Paket ${p.name} Dipilih ✓` : `Pilih ${p.name}`}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
