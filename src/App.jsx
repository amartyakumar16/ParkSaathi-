import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Logo, LiveDot, EASE } from './components/ui.jsx';

import Website from './surfaces/website/Website.jsx';
import Auth from './surfaces/auth/Auth.jsx';
import Dashboard from './surfaces/dashboard/Dashboard.jsx';
import MobileApp from './surfaces/mobile/MobileApp.jsx';
import Admin from './surfaces/admin/Admin.jsx';
import Valet from './surfaces/valet/Valet.jsx';

const SURFACES = [
  { key: 'website', label: 'Website' },
  { key: 'login', label: 'Login' },
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'admin', label: 'Admin' },
  { key: 'valet', label: 'Valet' },
];

export default function App() {
  const [surface, setSurface] = useState('website');
  const go = useCallback((k) => setSurface(k), []);

  return (
    <div className="min-h-screen bg-ink pb-14">
      {/* Prototype surface switcher — not part of any shipped app, it is the
          harness that lets one build hold all five clients side by side. */}
      <header className="sticky top-0 z-[80] flex items-center justify-between gap-[18px] h-[60px] px-4 sm:px-7 border-b border-line bg-ink/[.86] backdrop-blur-md">
        <Logo />

        <nav aria-label="Surface" className="flex items-center gap-0.5 overflow-x-auto">
          {SURFACES.map((s) => {
            const on = surface === s.key;
            return (
              <button
                key={s.key}
                onClick={() => go(s.key)}
                aria-current={on ? 'page' : undefined}
                className={`font-semibold text-[12px] uppercase tracking-[.8px] px-[15px] py-2 whitespace-nowrap transition-colors ${
                  on ? 'bg-teal text-deep' : 'bg-transparent text-muted hover:text-white'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2 text-dim text-[11px] font-semibold uppercase tracking-[1px]">
          <span className="w-[7px] h-[7px] rounded-full bg-teal" /> Prototype
        </div>
      </header>

      <main className="px-4 sm:px-[22px] py-8 flex justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={surface}
            className="w-full flex justify-center"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            {surface === 'website' && <Website go={go} />}
            {surface === 'login' && <Auth go={go} />}
            {surface === 'dashboard' && <Dashboard />}
            {surface === 'mobile' && <MobileApp />}
            {surface === 'admin' && <Admin />}
            {surface === 'valet' && <Valet />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
