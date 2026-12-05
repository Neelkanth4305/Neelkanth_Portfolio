import { useState, useEffect } from 'react';

export function useEnvironmentCapabilities() {
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  });

  const [isTouchDevice, setIsTouchDevice] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: coarse)').matches;
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: coarse)');

    const onMotionChange = (e) => setReducedMotion(e.matches);
    const onPointerChange = (e) => setIsTouchDevice(e.matches);
    const onResize = () => setIsMobile(window.innerWidth < 768);

    motionQuery.addEventListener('change', onMotionChange);
    pointerQuery.addEventListener('change', onPointerChange);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      motionQuery.removeEventListener('change', onMotionChange);
      pointerQuery.removeEventListener('change', onPointerChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return { reducedMotion, isMobile, isTouchDevice };
}
