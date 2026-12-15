"use strict";
/* ============ SQUAD: transfer market, bench, stamina in the match, substitutions ============
   Loaded after match-fx.js and shop.js. Hooks: shopExtra -> shopTransfers(), startMatch -> initSquad(),
   loop -> tickSquad(dt), draw -> drawStam(), renderMatch -> squadPanel(). */
const SLOT=['gk','d1','d2','m1','f1'],SLOT_POS=['GK','DEF','DEF','MID','FWD'];
const MAX_BENCH=4,MAX_SUBS=3;
const TIER_HE=['צעיר מבטיח','כוכב'];
const TRANSFERS=['GK','DEF','MID','FWD'].flatMap(pos=>[{pos,tier:0,cost:300},{pos,tier:1,cost:650}]);
function benchStats(pos,tier){const m=tier?54:46,s=tier?50:43,o=tier?46:39;
  return pos==='GK'?{gk:m,spd:s,pas:o}:pos==='DEF'?{def:m,spd:s,pas:o}:pos==='MID'?{pas:m,sht:o+3,spd:s}:{sht:m,spd:s,pas:o}}
const mainStat=b=>b.pos==='GK'?b.st.gk:b.pos==='DEF'?b.st.def:b.pos==='MID'?b.st.pas:b.st.sht;
const SQ_STAT={GK:'עצירות',DEF:'הגנה',MID:'מסירות',FWD:'בעיטה'};

/* ---------- shop: the transfer market and your bench ---------- */
function shopTransfers(p){
  const bench=p.bench||[],full=bench.length>=MAX_BENCH;
  const offers=TRANSFERS.map(t=>{const st=benchStats(t.pos,t.tier),main=mainStat({pos:t.pos,st});
    return `<div class="item"><div class="ihead"><div class="iicon celico">${t.tier?'⭐':'🌱'}</div><div><b>${POS_HE[t.pos]} ${TIER_HE[t.tier]}</b>${priceTag(t.cost)}</div></div>
     <p>${SQ_STAT[t.pos]} <b class="num">${main}</b> · מהירות <b class="num">${st.spd}</b>. נכנס כמחליף עם כוח מלא.</p>
     <div class="buyrow">${full?'<span class="badge">הספסל מלא</span>':buyBtn(p,'buyPlayer',t.pos+t.tier,t.cost)}</div></div>`}).join('');
  const mine=bench.length?bench.map(b=>`<div class="item"><div class="ihead"><div class="iicon celico num">${b.num}</div><div><b>${esc(b.name)}</b><div class="muted" style="font-size:13px">${POS_HE[b.pos]} · ${SQ_STAT[b.pos]} <span class="num">${mainStat(b)}</span></div></div></div>
     <div class="buyrow"><button class="btn small" data-act="benchRename" data-k="${esc(b.id)}">✏️ שינוי שם</button><button class="btn small ghost" data-act="sellPlayer" data-k="${esc(b.id)}">מכירה ב-<span class="num">${Math.round(b.cost/2)}</span></button></div></div>`).join('')
    :'<p class="muted">עדיין אין שחקנים על הספסל.</p>';
  return `<h3 class="shop-group">שוק השחקנים</h3><p class="muted shop-note">קונים שחקני ספסל. במשחק, כשהכוח של שחקן יורד, מכניסים מחליף רענן (עד ${MAX_SUBS} חילופים במשחק). מחליף נכנס רק לעמדה שלו.</p>
   <div class="shop-grid">${offers}</div>
   <h3 class="shop-group">הספסל שלכם <span class="num">${bench.length}/${MAX_BENCH}</span></h3><div class="shop-grid">${mine}</div>${typeof tradeOutBox==='function'?tradeOutBox():''}`;
}
function newBenchPlayer(p,pos,tier,cost){
  const taken=new Set([...p.players,...(p.bench||[])].map(x=>x.name)),nums=new Set([...p.players,...(p.bench||[])].map(x=>x.num));
  const free=HE_NAMES.filter(n=>!taken.has(n));const name=free.length?pick(free):pick(HE_NAMES)+' '+(2+rnd(8));
  let num;do{num=12+rnd(19)}while(nums.has(num));
  return {id:'b'+Date.now().toString(36)+rnd(1000),pos,num,name,st:benchStats(pos,tier),ab:[],cost};
}

/* ---------- match: stamina, live ratings, substitutions ---------- */
function initSquad(){
  const p=cur(),fit=!!(p.items||{}).fitcoach,cd=typeof coachDrain==='function'?coachDrain():1;
  M.lineup=SLOT.map(id=>P(p,id));M.subs=0;M.used=[];M.oppSubs=0;M.pen=[[null,null,null,null,null],[null,null,null,null,null]];
  if(typeof clubMatchStart==='function')clubMatchStart();
  M.oppBase={...M.opp.r};M.baseMe=baseMine();M.tiredSaid={};M.squadT=0;
  [M.mine,M.theirs].forEach((arr,side)=>arr.forEach((pl,k)=>{pl.sta=100;pl.drain=(k===0?.3:.68)*(.85+Math.random()*.3)*(side===0&&fit?.75:1)*(side===0?cd:1)*(side===0&&cur().items&&cur().items.bus?.85:1)}));
  updateLive();if(typeof coachHello==='function')coachHello();
}
// Ratings of the players on the pitch right now (subs included), before tiredness and injuries
function baseMine(){const p=cur(),r=ratings({...p,players:M.lineup.map((pl,k)=>({...pl,id:SLOT[k]}))});return typeof clubBonus==='function'?clubBonus(r):r}
// A tired player plays at 70% to 100% of his strength; injuries take their points off on top
function updateLive(){
  const live=(base,arr,pen)=>{const f=arr.map(pl=>.7+.3*(pl.sta/100)),r={...base};
    pen.forEach(x=>{if(x)r[x.key]-=x.loss});
    r.ATT*=.8*f[4]+.2*f[3];r.MID*=f[3];r.DEF*=(f[1]+f[2])/2;r.GK*=.6+.4*f[0];
    for(const k in r)r[k]=Math.max(1,Math.round(r[k]));return r};
  M.me=live(M.baseMe,M.mine,M.pen[0]);M.opp.r=live(M.oppBase,M.theirs,M.pen[1]);
}
const subsFor=k=>(cur().bench||[]).filter(b=>b.pos===SLOT_POS[k]&&!M.used.includes(b.id));
const canSub=k=>M&&!M.over&&M.subs<MAX_SUBS&&subsFor(k).length>0;
function tickSquad(dt){
  if(!M||!M.pen)return;
  if(M.over&&!M.squadDone){M.squadDone=1;M.subPick=null;renderSquad()}
  if(M.running&&!M.over){const dm=dt*2,wet=M.fx&&(M.fx.rain||M.fx.snow)?1.2:1;
    const td=typeof tacticDrain==='function'?tacticDrain():1;
    [M.mine,M.theirs].forEach((arr,side)=>arr.forEach(pl=>{pl.sta=Math.max(5,pl.sta-pl.drain*dm*wet*(side?1:td))}));
    updateLive();
    // a hint when one of ours is running out of power and a sub is waiting on the bench
    M.mine.forEach((pl,k)=>{if(pl.sta<40&&!M.tiredSaid[k]&&canSub(k)){M.tiredSaid[k]=1;comm('tired',pl.name);renderSquad()}});
    // the opponent coach makes up to two changes in the second half
    if(M.minute>=58&&M.oppSubs<2&&M.minute-(M.oppSubT||0)>=10){let k=0,lo=101;for(let i=1;i<5;i++)if(M.theirs[i].sta<lo){lo=M.theirs[i].sta;k=i}
      if(lo<60)oppSub(k)}}
  const now=performance.now();if(now-M.squadT>500){M.squadT=now;updateSquadBars()}
}
function oppSub(k){
  const pl=M.theirs[k],used=new Set(M.theirs.map(x=>x.name)),name=OPP_NAMES.find(n=>!used.has(n))||'Ben';
  M.oppSubs++;M.oppSubT=M.minute;pl.name=name;pl.num=12+rnd(10);Object.assign(pl,look(M.opp.name+name));pl.sta=100;pl.hurt=null;M.pen[1][k]=null;updateLive();
  comm('oppsub');setLog(`${Math.floor(M.minute)}' חילוף אצל ${M.opp.name}: ${name} נכנס`);
}
function doSub(k,bid){
  if(!M||M.over)return;if(M.chance||M.shooting){toast('אפשר להחליף כשהמשחק רץ');return}
  const b=subsFor(k).find(x=>x.id===bid);if(!b||M.subs>=MAX_SUBS)return;
  const p=cur(),pl=M.mine[k],old=pl.name;
  M.used.push(b.id);M.lineup[k]=b;M.subs++;M.subPick=null;
  pl.name=b.name;pl.num=b.num;Object.assign(pl,look(b.name+p.name+'sub'));pl.sta=100;pl.hurt=null;M.pen[0][k]=null;M.tiredSaid[k]=0;
  M.baseMe=baseMine();updateLive();
  setLog(`${Math.floor(M.minute)}' חילוף: ${b.name} נכנס במקום ${old}`);
  if(typeof specialBanner==='function')specialBanner('🔄 חילוף!');comm('sub',b.name);sfx('whistle');
  if(M.running&&typeof pause==='function')pause(1300);
  renderSquad();
}
// A thin power bar under each player's feet
function drawStam(g,x,y,u,pl){
  if(pl.sta==null||!M||M.over)return;const w=u*2.4,h=Math.max(2,u*.34),x0=x-w/2,y0=y+u*.7;
  g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x0-1,y0-1,w+2,h+2);
  g.fillStyle=`hsl(${Math.round(pl.sta*1.2)},85%,48%)`;g.fillRect(x0,y0,w*pl.sta/100,h);
}
const staCol=s=>`hsl(${Math.round(s*1.2)},80%,45%)`;
function squadPanel(){return `<div id="msquadwrap">${squadInner()}</div>`}
function squadInner(){
  if(!M||!M.pen)return '';const bench=cur().bench||[];
  const rows=M.mine.map((pl,k)=>`<div class="sqp ${pl.sta<40?'tired':''} ${M.subPick===k?'on':''}"><div class="top"><span class="num n">${pl.num}</span><span class="nm">${esc(pl.name)}</span></div>
     <span class="stb"><i data-sq="${k}" style="width:${pl.sta}%;background:${staCol(pl.sta)}"></i></span>
     <div class="bot"><span class="num pw" data-sqn="${k}">⚡${Math.round(pl.sta)}</span>${canSub(k)?`<button class="sqsub" data-act="subOpen" data-k="${k}" aria-label="חילוף ל${esc(pl.name)}">🔄</button>`:''}</div></div>`).join('');
  const pickRow=M.subPick!=null&&canSub(M.subPick)?`<div class="subpick"><span>מי נכנס במקום ${esc(M.mine[M.subPick].name)}?</span>${subsFor(M.subPick).map(b=>`<button class="btn small green" data-act="subDo" data-k="${M.subPick}" data-b="${esc(b.id)}">${esc(b.name)} · ${SQ_STAT[b.pos]} <span class="num">${mainStat(b)}</span></button>`).join('')}<button class="btn small ghost" data-act="subOpen" data-k="-1">ביטול</button></div>`:'';
  return `<div class="sqhead"><span>⚡ כוח השחקנים</span><span>${bench.length?`חילופים: <b class="num">${M.subs}/${MAX_SUBS}</b>`:'אין מחליפים. קונים בחנות, בשוק השחקנים'}</span></div><div class="squad">${rows}</div>${pickRow}${typeof tacticBar==='function'?tacticBar():''}`;
}
function renderSquad(){const el=$('#msquadwrap');if(el)el.innerHTML=squadInner()}
function updateSquadBars(){if(!M||!M.mine)return;M.mine.forEach((pl,k)=>{const b=document.querySelector(`[data-sq="${k}"]`),n=document.querySelector(`[data-sqn="${k}"]`);
  if(b){b.style.width=pl.sta+'%';b.style.background=staCol(pl.sta);b.closest('.sqp').classList.toggle('tired',pl.sta<40)}if(n)n.textContent='⚡'+Math.round(pl.sta)})}

Object.assign(COMM,{
  tired:[['{n} looks very tired.','{n} נראה עייף מאוד.'],['{n} is running out of power.','לא נשאר ל{n} הרבה כוח.']],
  sub:[['A substitution! A fresh player comes on.','חילוף! {n} עולה למגרש רענן.'],['Change for our team. Fresh legs!','חילוף בקבוצה שלנו. רגליים רעננות!']],
  oppsub:[['The other coach makes a change.','המאמן השני מבצע חילוף.']]});
Object.assign(PUND,{
  tired:{p:1,f:()=>[['Maybe it is time for a substitution.','אולי הגיע הזמן לחילוף.'],['A fresh player from the bench can help.','שחקן רענן מהספסל יכול לעזור.']]},
  sub:{p:.8,f:()=>[['Smart move by the coach!','מהלך חכם של המאמן!'],['Now we have more energy on the pitch.','עכשיו יש לנו יותר אנרגיה על המגרש.']]}});

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="buyPlayer"],[data-act="sellPlayer"],[data-act="subOpen"],[data-act="subDo"],[data-act="benchRename"]');if(!el)return;
  const p=cur();if(!p)return;const k=el.dataset.k;
  switch(el.dataset.act){
    case 'buyPlayer':{const t=TRANSFERS.find(x=>x.pos+x.tier===k);if(!t||p.coins<t.cost||(p.bench||[]).length>=MAX_BENCH)return;
      const b=newBenchPlayer(p,t.pos,t.tier,t.cost);p.coins-=t.cost;p.bench=(p.bench||[]).concat(b);toast(`${b.name} הצטרף לספסל (מספר ${b.num})`);save(p);render();break}
    case 'sellPlayer':{const b=(p.bench||[]).find(x=>x.id===k);if(!b)return;p.bench=p.bench.filter(x=>x!==b);p.coins+=Math.round(b.cost/2);toast(b.name+' נמכר');save(p);render();break}
    case 'subOpen':if(!M)return;M.subPick=+k<0||M.subPick===+k?null:+k;renderSquad();break;
    case 'subDo':doSub(+k,el.dataset.b);break;
    case 'benchRename':{const b=(p.bench||[]).find(x=>x.id===k);if(!b)return;UI.modal={type:'rename',id:k,name:b.name};renderModal();setTimeout(()=>{const i=$('#rn-name');if(i){i.focus();i.select()}},30);break}
  }
});

/* ---------- renaming a bench player ---------- */
(window.MODALS=window.MODALS||{}).rename=m=>{const b=(cur().bench||[]).find(x=>x.id===m.id);if(!b)return '';
  return `<div class="modal-bg" data-act="closeModalBg"><form class="modal" id="renameForm" novalidate><h2>✏️ שם חדש לשחקן</h2>
    <p class="muted" style="margin-top:0">${POS_HE[b.pos]} · מספר <span class="num">${b.num}</span> · ${SQ_STAT[b.pos]} <span class="num">${mainStat(b)}</span></p>
    <div class="field"><label for="rn-name">שם השחקן</label><input id="rn-name" maxlength="14" autocomplete="off" value="${esc(m.name)}"></div>
    <div class="err" role="alert">${esc(m.err||'')}</div>
    <div class="actions"><button class="btn primary" type="submit">שמירה</button><button class="btn ghost" type="button" data-act="closeModal">ביטול</button></div></form></div>`};
document.addEventListener('submit',e=>{
  if(e.target.id!=='renameForm')return;e.preventDefault();const m=UI.modal,p=cur();if(!m||!p)return;
  const b=(p.bench||[]).find(x=>x.id===m.id);if(!b)return;
  const v=String($('#rn-name').value||'').replace(/\s+/g,' ').trim().slice(0,14);m.name=v;
  const used=[...p.players,...(p.bench||[])].filter(x=>x!==b).some(x=>x.name===v);
  m.err=v.length<2?'השם צריך לפחות 2 אותיות.':!/^[\p{L}\p{N} .'-]+$/u.test(v)?'אפשר להשתמש באותיות, מספרים, רווח, נקודה, גרש ומקף.':used?'יש כבר שחקן בקבוצה עם השם הזה.':'';
  if(m.err){renderModal();return}
  const old=b.name;b.name=v;UI.modal=null;renderModal();save(p);render();toast(`${old} נקרא עכשיו ${v}`);
});
