import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send } from 'lucide-react';

const HOURS = ['09:00', '12:00', '15:00', '18:00', '20:00', '22:00'];
const DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum'];
const HEAT = [
  [1, 2, 1, 3, 4, 2],
  [2, 3, 2, 4, 4, 3],
  [1, 2, 2, 3, 3, 2],
  [2, 3, 3, 4, 4, 2],
  [1, 2, 2, 4, 3, 3],
];

interface CommentItem {
  id: string;
  user: string;
  platform: string;
  text: string;
  reply?: string;
}

const INITIAL_COMMENTS: CommentItem[] = [
  { id: 'c1', user: '@nadia.kreatif', platform: 'Instagram', text: 'Kak, link template Notion-nya ada di bio atau DM?' },
  { id: 'c2', user: '@dimas_dev', platform: 'TikTok', text: 'Spill mic yang dipakai di video ini dong bang!' },
  { id: 'c3', user: '@rina_marketing', platform: 'LinkedIn', text: 'Insight churn rate-nya daging banget, izin share ke tim.' },
];

export default function FiturPage() {
  const [comments, setComments] = useState<CommentItem[]>(INITIAL_COMMENTS);
  const [hoverSlot, setHoverSlot] = useState<string>('Jum 18:00 — Engagement 4/4 (Puncak)');

  const quickReply = (id: string) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, reply: 'Terkirim: Halo! Sudah kami kirim detail lengkapnya via DM ya.' } : c
      )
    );
  };

  const cellColor = (lvl: number) =>
    lvl === 4 ? 'bg-[#FF5733]' : lvl === 3 ? 'bg-[#FFD166]' : lvl === 2 ? 'bg-[#93C5FD]' : 'bg-[#F4F4F5]';

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
        Heatmap Jam Tayang & Unified Inbox
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border-2 border-[#18181B] bg-white p-6 shadow-brutal">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-extrabold">Peak Audience Hours (WIB)</h2>
            <span className="rounded border-2 border-[#18181B] bg-[#FFD166] px-2.5 py-0.5 text-[11px] font-bold">
              {hoverSlot}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#18181B]/70">Klik atau sentuh kotak untuk melihat skor slot.</p>

          <div className="mt-5 overflow-x-auto">
            <div className="min-w-[300px] space-y-2">
              <div className="grid grid-cols-7 gap-2 text-center text-[11px] font-bold">
                <div />
                {HOURS.map((h) => (
                  <div key={h}>{h}</div>
                ))}
              </div>
              {DAYS.map((day, dIdx) => (
                <div key={day} className="grid grid-cols-7 gap-2 items-center">
                  <div className="text-xs font-bold">{day}</div>
                  {HEAT[dIdx].map((lvl, hIdx) => (
                    <motion.button
                      key={hIdx}
                      type="button"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, delay: (dIdx + hIdx) * 0.03 }}
                      whileHover={{ scale: 1.08 }}
                      onClick={() => setHoverSlot(`${day} ${HOURS[hIdx]} — Level ${lvl}/4`)}
                      className={`h-8 rounded border-2 border-[#18181B] ${cellColor(lvl)}`}
                      aria-label={`${day} ${HOURS[hIdx]} level ${lvl}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border-2 border-[#18181B] bg-white p-6 shadow-brutal">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-[#FF5733]" />
            <h2 className="font-display text-xl font-extrabold">Unified Comment Inbox</h2>
          </div>

          <div className="mt-5 space-y-4">
            {comments.map((c) => (
              <div key={c.id} className="rounded-xl border-2 border-[#18181B] bg-[#FFFDF7] p-4">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>{c.user}</span>
                  <span className="rounded bg-[#18181B] px-2 py-0.5 text-[10px] text-white">{c.platform}</span>
                </div>
                <p className="mt-2 text-sm">{c.text}</p>
                <AnimatePresence mode="wait">
                  {c.reply ? (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 rounded-lg border-2 border-[#18181B] bg-[#FFD166] px-3 py-2 text-xs font-bold"
                    >
                      {c.reply}
                    </motion.div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => quickReply(c.id)}
                      className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border-2 border-[#18181B] bg-[#3B82F6] px-3 py-1.5 text-xs font-bold text-white shadow-brutalsm active:translate-y-0.5"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Balas Cepat
                    </button>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
