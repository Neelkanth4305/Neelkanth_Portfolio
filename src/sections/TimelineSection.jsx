import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Award, MapPin, Calendar } from 'lucide-react';
import { portfolioConfig } from '../data/config';
import SectionHeader from '../components/SectionHeader';

export default function TimelineSection({ reducedMotion }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="timeline" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="04 // Trajectory"
          title="Education &"
          highlight="Milestones"
          subtitle="Academic foundations at LJ University paired with hands-on software engineering and technical presentations."
        />

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Static background track */}
          <div
            className="absolute bottom-0 left-3 top-2 w-0.5 bg-slate-300/60 dark:bg-white/10 sm:left-5"
            aria-hidden="true"
          />

          {/* Scroll-animated drawing vertical line */}
          <motion.div
            style={{ scaleY: reducedMotion ? 1 : lineScaleY, originY: 0 }}
            className="absolute bottom-0 left-3 top-2 w-0.5 bg-gradient-to-b from-violet-500 via-cyan-400 to-pink-400 shadow-[0_0_16px_rgba(34,211,238,0.65)] sm:left-5"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {portfolioConfig.timeline.map((item, idx) => {
              const Icon = item.type === 'Achievement' ? Award : GraduationCap;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="relative"
                >
                  {/* Node marker */}
                  <span
                    className="absolute -left-8 top-6 flex h-7 w-7 items-center justify-center rounded-full border border-cyan-400/60 bg-slate-950 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.4)] sm:-left-10 sm:h-8 sm:w-8"
                    aria-hidden="true"
                  >
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>

                  <div className="glass-card rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-600 dark:text-cyan-300">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.period}
                      </span>

                      <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-violet-700 dark:text-violet-200">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                      {item.title}
                    </h3>

                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">
                        {item.organization}
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-slate-300/60 bg-white/50 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
