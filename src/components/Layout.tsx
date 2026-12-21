import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const links = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/demo', label: 'Kalender' },
  { to: '/fitur', label: 'Analitik & Inbox' },
  { to: '/harga', label: 'Paket' },
  { to: '/tentang', label: 'Kreator' },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-dvh flex flex-col bg-[#FFFDF7] text-[#18181B]">
      <header className="sticky top-0 z-50 border-b-2 border-[#18181B] bg-[#FFFDF7]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 group">
            <motion.span
              whileHover={{ rotate: 18, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FFD166] shadow-brutalsm"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 1L10.5 5.5L15 8L10.5 10.5L8 15L5.5 10.5L1 8L5.5 5.5L8 1Z" fill="#18181B" />
              </svg>
            </motion.span>
            <span className="font-display text-2xl font-extrabold tracking-tight">Sorot.</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1.5" aria-label="Navigasi Utama">
            {links.map((item) => {
              const active =
                item.end ? location.pathname === item.to : location.pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={`relative px-3.5 py-1.5 rounded-lg text-sm font-bold transition-colors ${
                    active ? 'text-[#18181B]' : 'text-[#18181B]/75 hover:text-[#18181B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="sorot-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                      className="absolute inset-0 rounded-lg border-2 border-[#18181B] bg-[#FFD166] shadow-brutalsm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="hidden md:flex">
            <Link
              to="/demo"
              className="rounded-lg border-2 border-[#18181B] bg-[#FF5733] px-4 py-2 text-sm font-bold text-white shadow-brutalsm hover:brightness-105 active:translate-y-0.5 transition-all"
            >
              Buka Kalender
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            className="md:hidden flex h-11 w-11 items-center justify-center rounded-lg border-2 border-[#18181B] bg-white shadow-brutalsm"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t-2 border-[#18181B] bg-white px-4 py-4 space-y-2"
            >
              {links.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-sm font-bold ${
                      isActive ? 'border-2 border-[#18181B] bg-[#FFD166]' : ''
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        <motion.div
          key={location.pathname}
          initial={{ y: 6 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.div>
      </main>

      <footer className="border-t-2 border-[#18181B] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span className="font-display text-sm font-bold">Sorot — Studio Distribusi Kreator</span>
          <div className="flex flex-wrap gap-5 text-xs font-medium">
            <Link to="/demo" className="hover:underline">Kalender Konten</Link>
            <Link to="/fitur" className="hover:underline">Heatmap & Inbox</Link>
            <Link to="/harga" className="hover:underline">Paket</Link>
            <Link to="/tentang" className="hover:underline">Kreator</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
