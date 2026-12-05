import { useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

const sections = [
  { id: 'hero', label: 'Top' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'milestones', label: 'Milestones' },
  { id: 'contact', label: 'Contact' },
];

export default function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const fillScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [percent, setPercent] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setPercent(Math.round(v * 100));
    const idx = Math.min(
      sections.length - 1,
      Math.max(0, Math.round(v * (sections.length - 1)))
    );
    setActiveIndex(idx);
  });

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Page scroll progress"
      className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
    >
      <span className="font-mono text-[10px] font-semibold text-violet-600 dark:text-cyan-300">
        {percent}%
      </span>

      {/* Glowing vertical progress track with section waypoints */}
      <div className="relative flex h-56 w-5 flex-col items-center justify-between py-1">
        {/* Background rail */}
        <div className="absolute inset-y-1 left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-slate-300/80 dark:bg-white/10" />

        {/* Live animated gradient beam */}
        <motion.div
          style={{ scaleY: fillScaleY, originY: 0 }}
          className="absolute inset-y-1 left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-violet-500 via-cyan-400 to-pink-400 shadow-[0_0_10px_rgba(34,211,238,0.7)]"
        />

        {/* Waypoint dots */}
        {sections.map((sec, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpTo(sec.id)}
              aria-label={`Jump to ${sec.label}`}
              className="group relative z-10 flex h-3.5 w-3.5 items-center justify-center focus-visible:outline-none"
            >
              <span
                className={`block rounded-full transition-all duration-200 ${
                  isCurrent
                    ? 'h-2.5 w-2.5 bg-cyan-400 ring-4 ring-cyan-400/25 shadow-[0_0_10px_rgba(34,211,238,0.9)]'
                    : 'h-1.5 w-1.5 bg-slate-400 group-hover:scale-150 group-hover:bg-violet-500 dark:bg-slate-500 dark:group-hover:bg-cyan-300'
                }`}
              />
              <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-lg border border-slate-300/70 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-800 opacity-0 shadow-md backdrop-blur-md transition-opacity group-hover:opacity-100 dark:border-white/15 dark:bg-slate-900/90 dark:text-cyan-200">
                {sec.label}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
