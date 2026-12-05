import { useRef, useState } from 'react';

export default function MagneticButton({
  children,
  className = '',
  as = 'button',
  cursorLabel = 'Open',
  strength = 0.25,
  onClick,
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const Component = as;

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      data-cursor
      data-cursor-label={cursorLabel}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={`shine-sweep transition-transform duration-200 ease-out active:scale-[0.97] ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
