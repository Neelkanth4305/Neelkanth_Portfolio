import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Layers } from 'lucide-react';
import ProjectVisualMockup from './ProjectVisualMockup';

export default function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 p-6 sm:p-8"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 bg-slate-100/80 text-slate-700 transition hover:bg-slate-200 hover:text-slate-950 dark:border-white/15 dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/20 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="pr-12">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-300/70 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-800 dark:border-white/15 dark:text-white"
                  style={{ backgroundColor: `${project.planetColor}26` }}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: project.planetColor }}
                  />
                  {project.planetName} • {project.category}
                </span>
                <span className="rounded-full border border-slate-300/60 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                  {project.year}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-cyan-600 dark:text-cyan-300">
                {project.subtitle}
              </p>
            </div>

            {/* Interactive Preview Screenshot Switcher */}
            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Layers className="h-3.5 w-3.5 text-cyan-400" />
                  Interactive Preview
                </span>
                <div className="flex gap-1.5">
                  {['overview', 'workflow', 'architecture'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`rounded-lg px-2.5 py-1 font-mono text-[11px] capitalize transition ${
                        activeTab === tab
                          ? 'bg-violet-600 text-white'
                          : 'bg-slate-200/60 text-slate-600 hover:bg-slate-300/60 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-56 sm:h-64">
                <ProjectVisualMockup project={project} variant={activeTab} />
              </div>
            </div>

            {/* Metrics */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-slate-200/70 bg-white/50 p-3 dark:border-white/10 dark:bg-white/5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {m.label}
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Summary & Engineering Highlights */}
            <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.summary}
            </p>

            <ul className="mt-4 space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500 dark:text-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Tech Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-slate-300/60 bg-slate-100 px-3 py-1 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-cyan-200"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200/70 pt-5 dark:border-white/10">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shine-sweep inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:scale-[1.02]"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Live Preview</span>
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/70 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-cyan-400 dark:border-white/15 dark:bg-white/5 dark:text-white"
              >
                <Github className="h-4 w-4" />
                <span>Source Code</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
