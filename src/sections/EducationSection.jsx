import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, BookOpen } from 'lucide-react';
import { portfolioConfig } from '../data/config';
import SectionHeader from '../components/SectionHeader';

export default function EducationSection({ reducedMotion }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="04 // Education"
          title="Academic"
          highlight="Foundation"
          subtitle="Structured computer science and information technology degrees at LJ University, Ahmedabad."
        />

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Static background track */}
          <div
            className="absolute bottom-0 left-3 top-2 w-0.5 bg-slate-300/60 dark:bg-white/10 sm:left-5"
            aria-hidden="true"
          />

          {/* Scroll-animated drawing vertical beam */}
          <motion.div
            style={{ scaleY: reducedMotion ? 1 : lineScaleY, originY: 0 }}
            className="absolute bottom-0 left-3 top-2 w-0.5 bg-gradient-to-b from-violet-500 via-cyan-400 to-pink-400 shadow-[0_0_16px_rgba(34,211,238,0.65)] sm:left-5"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {portfolioConfig.education.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Node marker */}
                <span
                  className="absolute -left-8 top-6 flex h-7 w-7 items-center justify-center rounded-full border border-violet-500/50 bg-white text-violet-600 shadow-[0_0_18px_rgba(99,102,241,0.3)] dark:border-cyan-400/60 dark:bg-slate-950 dark:text-cyan-300 dark:shadow-[0_0_20px_rgba(34,211,238,0.45)] sm:-left-10 sm:h-8 sm:w-8"
                  aria-hidden="true"
                >
                  <GraduationCap className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>

                <div className="glass-card rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-600 dark:text-cyan-300">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {edu.period}
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        {edu.grade}
                      </span>
                      <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-violet-700 dark:text-violet-200">
                        {edu.status}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                    {edu.degree}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-slate-800 dark:text-slate-100">
                      {edu.institution}
                    </span>
                    <span className="text-slate-400">•</span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                      {edu.location}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {edu.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <BookOpen className="mr-1 h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-lg border border-slate-300/60 bg-white/50 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
