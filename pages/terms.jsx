import PageHead from '../components/PageHead';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

export default function Terms() {
  return (
    <>
      <PageHead
        variant="page"
        title="Terms and Conditions · MarginPlate"
        description="The terms for using MarginPlate and its free Dish Margin Checker: what the service is, what it isn't, and our responsibilities."
        path="/terms/"
      />
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <header className="band top">
        <div className="wrap">
          <h1>Terms and conditions</h1>
          <p className="lede">The rules for using MarginPlate, in plain English.</p>
        </div>
      </header>
      <main className="band" id="main">
        <div className="wrap legal">
          <p className="meta">Last updated: 12 December 2026</p>
          <h2>About these terms</h2>
          <p>These terms apply when you use the MarginPlate website, including the free Dish Margin Checker and the guides (together, "the service"). The service is provided by Soumia Bekhli, a sole trader based in England ("we", "us"). To contact us, use our <a href="/contact/">contact form</a>. By using the service you agree to these terms. If you don't agree, please don't use it.</p>
          <h2>Who the service is for</h2>
          <p>MarginPlate is designed for people running or managing a food business. If you use it on behalf of a business, you confirm that you are allowed to accept these terms for that business.</p>
          <h2>The service is free and provided as it is</h2>
          <p>The Dish Margin Checker is free and needs no account. We work hard to make the calculations correct and clear, but we provide the service "as is" and can't promise it will always be available, error-free or suitable for your particular needs. We may change, pause or stop any part of it at any time.</p>
          <h2>It's a calculator, not professional advice</h2>
          <p>The checker works only from the numbers you enter. Its results, including costs, margins and the suggested fixes, are estimates to help you think about your menu. They are not accounting, tax, financial or legal advice. For example, the checker assumes the standard 20% VAT rate when you tell it your prices include VAT, and some food and drink is zero-rated or treated differently. Check important decisions, such as price changes, with your own figures and, where needed, an accountant. The guides are general information with worked examples, not advice for your business.</p>
          <h2>Your information</h2>
          <p>Anything you type into the checker is saved only in your browser. We don't receive it, so we can't recover it if your browser data is cleared, and you're responsible for keeping your own records. Our <a href="/privacy/">privacy policy</a> explains what little data we do process.</p>
          <h2>Using the service fairly</h2>
          <p>Please don't misuse the service: for example, by trying to break or overload the website, by introducing malicious code, or by copying the site or the guides in bulk to republish them as your own. You're welcome to link to any page and to quote short passages with a link back.</p>
          <h2>Our content</h2>
          <p>The MarginPlate name, logo, website design, software and guides belong to us or our licensors. The fonts are licensed under the SIL Open Font License. Using the service doesn't give you ownership of any of it.</p>
          <h2>Links to other websites</h2>
          <p>We may link to other websites, such as the Information Commissioner's Office or Cloudflare. We aren't responsible for their content or how they handle your data.</p>
          <h2>Our responsibility to you</h2>
          <p>Nothing in these terms limits or excludes our liability for death or personal injury caused by our negligence, for fraud or fraudulent misrepresentation, or for anything else that can't be limited or excluded under the law of England and Wales.</p>
          <p>Because the service is free and intended for business use, and subject to the paragraph above, we won't be liable for any loss of profit, revenue, business, goodwill or data, or for any indirect or consequential loss, arising from your use of the service or reliance on its results. Our total liability to you for anything else connected with the service is limited to £100.</p>
          <p>If you use the service as a consumer rather than for a business, you have legal rights that these terms don't affect.</p>
          <h2>Changes to these terms</h2>
          <p>We may update these terms, for example when we add accounts or paid plans. We'll change the date at the top when we do. If you keep using the service after a change, the new terms apply.</p>
          <h2>Law and disputes</h2>
          <p>These terms are governed by the law of England and Wales, and the courts of England and Wales have jurisdiction. If you live in Scotland or Northern Ireland, you can also bring proceedings in your local courts.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
