import PageHead from '../components/PageHead';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { useMotion } from '../lib/motion';

export default function FoodCostPercentage() {
  useMotion();
  return (
    <>
      <PageHead
        variant="guide"
        title="Food Cost Percentage: Formula, UK Targets and Calculator · MarginPlate"
        description="Food cost percentage formula for UK cafés and restaurants, with worked examples, typical targets (25–35%) and the VAT mistake to avoid. Free calculator, no sign-up."
        path="/food-cost-percentage/"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "How to calculate food cost percentage",
            "description": "Food cost percentage formula for UK cafés and restaurants, with worked examples, typical targets (25–35%) and the VAT mistake to avoid. Free calculator, no sign-up.",
            "url": "https://marginplate.marginplate.workers.dev/food-cost-percentage/",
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
                "name": "How to calculate food cost percentage",
                "item": "https://marginplate.marginplate.workers.dev/food-cost-percentage/"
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
          <h1>How to calculate food cost percentage</h1>
          <p className="lede">The one number that tells you whether a dish, or a whole month, is earning its keep. Here is the formula, what a good figure looks like in a UK café, and the VAT mistake that makes most owners think they are doing better than they are.</p>
        </div>
      </header>
      <main className="band" id="main">
        <div className="wrap">
          <p>Food cost percentage is the share of a dish's selling price that goes on ingredients. If a dish sells for £10 and the ingredients cost £3, your food cost is 30%. The other 70% is your <a href="../gross-profit-per-dish/">gross profit</a>, which has to pay for staff, rent, energy and, eventually, you.</p>
          <h2>The formula for one dish</h2>
          <div className="formula">Food cost % = ingredient cost ÷ selling price before VAT × 100</div>
          <p>Two things trip people up. First, use what the dish costs to <em>plate</em>: every ingredient, at the amount you actually use, including the garnish and the sauce. (Our guide on <a href="../cost-per-plate/">costing a dish</a> covers this step.) Second, use the price <strong>after VAT has come off</strong>. The 20% VAT on a menu price is HMRC's money, not yours.</p>
          <h3>Worked example: chicken Caesar salad</h3>
          <p>The salad costs £1.99 to plate and sells for £9.50 on the menu, VAT included.</p>
          <div className="scroll">
            <table>
              <tbody>
                <tr>
                  <td>Menu price (inc. VAT)</td>
                  <td className="n">£9.50</td>
                </tr>
                <tr>
                  <td>Price before VAT (£9.50 ÷ 1.2)</td>
                  <td className="n">£7.92</td>
                </tr>
                <tr>
                  <td>Ingredient cost</td>
                  <td className="n">£1.99</td>
                </tr>
                <tr>
                  <td>Food cost % (£1.99 ÷ £7.92)</td>
                  <td className="n">25.1%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="warn">The common mistake: £1.99 ÷ £9.50 = 20.9%.</p>
          <p>Dividing by the VAT-inclusive price makes every dish look about four points better than it is. Across a menu, that is the difference between thinking you are comfortably on target and quietly missing it.</p>
          <h2>The formula for a week or a month</h2>
          <p>To check the kitchen as a whole, work from stock and sales over a period:</p>
          <div className="formula">Food cost % = (opening stock + purchases − closing stock) ÷ food sales before VAT × 100</div>
          <div className="scroll">
            <table>
              <tbody>
                <tr>
                  <td>Opening stock</td>
                  <td className="n">£3,200</td>
                </tr>
                <tr>
                  <td>+ Food purchases in the month</td>
                  <td className="n">£11,400</td>
                </tr>
                <tr>
                  <td>− Closing stock</td>
                  <td className="n">£2,900</td>
                </tr>
                <tr>
                  <td>= Food actually used</td>
                  <td className="n">£11,700</td>
                </tr>
                <tr>
                  <td>Food sales before VAT</td>
                  <td className="n">£38,000</td>
                </tr>
                <tr>
                  <td>Actual food cost %</td>
                  <td className="n">30.8%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>If your dishes are costed at 27% on paper but the month comes out at 31%, the gap is waste, over-portioning, staff food, theft or supplier prices that have crept up since you last costed. The dish-by-dish figure tells you what <em>should</em> happen; the period figure tells you what <em>did</em>.</p>
          <h2>What is a good food cost percentage in the UK?</h2>
          <p>Most independent cafés and restaurants aim for a food cost of roughly <strong>25–35%</strong>, which is a gross profit of 65–75%. Where you sit depends on your model:</p>
          <ul>
            <li><strong>Coffee-led cafés</strong> often run lower overall because drinks carry big margins, so food can sit nearer 30–35%.</li>
            <li><strong>Bistros and restaurants</strong> with higher labour costs usually need food nearer 28–30%.</li>
            <li><strong>Premium proteins</strong> (steak, fish) usually run higher as a percentage, but can still earn more cash per plate. See <a href="../menu-profitability/">which dishes actually make money</a>.</li>
          </ul>
          <p>Pick one target for the menu and judge every dish against it. The checker defaults to a 70% gross margin (30% food cost) and lets you move it.</p>
          <h2>A note on VAT</h2>
          <p>Most eat-in food and all hot food is standard-rated at 20%, so the checker assumes your menu prices include 20% VAT. Some cold takeaway food is zero-rated; if that applies to you, untick the VAT box in the checker. HMRC's VAT Notice 709/1 (catering and takeaway food) has the detail, and your accountant can confirm what applies to you.</p>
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
