import { Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, LayoutGrid, ArrowUpRight } from 'lucide-react';
import { portfolioConfig } from '../data/config';
import SectionHeader from '../components/SectionHeader';
import ProjectVisualMockup from '../components/ProjectVisualMockup';
import CanvasErrorBoundary from '../components/CanvasErrorBoundary';

const ProjectPlanetScene = lazy(() => import('../components/ProjectPlanetScene'));

function SceneFallback() {
  return (
    <div className="flex h-[460px] w-full flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#080b1c]/80 p-8 text-center sm:h-[540px]">
      <div className="h-12 w-12 animate-spin rounded-full border-2 border-violet-500/30 border-t-cyan-400" />
      <p className="mt-4 font-mono text-xs uppercase tracking-widest text-cyan-300">
        Loading 3D Orbital System...
      </p>
    </div>
  );
}

export default function ProjectsSection({ onSelectProject, isMobile, reducedMotion }) {
  const [viewMode, setViewMode] = useState(isMobile ? 'grid' : 'planet');

  useEffect(() => {
    if (isMobile) {
      setViewMode('grid');
    }
  }, [isMobile]);

  const projects = portfolioConfig.projects;

  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="03 // Project Galaxy"
            title="Orbiting Worlds &"
            highlight="Shipped Systems"
            subtitle="Every project is a self-contained planet in my galaxy. Explore them in interactive 3D orbit or switch to the accessible 2D grid."
          />

          {/* View Mode Toggle */}
          <div
            className="glass-card mb-12 inline-flex self-start rounded-2xl p-1.5"
            role="group"
            aria-label="Projects view mode"
          >
            <button
              type="button"
              onClick={() => setViewMode('planet')}
              aria-pressed={viewMode === 'planet'}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                viewMode === 'planet'
                  ? 'bg-gradient-to-r from-indigo-600 to-sky-600 text-white shadow-md dark:from-violet-600 dark:to-cyan-500'
                  : 'text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>3D Planet Orbit</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                viewMode === 'grid'
                  ? 'bg-gradient-to-r from-indigo-600 to-sky-600 text-white shadow-md dark:from-violet-600 dark:to-cyan-500'
                  : 'text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>2D Grid View</span>
            </button>
          </div>
        </div>

        {/* 3D Planet View vs 2D Grid Fallback */}
        {viewMode === 'planet' ? (
          <CanvasErrorBoundary fallback={<ProjectsGrid projects={projects} onSelectProject={onSelectProject} />}>
            <Suspense fallback={<SceneFallback />}>
              <ProjectPlanetScene
                projects={projects}
                onSelectProject={onSelectProject}
                reducedMotion={reducedMotion}
              />
            </Suspense>
          </CanvasErrorBoundary>
        ) : (
          <ProjectsGrid projects={projects} onSelectProject={onSelectProject} />
        )}
      </div>
    </section>
  );
}

function ProjectsGrid({ projects, onSelectProject }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, idx) => (
        <motion.article
          key={project.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: idx * 0.07 }}
          className="glass-card group flex flex-col justify-between rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/50"
        >
          <div>
            {/* Preview UI Mockup */}
            <div className="h-44 w-full overflow-hidden rounded-2xl">
              <ProjectVisualMockup project={project} variant="overview" />
            </div>

            <div className="mt-5 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cyan-600 dark:text-cyan-300">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: project.planetColor }}
                />
                {project.planetName}
              </span>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {project.year}
              </span>
            </div>

            <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-0.5 font-mono text-xs text-violet-600 dark:text-pink-300">
              {project.subtitle}
            </p>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.summary}
            </p>
          </div>

          <div className="mt-5 border-t border-slate-200/70 pt-4 dark:border-white/10">
            <div className="mb-4 flex flex-wrap gap-1.5">
              {project.tech.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-slate-200/70 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-white/5 dark:text-slate-300"
                >
                  {t}
                </span>
              ))}
              {project.tech.length > 4 && (
                <span className="rounded-md bg-slate-200/70 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:bg-white/5 dark:text-slate-400">
                  +{project.tech.length - 4}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => onSelectProject(project)}
              data-cursor
              data-cursor-label="View"
              className="shine-sweep inline-flex w-full items-center justify-between rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700 dark:bg-white/10 dark:hover:bg-violet-600"
            >
              <span>Inspect Planet &amp; Specs</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
