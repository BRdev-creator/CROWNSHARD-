import React from 'react';
import './StarBorder.css';

export default function StarBorder({
  children,
  className = '',
  color = '#ffffff',
  duration = 4,
  thickness = 1,
  radius = 12,
  onClick,
  ...props
}) {
  return (
    <button
      type="button"
      className={`star-border ${className}`}
      style={{
        '--star-color': color,
        '--star-duration': `${duration}s`,
        '--star-thickness': `${thickness}px`,
        '--star-radius': `${radius}px`
      }}
      onClick={onClick}
      {...props}
    >
      <span className="star-border__content">{children}</span>
    </button>
  );
}
