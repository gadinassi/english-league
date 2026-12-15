"use strict";
/* ============ CLUB: tactics, daily training, facilities, youth academy, lineup changes, club history ============
   Loaded after squad.js. Hooks: renderTeam -> renderClub() (team tab, "המועדון" segment),
   shotP -> tacticMod(side), initSquad -> clubMatchStart(), baseMine -> clubBonus(r), tickSquad -> tacticDrain(),
   injure -> medLoss(loss), endMatch -> clubIncome() + clubAfterMatch(), squadInner -> tacticBar(). */
const TACTICS={
  bal:{n:'מאוזן',ico:'⚖️',d:'בלי יתרון ובלי סיכון.',my:0,th:0,dr:1},
  att:{n:'התקפה מלאה',ico:'⚔️',d:'‎+6% לסיכוי שלכם לגול, אבל גם ‎+5% ליריב.',my:.06,th:.05,dr:1.1},
  def:{n:'בונקר',ico:'🧱',d:'‎-7% לסיכוי של היריב, ‎-4% לשלכם.',my:-.04,th:-.07,dr:.95},
  press:{n:'לחץ גבוה',ico:'🔥',d:'‎+3% לכם ו־‎-3% ליריב, אבל השחקנים מתעייפים מהר יותר.',my:.03,th:-.03,dr:1.35},
  counter:{n:'מתפרצות',ico:'💨',d:'‎+5% לכם אם מהירות החלוץ 60 ומעלה, אחרת ‎+2%.',my:.02,th:0,dr:1}};
const TRAIN={ATT:{n:'בעיטות לשער',ico:'🎯'},MID:{n:'מסירות',ico:'🔁'},DEF:{n:'הגנה',ico:'🛡️'},GK:{n:'שוערים',ico:'🧤'},FIT:{n:'כושר',ico:'🏃'}};
const FAC={
  medical:{n:'מרכז רפואי',ico:'🏥',d:lv=>`פציעה מורידה ${lv*2} נקודות פחות.`},
  ground:{n:'מגרש אימונים',ico:'🥅',d:lv=>`האימון היומי שווה ‎+${4+2*lv} במקום ‎+4.`},
  academy:{n:'אקדמיית נוער',ico:'🎓',d:lv=>lv?`כל 7 ימים מגיע כישרון צעיר חינם (רמה ${lv}).`:'כל 7 ימים מגיע כישרון צעיר חינם.'}};
const FAC_COST=[350,700,1200],FAC_MAX=3;
const clubOf=p=>p.club||(p.club={tac:'bal',fac:{},hist:[]});
const facLv=(p,k)=>(clubOf(p).fac||{})[k]||0;
const trainBonus=p=>4+2*facLv(p,'ground')+(p.items&&p.items.c_cones?2:0)+(typeof stLv==='function'?2*stLv(p,'train'):0);
const RES_HE={w:'נ',d:'ת',l:'ה'};

/* ---------- team tab segment ---------- */
function teamSeg(){const s=UI.teamSeg||'players';
  return `<div class="seg" role="tablist"><button class="chip" aria-pressed="${s==='players'}" data-act="teamSeg" data-s="players">⚽ השחקנים</button><button class="chip" aria-pressed="${s==='club'}" data-act="teamSeg" data-s="club">📋 ניהול המועדון</button>${typeof renderStadium==='function'?`<button class="chip" aria-pressed="${s==='stadium'}" data-act="teamSeg" data-s="stadium">🏟️ האצטדיון</button>`:''}${typeof renderAlbum==='function'?`<button class="chip" aria-pressed="${s==='album'}" data-act="teamSeg" data-s="album">🃏 אלבום</button>`:''}</div>`}

function renderClub(){
  const p=cur(),c=clubOf(p),today=dayStr();
  const tac=Object.entries(TACTICS).map(([k,t])=>`<button class="tacb ${c.tac===k?'on':''}" data-act="setTac" data-k="${k}" aria-pressed="${c.tac===k}"><span class="ti">${t.ico}</span><b>${t.n}</b><small>${t.d}</small></button>`).join('');
  const trained=c.trainDay===today,tb=trainBonus(p);
  const train=c.train?`<p class="clubok">✅ אימון ${TRAIN[c.train].n} מוכן: ${c.train==='FIT'?'השחקנים יתעייפו לאט יותר':`‎+${c.trainV||tb} ל${({ATT:'התקפה',MID:'קישור',DEF:'הגנה',GK:'שער'})[c.train]}`} במשחק הבא.</p>`:'';
  const trainBtns=Object.entries(TRAIN).map(([k,t])=>`<button class="btn small ${trained?'':'green'}" data-act="doTrain" data-k="${k}" ${trained?'disabled':''}>${t.ico} ${t.n}</button>`).join('');
  const fac=Object.entries(FAC).map(([k,f])=>{const lv=facLv(p,k),max=lv>=FAC_MAX,cost=FAC_COST[lv];
    return `<div class="item"><div class="ihead"><div class="iicon celico">${f.ico}</div><div><b>${f.n}</b><div class="lvl">${[1,2,3].map(i=>`<i class="${i<=lv?'on':''}"></i>`).join('')}<span class="muted">רמה <span class="num">${lv}</span>/${FAC_MAX}</span></div></div></div>
     <p>${lv?f.d(lv):'עדיין לא נבנה.'}${max?'':`<br><span class="muted">ברמה הבאה: ${f.d(lv+1)}</span>`}</p>
     <div class="buyrow">${max?'<span class="badge on">רמה מקסימלית</span>':buyBtn(p,'buyFac',k,cost,`${lv?'שדרוג':'בנייה'} · <span class="num">${cost}</span>`)}</div></div>`}).join('');
  // youth academy
  const acad=facLv(p,'academy'),next=(c.youthT||0)+7*864e5,ready=acad>0&&Date.now()>=next,full=(p.bench||[]).length>=MAX_BENCH;
  const youth=acad?`<div class="box"><h3>🎓 כישרון מהאקדמיה</h3>${ready?`<p class="muted" style="margin:0 0 8px">כישרון צעיר מחכה לכם. בחרו עמדה:</p><div class="buyrow">${['GK','DEF','MID','FWD'].map(pos=>`<button class="btn small green" data-act="youth" data-k="${pos}" ${full?'disabled':''}>${POS_HE[pos]}</button>`).join('')}</div>${full?'<p class="muted">הספסל מלא. מכרו שחקן בחנות או העלו אותו להרכב.</p>':''}`
    :`<p class="muted" style="margin:0">הכישרון הבא יגיע בעוד <b class="num">${Math.max(1,Math.ceil((next-Date.now())/864e5))}</b> ימים.</p>`}</div>`:'';
  // lineup: bench players can replace a starter for good
  const bench=p.bench||[];
  const lineup=bench.length?bench.map(b=>{const s=p.players.filter(x=>x.pos===b.pos);
    return `<div class="lurow"><span class="num n">${b.num}</span><b>${esc(b.name)}</b><button class="linkbtn" data-act="benchRename" data-k="${esc(b.id)}" aria-label="שינוי השם של ${esc(b.name)}">✏️</button><span class="muted">${POS_HE[b.pos]} · ${SQ_STAT[b.pos]} <span class="num">${mainStat(b)}</span></span>
      <span class="lubtns">${s.map(x=>`<button class="btn small" data-act="promote" data-k="${esc(b.id)}" data-s="${x.id}">להרכב במקום ${esc(x.name)} (<span class="num">${mainStat(x)}</span>)</button>`).join('')}</span></div>`}).join('')
    :'<p class="muted" style="margin:0">אין שחקנים על הספסל. קונים בחנות, בשוק השחקנים, או מקבלים מהאקדמיה.</p>';
  // history
  const h=c.hist||[],games=p.wins+p.draws+p.losses;
  const form=h.slice(-5).map(x=>`<span class="form ${x.r}" title="${x.a}:${x.b} נגד ${esc(x.o)}">${RES_HE[x.r]}</span>`).join('')||'<span class="muted">עוד לא שוחקו משחקים</span>';
  const last=h.slice(-6).reverse().map(x=>`<div class="hrow"><span class="form ${x.r}">${RES_HE[x.r]}</span><span class="num">${x.a}:${x.b}</span><span dir="auto">${esc(x.o)}</span></div>`).join('');
  const value=p.players.reduce((n,x)=>n+mainStat(x)*12,0)+bench.reduce((n,b)=>n+b.cost,0)+Object.keys(FAC).reduce((n,k)=>n+FAC_COST.slice(0,facLv(p,k)).reduce((a,b)=>a+b,0),0)+Object.keys(p.items||{}).length*300;
  return `<div class="club">
   <div class="box clubhead"><div class="crest big" style="background:${safeColor(p.color)}">${esc((p.team||'?')[0])}</div>
     <div><h2 style="margin:0">${esc(p.team)}</h2><label class="muted" for="stname" style="font-size:12px">שם האצטדיון</label><br>
     <input id="stname" class="namein" value="${esc(typeof stadOf==='function'?stadOf(p).name:(c.st||('אצטדיון '+p.team).slice(0,20)))}" maxlength="24"></div>
     <div class="clubstats"><div><small>שווי המועדון</small><b class="num">${fmt(value)}</b></div><div><small>אליפויות</small><b>${p.seasons?'🏆'.repeat(Math.min(p.seasons,5))+(p.seasons>5?`<span class="num">×${p.seasons}</span>`:''):'<span class="num">0</span>'}</b></div>
     <div><small>ניצחונות · תיקו · הפסדים</small><b><span class="num">${p.wins}</span> · <span class="num">${p.draws}</span> · <span class="num">${p.losses}</span></b></div><div><small>שערים</small><b class="num">${p.goalsFor}</b></div></div></div>
   ${typeof coachBox==='function'?coachBox(p):''}
   ${typeof mascotBox==='function'?mascotBox(p):''}
   <div class="box"><h3>📋 טקטיקה</h3><p class="muted" style="margin:0 0 10px">איך הקבוצה משחקת. אפשר לשנות גם באמצע משחק.</p><div class="tacs">${tac}</div></div>
   <div class="box"><h3>🏋️ אימון יומי</h3><p class="muted" style="margin:0 0 10px">פעם ביום, חינם. האימון נותן ‎+${tb} לתחום אחד במשחק הבא בליגה.${trained&&!c.train?' כבר התאמנתם היום, והאימון נוצל.':trained?' מחר אפשר להתאמן שוב.':''}</p>${train}<div class="buyrow">${trainBtns}</div></div>
   <h3 class="shop-group">מתקני המועדון</h3><div class="shop-grid">${fac}</div>
   ${youth}
   <div class="box"><h3>🔁 הרכב פותח</h3><p class="muted" style="margin:0 0 10px">שחקן ספסל יכול להיכנס להרכב לתמיד, והשחקן שיוצא עובר לספסל (עם השדרוגים והיכולות שלו).</p>${lineup}</div>
   <div class="box"><h3>📜 היסטוריית המועדון</h3><div class="formrow"><span class="muted">כושר אחרון:</span>${form}</div>
     ${c.best?`<p style="margin:8px 0">הניצחון הגדול: <b class="num">${c.best.a}:${c.best.b}</b> נגד <span dir="auto">${esc(c.best.o)}</span></p>`:''}
     ${games?`<p class="muted" style="margin:4px 0">אחוז ניצחונות: <b class="num">${Math.round(100*p.wins/games)}%</b> ב-<span class="num">${games}</span> משחקים</p>`:''}${last}</div>
  </div>`;
}

/* ---------- match effects ---------- */
function clubMatchStart(){
  if(typeof stadMatchStart==='function')stadMatchStart();
  const p=cur(),c=clubOf(p);M.tac=TACTICS[c.tac]?c.tac:'bal';M.train=c.train?{k:c.train,v:c.trainV||trainBonus(p)}:null;
  if(c.train){delete c.train;delete c.trainV;save(p);setTimeout(()=>toast(`🏋️ האימון של אתמול עובד: ${TRAIN[M.train.k].n}`),900)}
}
function clubBonus(r){if(M&&M.train&&r[M.train.k]!=null){r={...r};r[M.train.k]+=M.train.v}return r}
function tacticMod(side){const v=typeof venueMod==='function'?venueMod(side):0;
  if(!M||!M.tac)return v;const t=TACTICS[M.tac];
  if(side)return t.th+v;if(M.tac==='counter'){const f=M.lineup?M.lineup[4]:P(cur(),'f1');return (f&&f.st.spd>=60?.05:.02)+v}return t.my+v;
}
function tacticDrain(){const t=M&&TACTICS[M.tac];let d=t?t.dr:1;if(M&&M.train&&M.train.k==='FIT')d*=.8-.05*facLv(cur(),'ground');if(M&&M.venue==='home'&&typeof stLv==='function')d*=1-.08*stLv(cur(),'dress');return d}
const medLoss=loss=>Math.max(2,loss-2*facLv(cur(),'medical')-((cur().items||{}).c_firstaid?1:0)-(M&&M.venue==='home'&&typeof stLv==='function'?stLv(cur(),'grass'):0));
function clubIncome(){return typeof stadIncome==='function'?stadIncome():0}
function clubAfterMatch(res,a,b,o){
  const c=clubOf(cur());c.hist=(c.hist||[]).concat({r:res[0],a,b,o:String(o).slice(0,40)}).slice(-10);
  if(res==='win'&&(!c.best||a-b>c.best.a-c.best.b||(a-b===c.best.a-c.best.b&&a>c.best.a)))c.best={a,b,o:String(o).slice(0,40)};
}
function tacticBar(){if(!M||M.over||!M.tac)return '';
  return `<div class="tacbar"><span>📋 טקטיקה:</span>${Object.entries(TACTICS).map(([k,t])=>`<button class="chip small" aria-pressed="${M.tac===k}" data-act="mTac" data-k="${k}" title="${t.d}">${t.ico} ${t.n}</button>`).join('')}</div>`}

Object.assign(COMM,{
  tactic:[['The coach changes the tactics.','המאמן משנה טקטיקה: {n}.'],['New instructions from the coach!','הוראות חדשות מהמאמן: {n}.']]});
Object.assign(PUND,{
  tactic:{p:.7,f:()=>[['Let us see if it works.','נראה אם זה יעבוד.'],['A brave decision.','החלטה אמיצה.']]}});

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="teamSeg"],[data-act="setTac"],[data-act="doTrain"],[data-act="buyFac"],[data-act="youth"],[data-act="promote"],[data-act="mTac"]');if(!el)return;
  const p=cur();if(!p)return;const c=clubOf(p),k=el.dataset.k;
  switch(el.dataset.act){
    case 'teamSeg':UI.teamSeg=el.dataset.s;render();break;
    case 'setTac':if(!TACTICS[k])return;c.tac=k;save(p);render();toast('טקטיקה: '+TACTICS[k].n);break;
    case 'doTrain':{if(!TRAIN[k]||c.trainDay===dayStr())return;c.trainDay=dayStr();c.train=k;c.trainV=trainBonus(p);save(p);render();toast(`${TRAIN[k].ico} אימון ${TRAIN[k].n} הושלם. הבונוס מחכה למשחק הבא`);break}
    case 'buyFac':{const lv=facLv(p,k),cost=FAC_COST[lv];if(!FAC[k]||lv>=FAC_MAX||p.coins<cost)return;p.coins-=cost;c.fac={...(c.fac||{}),[k]:lv+1};
      if(k==='academy'&&!lv)c.youthT=Date.now()-7*864e5;save(p);render();toast(`${FAC[k].ico} ${FAC[k].n}: רמה ${lv+1}`);break}
    case 'youth':{const lv=facLv(p,'academy');if(!lv||Date.now()<(c.youthT||0)+7*864e5||(p.bench||[]).length>=MAX_BENCH||!SQ_STAT[k])return;
      const b=newBenchPlayer(p,k,0,100*lv),add=(lv-1)*4;for(const s in b.st)b.st[s]+=add;c.youthT=Date.now();p.bench=(p.bench||[]).concat(b);
      save(p);render();toast(`🎓 ${b.name} (${POS_HE[k]}) עלה מהאקדמיה לספסל`);break}
    case 'promote':{const b=(p.bench||[]).find(x=>x.id===k),s=P(p,el.dataset.s);if(!b||!s||b.pos!==s.pos)return;
      const out={id:'b'+Date.now().toString(36)+rnd(1000),pos:s.pos,num:s.num,name:s.name,st:{...s.st},ab:[...s.ab],cost:Math.max(100,mainStat(s)*6)};
      Object.assign(s,{num:b.num,name:b.name,st:{...b.st},ab:[...(b.ab||[])]});p.bench=p.bench.map(x=>x===b?out:x);
      save(p);render();toast(`${s.name} בהרכב הפותח, ${out.name} עבר לספסל`);break}
    case 'mTac':{if(!M||M.over||!TACTICS[k]||M.tac===k)return;M.tac=k;renderSquad();setLog(`${Math.floor(M.minute)}' טקטיקה חדשה: ${TACTICS[k].n}`);comm('tactic',TACTICS[k].n);break}
  }
});
document.addEventListener('change',e=>{
  if(e.target.id==='stname'){const p=cur(),v=e.target.value.trim().slice(0,20);if(p&&v){clubOf(p).st=v.slice(0,20);if(typeof stadOf==='function')stadOf(p).name=v.slice(0,24);save(p);toast('שם האצטדיון נשמר')}}
});
