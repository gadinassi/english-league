"use strict";
/* ============ SHOP: extra categories (coaches, stadium, boosters, match balls) ============
   Loaded after app.js. Effects are applied in app.js:
   coaches -> ratings(), stadium -> shotP() and endMatch(), boosters -> startLesson()/answer(), balls -> draw(). */
const SHOP_ICONS={
 whistle:'<svg class="ico" viewBox="0 0 24 24"><circle cx="9" cy="14" r="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 10l8-4v4l-6 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="9" cy="14" r="1.6" fill="currentColor"/></svg>',
 board:'<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 21h8M12 17v4M7 13l3-4 3 3 4-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 fans:'<svg class="ico" viewBox="0 0 24 24"><circle cx="7" cy="8" r="2.5" fill="currentColor"/><circle cx="17" cy="8" r="2.5" fill="currentColor"/><circle cx="12" cy="6" r="2.5" fill="currentColor"/><path d="M2 20c0-4 2-7 5-7s5 3 5 7M12 20c0-4 2-7 5-7s5 3 5 7M7 14c1-3 3-5 5-5s4 2 5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 drum:'<svg class="ico" viewBox="0 0 24 24"><ellipse cx="12" cy="9" rx="8" ry="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 9v7c0 1.7 3.6 3 8 3s8-1.3 8-3V9M6 3l4 5M18 3l-4 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 money:'<svg class="ico" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 9v6M18 9v6" stroke="currentColor" stroke-width="2"/></svg>',
 x2:'<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor" opacity=".18"/><text x="12" y="16.5" text-anchor="middle" font-family="Oxanium,monospace" font-weight="800" font-size="11" fill="currentColor">x2</text></svg>',
 clover:'<svg class="ico" viewBox="0 0 24 24"><g fill="currentColor"><circle cx="9" cy="8" r="3.6"/><circle cx="15" cy="8" r="3.6"/><circle cx="9" cy="14" r="3.6"/><circle cx="15" cy="14" r="3.6"/></g><path d="M12 13c1 4 2 6 4 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 gym:'<svg class="ico" viewBox="0 0 24 24"><path d="M6 7v10M18 7v10M3 9.5v5M21 9.5v5M6 12h12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
 video:'<svg class="ico" viewBox="0 0 24 24"><rect x="2" y="6" width="14" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 10l6-3v10l-6-3z" fill="currentColor"/></svg>',
 scout:'<svg class="ico" viewBox="0 0 24 24"><circle cx="7" cy="14" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="14" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 14h2M5 10l2-5h3M19 10l-2-5h-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 bus:'<svg class="ico" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2 11h20M8 5v6M14 5v6" stroke="currentColor" stroke-width="2"/><circle cx="7" cy="18" r="2" fill="currentColor"/><circle cx="17" cy="18" r="2" fill="currentColor"/></svg>',
 grass:'<svg class="ico" viewBox="0 0 24 24"><path d="M3 20c2-5 3-9 3-13M8 20c0-4 1-7 3-10M13 20c0-5 2-9 5-12M18 20c0-3 1-5 3-7M2 20h20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 ticket2:'<svg class="ico" viewBox="0 0 24 24"><path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 9v6M9 12h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'};

// One-time purchases stored in p.items[k] = true
const SHOP_ONCE={
 coaches:{title:'עוזרי מאמן',note:'כל עוזר מחזק תחום אחד בקבוצה לתמיד. את המאמן הראשי מחתימים בעמוד הקבוצה, בניהול המועדון.',items:[
  {k:'attcoach',name:'מאמן התקפה',desc:'‎+4 לדירוג ההתקפה.',cost:500,icon:'whistle'},
  {k:'midcoach',name:'מאמן קישור',desc:'‎+4 לדירוג הקישור, כלומר יותר הזדמנויות במשחק.',cost:500,icon:'board'},
  {k:'defcoach',name:'מאמן הגנה',desc:'‎+4 לדירוג ההגנה.',cost:450,icon:'shield'},
  {k:'gkcoach',name:'מאמן שוערים',desc:'‎+4 לדירוג השער.',cost:450,icon:'glove'}]},
 stadium:{title:'אצטדיון ואוהדים',note:'משדרגים את הבית של הקבוצה.',items:[
  {k:'fans',name:'יציע אוהדים',desc:'האוהדים דוחפים קדימה: ‎+4% לסיכוי לגול שלכם.',cost:400,icon:'fans'},
  {k:'drums',name:'תופי אוהדים',desc:'הרעש מלחיץ את היריב: ‎-4% לסיכויי היריב.',cost:400,icon:'drum'},
  {k:'sponsor',name:'נותן חסות',desc:'‎+25% נקודות על כל משחק בליגה.',cost:700,icon:'money'},
  {k:'bus',name:'אוטובוס הקבוצה',desc:'הקבוצה מגיעה רעננה: בלי עונש במשחקי חוץ, והשחקנים מתעייפים ‎15% לאט יותר. האוטובוס גם מגיע לאצטדיון בתחילת כל משחק.',cost:900,icon:'bus'},
  {k:'pitchpro',name:'דשא מקצועי',desc:'מגרש חלק, מסירות מדויקות: ‎+3 לדירוג הקישור.',cost:550,icon:'grass'}]},
 staff:{title:'צוות מקצועי',note:'אנשי מקצוע שעובדים עם הקבוצה כל העונה.',items:[
  {k:'fitcoach',name:'מאמן כושר',desc:'השחקנים רצים יותר: ‎+2 לכל הדירוגים.',cost:650,icon:'gym'},
  {k:'analyst',name:'אנליסט וידאו',desc:'לומדים את השוער היריב: ‎+5% לסיכוי לגול בכל בעיטה.',cost:600,icon:'video'},
  {k:'scout',name:'סקאוט מילים',desc:'‎+10% נקודות על כל תשובה נכונה בסבבי לימוד.',cost:800,icon:'scout'}]}};

// Consumables
const BOOSTS=[
 {k:'double',name:'בוסטר נקודות x2',desc:'סבב הלימוד הבא שווה פי 2 נקודות. נכנס לפעולה לבד. עד 3 במלאי.',cost:150,icon:'x2'},
 {k:'ticket',name:'כרטיס למשחק',desc:'כרטיס נוסף למשחק בליגה, בלי לחכות לסבב לימוד.',cost:180,icon:'ticket2'}];
const MAX_BOOSTS=3,MAX_LUCKY=3;
BOOSTS.push({k:'lucky',name:'תלתן מזל',desc:'במשחק הבא בליגה תקבלו הזדמנות נוספת לבעוט. עד 3 במלאי.',cost:200,icon:'clover'});

// Goal celebrations for your scorer (see startCel in match-fx.js). jump and plane are free.
const CELS={jump:{name:'קפיצות שמחה',cost:0,ico:'🙌'},plane:{name:'המטוס',cost:0,ico:'✈️'},slide:{name:'החלקת ברכיים',cost:200,ico:'🦵'},
  dance:{name:'ריקוד ניצחון',cost:250,ico:'💃'},flip:{name:'סלטה באוויר',cost:300,ico:'🤸'}};
const ownsCel=(p,k)=>!CELS[k].cost||(p.cels||[]).includes(k);
function myCelebration(){const p=cur();const own=Object.keys(CELS).filter(k=>p&&ownsCel(p,k));
  return p&&p.celSel&&own.includes(p.celSel)?p.celSel:pick(own)}

// Match balls (cosmetic). draw(g,r) paints the ball centred at 0,0.
const BALLS={
 classic:{name:'כדור קלאסי',cost:0,sw:'radial-gradient(#fff 55%,#ddd)'},
 gold:{name:'כדור זהב',cost:150,sw:'radial-gradient(#fff3b0,#d4a017)'},
 fire:{name:'כדור אש',cost:200,sw:'radial-gradient(#ffe066,#ff6a00 60%,#b3200e)'},
 rainbow:{name:'כדור קשת',cost:250,sw:'conic-gradient(#e53935,#fb8c00,#fdd835,#43a047,#1e88e5,#8e24aa,#e53935)'},
 ice:{name:'כדור קרח',cost:200,sw:'radial-gradient(#ffffff,#9fd8ff 60%,#3d8fd1)'},
 retro:{name:'כדור עור רטרו',cost:180,sw:'radial-gradient(#e0a96d,#8b5a2b 70%,#5a3518)'},
 neon:{name:'כדור ניאון',cost:220,sw:'radial-gradient(#eaffd0,#39ff14 55%,#0a8f3c)'},
 galaxy:{name:'כדור גלקסיה',cost:260,sw:'radial-gradient(#c9a6ff,#5b2aa8 55%,#12082a)'}};
function ballFill(g,kind,r){
  if(typeof evBallFill==='function'){const f=evBallFill(g,kind,r);if(f)return f}
  if(kind==='gold'){const gr=g.createRadialGradient(-r*.3,-r*.3,1,0,0,r);gr.addColorStop(0,'#fff3b0');gr.addColorStop(1,'#d4a017');return gr}
  if(kind==='fire'){const gr=g.createRadialGradient(-r*.2,-r*.2,1,0,0,r);gr.addColorStop(0,'#ffe066');gr.addColorStop(.6,'#ff6a00');gr.addColorStop(1,'#b3200e');return gr}
  if(kind==='ice'){const gr=g.createRadialGradient(-r*.3,-r*.3,1,0,0,r);gr.addColorStop(0,'#ffffff');gr.addColorStop(.6,'#9fd8ff');gr.addColorStop(1,'#3d8fd1');return gr}
  if(kind==='retro'){const gr=g.createRadialGradient(-r*.3,-r*.3,1,0,0,r);gr.addColorStop(0,'#e0a96d');gr.addColorStop(.7,'#8b5a2b');gr.addColorStop(1,'#5a3518');return gr}
  if(kind==='neon'){const gr=g.createRadialGradient(-r*.3,-r*.3,1,0,0,r);gr.addColorStop(0,'#eaffd0');gr.addColorStop(.55,'#39ff14');gr.addColorStop(1,'#0a8f3c');return gr}
  if(kind==='galaxy'){const gr=g.createRadialGradient(-r*.3,-r*.3,1,0,0,r);gr.addColorStop(0,'#c9a6ff');gr.addColorStop(.55,'#5b2aa8');gr.addColorStop(1,'#12082a');return gr}
  if(kind==='rainbow'&&g.createConicGradient){const gr=g.createConicGradient(0,0,0);['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa','#e53935'].forEach((c,i)=>gr.addColorStop(i/6,c));return gr}
  return '#fff';
}

const shopIcon=k=>SHOP_ICONS[k]||I[k]||'';
const owns=(p,k)=>!!(p.items&&p.items[k]);
function priceTag(cost){return `<div class="price">${cost?I.coin+`<span class="num">${cost}</span>`:'חינם'}</div>`}
function buyBtn(p,act,k,cost,label){const can=p.coins>=cost;return `<button class="btn small ${can?'green':''}" data-act="${act}" data-k="${k}" ${can?'':'disabled'}>${label||'קנייה'}</button>`}

function shopExtra(p){
  const once=Object.values(SHOP_ONCE).map(sec=>`<h3 class="shop-group">${sec.title}</h3><p class="muted shop-note">${sec.note}</p><div class="shop-grid">${sec.items.map(it=>
    `<div class="item"><div class="ihead"><div class="iicon">${shopIcon(it.icon)}</div><div><b>${it.name}</b>${priceTag(it.cost)}</div></div>
     <p>${it.desc}</p><div class="buyrow">${owns(p,it.k)?'<span class="badge on">נרכש</span>':buyBtn(p,'buyItem',it.k,it.cost)}</div></div>`).join('')}</div>`).join('');
  const boosts=BOOSTS.map(b=>{
    const have=b.k==='double'?(p.boosts||0):b.k==='lucky'?(p.lucky||0):p.tickets;const max=b.k==='double'?MAX_BOOSTS:b.k==='lucky'?MAX_LUCKY:MAX_TICKETS;
    return `<div class="item"><div class="ihead"><div class="iicon">${shopIcon(b.icon)}</div><div><b>${b.name}</b>${priceTag(b.cost)}</div></div>
     <p>${b.desc}</p><p style="font-size:13px">במלאי: <b class="num">${have}</b> מתוך <span class="num">${max}</span></p>
     <div class="buyrow">${have>=max?'<span class="badge on">המלאי מלא</span>':buyBtn(p,'buyBoost',b.k,b.cost)}</div></div>`}).join('');
  const balls=Object.entries(BALLS).filter(([k,b])=>typeof ballVisible!=='function'||ballVisible(p,k,b)).map(([k,b])=>{const own=k==='classic'||(p.balls||[]).includes(k);const on=(p.ball||'classic')===k;
    return `<div class="item"><div class="ihead"><div class="iicon ballsw" style="background:${b.sw}"></div><div><b>${b.name}</b>${priceTag(b.cost)}</div></div>
     <div class="buyrow">${on?'<span class="badge on">במשחק עכשיו</span>':own?`<button class="btn small" data-act="useBall" data-k="${k}">לשחק איתו</button>`:buyBtn(p,'buyBall',k,b.cost)}</div></div>`}).join('');
  const sel=p.celSel&&ownsCel(p,p.celSel)?p.celSel:'';
  const cels=Object.entries(CELS).map(([k,c])=>{const own=ownsCel(p,k);
    return `<div class="item"><div class="ihead"><div class="iicon celico">${c.ico}</div><div><b>${c.name}</b>${priceTag(c.cost)}</div></div>
     <div class="buyrow">${!own?buyBtn(p,'buyCel',k,c.cost):sel===k?'<span class="badge on">החגיגה שלכם</span>':`<button class="btn small" data-act="useCel" data-k="${k}">לבחור</button>`}</div></div>`}).join('');
  return `${typeof shopTransfers==='function'?shopTransfers(p):''}${once}
   <h3 class="shop-group">חגיגות גול</h3><p class="muted shop-note">מה החלוץ שלכם עושה אחרי גול. ${sel?`<button class="linkbtn" data-act="useCel" data-k="">חגיגה אקראית מהחגיגות שלכם</button>`:'עכשיו: חגיגה אקראית מהחגיגות שלכם.'}</p><div class="shop-grid">${cels}</div>
   <h3 class="shop-group">בוסטרים</h3><p class="muted shop-note">חד-פעמיים: משתמשים, ואפשר לקנות שוב.</p><div class="shop-grid">${boosts}</div>
   <h3 class="shop-group">כדורים</h3><p class="muted shop-note">הכדור שמופיע במשחקים שלכם.</p><div class="shop-grid">${balls}</div>`;
}

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="buyItem"],[data-act="buyBoost"],[data-act="buyBall"],[data-act="useBall"],[data-act="buyCel"],[data-act="useCel"]');if(!el)return;
  const p=cur();if(!p)return;const k=el.dataset.k;
  switch(el.dataset.act){
    case 'buyItem':{const it=Object.values(SHOP_ONCE).flatMap(s=>s.items).find(x=>x.k===k);if(!it||owns(p,k)||p.coins<it.cost)return;
      p.coins-=it.cost;p.items=Object.assign({},p.items,{[k]:true});toast(it.name+' הצטרף לקבוצה');break}
    case 'buyBoost':{const b=BOOSTS.find(x=>x.k===k);if(!b||p.coins<b.cost)return;
      if(k==='double'){if((p.boosts||0)>=MAX_BOOSTS)return;p.boosts=(p.boosts||0)+1;toast('בוסטר x2 נוסף. הוא יופעל בסבב הלימוד הבא')}
      else if(k==='lucky'){if((p.lucky||0)>=MAX_LUCKY)return;p.lucky=(p.lucky||0)+1;toast('🍀 תלתן מזל נוסף. הוא יופעל במשחק הבא')}
      else{if(p.tickets>=MAX_TICKETS)return;p.tickets++;toast('כרטיס נוסף למשחק')}
      p.coins-=b.cost;break}
    case 'buyBall':{const b=BALLS[k];if(!b||p.coins<b.cost||(p.balls||[]).includes(k))return;
      p.coins-=b.cost;p.balls=(p.balls||[]).concat(k);p.ball=k;toast(b.name+' נרכש');break}
    case 'useBall':if(!BALLS[k])return;p.ball=k;break;
    case 'buyCel':{const c=CELS[k];if(!c||ownsCel(p,k)||p.coins<c.cost)return;p.coins-=c.cost;p.cels=(p.cels||[]).concat(k);p.celSel=k;toast(c.name+' נרכשה! תראו אותה בגול הבא');break}
    case 'useCel':if(k&&(!CELS[k]||!ownsCel(p,k)))return;p.celSel=k;break;
  }
  save(p);render();
});
