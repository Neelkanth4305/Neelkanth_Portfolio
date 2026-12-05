import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { MotionConfig, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { useEnvironmentCapabilities } from './hooks/useReducedMotion';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import ProjectModal from './components/ProjectModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ScrollProgressRail from './components/ScrollProgressRail';
import CanvasErrorBoundary from './components/CanvasErrorBoundary';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import EducationSection from './sections/EducationSection';
import MilestonesSection from './sections/MilestonesSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';

const GalaxyBackground = lazy(() => import('./components/GalaxyBackground'));

function BackgroundFallback() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10"
      aria-hidden="true"
      style={{
        background:
          'radial-gradient(ellipse at 65% 40%, rgba(93, 42, 177, 0.35), rgba(5, 6, 15, 0.95) 70%)',
      }}
    />
  );
}

export default function App() {
  const { reducedMotion, isMobile, isTouchDevice } = useEnvironmentCapabilities();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loaded, setLoaded] = useState(false);

  const scrollProgressRef = useRef(0);
  const { scrollYProgress } = useScroll();
  const scrollDepth = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollDepth, 'change', (latest) => {
    scrollProgressRef.current = latest;
  });

  // Ensure dark mode is always enforced
  useEffect(() => {
    document.documentElement.classList.add('dark');
    window.localStorage.removeItem('galaxy-theme');
  }, []);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden">
        {/* Skip to content link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-xl focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        {/* Animated Loader */}
        {!loaded && (
          <Preloader
            reducedMotion={reducedMotion}
            onComplete={() => setLoaded(true)}
          />
        )}

        {/* Custom Trailing Cursor */}
        <CustomCursor disabled={isTouchDevice || isMobile || reducedMotion} />

        {/* Lazy-loaded Three.js Misty Gradient Background */}
        <CanvasErrorBoundary fallback={<BackgroundFallback />}>
          <Suspense fallback={<BackgroundFallback />}>
            <GalaxyBackground
              scrollProgressRef={scrollProgressRef}
              isMobile={isMobile}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        </CanvasErrorBoundary>

        {/* Top Navigation */}
        <Navbar onOpenPalette={() => setPaletteOpen(true)} />

        {/* Main Sections */}
        <main id="main-content" className="relative z-10">
          <HeroSection reducedMotion={reducedMotion} />
          <AboutSection reducedMotion={reducedMotion} />
          <SkillsSection reducedMotion={reducedMotion} />
          <ProjectsSection
            onSelectProject={setSelectedProject}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
          <EducationSection reducedMotion={reducedMotion} />
          <MilestonesSection reducedMotion={reducedMotion} />
          <ContactSection />
        </main>

        <Footer />

        {/* Floating WhatsApp Business Button */}
        <FloatingWhatsApp />

        {/* Interactive Scroll Progress Rail */}
        <ScrollProgressRail />

        {/* Spotlight Command Palette */}
        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onSelectProject={setSelectedProject}
        />

        {/* Project Details Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
