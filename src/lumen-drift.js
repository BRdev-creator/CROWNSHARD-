import React from 'react';
import { createRoot } from 'react-dom/client';
import { SmoothCursor } from './components/SmoothCursor.jsx';
import './lumen-drift.css';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

document.querySelector('#ld-app').innerHTML = `

<!-- NAV -->
<nav class="ld-nav">
  <a class="ld-nav-back" href="${base}/">
    <span class="ld-nav-back-arrow">←</span>
    <span>CROWNSHARD</span>
  </a>
  <span class="ld-nav-title">LUMEN DRIFT</span>
</nav>

<!-- S01 HERO -->
<section class="ld-hero" id="ld-hero">
  <div class="ld-hero-bg">
    <div class="ld-hero-grid"></div>
    <div class="ld-hero-rays"></div>
    <img class="ld-hero-ship" src="${base}/games/lumen-drift.png" alt="Lumen Drift" draggable="false" />
    <div class="ld-hero-overlay"></div>
  </div>
  <div class="ld-hero-content">
    <p class="ld-eyebrow ld-reveal">CROWNSHARD PRESENTS</p>
    <h1 class="ld-hero-title ld-reveal ld-reveal--delay-1">
      <span class="ld-title-line">LUMEN</span>
      <span class="ld-title-line ld-title-line--accent">DRIFT</span>
    </h1>
    <p class="ld-hero-tagline ld-reveal ld-reveal--delay-2">THE ROAD ENDS. THE CHALLENGE DOESN'T.</p>
  </div>
  <div class="ld-scroll-cue" aria-hidden="true">
    <span class="ld-scroll-line"></span>
    <span class="ld-scroll-label">SCROLL</span>
  </div>
</section>

<!-- S02 THE GAME -->
<section class="ld-section ld-about" id="ld-about">
  <div class="ld-about-inner">
    <div class="ld-about-text">
      <p class="ld-kicker ld-sr">01 / THE GAME</p>
      <h2 class="ld-section-title ld-sr ld-sr--delay-1">BEYOND THE<br/>LIMITS.</h2>
      <p class="ld-body ld-sr ld-sr--delay-2">A world built around speed, precision, and persistence. Every run is a test of how far you can push beyond the limits. Keep moving. Keep adapting. Keep going.</p>
    </div>
    <div class="ld-about-visual ld-sr ld-sr--delay-1">
      <div class="ld-about-frame">
        <img src="${base}/games/lumen-drift.png" alt="Lumen Drift spacecraft" draggable="false" />
        <div class="ld-about-frame-glow"></div>
      </div>
    </div>
  </div>
</section>

<!-- S03 GALLERY -->
<section class="ld-section ld-gallery" id="ld-gallery">
  <div class="ld-gallery-header">
    <p class="ld-kicker ld-sr">02 / GAMEPLAY</p>
    <h2 class="ld-section-title ld-sr ld-sr--delay-1">EXPERIENCE<br/>THE DRIFT.</h2>
  </div>
  <div class="ld-slider-wrap ld-sr ld-sr--delay-2">
    <div class="ld-slider" id="ld-slider">
      <div class="ld-slide ld-slide--placeholder">
        <div class="ld-slide-inner">
          <span class="ld-slide-label">GAMEPLAY SCREENSHOT 01</span>
          <p>Visual coming soon</p>
        </div>
      </div>
      <div class="ld-slide ld-slide--placeholder">
        <div class="ld-slide-inner">
          <span class="ld-slide-label">GAMEPLAY SCREENSHOT 02</span>
          <p>Visual coming soon</p>
        </div>
      </div>
      <div class="ld-slide ld-slide--placeholder">
        <div class="ld-slide-inner">
          <span class="ld-slide-label">GAMEPLAY SCREENSHOT 03</span>
          <p>Visual coming soon</p>
        </div>
      </div>
    </div>
    <div class="ld-slider-controls">
      <button class="ld-slider-btn" id="ld-prev" aria-label="Previous">←</button>
      <div class="ld-slider-dots" id="ld-dots"></div>
      <button class="ld-slider-btn" id="ld-next" aria-label="Next">→</button>
    </div>
  </div>
</section>

<!-- S04 THE CHALLENGE -->
<section class="ld-section ld-challenge" id="ld-challenge">
  <div class="ld-challenge-inner">
    <p class="ld-kicker ld-sr">03 / THE CHALLENGE</p>
    <h2 class="ld-section-title ld-sr ld-sr--delay-1">HOW FAR CAN<br/>YOU GO?</h2>
    <div class="ld-milestone ld-sr ld-sr--delay-2">
      <span class="ld-milestone-num" id="ld-counter" data-target="1000000">0</span>
    </div>
    <p class="ld-body ld-sr ld-sr--delay-3">One run. Endless pressure. Push beyond what you thought was possible.</p>
  </div>
</section>

<!-- S05 PLATFORMS -->
<section class="ld-section ld-platforms" id="ld-platforms">
  <div class="ld-platforms-header">
    <p class="ld-kicker ld-sr">04 / AVAILABILITY</p>
    <h2 class="ld-section-title ld-sr ld-sr--delay-1">CHOOSE YOUR<br/>PLATFORM.</h2>
  </div>
  <div class="ld-platform-cards">
    <div class="ld-platform-card ld-sr ld-sr--delay-1">
      <div class="ld-platform-icon">
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="6" y="10" width="36" height="24" rx="2" stroke="currentColor" stroke-width="1.5"/>
          <path d="M18 34v4M30 34v4M14 38h20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          <rect x="10" y="14" width="28" height="16" rx="1" fill="currentColor" opacity=".12"/>
        </svg>
      </div>
      <h3 class="ld-platform-name">PC — WINDOWS</h3>
      <p class="ld-platform-sub">Microsoft Store</p>
      <span class="ld-platform-soon">LINK COMING SOON</span>
    </div>
    <div class="ld-platform-card ld-sr ld-sr--delay-2">
      <div class="ld-platform-icon">
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M8 32L24 10l16 22H8z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
          <circle cx="24" cy="36" r="4" stroke="currentColor" stroke-width="1.5"/>
          <path d="M20 36h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </div>
      <h3 class="ld-platform-name">ANDROID</h3>
      <p class="ld-platform-sub">Google Play Store</p>
      <span class="ld-platform-soon">LINK COMING SOON</span>
    </div>
  </div>
</section>

<!-- S06 OUTRO -->
<section class="ld-outro" id="ld-outro">
  <div class="ld-outro-bg">
    <div class="ld-outro-rays"></div>
  </div>
  <div class="ld-outro-content ld-sr">
    <h2 class="ld-outro-title">THE LIMIT IS ONLY<br/>THE BEGINNING.</h2>
    <div class="ld-outro-brand">
      <span class="ld-outro-mark">C</span>
      <span class="ld-outro-name">CROWN<span class="ld-outro-light">SHARD</span></span>
    </div>
    <p class="ld-outro-copy">© 2026 CROWNSHARD STUDIO</p>
  </div>
</section>

`;

// ── Scroll reveal ──────────────────────────────────────────────
const revealEls = document.querySelectorAll('.ld-sr');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('ld-sr--visible'); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObs.observe(el));

// ── Hero entrance ──────────────────────────────────────────────
const heroEls = document.querySelectorAll('.ld-reveal');
setTimeout(() => heroEls.forEach(el => el.classList.add('ld-reveal--in')), 120);

// ── Slider ────────────────────────────────────────────────────
const slider  = document.getElementById('ld-slider');
const dotsWrap = document.getElementById('ld-dots');
const slides  = slider ? [...slider.querySelectorAll('.ld-slide')] : [];
let current   = 0;

if (slides.length) {
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'ld-dot' + (i === 0 ? ' ld-dot--active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  const goTo = (n) => {
    slides[current].classList.remove('ld-slide--active');
    dotsWrap.children[current].classList.remove('ld-dot--active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('ld-slide--active');
    dotsWrap.children[current].classList.add('ld-dot--active');
    slider.style.transform = `translateX(-${current * 100}%)`;
  };

  slides[0].classList.add('ld-slide--active');
  document.getElementById('ld-prev')?.addEventListener('click', () => goTo(current - 1));
  document.getElementById('ld-next')?.addEventListener('click', () => goTo(current + 1));

  // Auto-advance
  let autoSlide = setInterval(() => goTo(current + 1), 4500);
  slider.addEventListener('pointerenter', () => clearInterval(autoSlide));
  slider.addEventListener('pointerleave', () => { autoSlide = setInterval(() => goTo(current + 1), 4500); });
}

// ── Counter ───────────────────────────────────────────────────
const counter = document.getElementById('ld-counter');
if (counter) {
  const target = parseInt(counter.dataset.target, 10);
  let started  = false;
  const counterObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !started) {
      started = true;
      const duration = 2200;
      const start    = performance.now();
      const easeOut  = t => 1 - Math.pow(1 - t, 3);
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration);
        counter.textContent = Math.round(easeOut(p) * target).toLocaleString('en-US');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObs.disconnect();
    }
  }, { threshold: 0.4 });
  counterObs.observe(counter);
}

// ── SmoothCursor ──────────────────────────────────────────────
const cursorRoot = document.createElement('div');
document.body.appendChild(cursorRoot);
createRoot(cursorRoot).render(React.createElement(SmoothCursor));

// ── Parallax ship ─────────────────────────────────────────────
const ship = document.querySelector('.ld-hero-ship');
if (ship && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    ship.style.transform = `translate(-50%, calc(-50% + ${y * 0.18}px))`;
  }, { passive: true });
}
