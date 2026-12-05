import { useEffect, useMemo, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Compass,
  Rocket,
  Copy,
  Check,
  MessageCircle,
  X,
  ArrowRight,
} from 'lucide-react';
import { portfolioConfig } from '../data/config';

export default function CommandPalette({
  isOpen,
  onClose,
  onSelectProject,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);

  const whatsappUrl = `https://wa.me/${portfolioConfig.personal.whatsappNumber}?text=${encodeURIComponent(
    portfolioConfig.personal.whatsappPrefill
  )}`;

  const items = useMemo(() => {
    const sections = [
      { id: 'sec-hero', group: 'Navigate', label: 'Hero', hint: '#hero', icon: Compass, action: () => scrollToSection('#hero') },
      { id: 'sec-about', group: 'Navigate', label: 'About Me', hint: '#about', icon: Compass, action: () => scrollToSection('#about') },
      { id: 'sec-skills', group: 'Navigate', label: 'Tech Stack & Skills', hint: '#skills', icon: Compass, action: () => scrollToSection('#skills') },
      { id: 'sec-projects', group: 'Navigate', label: 'Projects', hint: '#projects', icon: Compass, action: () => scrollToSection('#projects') },
      { id: 'sec-education', group: 'Navigate', label: 'Education (LJ University)', hint: '#education', icon: Compass, action: () => scrollToSection('#education') },
      { id: 'sec-milestones', group: 'Navigate', label: 'Milestones & Recognition', hint: '#milestones', icon: Compass, action: () => scrollToSection('#milestones') },
      { id: 'sec-contact', group: 'Navigate', label: 'Contact & Socials', hint: '#contact', icon: Compass, action: () => scrollToSection('#contact') },
    ];

    const projectItems = portfolioConfig.projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      hint: `${p.planetName} • ${p.subtitle}`,
      icon: Rocket,
      action: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    const quickActions = [
      {
        id: 'act-email',
        group: 'Quick Actions',
        label: copiedEmail ? 'Email Copied!' : `Copy Email (${portfolioConfig.personal.email})`,
        hint: 'Clipboard',
        icon: copiedEmail ? Check : Copy,
        action: async () => {
          try {
            await navigator.clipboard.writeText(portfolioConfig.personal.email);
            setCopiedEmail(true);
            setTimeout(() => setCopiedEmail(false), 1800);
          } catch {
            window.location.href = `mailto:${portfolioConfig.personal.email}`;
          }
        },
      },
      {
        id: 'act-whatsapp',
        group: 'Quick Actions',
        label: 'Open WhatsApp Business Chat',
        hint: 'Direct Message',
        icon: MessageCircle,
        action: () => {
          window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...quickActions, ...projectItems, ...sections];
  }, [copiedEmail, onClose, onSelectProject, whatsappUrl]);

  function scrollToSection(hash) {
    onClose();
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card w-full max-w-xl overflow-hidden rounded-2xl border border-white/15"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-cyan-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, open a project, copy email..."
                aria-label="Command search"
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-slate-400">
                  No matching commands found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-violet-600/25 via-cyan-500/15 to-transparent text-white'
                          : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                            isActive
                              ? 'bg-cyan-400/20 text-cyan-300'
                              : 'bg-white/5 text-slate-400'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-medium">{item.label}</p>
                          <p className="font-mono text-[11px] text-slate-400">
                            {item.group} • {item.hint}
                          </p>
                        </div>
                      </div>
                      {isActive && <ArrowRight className="h-4 w-4 text-cyan-300" />}
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 text-[11px] text-slate-400">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>Esc Close</span>
              </div>
              <span className="font-mono text-cyan-400">SPOTLIGHT</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
