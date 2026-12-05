import { useState } from 'react';
import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';
import { portfolioConfig } from '../data/config';

export default function Footer() {
  const [launching, setLaunching] = useState(false);

  const handleBackToTop = () => {
    setLaunching(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setLaunching(false), 900);
  };

  return (
    <footer className="relative border-t border-slate-200/70 px-4 py-10 dark:border-white/10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
            &copy; {new Date().getFullYear()} {portfolioConfig.personal.name}
          </p>
        </div>

        <button
          type="button"
          onClick={handleBackToTop}
          data-cursor
          data-cursor-label="Top"
          aria-label="Scroll back to top"
          className="glass-card group inline-flex items-center gap-2.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-slate-800 transition-all hover:border-cyan-400/60 dark:text-white"
        >
          <span>Back to Top</span>
          <motion.span
            animate={
              launching
                ? { y: [0, -18, 0], rotate: [-45, -45, 0], opacity: [1, 0.4, 1] }
                : { y: 0 }
            }
            transition={{ duration: 0.75, ease: 'easeInOut' }}
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 text-white shadow-md transition-transform group-hover:-translate-y-0.5"
          >
            <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.span>
        </button>
      </div>
    </footer>
  );
}
