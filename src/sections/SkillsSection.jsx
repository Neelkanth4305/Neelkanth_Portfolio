import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers, Wrench, Orbit, LayoutGrid } from 'lucide-react';
import { portfolioConfig } from '../data/config';
import SectionHeader from '../components/SectionHeader';

const rowOneLanguages = [
  'Python',
  'Java',
  'JavaScript',
  'HTML5',
  'CSS3',
  'SQL',
  'React',
  'Angular',
  'Bootstrap',
  'Node.js',
  '.NET',
  'Django',
];

const rowTwoTools = [
  'MySQL',
  'MongoDB',
  'Git',
  'GitHub',
  'VS Code',
  'Postman',
  'Jupyter Lab',
  'Google Colab',
  'Figma',
  'Miro',
  'TryHackMe',
  'REST APIs',
];

const groupIcons = {
  Frontend: Layers,
  Backend: Cpu,
  Tools: Wrench,
};

const orbitItems = [
  { name: 'React', color: '#22d3ee' },
  { name: 'Angular', color: '#f43f5e' },
  { name: '.NET', color: '#8b5cf6' },
  { name: 'Django', color: '#10b981' },
  { name: 'Python', color: '#facc15' },
  { name: 'Java', color: '#fb923c' },
  { name: 'MySQL', color: '#38bdf8' },
  { name: 'MongoDB', color: '#4ade80' },
  { name: 'Node.js', color: '#84cc16' },
  { name: 'Figma', color: '#f472b6' },
];

export default function SkillsSection({ reducedMotion }) {
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'orbit'
  const [orbitPaused, setOrbitPaused] = useState(false);

  const skillGroups = Object.entries(portfolioConfig.skills);

  return (
    <section id="skills" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="02 // Tech Stack"
            title="Tools & Languages"
            highlight="I Think In"
            subtitle="Every programming language, framework, database, and design tool across my full-stack and mobile engineering workflow."
          />

          {/* Switch between 3-Column Progress Cards & Orbiting Ring */}
          <div
            className="glass-card mb-12 inline-flex self-start rounded-2xl p-1.5"
            role="group"
            aria-label="Skills view mode"
          >
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              aria-pressed={viewMode === 'cards'}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                viewMode === 'cards'
                  ? 'bg-gradient-to-r from-indigo-600 to-sky-600 text-white shadow-md dark:from-cyan-400 dark:to-violet-500 dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Skill Matrix</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('orbit')}
              aria-pressed={viewMode === 'orbit'}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                viewMode === 'orbit'
                  ? 'bg-gradient-to-r from-indigo-600 to-sky-600 text-white shadow-md dark:from-cyan-400 dark:to-violet-500 dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Orbit Ring</span>
            </button>
          </div>
        </div>

        {/* Dual-Row Infinite Scrolling Languages & Tools Marquee */}
        <div className="marquee-mask marquee-track mb-14 space-y-3.5 overflow-hidden py-2">
          {/* Row 1: Languages & Core Frameworks (Scroll Left) */}
          <div className="flex w-max animate-marquee-left gap-3">
            {[...rowOneLanguages, ...rowOneLanguages].map((item, idx) => (
              <span
                key={`r1-${item}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-300/70 bg-white/60 px-5 py-2 font-mono text-xs font-medium text-slate-800 backdrop-blur-sm transition-colors hover:border-cyan-400 hover:text-cyan-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-cyan-400/70 dark:hover:text-cyan-300 sm:text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>

          {/* Row 2: Databases, Design & Dev Tools (Scroll Right) */}
          <div className="flex w-max animate-marquee-right gap-3">
            {[...rowTwoTools, ...rowTwoTools].map((item, idx) => (
              <span
                key={`r2-${item}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-300/70 bg-white/60 px-5 py-2 font-mono text-xs font-medium text-slate-800 backdrop-blur-sm transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-violet-400/70 dark:hover:text-violet-300 sm:text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* 3-Column Glass Skill Cards OR Orbiting Constellation */}
        {viewMode === 'cards' ? (
          <div className="grid gap-6 md:grid-cols-3">
            {skillGroups.map(([groupName, skills], groupIdx) => {
              const Icon = groupIcons[groupName] || Layers;
              return (
                <motion.div
                  key={groupName}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: groupIdx * 0.08 }}
                  className="glass-card rounded-2xl p-6 sm:p-7"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2.5 w-2.5 rounded-full bg-indigo-600 shadow-[0_0_10px_rgba(79,70,229,0.5)] dark:bg-cyan-400 dark:shadow-[0_0_12px_rgba(34,211,238,0.85)]"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        {groupName}
                      </h3>
                    </div>
                    <Icon
                      className="h-4 w-4 text-slate-500 dark:text-slate-400"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="space-y-4">
                    {skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="mb-1.5 flex items-center justify-between text-xs sm:text-sm">
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            {skill.name}
                          </span>
                          <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-cyan-300">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                          <motion.div
                            initial={{ width: reducedMotion ? `${skill.level}%` : 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 dark:from-violet-500 dark:to-cyan-400"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="mx-auto max-w-lg">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              onMouseEnter={() => setOrbitPaused(true)}
              onMouseLeave={() => setOrbitPaused(false)}
              className="glass-card relative flex aspect-square max-h-[440px] w-full items-center justify-center overflow-hidden rounded-3xl p-6"
            >
              {/* Central Core */}
              <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-cyan-400/50 bg-gradient-to-br from-violet-600/80 to-cyan-500/70 text-center text-white shadow-[0_0_40px_rgba(34,211,238,0.45)]">
                <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-200">
                  Core
                </span>
                <span className="font-display text-sm font-bold">Full-Stack</span>
              </div>

              {/* Outer Orbit Ring */}
              <div
                className={`absolute h-[82%] w-[82%] rounded-full border border-dashed border-violet-400/35 ${
                  reducedMotion || orbitPaused ? '' : 'animate-spin-slow'
                }`}
                style={{ animationPlayState: orbitPaused ? 'paused' : 'running' }}
              >
                {orbitItems.slice(0, 6).map((item, idx) => {
                  const angle = (idx / 6) * 360;
                  return (
                    <div
                      key={item.name}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-145px) rotate(-${angle}deg)`,
                      }}
                    >
                      <div
                        className={`rounded-xl border border-white/15 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-white shadow-lg backdrop-blur-md ${
                          reducedMotion || orbitPaused ? '' : 'animate-spin-slow'
                        }`}
                        style={{
                          animationDirection: 'reverse',
                          borderColor: `${item.color}66`,
                        }}
                      >
                        <span
                          className="mr-1.5 inline-block h-2 w-2 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.name}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Inner Orbit Ring */}
              <div
                className={`absolute h-[50%] w-[50%] rounded-full border border-cyan-400/30 ${
                  reducedMotion || orbitPaused ? '' : 'animate-spin-slow'
                }`}
                style={{
                  animationDirection: 'reverse',
                  animationDuration: '18s',
                }}
              >
                {orbitItems.slice(6).map((item, idx) => {
                  const angle = (idx / 4) * 360;
                  return (
                    <div
                      key={item.name}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-88px) rotate(-${angle}deg)`,
                      }}
                    >
                      <div
                        className="rounded-lg border border-white/15 bg-slate-900/90 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-100 shadow-md"
                        style={{ borderColor: `${item.color}66` }}
                      >
                        {item.name}
                      </div>
                    </div>
                  );
                })}
              </div>

              <span className="absolute bottom-3 font-mono text-[10px] uppercase tracking-widest text-slate-400">
                {orbitPaused ? 'Orbit Paused' : 'Hover ring to pause'}
              </span>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
