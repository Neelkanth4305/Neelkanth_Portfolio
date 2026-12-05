import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageSquare,
  Github,
  Linkedin,
  Twitter,
  Shield,
} from 'lucide-react';
import { portfolioConfig } from '../data/config';
import MagneticButton from '../components/MagneticButton';
import LiveStatusWidget from '../components/LiveStatusWidget';

function TypewriterRole({ text, reducedMotion }) {
  const [displayed, setDisplayed] = useState(reducedMotion ? text : '');

  useEffect(() => {
    if (reducedMotion) {
      setDisplayed(text);
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(interval);
      }
    }, 34);

    return () => clearInterval(interval);
  }, [text, reducedMotion]);

  return (
    <span className="font-mono text-xs font-semibold tracking-wider text-indigo-700 dark:text-cyan-300 sm:text-sm">
      {displayed}
      <span
        className="ml-1 inline-block h-3.5 w-0.5 animate-pulse bg-indigo-600 align-middle dark:bg-cyan-400"
        aria-hidden="true"
      />
    </span>
  );
}

const heroSocialIcons = {
  Github,
  Linkedin,
  Twitter,
  Shield,
};

export default function HeroSection({ reducedMotion }) {
  const { name, roleLine, tagline } = portfolioConfig.personal;
  const heroSocials = portfolioConfig.socials.filter((s) => heroSocialIcons[s.icon]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center px-5 pb-16 pt-28 sm:px-8 lg:px-12"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Live Status Widget */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mb-8"
        >
          <LiveStatusWidget />
        </motion.div>

        {/* Intro line */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="font-mono text-xs tracking-wider text-slate-600 dark:text-slate-400 sm:text-sm"
        >
          Hi, I&apos;m —
        </motion.p>

        {/* Bold Editorial Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 font-display text-5xl font-semibold leading-[1.03] tracking-tight text-slate-900 dark:text-slate-100 sm:text-7xl lg:text-[5.5rem]"
        >
          {name}
        </motion.h1>

        {/* Typewriter Role Line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.38 }}
          className="mt-4 min-h-[24px]"
        >
          <TypewriterRole text={roleLine} reducedMotion={reducedMotion} />
        </motion.div>

        {/* Concise Bio / Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300/80 md:text-lg"
        >
          {tagline}
        </motion.p>

        {/* CTA Buttons + Square Social Icon Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-9 flex flex-wrap items-center gap-3.5"
        >
          <MagneticButton
            as="a"
            href="#projects"
            cursorLabel="Explore"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 px-6 py-3.5 font-display text-sm font-semibold text-white shadow-[0_10px_28px_rgba(79,70,229,0.28)] hover:shadow-[0_14px_34px_rgba(79,70,229,0.4)] dark:from-cyan-400 dark:to-violet-500 dark:text-slate-950 dark:shadow-[0_0_28px_rgba(34,211,238,0.3)] dark:hover:shadow-[0_0_38px_rgba(34,211,238,0.45)]"
          >
            <span>View My Work</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>

          <MagneticButton
            as="a"
            href="#contact"
            cursorLabel="Talk"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-6 py-3.5 font-display text-sm font-medium text-slate-900 shadow-sm backdrop-blur-md transition-colors hover:border-indigo-500/60 hover:text-indigo-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:border-cyan-400/60"
          >
            <MessageSquare className="h-4 w-4 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
            <span>Let&apos;s Talk</span>
          </MagneticButton>

          <div className="flex items-center gap-2.5 sm:ml-1">
            {heroSocials.map((soc) => {
              const Icon = heroSocialIcons[soc.icon];
              return (
                <a
                  key={soc.label}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor
                  data-cursor-label={soc.label}
                  aria-label={`${soc.label} (${soc.handle})`}
                  title={soc.label}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white/85 text-slate-700 shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-indigo-500/60 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Minimal bottom scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400/60 dark:hover:text-cyan-400 md:flex"
      >
        <span>Scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-indigo-600 to-transparent dark:from-cyan-400" />
      </motion.a>
    </section>
  );
}
