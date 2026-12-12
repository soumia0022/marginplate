import PageHead from '../components/PageHead';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { useMotion } from '../lib/motion';

export default function MenuProfitability() {
  useMotion();
  return (
    <>
      <PageHead
        variant="guide"
        title="Which Dishes Make Money? Menu Profitability for Small Restaurants · MarginPlate"
        description="A simple menu profitability check for independent cafés and restaurants: rank dishes by gross profit per plate and per week, spot loss-makers, and decide what to reprice, rework or cut."
        path="/menu-profitability/"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Which dishes actually make you money?",
            "description": "A simple menu profitability check for independent cafés and restaurants: rank dishes by gross profit per plate and per week, spot loss-makers, and decide what to reprice, rework or cut.",
            "url": "https://marginplate.marginplate.workers.dev/menu-profitability/",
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
                "name": "Which dishes actually make you money?",
                "item": "https://marginplate.marginplate.workers.dev/menu-profitability/"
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
          <h1>Which dishes actually make you money?</h1>
          <p className="lede">The busiest dish isn't always the one paying the bills, and the one with the best margin percentage isn't either. Here's how to rank your menu by what each dish really earns.</p>
        </div>
      </header>
      <main className="band" id="main">
        <div className="wrap">
          <p>Menu engineering is the grand name for a simple idea: look at each dish's profit and popularity together, then decide what to do with it. You don't need software or a consultant. You need two numbers per dish.</p>
          <h2>The two numbers</h2>
          <ol>
            <li><strong>Gross profit per plate, in pounds</strong>: selling price before VAT minus ingredient cost. See <a href="../gross-profit-per-dish/">how to calculate gross profit</a>.</li>
            <li><strong>How many you sell</strong> in a typical week. Your till report will tell you; if not, a rough count is fine.</li>
          </ol>
          <div className="formula">Weekly gross profit = gross profit per plate × plates sold per week</div>
          <h2>Why percentages can mislead</h2>
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th>Dish</th>
                  <th className="n">Menu price</th>
                  <th className="n">Cost</th>
                  <th className="n">GP %</th>
                  <th className="n">GP per plate</th>
                  <th className="n">Sold / week</th>
                  <th className="n">GP / week</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Fish finger sandwich</td>
                  <td className="n">£9.00</td>
                  <td className="n">£2.10</td>
                  <td className="n">72.0%</td>
                  <td className="n">£5.40</td>
                  <td className="n">60</td>
                  <td className="n">£324</td>
                </tr>
                <tr>
                  <td>Steak sandwich</td>
                  <td className="n">£14.00</td>
                  <td className="n">£5.20</td>
                  <td className="n">55.4%</td>
                  <td className="n">£6.47</td>
                  <td className="n">25</td>
                  <td className="n">£162</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>The steak sandwich has a worse percentage but earns more on every plate, so each one sold is good news. The fish finger sandwich has the better percentage <em>and</em> sells more, so it earns twice as much a week. Neither number alone tells you that.</p>
          <h2>Sort your menu into four groups</h2>
          <ul>
            <li><strong>Earns well, sells well.</strong> Protect these. Keep the recipe and portion consistent and give them the best spot on the menu.</li>
            <li><strong>Earns well, sells slowly.</strong> Promote them: better menu position, a better description, a staff recommendation.</li>
            <li><strong>Sells well, earns poorly.</strong> The dangerous ones, because they feel like a success. Small price rises or portion tweaks here have the biggest effect on your week.</li>
            <li><strong>Earns poorly, sells slowly.</strong> Rework them or take them off. Every one is costing you stock, prep time and menu space.</li>
          </ul>
          <h2>Watch for the outright loss-makers</h2>
          <p>Every so often a dish costs more to plate than it brings in once VAT is taken off, usually because a key ingredient has gone up and nobody re-costed it. These are worth finding first: each sale makes you poorer. Re-cost anything whose main ingredient has risen since you last priced it (<a href="../cost-per-plate/">here's how</a>).</p>
          <h2>Then act on three things, not twenty</h2>
          <p>It's tempting to fix the whole menu at once. Don't. Pick the three changes worth the most money a week, make them, and check again next month. The checker does exactly this: it ranks the fixes for you, biggest first.</p>
          <aside className="cta">
            <h2>Find your loss-makers in five minutes</h2>
            <p>The Dish Margin Checker flags dishes losing money or missing your target, and gives you three plain-English fixes, biggest first. Free, no sign-up.</p>
            <a href="../">Open the Dish Margin Checker</a>
          </aside>
        </div>
      </main>
      <SiteFooter guideNote />
    </>
  );
}
