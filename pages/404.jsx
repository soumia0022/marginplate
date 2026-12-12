import PageHead from '../components/PageHead';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

export default function NotFound() {
  return (
    <>
      <PageHead
        variant="page"
        title="Page not found · MarginPlate"
        description="This page isn't on the menu. Try the free Dish Margin Checker or our guides."
        robots="noindex"
      />
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <header className="band top">
        <div className="wrap">
          <h1>This page isn't on the menu</h1>
          <p className="lede">Sorry, we couldn't find that page.</p>
        </div>
      </header>
      <main className="band" id="main">
        <div className="wrap ">
          <p>The page you asked for has moved, been renamed, or never existed. Everything on MarginPlate is still free and open:</p>
          <div className="cta">
            <h2>Check what your dishes really earn</h2>
            <p>Eight example café dishes are loaded, so you can see it work before typing anything.</p>
            <a href="/#checker">Open the Dish Margin Checker</a>
          </div>
          <ul className="cards">
            <li>
              <a href="/guides/">All guides</a>
              <p>Costing, pricing and margin guides for independent cafés and restaurants.</p>
            </li>
            <li>
              <a href="/food-cost-percentage/">Food cost percentage</a>
              <p>The one number to check on every dish, with a worked example.</p>
            </li>
            <li>
              <a href="/cafe-menu-pricing/">How to price a café menu</a>
              <p>Set prices from your costs and target margin, not by gut feel.</p>
            </li>
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
