import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../data/config';
import SectionHeader from '../components/SectionHeader';

export default function AchievementsSection({ reducedMotion }) {
  const items = portfolioConfig.achievements;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % items.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [items.length, paused, reducedMotion]);

  const prev = () => setActive((curr) => (curr - 1 + items.length) % items.length);
  const next = () => setActive((curr) => (curr + 1) % items.length);

  const current = items[active];

  return (
    <section id="achievements" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="05 // Signals & Recognition"
          title="Achievements &"
          highlight="Highlights"
          subtitle="Continuous academic distinction, conference participation, and polyglot engineering delivery."
        />

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="glass-card relative overflow-hidden rounded-3xl p-7 sm:p-10"
        >
          {/* Ambient glow */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet-600/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.32 }}
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan-600 dark:text-cyan-300">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{current.tag}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                    {current.title}
                  </h3>

                  <p className="mt-1 font-mono text-xs text-violet-600 dark:text-pink-300">
                    {current.org}
                  </p>

                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
                    &ldquo;{current.quote}&rdquo;
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Metric badge */}
            <div className="flex shrink-0 flex-col items-center justify-center rounded-2xl border border-slate-200/70 bg-white/60 px-8 py-6 text-center dark:border-white/10 dark:bg-white/5">
              <Award className="mb-2 h-7 w-7 text-cyan-500 dark:text-cyan-400" aria-hidden="true" />
              <span className="font-display text-2xl font-bold gradient-text">
                {current.metric}
              </span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Verified Milestone
              </span>
            </div>
          </div>

          {/* Controls & Dots */}
          <div className="relative mt-8 flex items-center justify-between border-t border-slate-200/70 pt-5 dark:border-white/10">
            <div className="flex items-center gap-2">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`View highlight ${idx + 1}: ${item.title}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === active
                      ? 'w-8 bg-gradient-to-r from-violet-500 to-cyan-400'
                      : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-white/20 dark:hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous highlight"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 bg-white/60 text-slate-700 transition hover:border-cyan-400 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next highlight"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 bg-white/60 text-slate-700 transition hover:border-cyan-400 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
