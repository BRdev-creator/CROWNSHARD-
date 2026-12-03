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
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

document.title = `${title} — CROWNSHARD`;

document.querySelector('#contact-note-app').innerHTML = rawNote === 'feedback' ? `
  <main class="note-page feedback-page">
    <header class="note-header">
      <a class="note-brand" href="${base}/" aria-label="CROWNSHARD home">
        <span class="note-mark">C</span>
        <span>CROWN<span>SHARD</span></span>
      </a>
    </header>
    <section class="note-content feedback-content">
      <p class="note-kicker">WE’RE LISTENING</p>
      <h1>YOUR<br/>FEEDBACK<span class="feedback-period">.</span></h1>
      <div class="note-rule"></div>
      <p class="feedback-intro">Every perspective helps us move forward. Tell us what you think about CROWNSHARD, our games, or your experience with this website.</p>
      <form class="feedback-form" id="feedback-form">
        <label for="feedback-message">YOUR MESSAGE</label>
        <textarea id="feedback-message" name="message" maxlength="8000" placeholder="Write your thoughts here..." required></textarea>
        <div class="feedback-form-bottom">
          <span id="feedback-count">0 / 8000</span>
          <button type="submit">SEND FEEDBACK <span>↗</span></button>
        </div>
        <p class="feedback-note" id="feedback-status" role="status" aria-live="polite">Your feedback will be sent directly to the CROWNSHARD inbox.</p>
      </form>
      <a class="note-back" href="${base}/"><span>←</span> BACK TO CROWNSHARD</a>
    </section>
  </main>
` : isPrivacy ? `
  <main class="note-page privacy-page">
    <header class="note-header">
      <a class="note-brand" href="${base}/" aria-label="CROWNSHARD home">
        <span class="note-mark">C</span>
        <span>CROWN<span>SHARD</span></span>
      </a>
    </header>

    <section class="note-content privacy-content">
      <p class="note-kicker">TRANSPARENCY. TRUST. RESPECT.</p>
      <h1>PRIVACY<br/>POLICY<span class="privacy-period">.</span></h1>
      <div class="note-rule"></div>
      <p class="privacy-updated">EFFECTIVE DATE: 03 DECEMBER 2026</p>
      <p class="privacy-intro">We believe trust should be built into every experience. This policy explains what information may be handled when you visit the CROWNSHARD website, what we use it for, and the choices available to you. It is written to reflect how this website currently works — not features we may introduce in the future.</p>

      <div class="privacy-sections">
        <section>
          <h2>01 — WHO WE ARE &amp; WHAT THIS COVERS</h2>
          <p>CROWNSHARD is an independent game studio. In this policy, “CROWNSHARD”, “we”, “us” and “our” refer to the team operating this website. This policy applies to the CROWNSHARD website and messages you choose to send to our published contact address. It does not automatically apply to games, platforms, services or websites operated by other organisations; those services may have their own privacy notices.</p>
        </section>

        <section>
          <h2>02 — INFORMATION YOU CHOOSE TO SEND</h2>
          <p>You can browse the website without creating an account. If you use the feedback form, the message you enter is submitted through FormSubmit, a third-party form delivery service, and forwarded to our studio inbox. If you email us directly, we receive the information you choose to include, which may contain your email address, name, message, and attachments. Please do not send passwords, payment details, government identification numbers, precise location information, or other sensitive personal information.</p>
        </section>

        <section>
          <h2>03 — INFORMATION GENERATED WHEN YOU VISIT</h2>
          <p>The website is hosted through GitHub Pages. Like most web-hosting services, the hosting provider may process technical information needed to deliver and protect the site. Depending on its systems, this can include your IP address, the page or file requested, date and time of the request, browser and device details, referring page, and security or diagnostic records. These records are handled by the hosting provider under its own terms and policies; we do not operate GitHub’s hosting infrastructure or control its internal log-retention practices.</p>
        </section>

        <section>
          <h2>04 — HOW WE USE INFORMATION</h2>
          <p>We use feedback and messages to review suggestions, respond to enquiries, improve our website and games, maintain relevant correspondence, and protect the studio and its website from misuse. Feedback form submissions are processed by FormSubmit to deliver the message to our studio inbox. Technical information processed by service providers may be used for delivery, reliability, troubleshooting and security. We do not sell personal information or use feedback to build advertising profiles.</p>
        </section>

        <section>
          <h2>05 — COOKIES, ANALYTICS &amp; TRACKING</h2>
          <p>Our current website does not provide user accounts, checkout or payment processing, or newsletter subscriptions. It does include a feedback form that sends the message you submit to our studio inbox through FormSubmit. The website code is not configured by us to run advertising pixels or third-party audience analytics. We do not intentionally use cookies or browser storage to create advertising profiles. Hosting, form-delivery providers, your browser, or other third-party resources may process technical identifiers needed for delivery, security or operation. You can manage cookies through your browser settings; blocking them may affect some third-party services.</p>
        </section>

        <section>
          <h2>06 — THIRD-PARTY SERVICES &amp; EXTERNAL LINKS</h2>
          <p>This policy page loads typefaces from Google Fonts. When your browser requests those font files, Google may receive technical request information such as your IP address and browser details. The website is hosted through GitHub Pages. Feedback form submissions are handled by FormSubmit, which processes the submitted message and forwards it to our inbox; FormSubmit states that submissions are retained for 30 days. If you follow an external link or use your email application, that provider handles information under its own privacy terms. We do not control third-party privacy practices, security, or content. Please review their policies before sharing information.</p>
        </section>

        <section>
          <h2>07 — WHEN INFORMATION MAY BE SHARED</h2>
          <p>We do not sell, rent, or trade your personal information. Information may be handled by service providers involved in hosting and delivering the website, including FormSubmit for feedback form delivery, by the email provider used for our studio inbox, or by a competent authority when disclosure is required by law or reasonably necessary to protect rights, safety, and website security. We limit any information we choose to disclose to what is reasonably necessary for the relevant purpose.</p>
        </section>

        <section>
          <h2>08 — INTERNATIONAL PROCESSING</h2>
          <p>Our hosting, font and email providers may process information on systems located outside the country where you live. Where this happens, the relevant provider’s terms and safeguards may apply. Internet communications can cross borders even when you and the website are in the same country.</p>
        </section>

        <section>
          <h2>09 — HOW LONG INFORMATION IS KEPT</h2>
          <p>We keep feedback and email correspondence only for as long as reasonably needed to review or respond, maintain useful studio records, resolve a matter, or meet applicable legal obligations. FormSubmit states that it retains form submissions for 30 days. Hosting and security logs are managed according to the relevant providers’ own retention practices; we do not set or control those provider-side retention periods.</p>
        </section>

        <section>
          <h2>10 — SECURITY</h2>
          <p>We take reasonable care when handling messages sent directly to the studio. However, no website, email service, internet connection or storage system can be guaranteed to be completely secure. Please use your judgement about what you share online and avoid sending confidential or highly sensitive information by ordinary email.</p>
        </section>

        <section>
          <h2>11 — YOUR PRIVACY CHOICES</h2>
          <p>Depending on the law that applies to you, you may have rights to request access to, correction of, or deletion of personal information you have provided, or to raise an objection or withdraw consent where processing is based on consent. You can also choose not to send us personal information. To make a request, email us from the address below and describe what you would like us to review. We may need to verify that the request relates to you and may retain limited information where the law permits or requires it. Requests concerning data held by GitHub, Google, or your email provider may need to be made directly to that provider.</p>
        </section>

        <section>
          <h2>12 — CHILDREN &amp; YOUNG VISITORS</h2>
          <p>The website is a studio information site. The feedback form asks only for a message and does not require a name or email address. Visitors should not include sensitive personal information in feedback. We do not knowingly seek to collect personal information from children through this website. If you are a parent or guardian and believe a child has sent us personal information, contact us so we can review the matter and take appropriate steps where required.</p>
        </section>

        <section>
          <h2>13 — CHANGES TO THIS POLICY</h2>
          <p>As CROWNSHARD and this website evolve, our data practices may change. We will update this page when a change makes it necessary and revise the effective date above. The version published here is the version that applies to visits from its effective date. If we introduce or materially change features such as accounts, payments, newsletters, analytics or other interactive forms, this policy will be reviewed and updated to explain the relevant data handling.</p>
        </section>

        <section>
          <h2>14 — CONTACT &amp; PRIVACY REQUESTS</h2>
          <p>For questions, concerns, or requests relating to this policy, contact CROWNSHARD at <a href="mailto:brdevteam25@gmail.com">brdevteam25@gmail.com</a>. Please use the subject line “Privacy Request” so your message is easy to identify. We will review your request and respond within a reasonable period, subject to applicable law.</p>
        </section>

        <section>
          <h2>15 — COPYRIGHT &amp; INTELLECTUAL PROPERTY</h2>
          <p>Unless a credit, licence notice, or other statement says otherwise, original website materials created for and published by CROWNSHARD — such as written copy, page layouts, original graphics, artwork, images, videos, audio, and original software code — are owned by their respective authors or rights holders and are used by CROWNSHARD as owner or with permission. Where the relevant rights are held by CROWNSHARD, those materials are protected by applicable intellectual-property laws, including the Copyright Act, 1957 of India. Copyright generally protects original expression, not ideas, names, titles, or concepts by themselves.</p>
          <p>Unless we have given prior written permission or applicable law allows the use, you must not reproduce, republish, distribute, adapt, publicly display, sell, or commercially exploit materials protected by CROWNSHARD's or another rights holder's copyright. Nothing in this policy removes rights or exceptions available under applicable law, including permitted fair dealing. Accessing this website does not transfer ownership or grant a general licence to reuse its content.</p>
          <p>The CROWNSHARD name, logo, and other studio identifiers are brand assets. They must not be used in a way that suggests sponsorship, affiliation, or endorsement without prior written permission. This statement does not claim that any name or logo is registered as a trademark. Product names, company names, logos, and marks belonging to third parties remain the property of their respective owners.</p>
          <p>Some website elements may be supplied by third parties or used under open-source, stock, or other licences. Those materials remain subject to their applicable licence terms and are not claimed as exclusively owned by CROWNSHARD. Where a third-party licence grants broader rights than this section, that licence governs the relevant material.</p>
          <p>If you believe material on this website infringes a copyright or other intellectual-property right you own or are authorised to represent, email <a href="mailto:brdevteam25@gmail.com">brdevteam25@gmail.com</a> with the subject “Copyright Concern”. Include the exact page or asset URL, identify the work you believe is affected, explain the basis of your ownership or authority, provide your contact details, and describe the use you are concerned about. Please provide accurate information and any supporting details reasonably needed for us to review the report. We may contact you for clarification and will assess the report in light of applicable law.</p>
        </section>
      </div>

      <p class="privacy-disclaimer">This notice describes the website’s current setup. It is not a promise that third-party providers never process technical data, and it is not a substitute for legal advice. We will keep the page aligned with the website as its features change.</p>
      <a class="note-back" href="${base}/"><span>←</span> BACK TO CROWNSHARD</a>
    </section>

  </main>
` : `
  <main class="note-page">
    <header class="note-header">
      <a class="note-brand" href="${base}/" aria-label="CROWNSHARD home">
        <span class="note-mark">C</span>
        <span>CROWN<span>SHARD</span></span>
      </a>
    </header>
    <section class="note-content">
      <p class="note-kicker">A NEW CONVERSATION BEGINS</p>
      <h1>${title}</h1>
      <div class="note-rule"></div>
      <p class="note-message">Every meaningful connection starts somewhere.</p>
      <a class="note-back" href="${base}/"><span>←</span> BACK TO CROWNSHARD</a>
    </section>
  </main>
`;


const feedbackForm = document.querySelector('#feedback-form');
if (feedbackForm) {
  const messageField = document.querySelector('#feedback-message');
  const count = document.querySelector('#feedback-count');
  messageField.addEventListener('input', () => {
    count.textContent = `${messageField.value.length} / 8000`;
  });
  const status = document.querySelector('#feedback-status');
  const submitButton = feedbackForm.querySelector('button[type="submit"]');
  feedbackForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const message = messageField.value.trim();
    if (!message) {
      status.textContent = 'Please write your feedback before sending.';
      messageField.focus();
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'SENDING...';
    status.textContent = 'Sending your feedback securely...';

    try {
      const response = await fetch('https://formsubmit.co/ajax/brdevteam25@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: 'CROWNSHARD Website Feedback',
          _template: 'table',
          _honey: '',
          _url: window.location.href,
          message
        })
      });
      const result = await response.json();

      if (result.success === 'true' || result.success === true) {
        status.textContent = 'Thank you. Your feedback has been sent to CROWNSHARD.';
        messageField.value = '';
        count.textContent = '0 / 8000';
      } else {
        throw new Error(result.message || 'The feedback service could not accept your message.');
      }
    } catch (error) {
      status.textContent = 'We could not send your feedback right now. Please try again in a moment.';
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = 'SEND FEEDBACK <span>↗</span>';
    }
  });
}
