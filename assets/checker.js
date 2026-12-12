/* MarginPlate Dish Margin Checker. Maths rules: prices include 20% VAT by default, margin on the net price, near miss within 5 points, prices round up to the next 10p. */
{
const KEY='marginplate-checker-v1';
const ing=(name,packSize,unit,packPrice,qty)=>({name,packSize,unit,packPrice,qty});
const SAMPLE=()=>[
 {name:'Chicken Caesar salad',price:10.50,ingredients:[ing('Chicken breast',2000,'g',16.80,150),ing('Romaine lettuce',3,'each',1.95,1),ing('Parmesan',1000,'g',22.00,20),ing('Bread for croutons',800,'g',1.60,40),ing('Caesar dressing',1000,'ml',6.50,40)]},
 {name:'Full English breakfast',price:11.95,ingredients:[ing('Free-range eggs',30,'each',7.20,2),ing('Pork sausages',20,'each',9.80,2),ing('Back bacon rashers',40,'each',13.50,2),ing('Baked beans',2620,'g',3.40,120),ing('Mushrooms',2500,'g',6.75,60),ing('Tomatoes',60,'each',9.00,1),ing('Black pudding slices',20,'each',6.00,1),ing('Toast slices',20,'each',1.75,2),ing('Butter',2000,'g',14.00,10)]},
 {name:'Smoked salmon bagel',price:5.50,ingredients:[ing('Smoked salmon',1000,'g',38.00,100),ing('Bagels',6,'each',3.00,1),ing('Cream cheese',1650,'g',9.90,40),ing('Capers and lemon',1,'each',0.10,1),ing('Rocket',500,'g',3.50,10)]},
 {name:'Avocado on sourdough',price:9.50,ingredients:[ing('Avocados',22,'each',18.50,1),ing('Sourdough slices',18,'each',4.20,2),ing('Free-range eggs',30,'each',7.20,2),ing('Feta',900,'g',8.50,30),ing('Chilli flakes',500,'g',6.00,1)]},
 {name:'Soup of the day with bread',price:6.50,ingredients:[ing('Seasonal veg',10000,'g',12.00,250),ing('Stock powder',1000,'g',9.00,10),ing('Double cream',1000,'ml',3.80,20),ing('Bread rolls',12,'each',3.60,1),ing('Butter',2000,'g',14.00,10)]},
 {name:'Steak sandwich',price:12.50,ingredients:[ing('Sirloin steak',1000,'g',26.00,150),ing('Ciabatta',10,'each',5.50,1),ing('Onions',10000,'g',9.00,80),ing('Rocket',500,'g',3.50,15),ing('Horseradish mayo',1000,'ml',7.50,25)]},
 {name:'Flat white',price:3.40,ingredients:[ing('Espresso beans',1000,'g',22.00,18),ing('Whole milk',2272,'ml',1.85,180),ing('Takeaway cup and lid',1000,'each',65.00,1)]},
 {name:'Carrot cake slice',price:4.20,ingredients:[ing('Bought-in carrot cake',16,'each',21.50,1)]}
];
let uid=1;const withIds=a=>a.map(d=>({...d,id:uid++,ingredients:d.ingredients.map(i=>({...i}))}));
let S={dishes:withIds(SAMPLE()),target:70,vat:true};
try{const raw=localStorage.getItem(KEY);if(raw){const o=JSON.parse(raw);if(o&&Array.isArray(o.dishes)){S={dishes:withIds(o.dishes),target:+o.target||70,vat:o.vat!==false}}}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({dishes:S.dishes.map(({id,...d})=>d),target:S.target,vat:S.vat}))}catch(e){}};

const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const GBP=new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP'});
const money=n=>(n<0?'−':'')+GBP.format(Math.abs(n));
const pence=n=>Math.abs(n)<1?Math.round(Math.abs(n)*100)+'p':money(Math.abs(n));
const pct=n=>(n<0?'−':'')+Math.abs(n*100).toFixed(1)+'%';
const num=v=>{const n=parseFloat(v);return isFinite(n)?n:0};
const STAT={ok:'On target',near:'Near miss',below:'Well below',loss:'Loses money',none:'No price yet'};
const RANK={loss:0,below:1,near:2,ok:3,none:4};

const unitCost=i=>i.packSize>0?i.packPrice/i.packSize:0;
const lineCost=i=>unitCost(i)*i.qty;
function calc(d){
 const t=S.target/100,vf=S.vat?1.2:1;
 const cost=d.ingredients.reduce((s,i)=>s+lineCost(i),0);
 const net=d.price/vf,profit=net-cost,margin=net>0?profit/net:0;
 let st='none';
 if(net>0)st=margin<0?'loss':margin>=t-1e-9?'ok':t-margin<=0.05+1e-9?'near':'below';
 const needMenu=Math.ceil((cost/(1-t))*vf*10-1e-6)/10;
 const gap=Math.max(0,cost-net*(1-t));
 return{cost,net,profit,margin,st,needMenu,gap};
}
const fmtQ=(q,u)=>u==='each'?String(+q.toFixed(1)):Math.round(q)+u;

function portionFix(d,c){
 const main=[...d.ingredients].sort((a,b)=>lineCost(b)-lineCost(a))[0];
 if(!main||c.gap<=0)return null;
 const u=unitCost(main);if(u<=0)return null;
 let cut=c.gap/u;
 cut=main.unit==='each'?Math.ceil(cut*2-1e-6)/2:Math.ceil(cut/5-1e-6)*5;
 return{main,cut,ok:cut<=main.qty*0.4,to:main.qty-cut};
}
function fixes(rows){
 const out=[],t=S.target;
 const bad=rows.filter(r=>r.c.st!=='ok'&&r.c.st!=='none').sort((a,b)=>b.c.gap-a.c.gap);
 for(const {d,c} of bad.slice(0,3)){
  const inc=c.needMenu-d.price,pf=portionFix(d,c);
  const nm=`<b>${esc(d.name)}</b>`;
  const por=pf&&pf.ok?`cut the ${esc(pf.main.name.toLowerCase())} from ${fmtQ(pf.main.qty,pf.main.unit)} to ${fmtQ(pf.to,pf.main.unit)} per plate`:null;
  // combined fix: trim the main ingredient by about a quarter, then reprice the rest
  let combo=null;
  if(pf&&!pf.ok&&pf.main.unit!=='each'&&pf.main.qty>=20){
   const q=Math.round(pf.main.qty*0.75/5)*5,nc=c.cost-unitCost(pf.main)*(pf.main.qty-q);
   const nm2=Math.ceil((nc/(1-t/100))*(S.vat?1.2:1)*10-1e-6)/10;
   combo={q,price:nm2,inc:nm2-d.price};
  }
  const mn=pf?esc(pf.main.name.toLowerCase()):'';
  let txt;
  if(c.st==='loss'&&inc>d.price*0.5){
   txt=`${nm} loses ${pence(c.profit)} on every one you sell. Price alone won't fix it: it would need to be ${money(c.needMenu)} on the menu.`;
   if(por)txt+=` Instead, ${por}.`;
   else if(combo)txt+=` Rework it: with ${fmtQ(combo.q,pf.main.unit)} of ${mn} it would need ${money(combo.price)}. Or take it off the menu.`;
   else txt+=` Rework the recipe or take it off the menu.`;
  }else{
   txt=`${nm} needs ${money(inc)} more on the price (${money(c.needMenu)})${por?`, or ${por},`:''} to hit your ${t}% target.`;
   if(!por&&combo&&combo.inc>0)txt+=` Or meet in the middle: trim the ${mn} to ${fmtQ(combo.q,pf.main.unit)} and charge ${money(combo.price)}.`;
   else if(!por&&pf&&d.ingredients.length===1)txt+=` Or find a cheaper supplier: it needs to cost you ${money(c.cost-c.gap)} a portion, not ${money(c.cost)}.`;
   else if(!por&&pf)txt+=` The ${mn} is ${Math.round(lineCost(pf.main)/c.cost*100)}% of the plate cost, so a cheaper supplier is worth a call.`;
   else if(inc>d.price*0.25)txt+=` That is a big jump, so look at a cheaper ingredient as well.`;
  }
  out.push({st:c.st,txt,gap:`Short by ${pence(c.gap)} profit per plate · now ${pct(c.margin)}`});
 }
 const good=rows.filter(r=>r.c.st==='ok').sort((a,b)=>b.c.margin-a.c.margin);
 if(out.length<3&&good[0]){const {d,c}=good[0];out.push({st:'ok',txt:`<b>${esc(d.name)}</b> is your best earner at ${pct(c.margin)}, keeping ${money(c.profit)} a plate. Put it where customers look first: top of the board, or the first thing staff suggest.`,gap:'Sell more of what already works'});}
 if(out.length<3){
  let top=null;for(const {d} of rows)for(const i of d.ingredients){const l=lineCost(i);if(!top||l>top.l)top={l,i,d}}
  if(top&&top.l>0){const {d,c}=rows.find(r=>r.d===top.d);const drop=c.net>0?top.l*0.1/c.net:0;
   out.push({st:'near',txt:`Watch the <b>${esc(top.i.name.toLowerCase())}</b>: at ${money(top.l)} a plate in the ${esc(d.name.toLowerCase())}, it's your priciest single ingredient. A 10% supplier rise would take ${(drop*100).toFixed(1)} points off that dish's margin.`,gap:'Check it against this month\'s invoice'});}
 }
 return out.slice(0,3);
}

let sort={k:'margin',dir:1};
const COLS=[['name','Dish'],['price','Menu price'],['cost','Cost to plate'],['margin','Margin'],['profit','Profit per plate'],['st','Status']];
function renderAll(){
 const rows=S.dishes.map(d=>({d,c:calc(d)}));
 $('tgt').value=S.target;$('tgtv').textContent=S.target+'%';$('vat').checked=S.vat;
 const priced=rows.filter(r=>r.c.st!=='none');
 const avg=priced.length?priced.reduce((s,r)=>s+r.c.margin,0)/priced.length:0;
 const nOk=rows.filter(r=>r.c.st==='ok').length,nLoss=rows.filter(r=>r.c.st==='loss').length;
 const nAtt=rows.filter(r=>r.c.st==='near'||r.c.st==='below'||r.c.st==='loss').length;
 const gapSum=rows.reduce((s,r)=>s+(r.c.st==='none'?0:r.c.gap),0);
 $('figs').innerHTML=[
  [pct(avg),'Average margin across the menu',''],
  [`${nOk} of ${rows.length}`,`Dishes hitting ${S.target}%`,''],
  [String(nAtt),nLoss?`Need attention, ${nLoss} losing money`:'Need attention',nAtt?'bad':''],
  [money(gapSum),'Profit missed per round (one of each dish)',gapSum>0?'bad':'']
 ].map(([b,s,c])=>`<div class="fig1"><b class="${c}">${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
 // chart
 const byM=[...rows].sort((a,b)=>RANK[a.c.st]-RANK[b.c.st]||a.c.margin-b.c.margin);
 const worst=byM[0];
 $('ch').textContent=!rows.length?'Margin by dish':nLoss?`${worst.d.name} loses money on every plate`:nOk===rows.length?`Every dish hits your ${S.target}% target`:`${nOk} of ${rows.length} dishes hit your ${S.target}% target`;
 $('chsub').textContent=rows.length?`Gross margin after ingredients${S.vat?' and VAT':''}. Worst first. Click a dish to edit it.`:'';
 $('bars').innerHTML=rows.length?byM.map(({d,c})=>`<div class="br"><button class="bn" data-id="${d.id}" title="${esc(d.name)}">${esc(d.name)}</button><div class="track"><div class="fill s-${c.st==='none'?'below':c.st}" style="width:${Math.max(0,Math.min(100,c.margin*100))}%"></div><div class="tl" style="left:calc(${S.target}% - 1px)"></div></div><span class="bv t-${c.st}">${c.st==='none'?'–':pct(c.margin)}</span></div>`).join(''):'<div class="empty">No dishes yet. Add one to see its margin.</div>';
 // fixes
 const fx=fixes(rows);
 $('fixes').innerHTML=fx.length?fx.map((f,i)=>`<li><span class="n s-${f.st}">${i+1}</span><p>${f.txt}</p><p class="gap">${esc(f.gap)}</p></li>`).join(''):'<li style="padding-left:16px"><p>Add a dish with a price and ingredients and your fixes appear here.</p></li>';
 // table
 $('thr').innerHTML=COLS.map(([k,l],i)=>`<th class="${k==='price'||k==='profit'?'hide-s':''}" ${sort.k===k?`aria-sort="${sort.dir>0?'ascending':'descending'}"`:''}><button data-k="${k}">${l}${sort.k===k?(sort.dir>0?' ↑':' ↓'):''}</button></th>`).join('');
 const v=(r,k)=>k==='name'?r.d.name.toLowerCase():k==='price'?r.d.price:k==='st'?RANK[r.c.st]:r.c[k];
 const sorted=[...rows].sort((a,b)=>{const x=v(a,sort.k),y=v(b,sort.k);return(x<y?-1:x>y?1:0)*sort.dir});
 $('tb').innerHTML=sorted.length?sorted.map(({d,c})=>`<tr data-id="${d.id}" tabindex="0"><td class="dn">${esc(d.name)}</td><td class="hide-s">${money(d.price)}</td><td>${money(c.cost)}</td><td class="t-${c.st}" style="font-weight:600">${c.st==='none'?'–':pct(c.margin)}</td><td class="hide-s">${c.st==='none'?'–':money(c.profit)}</td><td><span class="pill t-${c.st}"><i class="s-${c.st==='none'?'below':c.st}"></i>${STAT[c.st]}</span></td></tr>`).join(''):'<tr><td colspan="6"><div class="empty">Your menu is empty. Use “Add a dish” to start.</div></td></tr>';
 save();
}

// editor
let cur=null,lastFocus=null;
const ed=()=>S.dishes.find(d=>d.id===cur);
function openEd(id){cur=id;lastFocus=document.activeElement;$('scrim').hidden=false;$('drawer').hidden=false;drawEd();setTimeout(()=>$('e-name')?.focus(),30)}
function closeEd(){cur=null;$('scrim').hidden=true;$('drawer').hidden=true;$('drawer').innerHTML='';lastFocus?.focus?.()}
function drawEd(){
 const d=ed();if(!d)return closeEd();
 $('drawer').innerHTML=`
 <div class="dh"><div class="row"><h2 id="dtitle" style="font-size:22px">Edit dish</h2><button class="b" data-act="close">Done</button></div>
  <div class="dsum" id="dsum"></div><p class="dhint" id="dhint"></p></div>
 <div class="db">
  <div class="two"><label class="fld">Dish name<input type="text" id="e-name" value="${esc(d.name)}" data-f="name"></label>
  <label class="fld">Menu price (£)<input type="number" inputmode="decimal" min="0" step="0.05" id="e-price" value="${d.price}" data-f="price"></label></div>
  <p class="lab">Ingredients for one plate</p>
  <div id="ings">${d.ingredients.map((i,n)=>`<div class="ing" data-n="${n}">
   <label class="fld nm"><span>Ingredient</span><input type="text" id="i${n}-name" value="${esc(i.name)}" data-i="name"></label>
   <div class="lc" id="lc${n}"></div>
   <label class="fld"><span>Pack size</span><input type="number" inputmode="decimal" min="0" id="i${n}-ps" value="${i.packSize}" data-i="packSize"></label>
   <label class="fld"><span>Unit</span><select id="i${n}-u" data-i="unit">${['g','ml','each'].map(u=>`<option ${u===i.unit?'selected':''}>${u}</option>`).join('')}</select></label>
   <label class="fld"><span>Pack price (£)</span><input type="number" inputmode="decimal" min="0" step="0.01" id="i${n}-pp" value="${i.packPrice}" data-i="packPrice"></label>
   <label class="fld"><span>Used per plate</span><input type="number" inputmode="decimal" min="0" id="i${n}-q" value="${i.qty}" data-i="qty"></label>
   <button class="b d x" data-act="rmi" data-n="${n}" aria-label="Remove ${esc(i.name)}">Remove</button></div>`).join('')}</div>
  <p class="note">Tip: a 2.5 kg bag is 2500 g; a 2 litre bottle is 2000 ml. A box of 30 eggs is 30 each.</p>
  <button class="b" data-act="addi" style="margin-top:6px">Add ingredient</button>
 </div>
 <div class="df"><span id="delz"><button class="b d" data-act="del">Delete dish</button></span><button class="b p" data-act="close">Done</button></div>`;
 edCalc();
}
function edCalc(){
 const d=ed();if(!d)return;const c=calc(d);
 $('dsum').innerHTML=[[money(c.cost),'Cost to plate'],[c.st==='none'?'–':pct(c.margin),'Margin'],[c.st==='none'?'–':money(c.profit),'Profit per plate'],[STAT[c.st],'Status']].map(([b,s],i)=>`<div><b class="${i===1||i===3?'t-'+c.st:''}">${esc(b)}</b><span>${s}</span></div>`).join('');
 $('dhint').textContent=c.st==='ok'?`Hits your ${S.target}% target with ${money(c.net*(1-S.target/100)-c.cost)} a plate to spare.`:c.cost>0?`To hit ${S.target}%, price it at ${money(c.needMenu)} or more${S.vat?' (including VAT)':''}.`:'Add ingredients to see the cost.';
 d.ingredients.forEach((i,n)=>{const el=$('lc'+n);if(el)el.textContent=i.packSize>0?money(lineCost(i)):'Add a pack size'});
}
$('drawer').addEventListener('input',e=>{
 const d=ed();if(!d)return;const t=e.target;
 if(t.dataset.f)d[t.dataset.f]=t.dataset.f==='price'?num(t.value):t.value;
 if(t.dataset.i){const n=+t.closest('.ing').dataset.n,k=t.dataset.i;d.ingredients[n][k]=k==='name'||k==='unit'?t.value:num(t.value)}
 edCalc();renderAll();
});
$('drawer').addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const d=ed(),a=b.dataset.act;
 if(a==='close')closeEd();
 if(a==='addi'){d.ingredients.push(ing('',1000,'g',0,0));drawEd();renderAll();$('i'+(d.ingredients.length-1)+'-name')?.focus()}
 if(a==='rmi'){d.ingredients.splice(+b.dataset.n,1);drawEd();renderAll()}
 if(a==='del')$('delz').innerHTML=`<span class="confirm">Delete “${esc(d.name)}”? <button class="b d" data-act="del2">Yes, delete</button><button class="b" data-act="nodel">Keep it</button></span>`;
 if(a==='nodel')$('delz').innerHTML='<button class="b d" data-act="del">Delete dish</button>';
 if(a==='del2'){const i=S.dishes.indexOf(d);S.dishes.splice(i,1);closeEd();renderAll();toast(`Deleted ${d.name}.`,()=>{S.dishes.splice(i,0,d);renderAll()})}
});
$('scrim').onclick=closeEd;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cur!==null)closeEd()});

let tt;function toast(msg,undo){const el=$('toast');el.innerHTML=`<span>${esc(msg)}</span>${undo?'<button>Undo</button>':''}`;el.hidden=false;clearTimeout(tt);
 if(undo)el.querySelector('button').onclick=()=>{undo();el.hidden=true};tt=setTimeout(()=>el.hidden=true,7000)}

$('bars').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)openEd(+b.dataset.id)});
$('tb').addEventListener('click',e=>{const r=e.target.closest('tr[data-id]');if(r)openEd(+r.dataset.id)});
$('tb').addEventListener('keydown',e=>{const r=e.target.closest('tr[data-id]');if(r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openEd(+r.dataset.id)}});
$('thr').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;sort=sort.k===k?{k,dir:-sort.dir}:{k,dir:k==='name'?1:k==='st'?1:k==='margin'?1:-1};renderAll()});
$('tgt').addEventListener('input',e=>{S.target=+e.target.value;renderAll();if(cur!==null)edCalc()});
$('vat').addEventListener('change',e=>{S.vat=e.target.checked;renderAll();if(cur!==null)edCalc()});
$('add').onclick=()=>{const d={id:uid++,name:'New dish',price:8.00,ingredients:[ing('',1000,'g',0,0)]};S.dishes.push(d);renderAll();openEd(d.id)};
$('rst').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='reset')$('rst').innerHTML='<span class="confirm">Replace your menu with the examples? <button class="b d" id="r2">Yes, start again</button><button class="b" id="r0">Cancel</button></span>';
 if(b.id==='r0'||b.id==='r2'){if(b.id==='r2'){S={dishes:withIds(SAMPLE()),target:70,vat:true};renderAll();toast('Back to the eight example dishes.')}$('rst').innerHTML='<button class="b" id="reset">Start again with examples</button>'}
});
renderAll();
}
