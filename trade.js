"use strict";
/* ============ TRANSFERS BETWEEN FRIENDS: offer a bench player to a friend for points ============
   Loaded after squad.js and gifts.js. League rows -> tradeBtn(); shop bench -> tradeOutBox(p).
   The player leaves the seller's bench when the offer is made, and comes back if it is declined or cancelled. */
const TRADE_MAX=3;
const tradeBtn=(uid,name,team)=>uid?`<button class="btn small" data-act="tr_open" data-u="${esc(uid)}" data-n="${esc(name)}" data-t="${esc(team||'')}" title="להציע שחקן מהספסל" aria-label="להציע שחקן ל${esc(name)}">🤝 שחקן</button>`:'';
const TR={out:[],inc:[],unsub:null,uid:null,busy:false,seen:new Set()};
const isCardPl=pl=>pl&&pl.pos==='CARD'&&pl.st&&typeof CARD==='function'&&CARD(pl.st.card);
const plLine=pl=>`${POS_HE[pl.pos]} · ${SQ_STAT[pl.pos]} <span class="num">${mainStat(pl)}</span> · מהירות <span class="num">${pl.st.spd}</span>`;

(window.MODALS=window.MODALS||{}).tradeOut=m=>{
  if(m.mode==='card')return tradeCardModal(m);
  const p=cur(),bench=p.bench||[],sel=bench.find(b=>b.id===m.b)||bench[0];
  const body=!bench.length?'<p>אין לכם שחקנים על הספסל. קונים שחקן בחנות, בשוק השחקנים, ואז אפשר להציע אותו לחברים.</p>'
    :TR.out.length>=TRADE_MAX?`<p>יש לכם כבר ${TRADE_MAX} הצעות פתוחות. מחכים לתשובה, או מבטלים הצעה בחנות (בספסל).</p>`
    :`<div class="field"><label>איזה שחקן?</label><div class="trpick">${bench.map(b=>`<button type="button" class="chip" aria-pressed="${sel&&b.id===sel.id}" data-act="tr_pick" data-b="${esc(b.id)}"><span class="num">${b.num}</span> ${esc(b.name)}<small>${POS_HE[b.pos]} · ${mainStat(b)}</small></button>`).join('')}</div></div>
     <div class="field"><label for="tr-price">מחיר בנקודות (0 עד 2000, 0 = מתנה)</label><input id="tr-price" type="number" min="0" max="2000" step="10" value="${m.price!=null?m.price:Math.round(sel.cost/2)}"></div>
     <p class="muted" style="font-size:13px;margin:0">השחקן יוצא מהספסל שלכם עכשיו. אם ${esc(m.name)} יסרב, או שתבטלו, הוא חוזר אליכם. אם יקבל, הנקודות נכנסות אליכם.</p>`;
  return `<div class="modal-bg" data-act="closeModalBg"><div class="modal"><h2>🤝 שחקן ל${esc(m.name)}</h2>${m.team?`<p class="muted" style="margin:-6px 0 10px">${esc(m.team)}</p>`:''}${trTabs(m)}${body}
    <div class="err" role="alert">${esc(m.err||'')}</div>
    <div class="actions">${bench.length&&TR.out.length<TRADE_MAX?`<button class="btn primary" data-act="tr_send" ${m.busy?'disabled':''}>${m.busy?'שולח...':'שליחת ההצעה'}</button>`:''}<button class="btn ghost" data-act="closeModal">ביטול</button></div></div></div>`};
const trTabs=m=>typeof CARD==='function'?`<div class="seg" style="margin-bottom:10px"><button class="chip" aria-pressed="${m.mode!=='card'}" data-act="tr_mode" data-m="bench">⚽ שחקן מהספסל</button><button class="chip" aria-pressed="${m.mode==='card'}" data-act="tr_mode" data-m="card">🃏 כרטיס מהאלבום</button></div>`:'';
function tradeCardModal(m){
  const p=cur(),ids=Object.keys(cardsOf(p)).filter(id=>CARD(id)).sort((a,b)=>cardN(p,b)-cardN(p,a)),sel=m.card&&cardN(p,m.card)?m.card:ids[0];m.card=sel;
  const body=!ids.length?'<p>עוד אין לכם כרטיסים באלבום. מנצחים במשחקים ומקבלים כרטיסים.</p>':TR.out.length>=TRADE_MAX?`<p>יש לכם כבר ${TRADE_MAX} הצעות פתוחות.</p>`
    :`<div class="trcards">${ids.map(id=>`<button type="button" class="trcardbtn" aria-pressed="${id===sel}" data-act="tr_card" data-k="${id}">${cardHtml(id,{n:cardN(p,id)})}</button>`).join('')}</div>
     <div class="field"><label for="tr-price">מחיר בנקודות (0 = מתנה)</label><input id="tr-price" type="number" min="0" max="2000" step="10" value="${m.price!=null?m.price:RAR[CARD(sel).r].sell}"></div>
     <p class="muted" style="font-size:13px;margin:0">הכרטיס יוצא מהאלבום שלכם עכשיו, וחוזר אם ${esc(m.name)} יסרב. כדאי להציע כפולים (x2).</p>`;
  return `<div class="modal-bg" data-act="closeModalBg"><div class="modal"><h2>🤝 כרטיס ל${esc(m.name)}</h2>${trTabs(m)}${body}<div class="err" role="alert">${esc(m.err||'')}</div>
    <div class="actions">${ids.length&&TR.out.length<TRADE_MAX?`<button class="btn primary" data-act="tr_send" ${m.busy?'disabled':''}>${m.busy?'שולח...':'שליחת ההצעה'}</button>`:''}<button class="btn ghost" data-act="closeModal">ביטול</button></div></div></div>`;
}
(window.MODALS=window.MODALS||{}).tradeIn=m=>{
  const o=m.o,p=cur(),card=isCardPl(o.pl),full=!card&&(p.bench||[]).length>=MAX_BENCH,poor=p.coins<o.price;
  return `<div class="modal-bg"><div class="modal"><h2>🤝 ${card?'הצעת כרטיס':'הצעת העברה'}</h2>
    <p><b>${esc(o.fn)}</b>${o.ft?` (${esc(o.ft)})`:''} מציע לכם ${card?'כרטיס לאלבום':'שחקן'} ${o.price?`תמורת <b class="num">${o.price}</b> נקודות`:'<b>במתנה</b>'}:</p>
    ${card?`<div class="cardflip">${cardHtml(o.pl.st.card,{big:true})}</div><p class="muted" style="font-size:13px">${cardN(p,o.pl.st.card)?`כבר יש לכם ${cardN(p,o.pl.st.card)} כאלה באלבום.`:'✨ את הכרטיס הזה עוד אין לכם באלבום!'} יש לכם <b class="num">${fmt(p.coins)}</b> נקודות.`
      :`<div class="trcard"><span class="num n">${o.pl.num}</span><div><b>${esc(o.pl.name)}</b><div class="muted" style="font-size:13px">${plLine(o.pl)}</div></div></div>
    <p class="muted" style="font-size:13px">יש לכם <b class="num">${fmt(p.coins)}</b> נקודות, ו־<span class="num">${(p.bench||[]).length}/${MAX_BENCH}</span> שחקנים על הספסל.`}${full?' הספסל מלא: מוכרים שחקן בחנות ואז מקבלים.':poor?' אין מספיק נקודות.':''}</p>
    <div class="err" role="alert">${esc(m.err||'')}</div>
    <div class="actions"><button class="btn primary" data-act="tr_yes" ${full||poor||m.busy?'disabled':''}>${o.price?`לקנות ב־${o.price}`:'לקבל'}</button><button class="btn ghost" data-act="tr_no" ${m.busy?'disabled':''}>לא תודה</button><button class="linkbtn" data-act="tr_later">אחר כך</button></div></div></div>`};

// The list of my open offers, under the bench in the shop
function tradeOutBox(){
  if(!TR.out.length)return '';
  return `<h3 class="shop-group">🤝 הצעות שלכם שמחכות לתשובה</h3><div class="shop-grid">${TR.out.map(o=>`<div class="item"><div class="ihead"><div class="iicon celico num">${o.pl.num}</div><div><b>${esc(o.pl.name)}</b><div class="muted" style="font-size:13px">ל${esc(o.tn||'חבר')} · ${o.price?o.price+' נקודות':'מתנה'}</div></div></div>
     <div class="buyrow">${o.status==='open'?`<button class="btn small ghost" data-act="tr_cancel" data-k="${esc(o.id)}">ביטול ההצעה</button>`:'<span class="badge">מעדכן...</span>'}</div></div>`).join('')}</div>`;
}

function benchAdd(p,pl){
  if(isCardPl(pl)){cardAdd(p,pl.st.card);return}
  const nums=new Set([...p.players,...(p.bench||[])].map(x=>x.num));let num=pl.num;while(nums.has(num))num=12+rnd(19);
  const names=new Set([...p.players,...(p.bench||[])].map(x=>x.name));let name=pl.name;if(names.has(name))name=(pl.name+' 2').slice(0,14);
  p.bench=(p.bench||[]).concat({id:'b'+Date.now().toString(36)+rnd(1000),pos:pl.pos,num,name,st:{...pl.st},ab:[],cost:pl.cost|0});
}
// Seller side: an answered offer is settled once, here.
async function settle(o){
  if(TR.seen.has(o.id))return;TR.seen.add(o.id);
  const p=cur();if(!p)return;
  try{if(!await Backend.closeOffer(o.id,false))return}catch(e){TR.seen.delete(o.id);return}
  if(o.status==='accepted'){addCoins(p,o.price);toast(`🤝 ${o.tn||'החבר'} קנה את ${o.pl.name}${o.price?`! ‎+${o.price} נקודות`:'. איזה חבר טוב אתם!'}`)}
  else{if(isCardPl(o.pl)||(p.bench||[]).length<MAX_BENCH){benchAdd(p,o.pl);toast(`${o.tn||'החבר'} לא קיבל את ${o.pl.name}, והוא חזר לספסל שלכם`)}
    else{const back=Math.round((o.pl.cost||0)/2);addCoins(p,back);toast(`${o.pl.name} לא נקנה והספסל מלא, אז קיבלתם ${back} נקודות במקומו`)}}
  save(p);if(!M&&!UI.modal)render();
}
function tradeListen(){
  const p=cur();if(!p||!Backend.watchOffers||UI.view!=='hub'){return}
  const id=Backend.uid||('local-'+p.name);if(TR.unsub&&TR.uid===id)return;if(TR.unsub)TR.unsub();
  TR.uid=id;TR.out=[];TR.inc=[];TR.seen=new Set();
  TR.unsub=Backend.watchOffers(({incoming,outgoing})=>{
    TR.inc=incoming;TR.out=outgoing.filter(o=>o.status==='open'||o.status==='accepted'||o.status==='declined');
    outgoing.filter(o=>o.status==='accepted'||o.status==='declined').forEach(settle);
    tradeShow();
    if(UI.view==='hub'&&UI.tab==='shop'&&!M&&!UI.modal)render();
  });
}
function tradeShow(){
  if(!TR.inc.length||M||UI.modal||UI.view!=='hub')return;
  const o=TR.inc.find(x=>!TR.later||!TR.later.has(x.id));if(!o)return;
  UI.modal={type:'tradeIn',o};renderModal();
}
setInterval(()=>{tradeListen();tradeShow()},5000);

async function trSend(){
  const m=UI.modal,p=cur();if(!m||m.type!=='tradeOut'||m.busy)return;
  if(m.mode==='card')return trSendCard(m,p);
  const b=(p.bench||[]).find(x=>x.id===m.b)||(p.bench||[])[0];if(!b)return;
  const price=Math.round(+($('#tr-price')||{}).value||0);m.price=price;
  if(!(price>=0&&price<=2000)){m.err='המחיר צריך להיות בין 0 ל־2000.';renderModal();return}
  m.busy=true;m.err='';renderModal();
  p.bench=p.bench.filter(x=>x!==b);save(p);
  try{await Backend.sendOffer(m.to,m.name,b,price);UI.modal=null;renderModal();render();toast(`🤝 ההצעה נשלחה ל${m.name}. ${b.name} מחכה לתשובה`)}
  catch(e){p.bench=(p.bench||[]).concat(b);save(p);m.busy=false;m.err=(e&&e.message)||'השליחה נכשלה.';renderModal()}
}
async function trSendCard(m,p){
  const id=m.card;if(!id||!cardN(p,id))return;const k=CARD(id);
  const price=Math.round(+($('#tr-price')||{}).value||0);m.price=price;
  if(!(price>=0&&price<=2000)){m.err='המחיר צריך להיות בין 0 ל־2000.';renderModal();return}
  m.busy=true;m.err='';renderModal();cardTake(p,id);save(p);
  try{await Backend.sendOffer(m.to,m.name,{pos:'CARD',num:0,name:k.name,st:{card:id},cost:0},price);UI.modal=null;renderModal();render();toast(`🤝 הכרטיס של ${k.name} נשלח ל${m.name}`)}
  catch(e){cardAdd(p,id);save(p);m.busy=false;m.err=(e&&e.message)||'השליחה נכשלה.';renderModal()}
}
async function trAnswer(yes){
  const m=UI.modal,p=cur();if(!m||m.type!=='tradeIn'||m.busy)return;const o=m.o;
  if(yes&&(p.coins<o.price||(!isCardPl(o.pl)&&(p.bench||[]).length>=MAX_BENCH)))return;
  m.busy=true;renderModal();
  try{const ok=await Backend.answerOffer(o.id,yes);
    UI.modal=null;renderModal();
    if(!ok){toast('ההצעה כבר לא בתוקף');return}
    if(yes){p.coins-=o.price;benchAdd(p,o.pl);save(p);render();toast(isCardPl(o.pl)?`🃏 ${o.pl.name} נכנס לאלבום שלכם!`:`🎉 ${o.pl.name} הצטרף לספסל שלכם!`);if(typeof confetti==='function')confetti()}
    else toast('סירבתם להצעה. השחקן חוזר ל'+o.fn);
  }catch(e){m.busy=false;m.err='לא הצלחנו לענות. נסו שוב.';renderModal()}
  setTimeout(tradeShow,800);
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="tr_"]');if(!el)return;const m=UI.modal;
  switch(el.dataset.act){
    case 'tr_open':tradeListen();UI.modal={type:'tradeOut',to:el.dataset.u,name:el.dataset.n,team:el.dataset.t,b:null,price:null};renderModal();break;
    case 'tr_pick':if(m&&m.type==='tradeOut'){const b=(cur().bench||[]).find(x=>x.id===el.dataset.b);m.b=el.dataset.b;m.price=b?Math.round(b.cost/2):m.price;renderModal()}break;
    case 'tr_send':trSend();break;
    case 'tr_mode':if(m&&m.type==='tradeOut'){m.mode=el.dataset.m;m.price=null;m.err='';renderModal()}break;
    case 'tr_card':if(m&&m.type==='tradeOut'){m.card=el.dataset.k;m.price=null;renderModal()}break;
    case 'tr_yes':trAnswer(true);break;
    case 'tr_no':trAnswer(false);break;
    case 'tr_later':if(m&&m.o){TR.later=TR.later||new Set();TR.later.add(m.o.id)}UI.modal=null;renderModal();toast('ההצעה תחכה. היא תופיע שוב בכניסה הבאה');break;
    case 'tr_cancel':{const o=TR.out.find(x=>x.id===el.dataset.k);if(!o)break;el.disabled=true;
      Backend.closeOffer(o.id,true).then(ok=>{if(!ok){toast('החבר כבר ענה על ההצעה');return}TR.seen.add(o.id);const p=cur();
        if(isCardPl(o.pl)||(p.bench||[]).length<MAX_BENCH)benchAdd(p,o.pl);else addCoins(p,Math.round((o.pl.cost||0)/2));save(p);toast(o.pl.name+' חזר אליכם');render()}).catch(()=>{toast('הביטול נכשל. נסו שוב');el.disabled=false});break}
  }
});
