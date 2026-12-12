import PageHead from '../components/PageHead';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { useMotion } from '../lib/motion';

export default function CostPerPlate() {
  useMotion();
  return (
    <>
      <PageHead
        variant="guide"
        title="How to Cost a Dish: Cost Per Plate Step by Step · MarginPlate"
        description="Step-by-step recipe costing for cafés and restaurants: work out cost per plate from pack size, pack price and portion, allow for yield and waste, with a worked UK example."
        path="/cost-per-plate/"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "How to cost a dish, down to the penny",
            "description": "Step-by-step recipe costing for cafés and restaurants: work out cost per plate from pack size, pack price and portion, allow for yield and waste, with a worked UK example.",
            "url": "https://marginplate.marginplate.workers.dev/cost-per-plate/",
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
                "name": "How to cost a dish, down to the penny",
                "item": "https://marginplate.marginplate.workers.dev/cost-per-plate/"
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
          <h1>How to cost a dish, down to the penny</h1>
          <p className="lede">Recipe costing sounds like a chef-school chore, but it is three numbers per ingredient. Here is the method, a full worked example, and the yield trap that makes fish and meat dishes look cheaper than they are.</p>
        </div>
      </header>
      <main className="band" id="main">
        <div className="wrap">
          <p>Every margin calculation starts with one figure: what it costs you, in ingredients, to put this dish in front of a customer. Get this right and <a href="../food-cost-percentage/">food cost percentage</a>, <a href="../gross-profit-per-dish/">gross profit</a> and <a href="../cafe-menu-pricing/">pricing</a> all follow.</p>
          <h2>The three numbers you need for each ingredient</h2>
          <ol>
            <li><strong>Pack size</strong>: how much you buy at once, in grams, millilitres or units (a 2.5kg bag of chicken breast, a 2.27 litre tub of mayonnaise, a tray of 30 eggs).</li>
            <li><strong>Pack price</strong>: what you pay for that pack, before VAT if you are VAT-registered and reclaim it. Take it from your latest invoice, not from memory.</li>
            <li><strong>Quantity used</strong>: how much goes on one plate. Weigh it once, properly, rather than guessing.</li>
          </ol>
          <div className="formula">Ingredient cost = pack price ÷ pack size × quantity used</div>
          <p>Add every ingredient together and you have the cost per plate.</p>
          <h2>Worked example: chicken Caesar salad</h2>
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th>Ingredient</th>
                  <th className="n">Pack</th>
                  <th className="n">Pack price</th>
                  <th className="n">Used</th>
                  <th className="n">Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Chicken breast</td>
                  <td className="n">2.5kg</td>
                  <td className="n">£18.50</td>
                  <td className="n">140g</td>
                  <td className="n">£1.04</td>
                </tr>
                <tr>
                  <td>Romaine lettuce</td>
                  <td className="n">6 heads</td>
                  <td className="n">£4.20</td>
                  <td className="n">½ head</td>
                  <td className="n">£0.35</td>
                </tr>
                <tr>
                  <td>Parmesan</td>
                  <td className="n">1kg</td>
                  <td className="n">£16.00</td>
                  <td className="n">15g</td>
                  <td className="n">£0.24</td>
                </tr>
                <tr>
                  <td>Sourdough (croutons)</td>
                  <td className="n">800g</td>
                  <td className="n">£3.20</td>
                  <td className="n">40g</td>
                  <td className="n">£0.16</td>
                </tr>
                <tr>
                  <td>Caesar dressing</td>
                  <td className="n">2.27L</td>
                  <td className="n">£11.35</td>
                  <td className="n">40ml</td>
                  <td className="n">£0.20</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td>Cost per plate</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td className="n">£1.99</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p>Notice where the money is. The chicken is more than half the plate. That is normal: in most dishes one or two ingredients drive the cost, and those are where a portion change or a supplier conversation pays off.</p>
          <h2>Don't forget yield</h2>
          <p>Pack weight is not the same as usable weight. Trim, bones, skin, peel and cooking loss all mean you plate less than you bought.</p>
          <h3>Example: a side of salmon</h3>
          <p>A 1.4kg side costs £22.40, or £16 a kilo. After skinning and trimming you get about 80% usable fish, so the real cost is <strong>£20 a kilo</strong>. A 120g portion costs £2.40, not the £1.92 a naive calculation gives you: a 25% understatement on your most expensive ingredient.</p>
          <div className="formula">Usable pack size = pack size × yield (1.4kg × 80% = 1.12kg)</div>
          <p>The simplest fix is to enter the usable weight as the pack size. Weigh what is left after prep once, and use that figure from then on.</p>
          <h2>The bits people leave out</h2>
          <ul>
            <li><strong>Garnish, oil and seasoning.</strong> A few pence each, but they add up across hundreds of plates. If you can't be bothered to cost them individually, add a flat 10–20p "sundries" line.</li>
            <li><strong>Sides and sauces.</strong> If the burger comes with fries and slaw, they belong in the burger's cost.</li>
            <li><strong>Bread and butter, free refills, the biscuit with the coffee.</strong> Anything you give away has to be paid for by something you sell.</li>
          </ul>
          <h2>How often to re-cost</h2>
          <p>Supplier prices rarely jump; they creep. Re-check your top ten dishes against your latest invoices every quarter, and any dish whose main ingredient has gone up. A 60p rise on a 2.5kg bag of chicken looks like nothing on an invoice, but it is around 3p on every salad, every day.</p>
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
