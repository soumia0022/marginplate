import PageHead from '../components/PageHead';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  return (
    <>
      <PageHead
        variant="page"
        title="Contact MarginPlate"
        description="Get in touch with MarginPlate: questions, feedback on the Dish Margin Checker, or a data protection request."
        path="/contact/"
      />
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <header className="band top">
        <div className="wrap">
          <h1>Contact us</h1>
          <p className="lede">Questions, feedback on the checker, or a data protection request. We read every message and reply by email.</p>
        </div>
      </header>
      <main className="band" id="main">
        <div className="wrap">
          <ContactForm />
          <noscript>
            <p>The contact form needs JavaScript to check you're not a bot. Please turn it on and reload the page.</p>
          </noscript>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
