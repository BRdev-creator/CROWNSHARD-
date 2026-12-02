import React from 'react';
import { createRoot } from 'react-dom/client';
import GradientText from './components/GradientText.jsx';
import StarBorder from './components/StarBorder.jsx';
import MetallicPaint from './components/MetallicPaint.jsx';
import StaggeredMenu from './components/StaggeredMenu.jsx';
import ScrollReveal from './components/ScrollReveal.jsx';
import Hyperspeed from './components/Hyperspeed.jsx';
import CardSwap from './components/CardSwap.jsx';
import Topography from './components/Topography.jsx';
import Particles from './components/Particles.jsx';
import FolderFloat from './components/FolderFloat.jsx';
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
          <div id="gradient-text-root" class="hero-slogan" aria-label="Beyond the worlds you know. Beyond the feelings you can't forget."></div>
          <div id="about-button-root" class="hero-about-button"></div>
        </div>
        <div class="hero-index"><span>01</span><i></i> THE BEGINNING</div>
        <div class="scroll-note">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section class="studio section" id="studio">
        <div id="studio-topography-root" class="studio-topography-layer" aria-hidden="true"></div>
        <div class="section-kicker"><span>01</span> / THE STUDIO</div>

        <div class="studio-heading-row">
          <div class="studio-heading-main">
            <p class="studio-overline">INDEPENDENT GAME DEVELOPMENT</p>
            <h2>WE BUILD<br/><span>WORLDS THAT</span><br/>STAY WITH YOU.</h2>
          </div>
          <div class="studio-intro">
            <span class="studio-small-label">01 — OUR POINT OF VIEW</span>
            <p class="lead">Games should be more than something you play. They should be somewhere you remember.</p>
            <p>CROWNSHARD is an independent game studio creating original interactive experiences with a strong sense of atmosphere, purposeful gameplay, and emotional identity.</p>
            <p>We bring ideas to life through thoughtful design, hands-on development, experimentation, and iteration — shaping each project around the experience it is meant to deliver.</p>
            <a class="underlined-link" href="#games">EXPLORE OUR GAMES <span>↗</span></a>
          </div>
        </div>

        <div class="studio-rule"></div>

        <div class="studio-principles-heading">
          <div>
            <span class="studio-small-label">THE PRINCIPLES</span>
            <h3>WHAT DRIVES<br/>THE WORK.</h3>
          </div>
          <p>Three things guide the way we think, build, and refine every experience.</p>
        </div>

        <div class="studio-principles">
          <article class="studio-principle">
            <span class="studio-principle-number">01 / WORLD</span>
            <h4>MAKE IT<br/>MATTER.</h4>
            <p>Build worlds with atmosphere, detail, and a clear identity — places that invite curiosity and reward exploration.</p>
          </article>
          <article class="studio-principle">
            <span class="studio-principle-number">02 / PLAY</span>
            <h4>MAKE IT<br/>FEEL RIGHT.</h4>
            <p>Give every interaction a purpose. Responsive controls, readable feedback, and considered systems make play feel natural.</p>
          </article>
          <article class="studio-principle">
            <span class="studio-principle-number">03 / EMOTION</span>
            <h4>MAKE IT<br/>STAY.</h4>
            <p>Create room for tension, wonder, discovery, and connection — moments that continue to mean something after play.</p>
          </article>
        </div>

        <div class="studio-rule studio-rule-lower"></div>

        <div class="studio-bottom-row">
          <div class="studio-focus">
            <span class="studio-small-label">OUR CREATIVE FOCUS</span>
            <h3>IDEAS FIRST.<br/>EXPERIENCE ALWAYS.</h3>
            <p>Our interests span action-adventure, narrative-led experiences, exploration, science fiction, survival, and psychological suspense. We choose the style and systems that best serve each idea — never the other way around.</p>
            <div class="studio-tags" aria-label="Creative interests">
              <span>WORLD-BUILDING</span><span>GAMEPLAY DESIGN</span><span>NARRATIVE</span><span>EXPLORATION</span><span>ATMOSPHERE</span>
            </div>
          </div>
          <div class="studio-current">
            <span class="studio-small-label">A PROJECT FROM CROWNSHARD</span>
            <span class="studio-current-index">01 — CURRENT RELEASE</span>
            <h3>LUMEN<br/><span>DRIFT.</span></h3>
            <p>An arcade-style science-fiction game built around movement, pressure, and the pursuit of a better run — taking an idea from concept through development and into players’ hands.</p>
            <a class="underlined-link" href="lumen-drift.html">DISCOVER LUMEN DRIFT <span>↗</span></a>
          </div>
        </div>

        <div class="studio-rule studio-rule-final"></div>
        <div class="studio-meta"><span>INDEPENDENT BY NATURE</span><span>BUILT WITH INTENTION</span><span>ALWAYS IN PROGRESS</span></div>
      </section>

      <section class="games section" id="games">
        <div id="cardswap-root"></div>
      </section>

      <section class="contact section" id="contact">
        <div id="contact-particles-root" aria-hidden="true"></div>
        <div class="section-kicker">03 / MAKE CONTACT</div>
        <div class="contact-inner"><h2>THE STORY<br/>IS <span>JUST</span><br/>BEGINNING.</h2><div id="folder-float-root" aria-label="Contact options"></div></div>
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
      React.createElement('span', { className: 'hero-line' }, "BEYOND THE FEELINGS YOU CAN'T FORGET.")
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
  { text: 'We are CROWNSHARD — an independent game studio focused on creating original interactive experiences with atmosphere, identity, and lasting emotional impact.', className: 'identity-copy-lead' },
  { text: 'We see games as more than software or entertainment. They are spaces to explore, systems to master, stories to interpret, and moments players make their own.' },
  { text: 'OUR CREATIVE DIRECTION', className: 'identity-copy-heading' },
  { text: 'Our work is guided by a love for cinematic presentation, meaningful gameplay, immersive environments, and stories that stay with players. We are especially drawn to action-adventure, narrative-driven experiences, exploration, survival, and psychological suspense.' },
  { text: 'We do not want a game to feel like a checklist of features. We want its world, mechanics, sound, pacing, and visual language to work together — each part supporting one clear experience.' },
  { text: 'WHAT WE BUILD', className: 'identity-copy-heading' },
  { text: 'Our projects begin with an idea and grow through design, prototyping, development, iteration, and careful refinement. From fast, skill-based gameplay to slower story-led journeys, we aim to give every project its own identity rather than force it into a formula.' },
  { text: 'Lumen Drift is an early part of that journey: an arcade-style sci-fi game built around movement, pressure, and the pursuit of a better run. It represents our commitment to taking an idea from concept through development and into players’ hands.' },
  { text: 'HOW WE APPROACH THE CRAFT', className: 'identity-copy-heading' },
  { text: 'We value purposeful design over unnecessary complexity. Controls should feel considered. Feedback should be clear. Environments should invite curiosity. Performance and accessibility matter, because a creative vision only works when people can actually experience it.' },
  { text: 'We experiment with technology and modern tools, but technology is never the point on its own. It should help us build better worlds, stronger interactions, and more memorable experiences.' },
  { text: 'WHAT GUIDES US', className: 'identity-copy-heading' },
  { text: 'IMAGINATION — explore ideas beyond familiar boundaries.\nCRAFT — give every detail a reason to exist.\nEMOTION — make room for experiences that mean something.\nPLAY — keep the player, their choices, and their sense of discovery at the centre.' },
  { text: 'THE ROAD AHEAD', className: 'identity-copy-heading' },
  { text: 'CROWNSHARD is building toward a growing collection of original games, each with its own world, tone, and creative ambition. We are at the beginning of that process, and we intend to keep learning, improving, and raising the standard of what we make.' },
  { text: 'We are not defined by one genre or one release. We are defined by the experiences we choose to create — and the care we put into bringing them to life.' },
  { text: 'WE ARE CROWNSHARD.', className: 'identity-copy-signature' },
  { text: 'Independent in spirit. Ambitious in imagination. Always creating what comes next.', className: 'identity-copy-closing' }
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



// Topography: subtle animated background, restricted to the Studio section
createRoot(document.querySelector('#studio-topography-root')).render(
  React.createElement(Topography, {
    color: '#2f2f31',
    lineCount: 22,
    lineWidth: 1.2,
    elevation: 1,
    foreground: 0.2,
    tilt: 17,
    speed: 0.23,
    direction: 'forward',
    glow: 0.6,
    depthOfField: 0.33,
    fog: 0.18,
    hoverEffect: 'lift',
    clickEffect: 'pulse',
    majorLines: true,
    scale: 1,
    detail: 0.32,
    morph: 0.2,
    brightness: 1,
    markers: 'none',
    glitch: 0,
    opacity: 1,
    mouseInteraction: true,
    mouseRadius: 1,
    mouseStrength: 0.75,
    trail: 0.3,
    parallax: 0.39,
    intro: true,
    lightMode: false
  })
);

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

// Particles: interactive WebGL background — Make Contact section only
createRoot(document.querySelector('#contact-particles-root')).render(
  React.createElement(Particles, {
    particleColors: ['#ffffff', '#dce8ff', '#a9b8d2'],
    particleCount: 200,
    particleSpread: 10,
    speed: 0.1,
    particleBaseSize: 100,
    glow: 0.5,
    twinkle: 0.3,
    moveParticlesOnHover: true,
    hoverEffect: 'parallax',
    sizeRandomness: 1,
    shape: 'circle',
    depthOfField: 0,
    connections: false,
    connectionDistance: 110,
    particleHoverFactor: 1,
    hoverRadius: 140,
    drift: 'none',
    driftSpeed: 1,
    alphaParticles: false,
    disableRotation: false,
    cameraDistance: 20,
    variation: 0,
    opacity: 0.78,
    clickBurst: true,
    intro: true,
    lightMode: false,
    style: { width: '100%', height: '100%' }
  })
);

createRoot(document.querySelector('#folder-float-root')).render(
  React.createElement(FolderFloat, {
    items: ['feedback', 'Email us', 'Privacy Policy', 'EXPLORE OUR WORKS'],
    label: 'Click here',
    sublabel: '4 notes',
    trigger: 'click',
    closeOnSelect: true,
    physics: true,
    drift: 0.5,
    onSelect: (value) => {
      if (value === 'Email us') {
        window.location.href = 'mailto:brdevteam25@gmail.com';
        return;
      }
      const note = encodeURIComponent(value);
      window.location.href = `${base2}/contact-note.html?note=${note}`;
    },
    folderColor: '#3f3f46',
    frontColor: '#52525b',
    paperColor: '#f5f5f5',
    itemColor: '#f5f5f5',
    itemTextColor: '#18181b',
    labelColor: '#f5f5f5',
    width: 200,
    height: 148,
    radius: 14,
    spread: 180,
    lift: 26,
    tilt: 8,
    flapAngle: 34,
    restAngle: 16,
    openDuration: 520,
    stagger: 45,
    bounce: 0.3
  })
);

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

