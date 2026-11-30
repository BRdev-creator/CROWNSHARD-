import * as THREE from 'three';
import React from 'react';
import { createRoot } from 'react-dom/client';
import GradientText from './components/GradientText.jsx';
import StarBorder from './components/StarBorder.jsx';
import MetallicPaint from './components/MetallicPaint.jsx';
import StaggeredMenu from './components/StaggeredMenu.jsx';
import logo from './crownshard-mark.svg';
import './identity.css';
import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
  <div id="menu-root"></div>
  <div class="site-shell">

    <main id="top">
      <section class="hero">
        <canvas id="hyperspeed" aria-hidden="true"></canvas>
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
        <div class="section-kicker">02 / IN DEVELOPMENT</div>
        <div class="games-heading"><h2>OUR <span>WORLDS.</span></h2><span class="muted">THE FIRST CHAPTER</span></div>
        <a class="game-feature" href="#contact" aria-label="Lost Hearts, coming soon">
          <div class="game-orbit orbit-one"></div><div class="game-orbit orbit-two"></div>
          <div class="game-feature-content"><span class="game-label"><i></i> CROWNSHARD ORIGINAL</span><h3>LOST<br/><em>HEARTS.</em></h3><span class="coming-soon">A WORLD TAKING SHAPE <b>↗</b></span></div>
          <div class="game-number">CS / 001</div>
        </a>
      </section>

      <section class="contact section" id="contact">
        <div class="section-kicker">03 / MAKE CONTACT</div>
        <div class="contact-inner"><h2>THE STORY<br/>IS <span>JUST</span><br/>BEGINNING.</h2><a class="button button-primary" href="mailto:hello@crownshard.studio">Get in touch <span>↗</span></a></div>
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
    colors: ['#5227FF', '#FF9FFC', '#B497CF'],
    animationSpeed: 15.5,
    variant: 'conic',
    glow: 0.55,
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
    color: '#ffffff',
    duration: 4,
    thickness: 1,
    radius: 12,
    onClick: openIdentity
  }, 'ABOUT US?')
);
const chrome = {
  color: '#e5e9ef', edgeBend: 0.9, density: 2.2, distortion: 0.08,
  speed: 0.72, scale: 0.86, mouseTilt: 0.25, intro: true
};
createRoot(document.querySelector('#identity-root')).render(
  React.createElement('div', { className: 'identity-lockup' },
    React.createElement('div', { className: 'identity-symbol', 'aria-label': 'CROWNSHARD symbol' },
      React.createElement('img', { className: 'identity-fallback-symbol', src: logo, alt: '' }),
      React.createElement(MetallicPaint, { ...chrome, imageSrc: logo, style: { width: '100%', height: '100%' } })
    ),
    React.createElement('div', { className: 'identity-wordmark', 'aria-label': 'CROWNSHARD' },
      React.createElement('span', { className: 'identity-fallback-wordmark', 'aria-hidden': 'true' }, 'CROWNSHARD'),
      React.createElement(MetallicPaint, { ...chrome, text: 'CROWNSHARD', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, scale: 0.72, style: { width: '100%', height: '100%' } })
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
const socialItems = [
  { label: 'GitHub', link: 'https://github.com/BRdev-creator' }
];
createRoot(document.querySelector('#menu-root')).render(
  React.createElement(StaggeredMenu, {
    position: 'right',
    items: menuItems,
    socialItems,
    displaySocials: true,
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



// Hyperspeed: a lightweight Three.js star-tunnel with a winding path.
const canvas = document.querySelector('#hyperspeed');
try {
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
renderer.setSize(canvas.clientWidth || innerWidth, canvas.clientHeight || innerHeight, false);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, 1, 0.1, 180);
camera.position.set(0, 0, 8);
const group = new THREE.Group();
scene.add(group);

const colors = [0x32d8ff, 0x586bff, 0xa35cff, 0xe4f8ff];
const count = 1900;
const positions = new Float32Array(count * 3);
const colorArray = new Float32Array(count * 3);
const speeds = new Float32Array(count);
for (let i = 0; i < count; i++) {
  const z = -Math.random() * 125;
  const t = Math.random() * Math.PI * 2;
  const radius = 2.5 + Math.random() * 12;
  positions[i * 3] = Math.cos(t) * radius;
  positions[i * 3 + 1] = Math.sin(t) * radius * 0.72;
  positions[i * 3 + 2] = z;
  const c = new THREE.Color(colors[Math.floor(Math.random() * colors.length)]);
  colorArray.set([c.r, c.g, c.b], i * 3);
  speeds[i] = 0.35 + Math.random() * 1.15;
}
const geometry = new THREE.BufferGeometry();
geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
geometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));
const material = new THREE.PointsMaterial({ size: 0.075, vertexColors: true, transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true });
const stars = new THREE.Points(geometry, material);
group.add(stars);

const streakGeometry = new THREE.BufferGeometry();
const streakPositions = new Float32Array(260 * 6);
for (let i = 0; i < 260; i++) {
  const t = Math.random() * Math.PI * 2;
  const r = 4 + Math.random() * 9;
  const x = Math.cos(t) * r, y = Math.sin(t) * r * 0.72, z = -Math.random() * 125;
  streakPositions.set([x,y,z,x*1.015,y*1.015,z+1.5+Math.random()*3], i*6);
}
streakGeometry.setAttribute('position', new THREE.BufferAttribute(streakPositions, 3));
const streaks = new THREE.LineSegments(streakGeometry, new THREE.LineBasicMaterial({ color: 0x62cfff, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending }));
group.add(streaks);

let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;
window.addEventListener('pointermove', e => {
  targetX = (e.clientX / innerWidth - 0.5) * 0.32;
  targetY = (e.clientY / innerHeight - 0.5) * 0.2;
}, { passive: true });
function resize() {
  const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
let previous = 0;
function animate(time) {
  requestAnimationFrame(animate);
  const delta = Math.min((time - previous) / 1000 || 0.016, 0.04); previous = time;
  const p = geometry.attributes.position.array;
  for (let i = 0; i < count; i++) {
    const k = i * 3;
    p[k + 2] += speeds[i] * delta * 15;
    if (p[k + 2] > 8) p[k + 2] = -125;
  }
  geometry.attributes.position.needsUpdate = true;
  pointerX += (targetX - pointerX) * 0.025; pointerY += (targetY - pointerY) * 0.025;
  group.rotation.z = Math.sin(time * 0.00012) * 0.035 + pointerX * 0.18;
  group.rotation.x = pointerY * 0.16;
  camera.position.x = pointerX; camera.position.y = -pointerY;
  renderer.render(scene, camera);
}
requestAnimationFrame(animate);
} catch (error) {
  console.warn('Hyperspeed background unavailable; showing the CSS hero background instead.', error);
  canvas.style.display = 'none';
}
