import PageHead from '../components/PageHead';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

export default function Privacy() {
  return (
    <>
      <PageHead
        variant="page"
        title="Privacy Policy · MarginPlate"
        description="How MarginPlate handles your data: your menu stays in your browser, no cookies, and visit counts only with your consent."
        path="/privacy/"
      />
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <header className="band top">
        <div className="wrap">
          <h1>Privacy policy</h1>
          <p className="lede">Short and plain: we collect almost nothing, and your menu never leaves your browser.</p>
        </div>
      </header>
      <main className="band" id="main">
        <div className="wrap legal">
          <p className="meta">Last updated: 12 December 2026</p>
          <h2>Who we are</h2>
          <p>MarginPlate is run by Soumia Bekhli, a sole trader based in the United Kingdom. Soumia is the data controller for the small amount of personal data described below. To contact us, use our <a href="/contact/">contact form</a>.</p>
          <h2>The short version</h2>
          <ul>
            <li>There are no accounts or payments. We only ask for your name and email if you choose to send us a message.</li>
            <li>The dishes and prices you type into the Dish Margin Checker stay in your own browser. They are never sent to us.</li>
            <li>We set no cookies. If you say yes, we count page visits with Cloudflare Web Analytics, which also sets no cookies and doesn't identify you.</li>
          </ul>
          <h2>What we collect and why</h2>
          <h3>Your menu in the Dish Margin Checker</h3>
          <p>Your dishes, ingredients, prices and target margin are saved in your browser's local storage under the name <code>marginplate-checker-v1</code>, so a refresh doesn't lose your work. This information stays on your device. We can't see it and it never reaches our servers. You can delete it at any time with "Start again with examples", or by clearing this site's data in your browser settings.</p>
          <h3>Your privacy choice</h3>
          <p>When you answer the privacy banner, we save your answer in local storage as <code>marginplate-privacy-choice</code> so we don't ask again on every page. It contains only "yes" or "no". You can change your answer at any time with the "Privacy choices" link at the bottom of every page.</p>
          <h3>Visit counts (only if you agree)</h3>
          <p>If you choose "OK, count my visit", we load Cloudflare Web Analytics. It records the page you viewed, the site that referred you, your browser and device type, your country, and how fast the page loaded. It does not use cookies, local storage or fingerprinting, and it doesn't give us your IP address or anything that identifies you. We see only totals, such as how many people visited the guides this week. Our lawful basis is your consent, which you can withdraw at any time using "Privacy choices".</p>
          <h3>Hosting and security logs</h3>
          <p>The website is hosted by Cloudflare, Inc. Like any web host, Cloudflare processes your IP address and basic request details to deliver pages to you and to protect the site from abuse and attacks. Our lawful basis is our legitimate interest in running a secure website. Cloudflare acts as our processor and keeps this data only for a short time. See <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare's privacy policy</a>.</p>
          <h3>If you contact us</h3>
          <p>If you use the <a href="/contact/">contact form</a>, we receive your name, email address, the café or restaurant name if you give it, and your message. We use them only to reply to you, and keep them for up to 12 months unless the conversation is still going on. Our lawful basis is our legitimate interest in answering people who get in touch.</p>
          <p>The form is delivered to our inbox by Resend, Inc., an email delivery service that acts as our processor and is based in the United States. To keep out spam, the contact page also loads Cloudflare Turnstile, which checks signals from your browser to tell people from bots. It isn't used for advertising, and it only loads on the contact page.</p>
          <h2>Cookies</h2>
          <p>MarginPlate sets no cookies of its own, and our fonts are hosted on our own site rather than loaded from Google or another third party. The only items we store on your device are the two local storage entries described above. Both are strictly needed for the features you use, so they don't require consent under the Privacy and Electronic Communications Regulations (PECR). We still ask before we count your visit. On the contact page only, Cloudflare Turnstile may store small items needed for its spam check.</p>
          <h2>Where your data goes</h2>
          <p>Cloudflare and Resend may process the data described above in the United States and other countries. Where that happens, the transfer is protected by the UK Extension to the EU-US Data Privacy Framework or by the UK International Data Transfer Addendum to standard contractual clauses. We don't sell or share personal data with anyone else.</p>
          <h2>Your rights</h2>
          <p>Under UK data protection law (the UK GDPR and the Data Protection Act 2018) you have the right to ask for a copy of your personal data, to have it corrected or deleted, to restrict or object to how we use it, to have it transferred, and to withdraw consent at any time. Because we hold so little, most requests can be answered quickly. To make a request, use our <a href="/contact/">contact form</a>. We'll reply within one month.</p>
          <p>If you're unhappy with how we handle your data, you can complain to the Information Commissioner's Office at <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk</a> or on 0303 123 1113. We'd appreciate the chance to put things right first.</p>
          <h2>Children</h2>
          <p>MarginPlate is a tool for businesses and isn't aimed at children under 13.</p>
          <h2>Changes to this policy</h2>
          <p>If we add accounts, payments or mailing lists in future, we'll update this policy before those features go live and change the date at the top.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
