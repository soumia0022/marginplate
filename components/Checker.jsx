import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_STATE, RANK, STAT, calc, fixes, ing, lineCost, load, money, num, pct, save } from '../lib/checker';

// Runs as a layout effect in the browser (before paint) and is skipped on the server.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const COLS = [['name', 'Dish'], ['price', 'Menu price'], ['cost', 'Cost to plate'], ['margin', 'Margin'], ['profit', 'Profit per plate'], ['st', 'Status']];
const sval = (r, k) => (k === 'name' ? r.d.name.toLowerCase() : k === 'price' ? r.d.price : k === 'st' ? RANK[r.c.st] : r.c[k]);

/* All checker state lives here. The page is pre-rendered with the eight example dishes;
   a saved menu replaces them before the first paint after hydration (public/assets/boot.js hides
   the figures until then, so a returning visitor never sees the examples flash). */
export function useChecker() {
  const [S, setS] = useState(DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);
  const [sort, setSort] = useState({ k: 'margin', dir: 1 });
  const [cur, setCur] = useState(null); // id of the dish open in the editor
  const [toast, setToast] = useState(null); // { msg, undo, n }
  const nextId = useRef(1000);

  useIsoLayoutEffect(() => {
    const saved = load();
    if (saved) setS(saved);
    setLoaded(true);
  }, []);
  useIsoLayoutEffect(() => {
    if (loaded) document.documentElement.classList.add('mp-ready');
  }, [loaded]);
  // Saves on every change, including the first render, like the original page did.
  useEffect(() => { if (loaded) save(S); }, [S, loaded]);

  const rows = useMemo(() => S.dishes.map((d) => ({ d, c: calc(d, S) })), [S]);

  const updateDish = useCallback((id, fn) => {
    setS((s) => ({ ...s, dishes: s.dishes.map((d) => (d.id === id ? fn(d) : d)) }));
  }, []);

  const showToast = useCallback((msg, undo) => setToast((t) => ({ msg, undo, n: (t ? t.n : 0) + 1 })), []);

  // Opening remembers where focus was; closing puts it back there.
  const lastFocus = useRef(null);
  const openEd = useCallback((id) => { lastFocus.current = document.activeElement; setCur(id); }, []);
  const closeEd = useCallback(() => {
    setCur(null);
    const f = lastFocus.current; lastFocus.current = null;
    if (f && f.focus) f.focus();
  }, []);

  return {
    S, setS, rows, sort, setSort, cur, openEd, closeEd, toast, setToast, showToast, updateDish,
    newId: () => nextId.current++,
  };
}

/* ---- green band: target, VAT and headline figures ---- */
export function CheckerControls({ ck }) {
  const { S, setS } = ck;
  return (
    <div className="ctrl mp-live">
      <div className="tgtrow">
        <label htmlFor="tgt" style={{ fontWeight: '600' }}>Target margin</label>
        <input
          type="range" id="tgt" min="50" max="85" step="1" aria-describedby="tgtv"
          value={S.target}
          onChange={(e) => { const v = +e.target.value; setS((s) => ({ ...s, target: v })); }}
        />
        <span className="tgtval" id="tgtv">{S.target + '%'}</span>
      </div>
      <label className="vat">
        <input type="checkbox" id="vat" checked={S.vat} onChange={(e) => { const v = e.target.checked; setS((s) => ({ ...s, vat: v })); }} />
        {' '}My menu prices include 20% VAT (we work margins out on the price after VAT)
      </label>
    </div>
  );
}

export function CheckerFigures({ ck }) {
  const { S, rows } = ck;
  const priced = rows.filter((r) => r.c.st !== 'none');
  const avg = priced.length ? priced.reduce((s, r) => s + r.c.margin, 0) / priced.length : 0;
  const nOk = rows.filter((r) => r.c.st === 'ok').length, nLoss = rows.filter((r) => r.c.st === 'loss').length;
  const nAtt = rows.filter((r) => r.c.st === 'near' || r.c.st === 'below' || r.c.st === 'loss').length;
  const gapSum = rows.reduce((s, r) => s + (r.c.st === 'none' ? 0 : r.c.gap), 0);
  const figs = [
    [pct(avg), 'Average margin across the menu', ''],
    [`${nOk} of ${rows.length}`, `Dishes hitting ${S.target}%`, ''],
    [String(nAtt), nLoss ? `Need attention, ${nLoss} losing money` : 'Need attention', nAtt ? 'bad' : ''],
    [money(gapSum), 'Profit missed per round (one of each dish)', gapSum > 0 ? 'bad' : ''],
  ];
  // Each figure is a single text node: lib/motion.js counts it up in place.
  return (
    <div className="figs mp-live" id="figs">
      {figs.map(([b, s, c], i) => <div className="fig1" key={i}><b className={c}>{b}</b><span>{s}</span></div>)}
    </div>
  );
}

/* ---- chart, fixes and table ---- */
export function CheckerChart({ ck }) {
  const { S, rows, openEd } = ck;
  const nOk = rows.filter((r) => r.c.st === 'ok').length, nLoss = rows.filter((r) => r.c.st === 'loss').length;
  const byM = [...rows].sort((a, b) => RANK[a.c.st] - RANK[b.c.st] || a.c.margin - b.c.margin);
  const worst = byM[0];
  const title = !rows.length ? 'Margin by dish' : nLoss ? `${worst.d.name} loses money on every plate` : nOk === rows.length ? `Every dish hits your ${S.target}% target` : `${nOk} of ${rows.length} dishes hit your ${S.target}% target`;
  return (
    <>
      <h2 id="ch" className="mp-live">{title}</h2>
      <p className="sub mp-live" id="chsub">{rows.length ? `Gross margin after ingredients${S.vat ? ' and VAT' : ''}. Worst first. Click a dish to edit it.` : ''}</p>
      <div className="bars mp-live" id="bars">
        {rows.length ? byM.map(({ d, c }) => (
          <div className="br" key={d.id}>
            <button className="bn" data-id={d.id} title={d.name} onClick={() => openEd(d.id)}>{d.name}</button>
            <div className="track">
              <div className={`fill s-${c.st === 'none' ? 'below' : c.st}`} style={{ width: `${Math.max(0, Math.min(100, c.margin * 100))}%` }}></div>
              <div className="tl" style={{ left: `calc(${S.target}% - 1px)` }}></div>
            </div>
            <span className={`bv t-${c.st}`}>{c.st === 'none' ? '–' : pct(c.margin)}</span>
          </div>
        )) : <div className="empty">No dishes yet. Add one to see its margin.</div>}
      </div>
    </>
  );
}

export function CheckerFixes({ ck }) {
  const fx = fixes(ck.rows, ck.S);
  return (
    <ol className="fixes mp-live" id="fixes">
      {fx.length ? fx.map((f, i) => (
        <li key={i}>
          <span className={`n s-${f.st}`}>{i + 1}</span>
          <p dangerouslySetInnerHTML={{ __html: f.txt }} />
          <p className="gap">{f.gap}</p>
        </li>
      )) : <li style={{ paddingLeft: '16px' }}><p>Add a dish with a price and ingredients and your fixes appear here.</p></li>}
    </ol>
  );
}

export function CheckerButtons({ ck }) {
  const { setS, showToast, newId, openEd } = ck;
  const [confirm, setConfirm] = useState(false);
  const add = () => {
    const d = { id: newId(), name: 'New dish', price: 8.00, ingredients: [{ ...ing('', 1000, 'g', 0, 0), k: 1 }] };
    setS((s) => ({ ...s, dishes: [...s.dishes, d] }));
    openEd(d.id);
  };
  return (
    <div className="btns">
      <button className="b p" id="add" onClick={add}>Add a dish</button>
      <span id="rst">
        {confirm ? (
          <span className="confirm">
            Replace your menu with the examples?{' '}
            <button className="b d" id="r2" onClick={() => { setS(DEFAULT_STATE()); showToast('Back to the eight example dishes.'); setConfirm(false); }}>Yes, start again</button>
            <button className="b" id="r0" onClick={() => setConfirm(false)}>Cancel</button>
          </span>
        ) : <button className="b" id="reset" onClick={() => setConfirm(true)}>Start again with examples</button>}
      </span>
    </div>
  );
}

export function CheckerTable({ ck }) {
  const { rows, sort, setSort, openEd } = ck;
  const sorted = [...rows].sort((a, b) => { const x = sval(a, sort.k), y = sval(b, sort.k); return (x < y ? -1 : x > y ? 1 : 0) * sort.dir; });
  const sortBy = (k) => setSort((s) => (s.k === k ? { k, dir: -s.dir } : { k, dir: k === 'name' ? 1 : k === 'st' ? 1 : k === 'margin' ? 1 : -1 }));
  return (
    <div className="scroll" data-lenis-prevent="">
      <table>
        <thead>
          <tr id="thr">
            {COLS.map(([k, l]) => (
              <th key={k} className={k === 'price' || k === 'profit' ? 'hide-s' : ''} aria-sort={sort.k === k ? (sort.dir > 0 ? 'ascending' : 'descending') : undefined}>
                <button data-k={k} onClick={() => sortBy(k)}>{l + (sort.k === k ? (sort.dir > 0 ? ' ↑' : ' ↓') : '')}</button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody id="tb" className="mp-live">
          {sorted.length ? sorted.map(({ d, c }) => (
            <tr
              key={d.id} data-id={d.id} tabIndex={0}
              onClick={() => openEd(d.id)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEd(d.id); } }}
            >
              <td className="dn">{d.name}</td>
              <td className="hide-s">{money(d.price)}</td>
              <td>{money(c.cost)}</td>
              <td className={`t-${c.st}`} style={{ fontWeight: '600' }}>{c.st === 'none' ? '–' : pct(c.margin)}</td>
              <td className="hide-s">{c.st === 'none' ? '–' : money(c.profit)}</td>
              <td><span className={`pill t-${c.st}`}><i className={`s-${c.st === 'none' ? 'below' : c.st}`}></i>{STAT[c.st]}</span></td>
            </tr>
          )) : <tr><td colSpan={6}><div className="empty">Your menu is empty. Use “Add a dish” to start.</div></td></tr>}
        </tbody>
      </table>
    </div>
  );
}

/* ---- dish editor drawer ---- */
function IngredientRow({ i, n, onField, onRemove }) {
  return (
    <div className="ing" data-n={n}>
      <label className="fld nm"><span>Ingredient</span><input type="text" id={`i${n}-name`} defaultValue={i.name} data-i="name" onChange={(e) => onField('name', e.target.value)} /></label>
      <div className="lc" id={`lc${n}`}>{i.packSize > 0 ? money(lineCost(i)) : 'Add a pack size'}</div>
      <label className="fld"><span>Pack size</span><input type="number" inputMode="decimal" min="0" id={`i${n}-ps`} defaultValue={i.packSize} data-i="packSize" onChange={(e) => onField('packSize', num(e.target.value))} /></label>
      <label className="fld"><span>Unit</span>
        <select id={`i${n}-u`} data-i="unit" value={i.unit} onChange={(e) => onField('unit', e.target.value)}>
          {['g', 'ml', 'each'].map((u) => <option key={u}>{u}</option>)}
        </select>
      </label>
      <label className="fld"><span>Pack price (£)</span><input type="number" inputMode="decimal" min="0" step="0.01" id={`i${n}-pp`} defaultValue={i.packPrice} data-i="packPrice" onChange={(e) => onField('packPrice', num(e.target.value))} /></label>
      <label className="fld"><span>Used per plate</span><input type="number" inputMode="decimal" min="0" id={`i${n}-q`} defaultValue={i.qty} data-i="qty" onChange={(e) => onField('qty', num(e.target.value))} /></label>
      <button className="b d x" data-act="rmi" data-n={n} aria-label={`Remove ${i.name}`} onClick={onRemove}>Remove</button>
    </div>
  );
}

function EditorBody({ ck, d, close }) {
  const { S, setS, updateDish, showToast } = ck;
  const [delAsk, setDelAsk] = useState(false);
  const focusIng = useRef(null);
  const c = calc(d, S);

  useEffect(() => {
    if (focusIng.current !== null) { document.getElementById(`i${focusIng.current}-name`)?.focus(); focusIng.current = null; }
  });

  const setIng = (k, f, v) => updateDish(d.id, (x) => ({ ...x, ingredients: x.ingredients.map((i) => (i.k === k ? { ...i, [f]: v } : i)) }));
  const addIng = () => {
    focusIng.current = d.ingredients.length;
    const k = Math.max(0, ...d.ingredients.map((i) => i.k)) + 1;
    updateDish(d.id, (x) => ({ ...x, ingredients: [...x.ingredients, { ...ing('', 1000, 'g', 0, 0), k }] }));
  };
  const rmIng = (k) => updateDish(d.id, (x) => ({ ...x, ingredients: x.ingredients.filter((i) => i.k !== k) }));
  const del = () => {
    const idx = S.dishes.findIndex((x) => x.id === d.id);
    setS((s) => ({ ...s, dishes: s.dishes.filter((x) => x.id !== d.id) }));
    close();
    showToast(`Deleted ${d.name}.`, () => setS((s) => { const dishes = [...s.dishes]; dishes.splice(idx, 0, d); return { ...s, dishes }; }));
  };

  const sum = [[money(c.cost), 'Cost to plate'], [c.st === 'none' ? '–' : pct(c.margin), 'Margin'], [c.st === 'none' ? '–' : money(c.profit), 'Profit per plate'], [STAT[c.st], 'Status']];
  const hint = c.st === 'ok' ? `Hits your ${S.target}% target with ${money(c.net * (1 - S.target / 100) - c.cost)} a plate to spare.` : c.cost > 0 ? `To hit ${S.target}%, price it at ${money(c.needMenu)} or more${S.vat ? ' (including VAT)' : ''}.` : 'Add ingredients to see the cost.';

  return (
    <>
      <div className="dh">
        <div className="row"><h2 id="dtitle" style={{ fontSize: '22px' }}>Edit dish</h2><button className="b" data-act="close" onClick={close}>Done</button></div>
        <div className="dsum" id="dsum">
          {sum.map(([b, s], i) => <div key={i}><b className={i === 1 || i === 3 ? 't-' + c.st : ''}>{b}</b><span>{s}</span></div>)}
        </div>
        <p className="dhint" id="dhint">{hint}</p>
      </div>
      <div className="db">
        <div className="two">
          <label className="fld">Dish name<input type="text" id="e-name" defaultValue={d.name} data-f="name" onChange={(e) => { const v = e.target.value; updateDish(d.id, (x) => ({ ...x, name: v })); }} /></label>
          <label className="fld">Menu price (£)<input type="number" inputMode="decimal" min="0" step="0.05" id="e-price" defaultValue={d.price} data-f="price" onChange={(e) => { const v = num(e.target.value); updateDish(d.id, (x) => ({ ...x, price: v })); }} /></label>
        </div>
        <p className="lab">Ingredients for one plate</p>
        <div id="ings">
          {d.ingredients.map((i, n) => <IngredientRow key={i.k} i={i} n={n} onField={(f, v) => setIng(i.k, f, v)} onRemove={() => rmIng(i.k)} />)}
        </div>
        <p className="note">Tip: a 2.5 kg bag is 2500 g; a 2 litre bottle is 2000 ml. A box of 30 eggs is 30 each.</p>
        <button className="b" data-act="addi" style={{ marginTop: '6px' }} onClick={addIng}>Add ingredient</button>
      </div>
      <div className="df">
        <span id="delz">
          {delAsk ? (
            <span className="confirm">
              Delete “{d.name}”?{' '}
              <button className="b d" data-act="del2" onClick={del}>Yes, delete</button>
              <button className="b" data-act="nodel" onClick={() => setDelAsk(false)}>Keep it</button>
            </span>
          ) : <button className="b d" data-act="del" onClick={() => setDelAsk(true)}>Delete dish</button>}
        </span>
        <button className="b p" data-act="close" onClick={close}>Done</button>
      </div>
    </>
  );
}

export function CheckerEditor({ ck }) {
  const { S, cur, closeEd: close } = ck;
  const d = cur === null ? null : S.dishes.find((x) => x.id === cur);

  useEffect(() => {
    if (cur === null) return;
    const t = setTimeout(() => document.getElementById('e-name')?.focus(), 30);
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    return () => { clearTimeout(t); document.removeEventListener('keydown', onKey); };
  }, [cur, close]);

  // A dish that no longer exists (deleted) closes the editor.
  useEffect(() => { if (cur !== null && !d) close(); }, [cur, d, close]);

  return (
    <>
      <div id="scrim" className="scrim" hidden={!d} onClick={close}></div>
      <aside id="drawer" className="drawer" hidden={!d} role="dialog" aria-modal="true" aria-labelledby="dtitle" data-lenis-prevent="">
        {d && <EditorBody key={d.id} ck={ck} d={d} close={close} />}
      </aside>
    </>
  );
}

export function CheckerToast({ ck }) {
  const { toast, setToast } = ck;
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 7000);
    return () => clearTimeout(t);
  }, [toast, setToast]);
  return (
    <div id="toast" className="toast" hidden={!toast}>
      {toast && <span>{toast.msg}</span>}
      {toast && toast.undo && <button onClick={() => { toast.undo(); setToast(null); }}>Undo</button>}
    </div>
  );
}

