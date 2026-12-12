import PageHead from '../components/PageHead';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { useMotion } from '../lib/motion';
import {
  useChecker, CheckerControls, CheckerFigures, CheckerChart, CheckerFixes, CheckerButtons, CheckerTable, CheckerEditor, CheckerToast,
} from '../components/Checker';

export default function Home() {
  const ck = useChecker();
  useMotion();
  return (
    <>
      <PageHead
        variant="home"
        title="Free Dish Margin Checker for Cafés and Restaurants · MarginPlate"
        description="Free dish margin checker for cafés and restaurants. See what every dish costs to plate, its gross margin, and three fixes to hit your target. No sign-up."
        path="/"
        ogTitle="Free Dish Margin Checker for Cafés and Restaurants"
        ogDescription="See what every dish costs to plate, its gross margin, and three fixes to hit your target. Free, no sign-up."
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "MarginPlate Dish Margin Checker",
          "url": "https://marginplate.marginplate.workers.dev/",
          "applicationCategory": "BusinessApplication",
          "operatingSystem": "Any (web browser)",
          "inLanguage": "en-GB",
          "description": "Free dish margin checker for cafés and restaurants: cost per plate, gross margin and fixes to hit your target.",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "GBP"
          }
        }}
      />
      <a className="skip" href="#checker">Skip to the checker</a>
      <SiteHeader home />
      <section className="band hero" aria-labelledby="hero-h">
        <div className="wrap">
          <div>
            <p className="eyebrow"><i></i>Free for independent cafés and restaurants</p>
            <h1 id="hero-h">Find out which dishes <em>actually</em> make you money.</h1>
            <p className="lede">Enter your dishes and what you pay suppliers. In five minutes you'll see the cost of every plate, its real margin after VAT, and the three changes that would make the biggest difference.</p>
            <div className="ctas"><a className="btn pri" href="#checker">Check my menu</a><a className="btn sec" href="#how">See how it works</a></div>
            <ul className="ticks2">
              <li>No sign-up</li>
              <li>UK VAT built in</li>
              <li>Saved in your browser</li>
            </ul>
          </div>
          <div className="mock" aria-hidden="true">
            <div className="mh"><b>Margin by dish</b><span>Target 70%</span></div>
            <div className="mr">
              <span>Smoked salmon bagel</span>
              <div className="mt"><i className="s-loss" style={{ width: "0%" }}></i></div>
              <span className="mv t-loss">−2.8%</span>
            </div>
            <div className="mr">
              <span>Steak sandwich</span>
              <div className="mt"><i className="s-below" style={{ width: "53.8%" }}></i></div>
              <span className="mv t-below">53.8%</span>
            </div>
            <div className="mr">
              <span>Chicken Caesar salad</span>
              <div className="mt"><i className="s-near" style={{ width: "69.3%" }}></i></div>
              <span className="mv t-near">69.3%</span>
            </div>
            <div className="mr">
              <span>Avocado on sourdough</span>
              <div className="mt"><i className="s-ok" style={{ width: "73.7%" }}></i></div>
              <span className="mv t-ok">73.7%</span>
            </div>
            <div className="mr">
              <span>Flat white</span>
              <div className="mt"><i className="s-ok" style={{ width: "78.6%" }}></i></div>
              <span className="mv t-ok">78.6%</span>
            </div>
            <div className="fixc"><span className="num">1</span><span><b>Smoked salmon bagel</b> loses 13p on every one you sell. Price alone won't fix it.</span></div>
          </div>
        </div>
      </section>
      <section className="band how" id="how" aria-labelledby="how-h">
        <div className="wrap">
          <h2 id="how-h">The arithmetic you never get round to, done in five minutes</h2>
          <p className="sub2">Popular dishes are often the ones quietly eating your profit, and supplier prices creep up between invoices. MarginPlate does the sums for you.</p>
          <ol className="steps">
            <li>
              <h3>Add your dishes</h3>
              <p>Menu price, then each ingredient's pack size, pack price and how much goes on the plate. Eight example café dishes are already loaded.</p>
            </li>
            <li>
              <h3>See the real margin</h3>
              <p>Cost to plate, gross margin and profit per plate, worked out on the price after VAT and set against your own target.</p>
            </li>
            <li>
              <h3>Get three fixes</h3>
              <p>Plain-English changes, ranked by money: reprice this, trim that portion, or rethink a dish that loses money.</p>
            </li>
          </ol>
        </div>
      </section>
      <section id="checker" className="band top chk" aria-labelledby="chk-h">
        <div className="wrap">
          <div className="head">
            <div>
              <h2 className="big" id="chk-h">Dish Margin Checker</h2>
              <p className="lede">What every dish costs you to plate, what it really earns, and the three changes that would make the most difference. Free, no sign-up, saved in this browser.</p>
            </div>
            <CheckerControls ck={ck} />
          </div>
          <CheckerFigures ck={ck} />
        </div>
      </section>
      <main className="band" id="main">
        <div className="wrap">
          <div className="grid2">
            <section className="pnl" aria-labelledby="ch">
              <CheckerChart ck={ck} />
              <div className="axis" aria-hidden="true">
                <span></span>
                <div className="ticks"><span style={{ left: "0" }}>0%</span><span style={{ left: "25%" }}>25%</span><span style={{ left: "50%" }}>50%</span><span style={{ left: "75%" }}>75%</span><span style={{ left: "100%" }}>100%</span></div>
                <span></span>
              </div>
              <div className="legend"><span><i className="s-ok"></i>On target</span><span><i className="s-near"></i>Near miss (within 5 points)</span><span><i className="s-below"></i>Well below</span><span><i className="s-loss"></i>Loses money</span><span><i style={{ background: "var(--ink)", width: "2px" }}></i>Your target</span></div>
            </section>
            <section className="pnl" aria-labelledby="fx">
              <h2 id="fx">Three fixes, biggest first</h2>
              <p className="sub">Worked out from your numbers. Prices rounded up to the next 10p.</p>
              <CheckerFixes ck={ck} />
            </section>
          </div>
          <div className="tbar">
            <div>
              <h2 style={{ fontSize: "24px" }}>Your menu</h2>
              <p className="sub" style={{ margin: "4px 0 0" }}>Click a dish to edit its price and ingredients. Click a column heading to sort.</p>
            </div>
            <CheckerButtons ck={ck} />
          </div>
          <CheckerTable ck={ck} />
          <p className="note">Loaded with eight example café dishes using typical 2026 UK wholesale prices. Change anything; your version is kept in this browser only.</p>
        </div>
      </main>
      <SiteFooter />
      <CheckerEditor ck={ck} />
      <CheckerToast ck={ck} />
    </>
  );
}
