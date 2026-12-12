import PageHead from '../components/PageHead';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { useMotion } from '../lib/motion';

export default function GrossProfitPerDish() {
  useMotion();
  return (
    <>
      <PageHead
        variant="guide"
        title="How to Calculate Gross Profit on Food (GP %) · MarginPlate"
        description="Calculate gross profit and GP % for each dish on your menu, with UK VAT handled correctly. Worked example, plus how to fix a dish that's below your GP target."
        path="/gross-profit-per-dish/"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "How to calculate gross profit on a dish",
            "description": "Calculate gross profit and GP % for each dish on your menu, with UK VAT handled correctly. Worked example, plus how to fix a dish that's below your GP target.",
            "url": "https://marginplate.marginplate.workers.dev/gross-profit-per-dish/",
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
                "name": "How to calculate gross profit on a dish",
                "item": "https://marginplate.marginplate.workers.dev/gross-profit-per-dish/"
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
          <h1>How to calculate gross profit on a dish</h1>
          <p className="lede">Gross profit, or GP, is what a dish leaves you after its ingredients. Here is how to work it out in pounds and as a percentage, and how to fix a dish that's falling short.</p>
        </div>
      </header>
      <main className="band" id="main">
        <div className="wrap">
          <p>In hospitality, gross profit (GP) means sales minus the cost of the food that went into them. It's the money left to cover wages, rent, energy and everything else. A dish can be your bestseller and still have a GP too thin to pay its share.</p>
          <h2>The formulas</h2>
          <div className="formula">Gross profit (£) = selling price before VAT − ingredient cost</div>
          <div className="formula">Gross profit (%) = gross profit ÷ selling price before VAT × 100</div>
          <p>GP % and <a href="../food-cost-percentage/">food cost %</a> are two sides of the same coin: they always add up to 100. A 70% GP is a 30% food cost.</p>
          <h2>Worked example: smashed avocado on toast</h2>
          <p>It costs £2.60 to plate (see <a href="../cost-per-plate/">how to cost a dish</a>) and sells for £8.50 including VAT. The target is 70% GP.</p>
          <div className="scroll">
            <table>
              <tbody>
                <tr>
                  <td>Menu price (inc. VAT)</td>
                  <td className="n">£8.50</td>
                </tr>
                <tr>
                  <td>Price before VAT (£8.50 ÷ 1.2)</td>
                  <td className="n">£7.08</td>
                </tr>
                <tr>
                  <td>Ingredient cost</td>
                  <td className="n">£2.60</td>
                </tr>
                <tr>
                  <td>Gross profit</td>
                  <td className="n">£4.48</td>
                </tr>
                <tr>
                  <td>GP %</td>
                  <td className="n">63.3%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>At 63.3% the dish is nearly seven points under target. It probably looks fine on the menu and sells well, which is exactly why nobody has looked at it.</p>
          <h2>Three ways to fix a dish below target</h2>
          <h3>1. Raise the price</h3>
          <p>The price that hits your target is:</p>
          <div className="formula">Target price before VAT = ingredient cost ÷ (1 − target GP)</div>
          <p>£2.60 ÷ 0.30 = £8.67 before VAT, or <strong>£10.40</strong> on the menu. A £1.90 jump is a lot for one dish, so you might combine a smaller rise with one of the other fixes. More on this in <a href="../cafe-menu-pricing/">how to price a café menu</a>.</p>
          <h3>2. Cut the plate cost</h3>
          <p>At £8.50, the most the dish can cost to hit 70% is £7.08 × 0.30 = <strong>£2.12</strong>. That means finding about 48p: a slightly smaller portion of the most expensive ingredient, a cheaper bread, or a better price from your supplier.</p>
          <h3>3. Accept it, knowingly</h3>
          <p>Some dishes earn their place by bringing people in, or because they sell with a high-margin coffee. That's a fine decision, as long as it's a decision, and the rest of the menu makes up the difference.</p>
          <h2>Look at pounds as well as percentages</h2>
          <p>A high GP % on a cheap dish can still earn you less cash per plate than a lower GP % on an expensive one. When deciding which dishes to push, look at gross profit in pounds and how many you sell. Our guide to <a href="../menu-profitability/">which dishes make money</a> walks through this.</p>
          <aside className="cta">
            <h2>Check the GP on every dish at once</h2>
            <p>The free Dish Margin Checker works out cost per plate, gross margin and food cost for every dish, flags the ones losing you money, and tells you exactly what to change. No sign-up.</p>
            <a href="../">Open the Dish Margin Checker</a>
          </aside>
        </div>
      </main>
      <SiteFooter guideNote />
    </>
  );
}
