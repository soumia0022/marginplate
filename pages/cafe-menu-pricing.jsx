import PageHead from '../components/PageHead';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { useMotion } from '../lib/motion';

export default function CafeMenuPricing() {
  useMotion();
  return (
    <>
      <PageHead
        variant="guide"
        title="How to Price a Café Menu (UK Pricing Formula) · MarginPlate"
        description="A simple pricing formula for UK cafés and small restaurants: set menu prices from cost per plate and a target gross margin, include VAT, and round sensibly. Worked examples."
        path="/cafe-menu-pricing/"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "How to price a café menu",
            "description": "A simple pricing formula for UK cafés and small restaurants: set menu prices from cost per plate and a target gross margin, include VAT, and round sensibly. Worked examples.",
            "url": "https://marginplate.marginplate.workers.dev/cafe-menu-pricing/",
            "inLanguage": "en-GB",
            "dateModified": "2026-12-12",
            "publisher": {
              "@type": "Organization",
              "name": "MarginPlate"
            }
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "MarginPlate",
                "item": "https://marginplate.marginplate.workers.dev/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Guides",
                "item": "https://marginplate.marginplate.workers.dev/guides/"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "How to price a café menu",
                "item": "https://marginplate.marginplate.workers.dev/cafe-menu-pricing/"
              }
            ]
          }
        ]}
      />
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <header className="band top">
        <div className="wrap">
          <p className="crumb"><a href="../guides/">Guides</a></p>
          <h1>How to price a café menu</h1>
          <p className="lede">Pricing by gut feel, or by what the café down the road charges, is how good food ends up losing money. Here's a simple, repeatable way to set prices from your costs, then sense-check them against the market.</p>
        </div>
      </header>
      <main className="band" id="main">
        <div className="wrap">
          <h2>Start from cost, not from competitors</h2>
          <p>What other cafés charge tells you what customers will accept. It tells you nothing about whether <em>your</em> version of the dish, with your suppliers and your portions, makes money. Work out the price your costs need first, then decide whether the market will bear it.</p>
          <h2>The pricing formula</h2>
          <div className="formula">Menu price = cost per plate ÷ (1 − target margin) × 1.2 (for VAT)</div>
          <p>For a dish that costs £2.40 to plate and a 70% target margin:</p>
          <div className="scroll">
            <table>
              <tbody>
                <tr>
                  <td>Cost per plate</td>
                  <td className="n">£2.40</td>
                </tr>
                <tr>
                  <td>÷ (1 − 0.70) = price before VAT</td>
                  <td className="n">£8.00</td>
                </tr>
                <tr>
                  <td>× 1.2 = menu price with VAT</td>
                  <td className="n">£9.60</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>A common shortcut is "multiply cost by three". That gives £7.20 here, which after VAT is only a 60% margin. Once VAT is in the menu price, you need <strong>four times cost</strong> on the menu to hit 70%.</p>
          <h2>Choosing your target margin</h2>
          <p>Most UK independents aim for 65–75% gross margin on food. Lower if you're coffee-led and food is a supporting act; higher if labour is heavy, or if you're cooking from scratch. If you're not sure, start at 70% and see how many dishes are under it. That list is where your money is going.</p>
          <h2>Round with intent</h2>
          <ul>
            <li><strong>Round up, not to the nearest.</strong> Rounding £9.43 down to £9.40 gives away 3p on every plate for no reason. The checker rounds suggested prices up to the next 10p.</li>
            <li><strong>Use a consistent style.</strong> A menu of £9.50, £10.00 and £8.50 reads calmer than £9.45, £9.95 and £8.65.</li>
            <li><strong>Drop the £ sign</strong> on the menu if it suits your style. Many places find it makes prices feel less like a bill.</li>
          </ul>
          <h2>When the right price feels too high</h2>
          <p>Sometimes the maths says £12.40 and you know your customers won't pay it. You have three options, in this order:</p>
          <ol>
            <li><strong>Re-engineer the plate.</strong> Find the one or two ingredients driving the cost (it's usually the protein) and adjust the portion or the spec. See <a href="../cost-per-plate/">costing a dish</a>.</li>
            <li><strong>Raise it partway</strong> and accept a slightly lower margin on this dish, balanced by others.</li>
            <li><strong>Take it off.</strong> If it can't earn its place at any price your customers will pay, it is subsidised by everything else.</li>
          </ol>
          <h2>Review prices regularly</h2>
          <p>Supplier costs creep up quietly; menu prices tend not to move until someone panics. A small, regular review, every quarter or whenever you reprint the menu, is easier on customers than one big jump. Before each review, re-cost your top sellers against current invoices.</p>
          <aside className="cta">
            <h2>See the right price for every dish</h2>
            <p>Enter your dishes and the checker works out the price each one needs to hit your target margin, rounded up to the next 10p. Free, no sign-up, saved in your browser.</p>
            <a href="../">Open the Dish Margin Checker</a>
          </aside>
        </div>
      </main>
      <SiteFooter guideNote />
    </>
  );
}
