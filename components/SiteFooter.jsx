// Footer on every page. Guide pages add a line saying their figures are examples, not advice.
const GUIDES = [
  ['/food-cost-percentage/', 'Food cost percentage'],
  ['/cost-per-plate/', 'How to cost a dish'],
  ['/gross-profit-per-dish/', 'Gross profit per dish'],
  ['/cafe-menu-pricing/', 'How to price a café menu'],
  ['/menu-profitability/', 'Which dishes make money'],
  ['/guides/', 'All guides'],
];

export default function SiteFooter({ guideNote = false }) {
  return (
    <footer className="sitefoot2">
      <div className="in">
        <div className="brandcol">
          <a className="logo" href="/"><img src="/assets/logo.svg" alt="" width="30" height="30" />MarginPlate</a>
          <p>
            A free dish margin checker for independent cafés and restaurants. Your menu stays in your browser.
            {guideNote && ' Figures in the guides are worked examples, not advice for your business.'}
          </p>
        </div>
        <nav aria-label="Guides">
          <h2>Guides</h2>
          <ul>{GUIDES.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </nav>
        <nav aria-label="Legal">
          <h2>MarginPlate</h2>
          <ul>
            <li><a href="/">Dish Margin Checker</a></li>
            <li><a href="/privacy/">Privacy policy</a></li>
            <li><a href="/terms/">Terms and conditions</a></li>
            <li><a href="/contact/">Contact us</a></li>
            <li><button type="button" className="lnk" data-privacy-settings="">Privacy choices</button></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
