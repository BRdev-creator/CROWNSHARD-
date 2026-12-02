import './contact-note.css';

const params = new URLSearchParams(window.location.search);
const rawNote = params.get('note') || 'contact us';
const allowedNotes = new Map([
  ['feedback', 'FEEDBACK'],
  ['Email us', 'EMAIL US'],
  ['Privacy Policy', 'PRIVACY POLICY'],
  ['EXPLORE OUR WORKS', 'EXPLORE OUR WORKS']
]);
const title = allowedNotes.get(rawNote) || 'CONTACT';
const isPrivacy = rawNote === 'Privacy Policy';
const base = import.meta.env.BASE_URL.replace(/\\/$/, '');

document.title = `${title} — CROWNSHARD`;

document.querySelector('#contact-note-app').innerHTML = isPrivacy ? `
  <main class="note-page privacy-page">
    <header class="note-header">
      <a class="note-brand" href="${base}/" aria-label="CROWNSHARD home">
        <span class="note-mark">C</span>
        <span>CROWN<span>SHARD</span></span>
      </a>
      <span class="note-index">CROWNSHARD / YOUR PRIVACY</span>
    </header>
    <section class="note-content privacy-content">
      <p class="note-kicker">TRANSPARENCY. TRUST. RESPECT.</p>
      <h1>PRIVACY<br/>POLICY<span class="privacy-period">.</span></h1>
      <div class="note-rule"></div>
      <p class="privacy-updated">LAST UPDATED: 02 DECEMBER 2026</p>
      <p class="privacy-intro">Your privacy matters. This page explains, in plain language, what to expect when you visit the CROWNSHARD website or contact our studio.</p>

      <div class="privacy-sections">
        <section><h2>01 — INFORMATION YOU PROVIDE</h2><p>You can browse this website without submitting personal information. If you choose to contact us by email or send feedback, we will receive the information you include, such as your email address, name (if provided), and the contents of your message.</p></section>
        <section><h2>02 — HOW WE USE IT</h2><p>Information you send us is used to read and respond to your message, consider feedback, and handle the request you contacted us about. We do not sell your personal information.</p></section>
        <section><h2>03 — WEBSITE HOSTING &amp; THIRD PARTIES</h2><p>This website is hosted using GitHub Pages. When you visit, GitHub and the services required to deliver the website may process technical information as part of hosting, security, and operation. Their handling of information is governed by their own policies. This website may also link to external websites; we are not responsible for the privacy practices of those sites.</p></section>
        <section><h2>04 — COOKIES &amp; TRACKING</h2><p>We do not intentionally use this website to ask you for personal information through tracking forms. The hosting provider or embedded third-party services, if any, may use their own technical mechanisms. Check the relevant provider's privacy information for details.</p></section>
        <section><h2>05 — DATA RETENTION &amp; SECURITY</h2><p>If you email us, your message may remain in our inbox for as long as reasonably needed to respond, keep relevant correspondence, or meet applicable obligations. No method of online transmission or storage can be guaranteed to be completely secure.</p></section>
        <section><h2>06 — YOUR CHOICES</h2><p>You can choose what information to include when contacting us. If you want to ask about a message or request that we correct or delete information you sent, contact us using the email address below. We will consider and respond to requests where applicable law requires or permits.</p></section>
        <section><h2>07 — CHILDREN'S PRIVACY</h2><p>Our website is not designed to request personal information from children. Please do not send sensitive personal information through the website or by email.</p></section>
        <section><h2>08 — POLICY UPDATES</h2><p>We may update this policy when our website or practices change. The latest version will be published on this page with its updated date.</p></section>
        <section><h2>09 — CONTACT</h2><p>Questions about this policy or your information? Email <a href="mailto:brdevteam25@gmail.com">brdevteam25@gmail.com</a>.</p></section>
      </div>
      <a class="note-back" href="${base}/"><span>←</span> BACK TO CROWNSHARD</a>
    </section>
    <footer class="note-footer"><span>© 2026 CROWNSHARD STUDIO</span><span>BUILT WITH INTENTION.</span></footer>
  </main>
` : `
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
