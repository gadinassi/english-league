"use strict";
/* ============ AWAY KIT: a second kit, worn in away games and whenever our colour is too close to the opponent's ============
   Loaded after stadium.js. Shop -> awayShop(p) (after the kits). Match start: wraps stadMatchStart (which decides the
   venue) and repaints our players. p.away = {c: colour, kit: design (one of the kits you own), clash: also on a colour clash}. */
const AWAY_COST=200;
const AWAY_COLORS=['#f4f4f4','#1b1b1b','#f2c230','#5ab4e6','#d4413f','#2c5bd6','#1c9a52','#e07b16','#7b3fc4','#0e8f8f','#c2338a','#8a5a2b'];
const awayOf=p=>p.away&&p.away.own?p.away:null;
const colorDist=(a,b)=>{const x=hexRgb(a),y=hexRgb(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])};
const colorClash=(a,b)=>colorDist(a,b)<120;
// the first away colour that does not clash with the home colour
const awayDefault=p=>AWAY_COLORS.find(c=>!colorClash(c,p.color))||'#f4f4f4';
function kitSwatch(c,k){c=safeColor(c);
  return k==='stripes'?`repeating-linear-gradient(90deg,${c} 0 8px,#fff 8px 16px)`:k==='hoops'?`repeating-linear-gradient(0deg,${c} 0 7px,#fff 7px 13px)`
    :k==='neon'?'linear-gradient(135deg,#39ff14,#00e5ff)':k==='flame'?'linear-gradient(0deg,#b3200e,#ff5e1a,#ffde59)':k==='gold'?'linear-gradient(135deg,#ffe08a,#b8860b)':k==='galaxy'?'radial-gradient(#7b3fc4,#12082a)':c}
const kShirt=(c,k,label)=>`<div class="kshirt"><span style="background:${kitSwatch(c,k)}"></span><small>${label}</small></div>`;

function awayShop(p){
  const A=awayOf(p);
  if(!A)return `<h3 class="shop-group">תלבושת חוץ</h3><div class="shop-grid"><div class="item awayitem"><div class="ihead"><div class="kpair">${kShirt(p.color,p.kit,'בית')}${kShirt(awayDefault(p),'base','חוץ')}</div><div><b>תלבושת חוץ</b><div class="price">${I.coin}<span class="num">${AWAY_COST}</span></div></div></div>
     <p>מדים שניים לקבוצה: הקבוצה לובשת אותם במשחקי חוץ, וגם כשהצבע שלכם דומה מדי לצבע של היריבה. בוחרים צבע ועיצוב.</p>
     <div class="buyrow"><button class="btn small ${p.coins>=AWAY_COST?'green':''}" data-act="awayBuy" ${p.coins>=AWAY_COST?'':'disabled'}>קנייה</button></div></div></div>`;
  const kits=(p.kits||['base']).filter(k=>KITS[k]);
  return `<h3 class="shop-group">תלבושת חוץ</h3><div class="box awaybox"><div class="kpair big">${kShirt(p.color,p.kit,'בית')}${kShirt(A.c,A.kit,'חוץ')}</div>
    <div><div class="muted" style="font-size:13px;margin-bottom:4px">צבע</div><div class="kcols">${AWAY_COLORS.map(c=>`<button type="button" class="kcol" style="background:${c}" aria-pressed="${A.c===c}" data-act="awayCol" data-c="${c}" title="${colorClash(c,p.color)?'דומה לצבע הבית':''}" aria-label="צבע">${colorClash(c,p.color)?'≈':''}</button>`).join('')}</div>
      <div class="muted" style="font-size:13px;margin:10px 0 4px">עיצוב (מהמדים שקניתם)</div><div class="recent">${kits.map(k=>`<button type="button" class="chip" aria-pressed="${A.kit===k}" data-act="awayKit" data-k="${k}">${KITS[k].name}</button>`).join('')}</div>
      <label class="check" style="margin-top:10px"><input type="checkbox" data-act="awayClash" ${A.clash!==false?'checked':''}> ללבוש גם במשחק בית, כשהצבע של היריבה דומה לשלנו</label>
      ${colorClash(A.c,p.color)?'<p class="err" style="margin:6px 0 0">צבע החוץ דומה מאוד לצבע הבית. כדאי לבחור צבע אחר.</p>':''}</div></div>`;
}

// Decide at kick-off: away game, or a colour clash with the opponent
function awayApply(){
  const p=cur(),A=p&&awayOf(p);if(!M||!A)return;
  const oc=M.opp.c||'#000',clash=colorClash(p.color,oc);
  if(!(M.venue==='away'||(A.clash!==false&&clash)))return;
  if(colorClash(A.c,oc)&&!clash)return;   // the away colour would clash instead: stay at home colours
  const col=safeColor(A.c);M.mine.forEach(pl=>pl.col=col);M.kit=A.kit||'base';M.awayKit=true;
  if(colorClash(col,'#ffcf3a'))M.gk0=colorClash(oc,'#ff7ab8')?'#9be15d':'#ff7ab8';   // our keeper's yellow would look like the away kit
  const why=M.venue==='away'?'משחק חוץ':'הצבע של היריבה דומה לשלנו';
  setTimeout(()=>{if(M&&!M.over)toast(`👕 ${why}: עולים בתלבושת החוץ`)},900);
  const sw=document.querySelector('.board .tname .sw');if(sw)sw.style.background=col;
}
// Whatever happens, the two teams never wear the same (or a very similar) colour: if there is still a clash, the opponent changes.
function clashFix(){
  if(!M||!M.mine||!M.theirs)return;const mine=M.mine[0].col,theirs=M.theirs[0].col;if(!colorClash(mine,theirs))return;
  const cands=['#f4f4f4','#1b1b1b','#f2c230','#5ab4e6','#d4413f','#2c5bd6','#1c9a52','#e07b16','#7b3fc4'].map(c=>[c,colorDist(c,mine),colorDist(c,theirs)]);
  const ok=cands.filter(x=>x[1]>=170);const pick=(ok.length?ok.sort((a,b)=>a[2]-b[2]):cands.sort((a,b)=>b[1]-a[1]))[0][0];
  M.theirs.forEach(pl=>pl.col=pick);M.opp.c=pick;
  const sw=document.querySelectorAll('.board .tname .sw');if(sw[1])sw[1].style.background=pick;
}
if(typeof stadMatchStart==='function'){const _sm=stadMatchStart;stadMatchStart=function(){_sm();awayApply();clashFix()}}

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="away"]');if(!el)return;const p=cur();if(!p)return;
  switch(el.dataset.act){
    case 'awayBuy':if(awayOf(p)||p.coins<AWAY_COST)return;p.coins-=AWAY_COST;p.away={own:true,c:awayDefault(p),kit:'base',clash:true};save(p);render();toast('👕 תלבושת החוץ שלכם! בחרו צבע ועיצוב');break;
    case 'awayCol':if(!awayOf(p))return;p.away.c=el.dataset.c;save(p);render();break;
    case 'awayKit':if(!awayOf(p)||!(p.kits||['base']).includes(el.dataset.k))return;p.away.kit=el.dataset.k;save(p);render();break;
    case 'awayClash':if(!awayOf(p))return;p.away.clash=el.checked;save(p);break;
  }
});
