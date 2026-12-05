import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, Menu, X, Orbit } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Milestones', href: '#milestones', id: 'milestones' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = navLinks.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: link.id, top: Math.abs(rect.top - 140) };
      });

      if (window.scrollY < 240) {
        setActiveSection('hero');
      } else {
        offsets.sort((a, b) => a.top - b.top);
        if (offsets[0]) setActiveSection(offsets[0].id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2.5' : 'py-4'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className={`mx-4 flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:mx-auto sm:px-6 ${
          scrolled
            ? 'glass-card shadow-[0_8px_40px_rgba(0,0,0,0.45)]'
            : 'border border-transparent bg-transparent'
        }`}
      >
        {/* Brand: Neelkanth.dev */}
        <a
          href="#hero"
          data-cursor
          data-cursor-label="Home"
          className="group flex items-center gap-3 focus-visible:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 text-slate-950 shadow-lg shadow-cyan-500/25 transition-transform duration-300 group-hover:rotate-12">
            <Orbit className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-display text-base font-semibold tracking-wide text-slate-100">
            Neelkanth<span className="text-cyan-400">.dev</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  data-cursor
                  data-cursor-label="Jump"
                  className={`rounded-xl px-3 py-2 font-mono text-xs uppercase tracking-widest transition-all ${
                    isActive
                      ? 'bg-cyan-400/15 text-cyan-300'
                      : 'text-slate-300/75 hover:bg-white/5 hover:text-cyan-300'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Command Palette Hint */}
          <button
            type="button"
            onClick={onOpenPalette}
            data-cursor
            data-cursor-label="Search"
            aria-label="Open command palette (Ctrl K)"
            className="hidden items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md transition-all hover:border-cyan-400/60 hover:text-white lg:inline-flex"
          >
            <Command className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            <span>Press</span>
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
              Ctrl K
            </kbd>
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="glass-card mx-4 mt-2 rounded-2xl p-4 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-violet-500/10"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 border-t border-white/10 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPalette();
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-cyan-300"
                >
                  <span>Command Palette</span>
                  <kbd className="rounded bg-white/10 px-2 py-0.5 font-mono text-xs">
                    Ctrl K
                  </kbd>
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
