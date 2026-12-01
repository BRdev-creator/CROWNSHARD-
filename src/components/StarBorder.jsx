import React, { useRef, useCallback } from 'react';
import './StarBorder.css';

export default function StarBorder({
  children,
  className = '',
  color = '#ffffff',
  trailColor,
  duration = 4,
  direction = 'clockwise',
  stars = 1,
  trailLength = 0.5,
  thickness = 1,
  radius = 12,
  glow = 0,
  hover = null,
  sparkle = false,
  clickPulse = false,
  theme = 'dark',
  onClick,
  ...props
}) {
  const btnRef = useRef(null);

  // Build conic-gradient stops for the star(s)
  const trail = Math.min(0.99, Math.max(0.05, trailLength));
  const tc = trailColor || color;
  const gradStops = [];
  for (let i = 0; i < stars; i++) {
    const offset = (i / stars) * 100;
    const tailStart  = offset;
    const tailMid    = offset + trail * (100 / stars) * 0.5;
    const headStart  = offset + trail * (100 / stars) * 0.85;
    const headPeak   = offset + trail * (100 / stars);
    const headEnd    = offset + trail * (100 / stars) * 1.08;
    gradStops.push(
      `transparent ${tailStart.toFixed(1)}%`,
      `${tc} ${tailMid.toFixed(1)}%`,
      `${color} ${headStart.toFixed(1)}%`,
      `${color} ${headPeak.toFixed(1)}%`,
      `transparent ${headEnd.toFixed(1)}%`
    );
  }
  const gradient = `conic-gradient(from 0deg, ${gradStops.join(', ')}, transparent 100%)`;
  const animDir = direction === 'counter-clockwise' ? 'reverse' : 'normal';

  const bg = theme === 'light' ? '#f5f5f7' : '#0c0c0f';
  const textColor = theme === 'light' ? '#111' : '#fafafa';

  const glowStyle = glow > 0
    ? { '--star-glow': `0 0 ${Math.round(glow * 18)}px ${Math.round(glow * 8)}px ${color}55` }
    : {};

  const handleClick = useCallback((e) => {
    if (clickPulse && btnRef.current) {
      btnRef.current.classList.remove('star-border--pulse');
      void btnRef.current.offsetWidth; // reflow
      btnRef.current.classList.add('star-border--pulse');
    }
    onClick?.(e);
  }, [clickPulse, onClick]);

  return (
    <button
      ref={btnRef}
      type="button"
      className={[
        'star-border',
        hover ? `star-border--hover-${hover}` : '',
        sparkle ? 'star-border--sparkle' : '',
        className
      ].filter(Boolean).join(' ')}
      style={{
        '--star-color': color,
        '--star-trail': tc,
        '--star-duration': `${duration}s`,
        '--star-thickness': `${thickness}px`,
        '--star-radius': `${radius}px`,
        '--star-gradient': gradient,
        '--star-dir': animDir,
        '--star-bg': bg,
        '--star-text': textColor,
        ...glowStyle
      }}
      onClick={handleClick}
      {...props}
    >
      <span className="star-border__content">{children}</span>
    </button>
  );
}
