import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../data/config';
import SectionHeader from '../components/SectionHeader';

function AnimatedCounter({ value, decimals = 0, suffix = '', reducedMotion }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setDisplay(value);
      return;
    }

    let raf;
    const start = performance.now();
    const duration = 1200;

    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = value * eased;
      setDisplay(decimals ? Number(current.toFixed(decimals)) : Math.round(current));
      if (t < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, decimals, reducedMotion]);

  return (
    <span ref={ref}>
      {decimals ? display.toFixed(decimals) : display}
      {suffix}
    </span>
  );
}

export default function AboutSection({ reducedMotion }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  const handleMouseMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 16,
      rotateY: (x - 0.5) * 16,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const resetTilt = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  const { name, initials, bio, avatarNote, location } = portfolioConfig.personal;

  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="01 // Identity"
          title="Engineering Products That Feel"
          highlight="Alive"
          subtitle="Combining full-stack rigor with expressive front-end craft across web and mobile ecosystems."
        />

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* 3D Tilt Holographic Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
            style={{ perspective: 1000 }}
          >
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              data-cursor
              data-cursor-label="Tilt"
              style={{
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              }}
              className="glass-card relative overflow-hidden rounded-3xl p-7 transition-transform duration-200 ease-out"
            >
              {/* Dynamic spotlight glare */}
              <div
                className="pointer-events-none absolute inset-0 opacity-40 transition-opacity"
                style={{
                  background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(34,211,238,0.28), transparent 55%)`,
                }}
              />

              {/* Holographic Avatar Emblem */}
              <div className="relative flex aspect-[4/4.2] flex-col items-center justify-center overflow-hidden rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50 via-sky-50 to-white p-6 text-center dark:border-white/10 dark:bg-[#080b1d] dark:from-transparent dark:via-transparent dark:to-transparent">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(79,70,229,0.14),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(14,165,233,0.14),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_25%,rgba(124,58,237,0.45),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(34,211,238,0.35),transparent_50%)]" />

                <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-indigo-400/40 bg-gradient-to-br from-indigo-600 via-sky-500 to-pink-500 shadow-[0_14px_38px_rgba(79,70,229,0.3)] dark:border-cyan-400/40 dark:from-violet-600/40 dark:via-cyan-500/20 dark:to-pink-500/30 dark:shadow-[0_0_50px_rgba(124,58,237,0.5)]">
                  <span className="font-display text-4xl font-bold tracking-wider text-white">
                    {initials}
                  </span>
                  <span className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-200 bg-white text-indigo-600 shadow-lg dark:border-white/20 dark:bg-slate-950 dark:text-cyan-300">
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="relative mt-6 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {name}
                </h3>
                <p className="relative mt-1 font-mono text-xs text-indigo-600 dark:text-cyan-300">
                  {avatarNote}
                </p>

                <div className="relative mt-5 flex flex-wrap justify-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white/80 px-3 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                    <MapPin className="h-3.5 w-3.5 text-pink-500 dark:text-pink-400" aria-hidden="true" />
                    {location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white/80 px-3 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                    <GraduationCap className="h-3.5 w-3.5 text-indigo-600 dark:text-violet-400" aria-hidden="true" />
                    MSc.IT Candidate
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio + Animated Counters */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-7 sm:p-8">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-600 dark:text-cyan-300">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>About Me</span>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Animated Counters Grid */}
            <div className="grid grid-cols-2 gap-4">
              {portfolioConfig.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-card group rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <p className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                    <span className="gradient-text">
                      <AnimatedCounter
                        value={stat.value}
                        decimals={stat.decimals || 0}
                        suffix={stat.suffix || ''}
                        reducedMotion={reducedMotion}
                      />
                    </span>
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {stat.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
