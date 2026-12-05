import { useEffect, useRef, useState } from 'react';

const TRAIL_COUNT = 6;

export default function CustomCursor({ disabled }) {
  const reticleRef = useRef(null);
  const dotRef = useRef(null);
  const spotlightRef = useRef(null);
  const trailRefs = useRef([]);
  const [label, setLabel] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    if (disabled || typeof window === 'undefined') {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    const trail = Array.from({ length: TRAIL_COUNT }, () => ({ x: mouseX, y: mouseY }));
    let reticleX = mouseX;
    let reticleY = mouseY;
    let rafId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.085), rgba(124, 58, 237, 0.04) 40%, transparent 75%)`;
      }

      const target = e.target?.closest?.(
        '[data-cursor], a, button, [role="button"], input, textarea'
      );
      if (target) {
        const customLabel = target.getAttribute('data-cursor-label') || 'Interact';
        setLabel(customLabel);
        setIsHovering(true);
      } else {
        setLabel('');
        setIsHovering(false);
      }
    };

    const onMouseDown = (e) => {
      setIsPressed(true);
      const id = `${Date.now()}-${Math.random()}`;
      setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 520);
    };

    const onMouseUp = () => setIsPressed(false);
    const onMouseLeave = () => setIsVisible(false);

    const animate = () => {
      reticleX += (mouseX - reticleX) * 0.2;
      reticleY += (mouseY - reticleY) * 0.2;

      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${reticleX}px, ${reticleY}px, 0)`;
      }

      // Staggered comet trail physics
      let prevX = mouseX;
      let prevY = mouseY;
      for (let i = 0; i < TRAIL_COUNT; i++) {
        const pt = trail[i];
        const ease = 0.34 - i * 0.032;
        pt.x += (prevX - pt.x) * ease;
        pt.y += (prevY - pt.y) * ease;
        prevX = pt.x;
        prevY = pt.y;

        const el = trailRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0)`;
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[90] hidden md:block transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* Ambient cursor spotlight */}
      <div ref={spotlightRef} className="fixed inset-0 transition-opacity duration-300" />

      {/* Click shockwave ripples */}
      {ripples.map((r) => (
        <span
          key={r.id}
          style={{ left: r.x, top: r.y }}
          className="fixed h-10 w-10 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full border border-cyan-400/70"
        />
      ))}

      {/* Comet stardust trail */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => {
        const size = Math.max(2, 6 - i * 0.7);
        const opacity = Math.max(0.12, 0.55 - i * 0.08);
        return (
          <div
            key={i}
            ref={(el) => {
              trailRefs.current[i] = el;
            }}
            style={{
              width: `${size}px`,
              height: `${size}px`,
              opacity: isHovering ? opacity * 0.45 : opacity,
            }}
            className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 will-change-transform"
          />
        );
      })}

      {/* Morphing Targeting Reticle + Corner Brackets */}
      <div
        ref={reticleRef}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`relative flex items-center justify-center transition-all duration-200 ease-out ${
            isPressed ? 'scale-75' : 'scale-100'
          } ${isHovering ? 'h-12 w-12' : 'h-9 w-9'}`}
        >
          {/* Rotating corner brackets */}
          <div
            className={`absolute inset-0 transition-transform duration-300 ${
              isHovering ? 'rotate-45' : 'animate-spin-slow'
            }`}
          >
            <span className="absolute left-0 top-0 h-2.5 w-2.5 rounded-tl border-l-2 border-t-2 border-cyan-400" />
            <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-tr border-r-2 border-t-2 border-violet-400" />
            <span className="absolute bottom-0 left-0 h-2.5 w-2.5 rounded-bl border-b-2 border-l-2 border-violet-400" />
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-br border-b-2 border-r-2 border-cyan-400" />
          </div>

          {/* Subtle glowing ring */}
          <div
            className={`rounded-full border transition-all duration-200 ${
              isHovering
                ? 'h-10 w-10 border-cyan-300/60 bg-violet-600/20 shadow-[0_0_24px_rgba(34,211,238,0.45)] backdrop-blur-[2px]'
                : 'h-5 w-5 border-cyan-400/25 bg-transparent'
            }`}
          />

          {/* Floating HUD action tag */}
          {isHovering && label && (
            <span className="absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-lg border border-cyan-400/40 bg-[#070a19]/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-200 shadow-[0_6px_20px_rgba(0,0,0,0.45)] backdrop-blur-md">
              {label}
            </span>
          )}
        </div>
      </div>

      {/* Crisp center diamond / core dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.95)] transition-all duration-150 will-change-transform ${
          isHovering ? 'h-2 w-2 bg-pink-400' : 'h-1.5 w-1.5'
        }`}
      />
    </div>
  );
}
