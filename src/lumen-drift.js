import './lumen-drift.css';

const base = import.meta.env.BASE_URL.replace(/\\/$/, '');
const art = `${base}/games/lumen-drift.png`;
const app = document.querySelector('#lumen-app');

app.innerHTML = `
  <div class="ld-page">
    <header class="ld-header">
      <a class="ld-brand" href="${base}/" aria-label="CROWNSHARD home"><span class="ld-brand-mark">C</span><span>CROWN<span>SHARD</span></span></a>
      <a class="ld-back" href="${base}/#games"><span>←</span> ALL GAMES</a>
    </header>

    <main>
      <section class="ld-hero" aria-labelledby="ld-title">
        <div class="ld-hero-art" aria-hidden="true"><img src="${art}" alt="" fetchpriority="high" /></div>
        <div class="ld-hero-shade"></div>
        <div class="ld-hero-copy">
          <p class="ld-eyebrow ld-enter ld-delay-1"><span></span> A CROWNSHARD GAME</p>
          <h1 id="ld-title" class="ld-enter ld-delay-2">LUMEN<br/><em>DRIFT</em></h1>
          <p class="ld-tagline ld-enter ld-delay-3">THE ROAD ENDS. THE CHALLENGE DOESN'T.</p>
        </div>
        <a class="ld-scroll" href="#the-game" aria-label="Scroll to discover"><span>SCROLL TO DISCOVER</span><i></i></a>
        <span class="ld-hero-index">01 <b>/</b> 06</span>
      </section>

      <section class="ld-intro ld-section" id="the-game">
        <div class="ld-section-top"><span>01 / THE GAME</span><span>AN EXPERIENCE BY CROWNSHARD</span></div>
        <div class="ld-intro-grid">
          <div class="ld-intro-heading reveal"><p class="ld-overline">BEYOND THE LIMITS.</p><h2>EVERY RUN<br/>LEAVES A <em>MARK.</em></h2></div>
          <div class="ld-intro-copy reveal">
            <p class="ld-copy-lead">A world built around speed, precision, and persistence.</p>
            <p>Every run is a test of how far you can push beyond the limits. Keep moving. Keep adapting. Keep going.</p>
            <div class="ld-rule"></div>
            <div class="ld-meta-pair"><span>THE GAME</span><strong>LUMEN DRIFT</strong></div>
            <div class="ld-meta-pair"><span>PUBLISHED BY</span><strong>CROWNSHARD</strong></div>
            <div class="ld-meta-pair"><span>EXPERIENCE</span><strong>HIGH-SCORE CHALLENGE</strong></div>
          </div>
        </div>
        <div class="ld-emblem-wrap reveal">
          <img src="${art}" alt="Lumen Drift game artwork" loading="lazy" />
          <span class="ld-emblem-caption">LUMEN DRIFT <i>— THE CHALLENGE CONTINUES</i></span>
        </div>
      </section>

      <section class="ld-experience ld-section">
        <div class="ld-section-top"><span>02 / THE EXPERIENCE</span><span>FOCUS. PRECISION. PERSISTENCE.</span></div>
        <div class="ld-experience-layout">
          <div class="ld-experience-title reveal"><p class="ld-overline">A TEST OF LIMITS</p><h2>EXPERIENCE<br/>THE <em>DRIFT.</em></h2></div>
          <div class="ld-experience-art reveal"><img src="${art}" alt="Lumen Drift spacecraft and title artwork" loading="lazy"/><span class="ld-art-index">LD / 001</span></div>
        </div>
        <p class="ld-experience-note reveal">No finish line to settle for. No reason to stop at what you already know. Just one more run — and the chance to go further.</p>
      </section>

      <section class="ld-challenge ld-section">
        <div class="ld-challenge-glow" aria-hidden="true"></div>
        <div class="ld-section-top"><span>03 / THE CHALLENGE</span><span>YOUR NEXT LIMIT</span></div>
        <div class="ld-challenge-content">
          <p class="ld-overline reveal">HOW FAR CAN YOU GO?</p>
          <div class="ld-million reveal" data-count="1000000">0</div>
          <p class="ld-challenge-copy reveal">One run. Endless pressure.<br/>Push beyond what you thought was possible.</p>
          <span class="ld-challenge-foot">THE NEXT MILESTONE IS YOURS TO CHASE</span>
        </div>
      </section>

      <section class="ld-platforms ld-section" id="platforms">
        <div class="ld-section-top"><span>04 / AVAILABLE PLATFORMS</span><span>CHOOSE YOUR PLATFORM</span></div>
        <div class="ld-platform-heading reveal"><p class="ld-overline">ENTER THE DRIFT</p><h2>CHOOSE YOUR<br/><em>PLATFORM.</em></h2></div>
        <div class="ld-platform-grid">
          <article class="ld-platform-card reveal">
            <div class="ld-platform-art ld-platform-pc"><div class="ld-monitor"><div class="ld-monitor-screen"><img src="${art}" alt="" loading="lazy"/></div><div class="ld-monitor-stand"></div></div><span class="ld-platform-code">01 / DESKTOP</span></div>
            <div class="ld-platform-info"><div><span>PC — WINDOWS</span><p>Take on the challenge on Windows.</p></div><span class="ld-store-note">MICROSOFT STORE LINK PENDING</span></div>
          </article>
          <article class="ld-platform-card reveal">
            <div class="ld-platform-art ld-platform-android"><div class="ld-phone"><div class="ld-phone-screen"><img src="${art}" alt="" loading="lazy"/></div><span class="ld-phone-speaker"></span></div><span class="ld-platform-code">02 / MOBILE</span></div>
            <div class="ld-platform-info"><div><span>ANDROID</span><p>Carry the challenge with you.</p></div><span class="ld-store-note">GOOGLE PLAY LINK PENDING</span></div>
          </article>
        </div>
        <p class="ld-platform-foot">Official store destinations will appear here once the listing links are confirmed.</p>
      </section>

      <section class="ld-outro">
        <div class="ld-outro-art" aria-hidden="true"><img src="${art}" alt="" loading="lazy"/></div>
        <div class="ld-outro-shade"></div>
        <div class="ld-outro-content reveal"><p class="ld-overline">THE JOURNEY DOESN'T END HERE</p><h2>THE LIMIT IS<br/>ONLY THE <em>BEGINNING.</em></h2><div class="ld-outro-brand"><span class="ld-brand-mark">C</span><span>CROWNSHARD</span></div></div>
        <span class="ld-outro-index">CROWNSHARD STUDIO / 2026</span>
      </section>
    </main>
    <footer class="ld-footer"><a class="ld-brand" href="${base}/"><span class="ld-brand-mark">C</span><span>CROWN<span>SHARD</span></span></a><span>LUMEN DRIFT — AN EXPERIENCE BY CROWNSHARD</span><a href="#top" onclick="window.scrollTo({top:0,behavior:'smooth'});return false;">BACK TO TOP ↑</a></footer>
  </div>
`;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16, rootMargin: '0px 0px -5% 0px' });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

const counter = document.querySelector('.ld-million');
let counted = false;
if (counter) {
  const countObserver = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting || counted) return;
    counted = true;
    const target = Number(counter.dataset.count);
    if (reduceMotion) {
      counter.textContent = target.toLocaleString('en-US');
      return;
    }
    const start = performance.now();
    const duration = 1800;
    const tick = now => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      counter.textContent = Math.round(target * eased).toLocaleString('en-US');
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countObserver.disconnect();
  }, { threshold: 0.45 });
  countObserver.observe(counter);
}

if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
  const hero = document.querySelector('.ld-hero-art');
  window.addEventListener('pointermove', event => {
    const x = (event.clientX / window.innerWidth - 0.5) * 7;
    const y = (event.clientY / window.innerHeight - 0.5) * 7;
    hero.style.setProperty('--parallax-x', `${x}px`);
    hero.style.setProperty('--parallax-y', `${y}px`);
  }, { passive: true });
}
