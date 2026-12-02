import './contact-note.css';

const params = new URLSearchParams(window.location.search);
const rawNote = params.get('note') || 'contact us';
const allowedNotes = new Map([
  ['feedback', 'FEEDBACK'],
  ['Email us', 'EMAIL US'],
  ['contact us', 'CONTACT US'],
  ['EXPLORE OUR WORKS', 'EXPLORE OUR WORKS']
]);
const title = allowedNotes.get(rawNote) || 'CONTACT';
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

document.title = `${title} — CROWNSHARD`;

document.querySelector('#contact-note-app').innerHTML = `
  <main class="note-page">
    <header class="note-header">
      <a class="note-brand" href="${base}/" aria-label="CROWNSHARD home">
        <span class="note-mark">C</span>
        <span>CROWN<span>SHARD</span></span>
      </a>
      <span class="note-index">CROWNSHARD / 03 — MAKE CONTACT</span>
    </header>
    <section class="note-content">
      <p class="note-kicker">A NEW CONVERSATION BEGINS</p>
      <h1>${title}</h1>
      <div class="note-rule"></div>
      <p class="note-message">Every meaningful connection starts somewhere.</p>
      <a class="note-back" href="${base}/"><span>←</span> BACK TO CROWNSHARD</a>
    </section>
    <footer class="note-footer"><span>© 2026 CROWNSHARD STUDIO</span><span>BUILT WITH INTENTION.</span></footer>
  </main>
`;
