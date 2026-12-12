/* MarginPlate Dish Margin Checker: the maths and the words, with no React in it.
   Maths rules: prices include 20% VAT by default, margin on the net price, near miss within 5 points,
   prices round up to the next 10p. Ported unchanged from the original assets/checker.js;
   functions that read the menu settings take them as `S` ({ target, vat }). */

export const KEY = 'marginplate-checker-v1';

export const ing = (name, packSize, unit, packPrice, qty) => ({ name, packSize, unit, packPrice, qty });
export const SAMPLE = () => [
  { name: 'Chicken Caesar salad', price: 10.50, ingredients: [ing('Chicken breast', 2000, 'g', 16.80, 150), ing('Romaine lettuce', 3, 'each', 1.95, 1), ing('Parmesan', 1000, 'g', 22.00, 20), ing('Bread for croutons', 800, 'g', 1.60, 40), ing('Caesar dressing', 1000, 'ml', 6.50, 40)] },
  { name: 'Full English breakfast', price: 11.95, ingredients: [ing('Free-range eggs', 30, 'each', 7.20, 2), ing('Pork sausages', 20, 'each', 9.80, 2), ing('Back bacon rashers', 40, 'each', 13.50, 2), ing('Baked beans', 2620, 'g', 3.40, 120), ing('Mushrooms', 2500, 'g', 6.75, 60), ing('Tomatoes', 60, 'each', 9.00, 1), ing('Black pudding slices', 20, 'each', 6.00, 1), ing('Toast slices', 20, 'each', 1.75, 2), ing('Butter', 2000, 'g', 14.00, 10)] },
  { name: 'Smoked salmon bagel', price: 5.50, ingredients: [ing('Smoked salmon', 1000, 'g', 38.00, 100), ing('Bagels', 6, 'each', 3.00, 1), ing('Cream cheese', 1650, 'g', 9.90, 40), ing('Capers and lemon', 1, 'each', 0.10, 1), ing('Rocket', 500, 'g', 3.50, 10)] },
  { name: 'Avocado on sourdough', price: 9.50, ingredients: [ing('Avocados', 22, 'each', 18.50, 1), ing('Sourdough slices', 18, 'each', 4.20, 2), ing('Free-range eggs', 30, 'each', 7.20, 2), ing('Feta', 900, 'g', 8.50, 30), ing('Chilli flakes', 500, 'g', 6.00, 1)] },
  { name: 'Soup of the day with bread', price: 6.50, ingredients: [ing('Seasonal veg', 10000, 'g', 12.00, 250), ing('Stock powder', 1000, 'g', 9.00, 10), ing('Double cream', 1000, 'ml', 3.80, 20), ing('Bread rolls', 12, 'each', 3.60, 1), ing('Butter', 2000, 'g', 14.00, 10)] },
  { name: 'Steak sandwich', price: 12.50, ingredients: [ing('Sirloin steak', 1000, 'g', 26.00, 150), ing('Ciabatta', 10, 'each', 5.50, 1), ing('Onions', 10000, 'g', 9.00, 80), ing('Rocket', 500, 'g', 3.50, 15), ing('Horseradish mayo', 1000, 'ml', 7.50, 25)] },
  { name: 'Flat white', price: 3.40, ingredients: [ing('Espresso beans', 1000, 'g', 22.00, 18), ing('Whole milk', 2272, 'ml', 1.85, 180), ing('Takeaway cup and lid', 1000, 'each', 65.00, 1)] },
  { name: 'Carrot cake slice', price: 4.20, ingredients: [ing('Bought-in carrot cake', 16, 'each', 21.50, 1)] },
];

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const GBP = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
export const money = (n) => (n < 0 ? '−' : '') + GBP.format(Math.abs(n));
export const pence = (n) => (Math.abs(n) < 1 ? Math.round(Math.abs(n) * 100) + 'p' : money(Math.abs(n)));
export const pct = (n) => (n < 0 ? '−' : '') + Math.abs(n * 100).toFixed(1) + '%';
export const num = (v) => { const n = parseFloat(v); return isFinite(n) ? n : 0; };
export const STAT = { ok: 'On target', near: 'Near miss', below: 'Well below', loss: 'Loses money', none: 'No price yet' };
export const RANK = { loss: 0, below: 1, near: 2, ok: 3, none: 4 };

export const unitCost = (i) => (i.packSize > 0 ? i.packPrice / i.packSize : 0);
export const lineCost = (i) => unitCost(i) * i.qty;

export function calc(d, S) {
  const t = S.target / 100, vf = S.vat ? 1.2 : 1;
  const cost = d.ingredients.reduce((s, i) => s + lineCost(i), 0);
  const net = d.price / vf, profit = net - cost, margin = net > 0 ? profit / net : 0;
  let st = 'none';
  if (net > 0) st = margin < 0 ? 'loss' : margin >= t - 1e-9 ? 'ok' : t - margin <= 0.05 + 1e-9 ? 'near' : 'below';
  const needMenu = Math.ceil((cost / (1 - t)) * vf * 10 - 1e-6) / 10;
  const gap = Math.max(0, cost - net * (1 - t));
  return { cost, net, profit, margin, st, needMenu, gap };
}
export const fmtQ = (q, u) => (u === 'each' ? String(+q.toFixed(1)) : Math.round(q) + u);

function portionFix(d, c) {
  const main = [...d.ingredients].sort((a, b) => lineCost(b) - lineCost(a))[0];
  if (!main || c.gap <= 0) return null;
  const u = unitCost(main); if (u <= 0) return null;
  let cut = c.gap / u;
  cut = main.unit === 'each' ? Math.ceil(cut * 2 - 1e-6) / 2 : Math.ceil(cut / 5 - 1e-6) * 5;
  return { main, cut, ok: cut <= main.qty * 0.4, to: main.qty - cut };
}

// Up to three fixes, biggest money first. `txt` is HTML (dish names escaped, wrapped in <b>).
export function fixes(rows, S) {
  const out = [], t = S.target;
  const bad = rows.filter((r) => r.c.st !== 'ok' && r.c.st !== 'none').sort((a, b) => b.c.gap - a.c.gap);
  for (const { d, c } of bad.slice(0, 3)) {
    const inc = c.needMenu - d.price, pf = portionFix(d, c);
    const nm = `<b>${esc(d.name)}</b>`;
    const por = pf && pf.ok ? `cut the ${esc(pf.main.name.toLowerCase())} from ${fmtQ(pf.main.qty, pf.main.unit)} to ${fmtQ(pf.to, pf.main.unit)} per plate` : null;
    // combined fix: trim the main ingredient by about a quarter, then reprice the rest
    let combo = null;
    if (pf && !pf.ok && pf.main.unit !== 'each' && pf.main.qty >= 20) {
      const q = Math.round(pf.main.qty * 0.75 / 5) * 5, nc = c.cost - unitCost(pf.main) * (pf.main.qty - q);
      const nm2 = Math.ceil((nc / (1 - t / 100)) * (S.vat ? 1.2 : 1) * 10 - 1e-6) / 10;
      combo = { q, price: nm2, inc: nm2 - d.price };
    }
    const mn = pf ? esc(pf.main.name.toLowerCase()) : '';
    let txt;
    if (c.st === 'loss' && inc > d.price * 0.5) {
      txt = `${nm} loses ${pence(c.profit)} on every one you sell. Price alone won't fix it: it would need to be ${money(c.needMenu)} on the menu.`;
      if (por) txt += ` Instead, ${por}.`;
      else if (combo) txt += ` Rework it: with ${fmtQ(combo.q, pf.main.unit)} of ${mn} it would need ${money(combo.price)}. Or take it off the menu.`;
      else txt += ` Rework the recipe or take it off the menu.`;
    } else {
      txt = `${nm} needs ${money(inc)} more on the price (${money(c.needMenu)})${por ? `, or ${por},` : ''} to hit your ${t}% target.`;
      if (!por && combo && combo.inc > 0) txt += ` Or meet in the middle: trim the ${mn} to ${fmtQ(combo.q, pf.main.unit)} and charge ${money(combo.price)}.`;
      else if (!por && pf && d.ingredients.length === 1) txt += ` Or find a cheaper supplier: it needs to cost you ${money(c.cost - c.gap)} a portion, not ${money(c.cost)}.`;
      else if (!por && pf) txt += ` The ${mn} is ${Math.round(lineCost(pf.main) / c.cost * 100)}% of the plate cost, so a cheaper supplier is worth a call.`;
      else if (inc > d.price * 0.25) txt += ` That is a big jump, so look at a cheaper ingredient as well.`;
    }
    out.push({ st: c.st, txt, gap: `Short by ${pence(c.gap)} profit per plate · now ${pct(c.margin)}` });
  }
  const good = rows.filter((r) => r.c.st === 'ok').sort((a, b) => b.c.margin - a.c.margin);
  if (out.length < 3 && good[0]) { const { d, c } = good[0]; out.push({ st: 'ok', txt: `<b>${esc(d.name)}</b> is your best earner at ${pct(c.margin)}, keeping ${money(c.profit)} a plate. Put it where customers look first: top of the board, or the first thing staff suggest.`, gap: 'Sell more of what already works' }); }
  if (out.length < 3) {
    let top = null; for (const { d } of rows) for (const i of d.ingredients) { const l = lineCost(i); if (!top || l > top.l) top = { l, i, d }; }
    if (top && top.l > 0) {
      const { d, c } = rows.find((r) => r.d === top.d); const drop = c.net > 0 ? top.l * 0.1 / c.net : 0;
      out.push({ st: 'near', txt: `Watch the <b>${esc(top.i.name.toLowerCase())}</b>: at ${money(top.l)} a plate in the ${esc(d.name.toLowerCase())}, it's your priciest single ingredient. A 10% supplier rise would take ${(drop * 100).toFixed(1)} points off that dish's margin.`, gap: 'Check it against this month\'s invoice' });
    }
  }
  return out.slice(0, 3);
}

/* ---- the saved menu ---- */
// Dishes get an `id` and ingredients a `k` for React keys; neither is saved, so the stored format is unchanged.
export const withIds = (dishes, firstId = 1) =>
  dishes.map((d, n) => ({ ...d, id: firstId + n, ingredients: d.ingredients.map((i, j) => ({ ...i, k: j + 1 })) }));

export const DEFAULT_STATE = () => ({ dishes: withIds(SAMPLE()), target: 70, vat: true });

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const o = JSON.parse(raw);
      if (o && Array.isArray(o.dishes)) return { dishes: withIds(o.dishes), target: +o.target || 70, vat: o.vat !== false };
    }
  } catch (e) {}
  return null;
}

export function save(S) {
  try {
    localStorage.setItem(KEY, JSON.stringify({
      dishes: S.dishes.map(({ id, ...d }) => ({ ...d, ingredients: d.ingredients.map(({ k, ...i }) => i) })),
      target: S.target, vat: S.vat,
    }));
  } catch (e) {}
}
