"use strict";
/* ============ CLUB CAMPUS: walk into the places of your club and buy more things there ============
   Team tab > "ניהול המועדון" shows a tile for every place: stadium, training ground, medical centre, youth academy,
   the new hotel and the bus garage. A built place can be entered (a picture of it, its level, its items); a place that
   is not built yet shows how to get it. Items bought here are stored in p.items like every shop item, and some are
   old shop items that now also have a home (coaches, fans, scout...). Effects hook into shotP / tacticDrain (wrapped),
   trainBonus, medLoss and the lesson points (small edits in club.js / app.js).
   Buying goes through the usual confirmation window (buy.js, act "cpBuy"). */

// the hotel is a new facility with three levels, built like the other facilities (club page, buyFac)
FAC.hotel={n:'מלון הקבוצה',ico:'🏨',d:lv=>lv?`השחקנים ישנים טוב לפני המשחק: מתעייפים ${lv*5}% לאט יותר.`:'השחקנים ישנים טוב לפני המשחק ומתעייפים לאט יותר.'};

const CP_ITEMS={
  c_cones:{n:'קונוסים ומכשולים',ico:'🔶',cost:300,d:'האימון היומי שווה ‎+2 נקודות נוספות.'},
  c_goals:{n:'שערי אימון',ico:'🥅',cost:400,d:'מתרגלים בעיטות כל יום: ‎+2% לסיכוי לגול בכל בעיטה.'},
  c_vest:{n:'אפודי GPS',ico:'🦺',cost:350,d:'המאמן רואה מי עייף: השחקנים מתעייפים ‎8% לאט יותר.'},
  c_icebath:{n:'אמבט קרח',ico:'🧊',cost:300,d:'התאוששות מהירה: השחקנים מתעייפים ‎6% לאט יותר.'},
  c_firstaid:{n:'ערכת עזרה ראשונה',ico:'🩹',cost:250,d:'כשיש פציעה, הכוח של השחקן יורד ב-1 פחות.'},
  c_tutor:{n:'מורה פרטי',ico:'👩‍🏫',cost:600,d:'‎+5% נקודות על כל תשובה נכונה בסבבי לימוד.'},
  c_chef:{n:'שף תזונאי',ico:'🥗',cost:400,d:'ארוחות מדויקות לפני משחק: ‎+2% לסיכוי לגול בכל בעיטה.'},
  c_spa:{n:'ספא ועיסוי',ico:'💆',cost:450,d:'שרירים רפויים: השחקנים מתעייפים ‎6% לאט יותר.'},
  c_gold:{n:'צבע זהב לאוטובוס',ico:'✨',cost:250,d:'האוטובוס מגיע לאצטדיון בצבע זהב. רק מראה.'},
  c_studs:{n:'נעלי פקקים לכל מזג אוויר',ico:'👟',cost:350,d:'גשם ושלג כבר לא מפריעים לבעיטות שלכם.'},
  c_busvid:{n:'מסך וידאו באוטובוס',ico:'📺',cost:500,d:'צופים בוידאו בדרך למשחק: ‎+2% לסיכוי לגול בכל בעיטה.'}};
const CP_PLACES=[
  {k:'stadium',n:'האצטדיון',ico:'🏟️',built:p=>typeof hasStad==='function'&&hasStad(p),lvl:p=>typeof stLv==='function'?stLv(p,'main'):0,
    info:'הבית של הקבוצה. כאן הקהל שלכם, ומשם יוצאים למשחקי בית.',need:'אצטדיון בונים בלשונית "האצטדיון" בעמוד הקבוצה.',go:'teamSeg:stadium',goTxt:'🏗️ לאצטדיון המלא',items:['fans','drums','sponsor','pitchpro']},
  {k:'ground',fac:'ground',n:'מגרש אימונים',ico:'🥅',info:'כאן מתאמנים כל יום ומחזקים את הקבוצה.',items:['c_cones','c_goals','c_studs','c_vest','attcoach','midcoach','defcoach','gkcoach']},
  {k:'medical',fac:'medical',n:'מרכז רפואי',ico:'🏥',info:'מטפלים בפציעות ומחזירים שחקנים לכושר.',items:['c_icebath','c_firstaid','fitcoach']},
  {k:'academy',fac:'academy',n:'אקדמיית נוער',ico:'🎓',info:'כישרונות צעירים, ובין השיעורים גם לימודים.',items:['c_tutor','scout']},
  {k:'hotel',fac:'hotel',n:'מלון הקבוצה',ico:'🏨',info:'הקבוצה ישנה במלון לפני כל משחק, ומגיעה רעננה.',items:['c_chef','c_spa']},
  {k:'garage',n:'מוסך האוטובוס',ico:'🚌',built:p=>!!(p.items&&p.items.bus),lvl:p=>p.items&&p.items.bus?1:0,info:'האוטובוס של הקבוצה מחכה כאן בין המשחקים.',need:'האוטובוס נקנה בחנות, בלשונית "אצטדיון ואווירה".',go:'tab:shop',goTxt:'🛒 לחנות',items:['c_gold','c_busvid','analyst']}];
const cpPlace=k=>CP_PLACES.find(x=>x.k===k);
const cpBuilt=(p,pl)=>pl.fac?facLv(p,pl.fac)>0:pl.built(p);
const cpLv=(p,pl)=>pl.fac?facLv(p,pl.fac):pl.lvl(p);
const cpItem=k=>CP_ITEMS[k]?{k,act:'cpBuy',...CP_ITEMS[k]}:(()=>{const it=Object.values(SHOP_ONCE).flatMap(s=>s.items).find(x=>x.k===k);return it?{k,act:'buyItem',n:it.name,cost:it.cost,d:it.desc,ico:shopIcon(it.icon),svg:true}:null})();

/* ---------- pictures of the places (small animated SVG scenes) ---------- */
function cpScene(k,col,lv){
  const day='<defs><linearGradient id="cpsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa7e8"/><stop offset="1" stop-color="#cfe9ff"/></linearGradient><linearGradient id="cpnight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1a35"/><stop offset="1" stop-color="#27406e"/></linearGradient></defs>';
  const grass='<rect y="112" width="360" height="38" fill="#2f9b55"/><rect y="112" width="360" height="5" fill="#1f7a40"/>';
  const wrap=b=>`<svg viewBox="0 0 360 150" class="cpsvg" role="img" aria-hidden="true">${day}${b}</svg>`;
  if(k==='ground')return wrap(`<rect width="360" height="112" fill="url(#cpsky)"/>${grass}
    <path d="M20 112h320M60 112l-30 38M300 112l30 38" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none"/>
    <g fill="#ff8a1f">${[70,110,150,190].map(x=>`<path d="M${x} 128l8-20 8 20z"/>`).join('')}</g>
    <rect x="270" y="78" width="60" height="38" fill="none" stroke="#fff" stroke-width="3"/><path d="M270 78l-10 10v28M330 78l10 10v28" stroke="#fff" stroke-width="2" fill="none"/>
    <g class="cpball"><circle cx="40" cy="120" r="9" fill="#fff" stroke="#222" stroke-width="1.5"/><path d="M40 114l5 4-2 6h-6l-2-6z" fill="#222"/></g>
    <circle cx="60" cy="30" r="14" fill="#ffe57a"/>`);
  if(k==='medical')return wrap(`<rect width="360" height="112" fill="url(#cpsky)"/>${grass}
    <rect x="90" y="40" width="150" height="76" fill="#f4f6f8" stroke="#c9d3dc" stroke-width="2"/><rect x="90" y="34" width="150" height="10" fill="#d9e2ea"/>
    <rect x="152" y="52" width="26" height="26" rx="4" fill="#e03b3b"/><path d="M165 56v18M156 65h18" stroke="#fff" stroke-width="6"/>
    ${[100,128,198,220].map(x=>`<rect x="${x}" y="88" width="14" height="14" fill="#8fc3ec"/>`).join('')}
    <g class="cpamb"><rect x="260" y="92" width="60" height="22" rx="5" fill="#fff" stroke="#bbb"/><rect x="300" y="84" width="22" height="30" rx="4" fill="#fff" stroke="#bbb"/><path d="M280 98v10M275 103h10" stroke="#e03b3b" stroke-width="4"/><circle cx="276" cy="115" r="6" fill="#222"/><circle cx="308" cy="115" r="6" fill="#222"/><rect class="cplight" x="284" y="86" width="10" height="5" fill="#ff3b3b"/></g>`);
  if(k==='academy')return wrap(`<rect width="360" height="112" fill="url(#cpsky)"/>${grass}
    <rect x="80" y="46" width="200" height="70" fill="#c4553b"/><path d="M70 46l110-30 110 30z" fill="#7a2e1d"/><rect x="160" y="78" width="40" height="38" rx="3" fill="#5a3a24"/>
    ${[96,124,214,242].map(x=>`<rect x="${x}" y="62" width="22" height="22" fill="#ffe9a8" stroke="#7a2e1d" stroke-width="2"/>`).join('')}
    <path d="M150 36l30-14 30 14-30 14z" fill="#222"/><path d="M165 44v10q15 8 30 0v-10" fill="#333"/><path d="M210 36v16" stroke="#ffcf3a" stroke-width="2"/>
    <g class="cpbook"><rect x="40" y="100" width="22" height="16" fill="${col}"/><rect x="42" y="102" width="18" height="3" fill="#fff"/></g>`);
  if(k==='hotel'){const wins=[];for(let r=0;r<4;r++)for(let c=0;c<5;c++)wins.push(`<rect class="cpwin w${(r*5+c)%4}" x="${112+c*30}" y="${30+r*20}" width="18" height="12" fill="#ffd66b"/>`);
    return wrap(`<rect width="360" height="150" fill="url(#cpnight)"/><circle cx="300" cy="28" r="12" fill="#f5f1d6"/><g fill="#fff">${[[40,20],[80,50],[250,18],[330,70],[20,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4"/>`).join('')}</g>
    <rect y="116" width="360" height="34" fill="#1b2a24"/><rect x="100" y="18" width="160" height="98" fill="#40506a"/><rect x="100" y="18" width="160" height="8" fill="#2a3750"/>${wins.join('')}
    <rect x="160" y="92" width="40" height="24" fill="#1d2433"/><rect x="132" y="6" width="96" height="14" rx="4" fill="#d4413f"/><text x="180" y="17" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="sans-serif">HOTEL</text>`)}
  if(k==='garage')return wrap(`<rect width="360" height="112" fill="url(#cpsky)"/><rect y="112" width="360" height="38" fill="#4a4f57"/><path d="M0 130h360" stroke="#ffd34a" stroke-width="3" stroke-dasharray="18 14"/>
    <rect x="20" y="30" width="320" height="82" fill="#9aa5b1"/><rect x="40" y="46" width="280" height="66" fill="#2b323b"/>
    <g class="cpbus"><rect x="70" y="62" width="190" height="44" rx="9" fill="#f1f4f7"/><rect x="70" y="86" width="190" height="9" fill="${col}"/>${[84,112,140,168,196].map(x=>`<rect x="${x}" y="68" width="22" height="14" rx="3" fill="#24313f"/>`).join('')}<rect x="226" y="68" width="30" height="22" rx="4" fill="#24313f"/><circle cx="108" cy="108" r="9" fill="#111"/><circle cx="224" cy="108" r="9" fill="#111"/><circle cx="108" cy="108" r="4" fill="#aaa"/><circle cx="224" cy="108" r="4" fill="#aaa"/></g>`);
  // stadium
  return wrap(`<rect width="360" height="150" fill="url(#cpnight)"/><ellipse cx="180" cy="112" rx="150" ry="26" fill="#2f9b55"/><path d="M30 112q150-110 300 0v14q-150-100-300 0z" fill="#9aa5b1"/><path d="M52 108q128-86 256 0" stroke="#ffd66b" stroke-width="3" fill="none" stroke-dasharray="3 7"/>
    <g fill="#fffbe0">${[40,150,210,320].map(x=>`<rect x="${x}" y="22" width="10" height="26"/><circle cx="${x+5}" cy="20" r="8" opacity=".6"/>`).join('')}</g><rect x="140" y="106" width="80" height="2" fill="#fff" opacity=".7"/>`);
}

/* ---------- the place window ---------- */
(window.MODALS=window.MODALS||{}).campus=m=>{
  const p=cur(),pl=cpPlace(m.k);if(!pl)return '';const built=cpBuilt(p,pl),lv=cpLv(p,pl),col=safeColor(p.color);
  const items=pl.items.map(cpItem).filter(Boolean);
  const itemHtml=items.map(it=>{const own=!!(p.items&&p.items[it.k]);
    const btn=own?'<span class="badge on">נרכש</span>':`<button class="btn small ${p.coins>=it.cost?'green':''}" data-act="${it.act}" data-k="${it.k}" ${p.coins>=it.cost?'':'disabled'}>קנייה · <span class="num">${it.cost}</span></button>`;
    return `<div class="cpitem ${own?'own':''}"><div class="cpico">${it.ico}</div><div class="cpbody"><b>${esc(it.n)}</b><small>${esc(it.d)}</small></div><div class="cpbuy">${btn}</div></div>`}).join('');
  let head;
  if(!built){
    const f=pl.fac&&FAC[pl.fac],cost=pl.fac?FAC_COST[0]:0;
    head=`<p class="cplock">🔒 עדיין לא נבנה. ${pl.fac?`אפשר לבנות עכשיו ב-<span class="num">${cost}</span> נקודות, ואז להיכנס ולקנות בפנים.`:esc(pl.need)}</p>
      ${pl.fac?`<button class="btn primary" data-act="buyFac" data-k="${pl.fac}" ${p.coins>=cost?'':'disabled'}>🏗️ בנייה · <span class="num">${cost}</span></button>`:`<button class="btn primary" data-act="cpGo" data-k="${pl.k}">${pl.goTxt}</button>`}`;
  }else{
    const f=pl.fac&&FAC[pl.fac],max=pl.fac&&lv>=FAC_MAX,cost=pl.fac&&FAC_COST[lv];
    head=`<p>${esc(pl.info)}</p>${f?`<p class="cpeff"><span class="lvl">${[1,2,3].map(i=>`<i class="${i<=lv?'on':''}"></i>`).join('')}</span> <b>רמה ${lv} מתוך ${FAC_MAX}</b></p><p class="muted" style="margin-top:0">${esc(f.d(lv))}</p>
      ${max?'':`<button class="btn small" data-act="buyFac" data-k="${pl.fac}" ${p.coins>=cost?'':'disabled'}>⬆️ שדרוג לרמה ${lv+1} · <span class="num">${cost}</span></button>`}`:''}${pl.go?`<button class="btn small ghost" data-act="cpGo" data-k="${pl.k}">${pl.goTxt}</button>`:''}`;
  }
  return `<div class="modal-bg" data-act="closeModalBg"><div class="modal cpmodal" role="dialog" aria-labelledby="cp-t">
    <div class="cpscene">${cpScene(pl.k,col,lv)}<span class="cpcoins">${I.coin}<span class="num">${fmt(p.coins)}</span></span></div>
    <h2 id="cp-t">${pl.ico} ${esc(pl.n)}</h2>${head}
    <h3 class="cph">${built?'פריטים לקנייה כאן':'מה יהיה אפשר לקנות כאן'}</h3><div class="cpitems ${built?'':'locked'}">${itemHtml}</div>
    <div class="actions"><button class="btn ghost" data-act="closeModal">⬅️ יציאה מהמקום</button></div></div></div>`;
};

/* ---------- tiles on the club page ---------- */
function cpTiles(p){
  return `<div class="box cpbox"><h3>🏘️ מתחם המועדון</h3><p class="muted" style="margin:0 0 10px">לחצו על מקום כדי להיכנס אליו ולקנות בו פריטים.</p>
   <div class="cptiles">${CP_PLACES.map(pl=>{const b=cpBuilt(p,pl),lv=cpLv(p,pl);
     return `<button class="cptile ${b?'':'off'}" data-act="cpOpen" data-k="${pl.k}"><span class="cpt-ico">${pl.ico}</span><b>${pl.n}</b><small>${b?(pl.fac?`רמה ${lv}/${FAC_MAX}`:'נבנה'):'🔒 לא נבנה'}</small></button>`}).join('')}</div></div>`}
const _rcl=window.renderClub;
window.renderClub=function(){
  const html=_rcl.apply(this,arguments),mark='<div class="box"><h3>📋 טקטיקה',i=html.indexOf(mark);
  try{const t=cpTiles(cur());return i<0?html+t:html.slice(0,i)+t+html.slice(i)}catch(e){return html}};

/* ---------- clicks ---------- */
(typeof BUY_ACTS!=='undefined')&&BUY_ACTS.push('cpBuy');
const _bi=window.buyInfo;
window.buyInfo=function(p,act,k){
  if(act==='cpBuy'){const it=CP_ITEMS[k];if(!it||(p.items&&p.items[k]))return null;return {ico:it.ico,name:it.n,cost:it.cost,what:it.d,rows:[['לכמה זמן','לתמיד. קונים פעם אחת והוא נשאר במועדון']]}}
  return _bi.apply(this,arguments)};
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');if(!el||el.disabled)return;const act=el.dataset.act,k=el.dataset.k,p=cur();
  if(act==='cpOpen'){UI.cpBack=k;UI.modal={type:'campus',k};renderModal();return}
  if(act==='cpGo'){const pl=cpPlace(k);UI.modal=null;UI.cpBack=null;renderModal();
    if(pl.go.startsWith('teamSeg:')){UI.tab='team';UI.teamSeg=pl.go.split(':')[1]}else if(pl.go.startsWith('tab:')){UI.tab=pl.go.split(':')[1];UI.shopTab='stad'}render();return}
  if(act==='cpBuy'&&el.dataset.ok){const it=CP_ITEMS[k];if(!it||(p.items&&p.items[k])||p.coins<it.cost)return;
    p.coins-=it.cost;p.items=p.items||{};p.items[k]=true;save(p);toast('נרכש: '+it.n);render()}
});
// after buying (or cancelling) inside a place, come back into the same place
window.addEventListener('click',e=>{
  const el=e.target.closest&&e.target.closest('[data-act]');if(!el||!UI.cpBack)return;const a=el.dataset.act,k=UI.cpBack;
  if(a==='buyConfirm'||((a==='closeModal'||a==='closeModalBg')&&UI.modal&&UI.modal.type==='buy'))setTimeout(()=>{UI.modal={type:'campus',k};renderModal()},0);
  else if((a==='closeModal'||a==='closeModalBg')&&UI.modal&&UI.modal.type==='campus')UI.cpBack=null;
  else if(['buyFac','buyItem'].includes(a)&&el.dataset.ok){setTimeout(()=>{if(UI.cpBack){UI.modal={type:'campus',k:UI.cpBack};renderModal()}},0)}
},true);

/* ---------- effects of the items ---------- */
const _shotP=window.shotP;
window.shotP=function(side){let v=_shotP.apply(this,arguments);
  if(side===0){const it=(cur()||{}).items||{};v+=(it.c_goals?.02:0)+(it.c_chef?.02:0)+(it.c_busvid?.02:0)}return clamp(v,.03,.95)};
const _td=window.tacticDrain;
window.tacticDrain=function(){let d=_td.apply(this,arguments);const p=cur(),it=p.items||{};
  d*=(1-.05*facLv(p,'hotel'))*(it.c_vest?.92:1)*(it.c_icebath?.94:1)*(it.c_spa?.94:1);return d};
