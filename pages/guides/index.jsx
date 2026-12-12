import PageHead from '../../components/PageHead';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import { useMotion } from '../../lib/motion';

export default function Guides() {
  useMotion();
  return (
    <>
      <PageHead
        variant="guide"
        title="Menu Costing and Pricing Guides for Cafés · MarginPlate"
        description="Free guides for UK café and restaurant owners: food cost percentage, recipe costing, gross profit per dish, menu pricing and menu profitability."
        path="/guides/"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "headline": "Menu costing and pricing guides",
            "description": "Free guides for UK café and restaurant owners: food cost percentage, recipe costing, gross profit per dish, menu pricing and menu profitability.",
            "url": "https://marginplate.marginplate.workers.dev/guides/",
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
                "name": "Menu costing and pricing guides",
                "item": "https://marginplate.marginplate.workers.dev/guides/"
              }
            ]
          }
        ]}
      />
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <header className="band top">
        <div className="wrap">
          <h1>Menu costing and pricing guides</h1>
          <p className="lede">How to cost a dish, work out food cost and gross profit, price your menu and find the dishes losing you money.</p>
        </div>
      </header>
      <main className="band" id="main">
        <div className="wrap">
          <p>Short, practical guides to the arithmetic behind a profitable menu, written for owners of independent cafés, bistros and small restaurants in the UK. Every example uses real-world 2026 UK prices and handles VAT properly.</p>
          <ul className="cards">
            <li>
              <a href="../food-cost-percentage/">How to calculate food cost percentage</a>
              <p>Food cost percentage formula for UK cafés and restaurants, with worked examples, typical targets (25–35%) and the VAT mistake to avoid. Free calculator, no sign-up.</p>
            </li>
            <li>
              <a href="../cost-per-plate/">How to cost a dish, down to the penny</a>
              <p>Step-by-step recipe costing for cafés and restaurants: work out cost per plate from pack size, pack price and portion, allow for yield and waste, with a worked UK example.</p>
            </li>
            <li>
              <a href="../gross-profit-per-dish/">How to calculate gross profit on a dish</a>
              <p>Calculate gross profit and GP % for each dish on your menu, with UK VAT handled correctly. Worked example, plus how to fix a dish that's below your GP target.</p>
            </li>
            <li>
              <a href="../cafe-menu-pricing/">How to price a café menu</a>
              <p>A simple pricing formula for UK cafés and small restaurants: set menu prices from cost per plate and a target gross margin, include VAT, and round sensibly. Worked examples.</p>
            </li>
            <li>
              <a href="../menu-profitability/">Which dishes actually make you money?</a>
              <p>A simple menu profitability check for independent cafés and restaurants: rank dishes by gross profit per plate and per week, spot loss-makers, and decide what to reprice, rework or cut.</p>
            </li>
          </ul>
          <aside className="cta">
            <h2>Do this for your whole menu in five minutes</h2>
            <p>The free Dish Margin Checker works out cost per plate, gross margin and food cost for every dish, flags the ones losing you money, and tells you exactly what to change. No sign-up.</p>
            <a href="../">Open the Dish Margin Checker</a>
          </aside>
        </div>
      </main>
      <SiteFooter guideNote />
    </>
  );
}
