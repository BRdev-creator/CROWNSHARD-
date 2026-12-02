import React from 'react';
import { createRoot } from 'react-dom/client';
import GradientText from './components/GradientText.jsx';
import StarBorder from './components/StarBorder.jsx';
import MetallicPaint from './components/MetallicPaint.jsx';
import StaggeredMenu from './components/StaggeredMenu.jsx';
import ScrollReveal from './components/ScrollReveal.jsx';
import Hyperspeed from './components/Hyperspeed.jsx';
import CardSwap from './components/CardSwap.jsx';
import { SmoothCursor } from './components/SmoothCursor.jsx';
import logo from './crownshard-mark.svg';
import './identity.css';
import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
  <div id="cursor-root"></div>
  <div id="menu-root"></div>
  <div class="site-shell">

    <main id="top">
      <section class="hero">
        <div id="hyperspeed-root" aria-hidden="true"></div>
        <div class="hero-vignette"></div>
        <div class="hero-content">
          <div id="gradient-text-root" class="hero-slogan" aria-label="Beyond the worlds you know. Beyond the feelings you can forget."></div>
          <div id="about-button-root" class="hero-about-button"></div>
        </div>
        <div class="hero-index"><span>01</span><i></i> THE BEGINNING</div>
        <div class="scroll-note">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section class="studio section" id="studio">
        <div class="section-kicker">01 / THE STUDIO</div>
        <div class="studio-grid">
          <h2>SMALL TEAM.<br/><span>BOUNDLESS</span> AMBITION.</h2>
          <div class="studio-copy"><p class="lead">We are CROWNSHARD.</p><p>An independent game studio driven by curiosity, craft, and a love for unforgettable experiences. We believe every world should have a soul — and every story should leave a mark.</p><a class="underlined-link" href="#contact">Get to know us <span>↗</span></a></div>
        </div>
        <div class="studio-rule"></div>
        <div class="studio-meta"><span>INDEPENDENT BY NATURE</span><span>BUILT WITH INTENTION</span><span>ALWAYS IN PROGRESS</span></div>
      </section>

      <section class="games section" id="games">
        <div id="cardswap-root"></div>
      </section>

      <section class="contact section" id="contact">
        <div class="section-kicker">03 / MAKE CONTACT</div>
        <div class="contact-inner">
          <h2>THE STORY<br/>IS <span>JUST</span><br/>BEGINNING.</h2>
          <div class="contact-form-wrap" id="contact-form-wrap">
            <form class="typedox-form" id="contact-form" action="https://formspree.io/f/REPLACE_WITH_YOUR_ID" method="POST" novalidate>
              <div class="typedox-field">
                <label class="typedox-label" for="cf-name">YOUR NAME</label>
                <div class="typedox-input-wrap">
                  <input class="typedox-input" id="cf-name" name="name" type="text" autocomplete="name" placeholder="Who are you?" required />
                  <span class="typedox-cursor" aria-hidden="true"></span>
                </div>
              </div>
              <div class="typedox-field">
                <label class="typedox-label" for="cf-email">YOUR EMAIL</label>
                <div class="typedox-input-wrap">
                  <input class="typedox-input" id="cf-email" name="email" type="email" autocomplete="email" placeholder="So we can reply" required />
                  <span class="typedox-cursor" aria-hidden="true"></span>
                </div>
              </div>
              <div class="typedox-field typedox-field--message">
                <label class="typedox-label" for="cf-message">YOUR MESSAGE</label>
                <div class="typedox-input-wrap">
                  <textarea class="typedox-input typedox-textarea" id="cf-message" name="message" rows="4" placeholder="Tell us everything..." required></textarea>
                  <span class="typedox-cursor" aria-hidden="true"></span>
                </div>
              </div>
              <input type="hidden" name="_subject" value="New message from CROWNSHARD site" />
              <div class="typedox-footer">
                <span class="typedox-hint" id="typedox-hint">PRESS SEND WHEN READY</span>
                <button class="typedox-send" type="submit">
                  SEND <span class="typedox-arrow">↗</span>
                </button>
              </div>
            </form>
            <div class="typedox-success" id="contact-success" hidden>
              <span class="typedox-success-icon">✓</span>
              <p class="typedox-success-title">MESSAGE RECEIVED.</p>
              <p class="typedox-success-sub">We'll get back to you soon.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
    <footer><a class="brand" href="#top"><span class="brand-mark">C</span><span>CROWN<span class="brand-light">SHARD</span></span></a><span>© 2026 CROWNSHARD STUDIO</span><a href="#top">BACK TO TOP ↑</a></footer>
  </div>
  <main class="identity-page identity-view" id="identity-view" hidden>
    <button class="identity-home" id="identity-back" type="button">← BACK TO HOME</button>
    <div id="identity-root"></div>
  </main>
`;

createRoot(document.querySelector('#gradient-text-root')).render(
  React.createElement(GradientText, {
    colors: ['#a8a8b3', '#5c1a4a', '#d4d4de'],
    animationSpeed: 15.5,
    variant: 'conic',
    glow: 0,
    className: 'hero-gradient-text'
  },
    React.createElement(React.Fragment, null,
      React.createElement('span', { className: 'hero-line' }, 'BEYOND THE WORLDS YOU KNOW.'),
      React.createElement('span', { className: 'hero-line' }, 'BEYOND THE FEELINGS YOU CAN FORGET.')
    )
  )
);


const openIdentity = () => {
  document.querySelector('.site-shell').hidden = true;
  document.querySelector('#menu-root').hidden = true;
  document.querySelector('#identity-view').hidden = false;
  history.pushState({ page: 'identity' }, '', '#about');
};
const showHome = () => {
  document.querySelector('.site-shell').hidden = false;
  document.querySelector('#menu-root').hidden = false;
  document.querySelector('#identity-view').hidden = true;
  if (location.hash === '#about') history.replaceState({ page: 'home' }, '', location.pathname);
};
createRoot(document.querySelector('#about-button-root')).render(
  React.createElement(StarBorder, {
    color: '#ffcf8a',
    trailColor: '#ff4d2e',
    duration: 3.5,
    direction: 'clockwise',
    stars: 1,
    trailLength: 0.55,
    thickness: 1.5,
    radius: 12,
    glow: 0.9,
    hover: 'lap',
    sparkle: false,
    clickPulse: true,
    theme: 'dark',
    onClick: openIdentity
  }, 'Get started')
);
const chrome = {
  color: '#e5e9ef', edgeBend: 0.9, density: 2.2, distortion: 0.08,
  speed: 0.72, scale: 0.86, mouseTilt: 0.25, intro: true
};
const reveal = (content, className = '') => React.createElement(
  ScrollReveal,
  {
    highlightColor: '',
    mode: 'scrub',
    splitBy: 'words',
    effect: 'fade',
    stagger: 0.05,
    duration: 0.8,
    smoothing: 0,
    baseOpacity: 0.1,
    baseRotation: 3,
    baseOffset: 0,
    enableBlur: true,
    blurStrength: 4,
    containerClassName: 'identity-reveal ' + className,
    textClassName: 'identity-reveal-text'
  },
  content
);
const identityParagraphs = [
  { text: 'SOME WORLDS ARE BUILT TO BE SEEN.', className: 'identity-copy-heading' },
  { text: 'OTHERS, TO BE FELT.', className: 'identity-copy-heading identity-copy-heading-second' },
  { text: 'There is something extraordinary about the worlds that exist beyond our own.', className: 'identity-copy-lead' },
  { text: 'Worlds that breathe in silence. Stories that unfold between the lines. Moments that remain long after the screen fades to black.' },
  { text: 'We are drawn to the things that cannot always be explained — the weight of a choice, the beauty of an unfamiliar place, the silence between two words, and the feeling of being somewhere you have never been, yet somehow remember.' },
  { text: 'This is where CROWNSHARD begins.' },
  { text: 'Not with the desire to simply create games, but with the pursuit of something more profound.' },
  { text: 'We believe a world should be more than a collection of places. A story should be more than a sequence of events. And a game should be more than something you finish.' },
  { text: 'It should be something you inhabit.' },
  { text: 'Something that challenges you, surprises you, makes you question what you know, and leaves behind fragments of an experience you cannot quite put into words.' },
  { text: 'We seek to create experiences where imagination finds form, where technology serves emotion, and where every detail has a reason to exist.' },
  { text: 'We are fascinated by the unseen possibilities of interactive worlds — by stories waiting to be discovered, journeys waiting to be taken, and feelings waiting to be awakened.' },
  { text: 'Our ambition has no single genre, no fixed horizon, and no boundaries defined by what has already been done.' },
  { text: 'Only the endless possibility of what could be.' },
  { text: 'We are CROWNSHARD.', className: 'identity-copy-signature' },
  { text: 'And this is only the beginning of what lies beyond.', className: 'identity-copy-closing' }
];
createRoot(document.querySelector('#identity-root')).render(
  React.createElement('div', { className: 'identity-layout' },
    React.createElement('div', { className: 'identity-brand-column' },
      React.createElement('div', { className: 'identity-lockup' },
        React.createElement('div', { className: 'identity-symbol', 'aria-label': 'CROWNSHARD symbol' },
          React.createElement('img', { className: 'identity-fallback-symbol', src: logo, alt: '' }),
          React.createElement(MetallicPaint, { ...chrome, imageSrc: logo, style: { width: '100%', height: '100%' } })
        ),
        React.createElement('div', { className: 'identity-wordmark', 'aria-label': 'CROWNSHARD' },
          React.createElement(MetallicPaint, { ...chrome, text: 'CROWNSHARD', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, scale: 0.72, style: { width: '100%', height: '100%' } })
        )
      )
    ),
    React.createElement('div', { className: 'identity-copy-column' },
      React.createElement('div', { className: 'identity-scroll-cue', 'aria-hidden': true },
        React.createElement('span', null, 'SCROLL HERE'),
        React.createElement('span', { className: 'identity-scroll-arrow' }, '↓')
      ),
      React.createElement('article', { className: 'identity-copy' },
        ...identityParagraphs.map((paragraph, index) =>
          React.createElement(React.Fragment, { key: index },
            reveal(paragraph.text, paragraph.className || ''),
            index === 1 ? React.createElement('div', { className: 'identity-copy-divider', 'aria-hidden': true }) : null
          )
        )
      )
    )
  )
);
document.querySelector('#identity-back').addEventListener('click', showHome);

const menuItems = [
  { label: 'Home', ariaLabel: 'Go to home section', link: '#top' },
  { label: 'Studio', ariaLabel: 'Explore the CROWNSHARD studio', link: '#studio' },
  { label: 'Games', ariaLabel: 'Explore CROWNSHARD games', link: '#games' },
  { label: 'Contact', ariaLabel: 'Get in touch with CROWNSHARD', link: '#contact' },
  { label: 'Identity', ariaLabel: 'View the CROWNSHARD identity', link: '#about' }
];
createRoot(document.querySelector('#menu-root')).render(
  React.createElement(StaggeredMenu, {
    position: 'right',
    items: menuItems,
    displaySocials: false,
    displayItemNumbering: true,
    menuButtonColor: '#ffffff',
    openMenuButtonColor: '#ffffff',
    changeMenuColorOnOpen: true,
    colors: ['#B497CF', '#5227FF'],
    logoUrl: logo,
    accentColor: '#5227FF',
    isFixed: true,
    onMenuOpen: () => console.log('CROWNSHARD menu opened'),
    onMenuClose: () => console.log('CROWNSHARD menu closed')
  })
);
document.addEventListener('click', event => {
  const item = event.target.closest('.sm-panel-item');
  if (item?.getAttribute('href') === '#about') {
    event.preventDefault();
    openIdentity();
  }
}, true);

window.addEventListener('popstate', () => {
  const identityOpen = location.hash === '#about';
  document.querySelector('.site-shell').hidden = identityOpen;
  document.querySelector('#menu-root').hidden = identityOpen;
  document.querySelector('#identity-view').hidden = !identityOpen;
});



// SmoothCursor: physics-based custom cursor
createRoot(document.querySelector('#cursor-root')).render(
  React.createElement(SmoothCursor)
);

// CardSwap: ReactBits physics-based card stack
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const gameCards = [
  { title: 'Lumen Drift', image: `${base}/games/lumen-drift.png`, alt: 'Lumen Drift — a sci-fi space shooter by CROWNSHARD' },
  { comingSoon: true },
  { comingSoon: true },
  { comingSoon: true },
];
const base2 = import.meta.env.BASE_URL.replace(/\/$/, '');
createRoot(document.querySelector('#cardswap-root')).render(
  React.createElement(CardSwap, {
    items: gameCards,
    onCardClick: (index) => {
      if (gameCards[index]?.title === 'Lumen Drift') {
        window.location.href = base2 + '/lumen-drift.html';
      }
    },
    cardDistance: 60,
    verticalDistance: 70,
    depth: 90,
    skewAmount: 6,
    visibleCards: 4,
    delay: 4000,
    speed: 1,
    bounce: 0.35,
    parallax: 0.5,
    hoverSpread: 0.12,
    dim: 0.5,
    autoplay: true,
    pauseOnHover: true,
    draggable: true,
    theme: 'dark'
  })
);

// Hyperspeed: ReactBits highway animation
createRoot(document.querySelector('#hyperspeed-root')).render(
  React.createElement(Hyperspeed, {
    curve: 'winding',
    curvature: 1,
    speed: 0.95,
    boost: 4,
    fov: 93,
    boostFov: 130,
    lanes: 3,
    roadWidth: 10,
    medianWidth: 2,
    density: 40,
    trailLength: 0.8,
    lightSize: 0.95,
    poles: 20,
    dust: 220,
    glow: 0.75,
    reflections: 0.5,
    roadOpacity: 0.25,
    steer: 0.35,
    tailColors: ['#ff2d55', '#ff5a36', '#e8174a'],
    headColors: ['#eef4ff', '#9cc8ff', '#ffffff'],
    poleColors: ['#ffb547'],
    interactive: true
  })
);

// ── Contact form (Formspree → brdevteam25@gmail.com) ──────────
const contactForm = document.getElementById('contact-form');
const contactSuccess = document.getElementById('contact-success');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.typedox-send');
    const hint = document.getElementById('typedox-hint');
    btn.disabled = true;
    btn.textContent = 'SENDING...';
    if (hint) hint.textContent = 'TRANSMITTING YOUR MESSAGE';
    try {
      const res = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      });
      if (res.ok) {
        contactForm.hidden = true;
        contactSuccess.hidden = false;
      } else {
        throw new Error('server error');
      }
    } catch {
      btn.disabled = false;
      btn.innerHTML = 'SEND <span class="typedox-arrow">↗</span>';
      if (hint) hint.textContent = 'SOMETHING WENT WRONG — TRY AGAIN';
    }
  });

  // Typewriter cursor blink on focused field
  contactForm.querySelectorAll('.typedox-input').forEach(input => {
    const wrap = input.closest('.typedox-input-wrap');
    input.addEventListener('focus', () => wrap?.classList.add('typedox-input-wrap--active'));
    input.addEventListener('blur',  () => wrap?.classList.remove('typedox-input-wrap--active'));
  });
}
