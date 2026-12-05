import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const greetings = [
  { text: 'नमस्ते', lang: 'Hindi' },
  { text: 'નમસ્તે', lang: 'Gujarati' },
  { text: 'Namaste', lang: 'Sanskrit • Global' },
  { text: 'Hello', lang: 'English' },
  { text: 'Hola', lang: 'Spanish' },
  { text: 'Bonjour', lang: 'French' },
  { text: 'こんにちは', lang: 'Japanese' },
  { text: 'مرحبا', lang: 'Arabic' },
];

export default function Preloader({ onComplete, reducedMotion }) {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      onComplete?.();
      return;
    }

    const totalDuration = 4400; // ~4.4s total (~550ms per greeting)
    const stepMs = Math.floor(totalDuration / greetings.length);

    const greetInterval = setInterval(() => {
      setGreetingIndex((prev) =>
        prev < greetings.length - 1 ? prev + 1 : prev
      );
    }, stepMs);

    let frame;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / totalDuration);
      const eased = 1 - Math.pow(1 - ratio, 1.8);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        clearInterval(greetInterval);
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 380);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      clearInterval(greetInterval);
      cancelAnimationFrame(frame);
    };
  }, [reducedMotion, onComplete]);

  const currentGreeting = greetings[greetingIndex];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-4%', filter: 'blur(12px)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05060f] px-4 text-white"
          aria-label="Loading portfolio"
          role="status"
        >
          {/* Ambient Indigo / Violet / Cyan glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.22)_0%,rgba(34,211,238,0.08)_38%,transparent_72%)]" />

          <div className="relative flex flex-col items-center text-center">
            {/* Multi-language Greeting */}
            <div className="flex h-24 items-center justify-center sm:h-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentGreeting.text}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.11, ease: 'easeOut' }}
                  className="flex flex-col items-center"
                >
                  <span className="font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                    <span className="mr-3 inline-block h-2.5 w-2.5 rounded-full bg-cyan-400 align-middle shadow-[0_0_16px_rgba(34,211,238,0.9)]" />
                    {currentGreeting.text}
                  </span>
                  <span className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-300/80">
                    {currentGreeting.lang}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Percentage + Progress Bar */}
            <div className="mt-8 flex flex-col items-center gap-3">
              <div className="h-1 w-60 overflow-hidden rounded-full bg-white/10 sm:w-72">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 via-cyan-400 to-pink-400 transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex w-60 items-center justify-between font-mono text-xs sm:w-72">
                <span className="uppercase tracking-[0.24em] text-slate-400">
                  Neelkanth<span className="text-cyan-400">.dev</span>
                </span>
                <span className="font-semibold text-cyan-300">{progress}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
