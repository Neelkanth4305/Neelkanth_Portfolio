import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Rocket,
  Shield,
  Presentation,
  Trophy,
} from 'lucide-react';
import { portfolioConfig } from '../data/config';
import SectionHeader from '../components/SectionHeader';

const milestoneIcons = {
  'ms-projects': Rocket,
  'ms-icmotarss': Presentation,
  'ms-academic': Trophy,
  'ms-security': Shield,
};

export default function MilestonesSection({ reducedMotion }) {
  const milestones = portfolioConfig.milestones;
  const highlights = portfolioConfig.achievements;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % highlights.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [highlights.length, paused, reducedMotion]);

  const prev = () => setActive((curr) => (curr - 1 + highlights.length) % highlights.length);
  const next = () => setActive((curr) => (curr + 1) % highlights.length);
  const current = highlights[active];

  return (
    <section id="milestones" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="05 // Milestones & Recognition"
          title="Key"
          highlight="Milestones"
          subtitle="Shipped platforms, technical conference participation, academic honors, and security exploration."
        />

        {/* Distinct 2x2 Bento Grid for Milestones */}
        <div className="grid gap-5 md:grid-cols-2">
          {milestones.map((ms, idx) => {
            const Icon = milestoneIcons[ms.id] || Award;
            return (
              <motion.article
                key={ms.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 sm:p-7"
              >
                {/* Top gradient accent bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${ms.accent} opacity-80`}
                  aria-hidden="true"
                />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/15 to-sky-500/15 text-indigo-600 ring-1 ring-indigo-500/20 dark:from-violet-600/25 dark:to-cyan-500/20 dark:text-cyan-300 dark:ring-white/10">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-cyan-300">
                        {ms.category}
                      </span>
                      <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {ms.year}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-xl border border-slate-300/60 bg-white/60 px-3 py-1 font-mono text-xs font-bold text-slate-900 dark:border-white/15 dark:bg-white/5 dark:text-white">
                    {ms.metric}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {ms.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-violet-600 dark:text-pink-300">
                  {ms.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {ms.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Auto-Sliding Spotlight Card */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="glass-card relative mt-8 overflow-hidden rounded-3xl p-7 sm:p-9"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet-600/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="min-w-0 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan-600 dark:text-cyan-300">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Spotlight • {current.tag}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                    {current.title}
                  </h3>

                  <p className="mt-1 font-mono text-xs text-violet-600 dark:text-pink-300">
                    {current.org}
                  </p>

                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
                    &ldquo;{current.quote}&rdquo;
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex shrink-0 flex-col items-center justify-center rounded-2xl border border-slate-200/70 bg-white/60 px-7 py-5 text-center dark:border-white/10 dark:bg-white/5">
              <Award className="mb-2 h-6 w-6 text-cyan-500 dark:text-cyan-400" aria-hidden="true" />
              <span className="font-display text-xl font-bold gradient-text">
                {current.metric}
              </span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Verified Highlight
              </span>
            </div>
          </div>

          <div className="relative mt-6 flex items-center justify-between border-t border-slate-200/70 pt-4 dark:border-white/10">
            <div className="flex items-center gap-2">
              {highlights.map((item, idx) => (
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
