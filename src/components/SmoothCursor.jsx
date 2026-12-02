'use client';
import { useEffect, useRef, useState } from 'react';

// Default spring config matching MagicUI's SmoothCursor
const DEFAULT_SPRING = { damping: 45, stiffness: 400, mass: 1, restDelta: 0.001 };

// Default cursor SVG (arrow shape)
function DefaultCursor() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="white"
      stroke="rgba(0,0,0,0.4)"
      strokeWidth="1"
      style={{ display: 'block' }}
    >
      <path d="M5.5 3.5L19 12l-6.5 1.5L9 20.5z" />
    </svg>
  );
}

export function SmoothCursor({
  cursor: CursorComponent = DefaultCursor,
  springConfig = {}
}) {
  const spring = { ...DEFAULT_SPRING, ...springConfig };

  const [visible, setVisible] = useState(false);
  const [pos, setPos]         = useState({ x: -100, y: -100 });
  const [angle, setAngle]     = useState(0);

  const raf       = useRef(null);
  const current   = useRef({ x: -100, y: -100 });
  const velocity  = useRef({ x: 0, y: 0 });
  const target    = useRef({ x: -100, y: -100 });
  const prevPos   = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Only run on fine-pointer (mouse/trackpad) devices
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;

    const onMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    // Spring physics loop
    const { stiffness, damping, mass, restDelta } = spring;
    const k = stiffness / mass;
    const d = damping / mass;

    const tick = () => {
      const ax = -k * (current.current.x - target.current.x) - d * velocity.current.x;
      const ay = -k * (current.current.y - target.current.y) - d * velocity.current.y;

      const DT = 1 / 60;
      velocity.current.x += ax * DT;
      velocity.current.y += ay * DT;
      current.current.x  += velocity.current.x * DT;
      current.current.y  += velocity.current.y * DT;

      const dx = current.current.x - prevPos.current.x;
      const dy = current.current.y - prevPos.current.y;

      if (Math.abs(dx) > restDelta || Math.abs(dy) > restDelta) {
        const newAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
        setAngle(newAngle);
        prevPos.current = { ...current.current };
      }

      setPos({ x: current.current.x, y: current.current.y });
      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 99999,
        pointerEvents: 'none',
        transform: `translate(${pos.x}px, ${pos.y}px) rotate(${angle}deg)`,
        transformOrigin: '50% 50%',
        willChange: 'transform',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.2s ease',
      }}
    >
      <CursorComponent />
    </div>
  );
}
