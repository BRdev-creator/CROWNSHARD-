import React from 'react';
import { createRoot } from 'react-dom/client';
import MetallicPaint from './components/MetallicPaint.jsx';
import logo from './crownshard-mark.svg';
import './identity.css';

const chrome = {
  color: '#e5e9ef',
  edgeBend: 0.9,
  density: 2.2,
  distortion: 0.08,
  speed: 0.72,
  scale: 0.86,
  mouseTilt: 0.25,
  intro: true
};

createRoot(document.querySelector('#identity-root')).render(
  React.createElement('main', { className: 'identity-page' },
    React.createElement('a', { className: 'identity-home', href: './', 'aria-label': 'Back to CROWNSHARD homepage' }, '← BACK TO HOME'),
    React.createElement('div', { className: 'identity-lockup' },
      React.createElement('div', { className: 'identity-symbol', 'aria-label': 'CROWNSHARD symbol' },
        React.createElement('img', { className: 'identity-fallback-symbol', src: logo, alt: '' }),
        React.createElement(MetallicPaint, {
          ...chrome,
          imageSrc: logo,
          style: { width: '100%', height: '100%' }
        })
      ),
      React.createElement('div', { className: 'identity-wordmark', 'aria-label': 'CROWNSHARD' },
        React.createElement('span', { className: 'identity-fallback-wordmark', 'aria-hidden': 'true' }, 'CROWNSHARD'),
        React.createElement(MetallicPaint, {
          ...chrome,
          text: 'CROWNSHARD',
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 800,
          scale: 0.72,
          style: { width: '100%', height: '100%' }
        })
      )
    )
  )
);
