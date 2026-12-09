"use strict";
/* ============ WEEKLY: stats of the week, stars of the week, the daily challenge, the class league ============
   Loaded after app.js. Everything travels on the league table rows (backend card(): wk, wkp, dly), so no new
   Firestore collection is needed. Hooks: answer/endMatch/keeper/goal -> wkAdd(), renderFriends -> leagueExtras(D),
   learn home -> dailyBanner(), startLesson('daily') -> startDaily(), finishLesson -> dailyFinish(), league tab -> renderClasses(). */
const weekKey=()=>Backend.periodKeys().week,prevWeekKey=()=>Backend.periodKeys().pweek;
// p.wk = this week's numbers: g goals, s keeper saves, c correct answers, m matches, v wins. p.wkp = last week's.
function wkOf(p){const k=weekKey();if(!p.wk||p.wk.k!==k){if(p.wk&&p.wk.k===prevWeekKey())p.wkp=p.wk;else if(p.wk)p.wkp=null;p.wk={k,g:0,s:0,c:0,m:0,v:0}}return p.wk}
function wkAdd(p,key,n){wkOf(p)[key]=(p.wk[key]||0)+(n||1)}
const wkVal=(m,key)=>m&&m.wk&&m.wk.k===weekKey()?m.wk[key]||0:0;
const wkPrevVal=(m,key)=>m?(m.wkp&&m.wkp.k===prevWeekKey()?m.wkp[key]||0:m.wk&&m.wk.k===prevWeekKey()?m.wk[key]||0:0):0;

/* ---------- stars of the week + today's challenge, under the league table ---------- */
const STARS=[['g','⚽','כובש השבוע','גולים'],['s','🧤','שוער השבוע','הצלות'],['c','📚','החרוץ של השבוע','תשובות נכונות'],['v','🏆','מלך הניצחונות','ניצחונות']];
function leagueExtras(D){
  const ms=D.members||[],me=Backend.uid,p=cur();
  const star=([k,ico,title,unit])=>{const top=ms.filter(m=>wkVal(m,k)>0).sort((a,b)=>wkVal(b,k)-wkVal(a,k))[0];
    return `<div class="star ${top&&top.uid===me?'mine':''}"><span class="sico">${ico}</span><small>${title}</small>${top?`<b>${esc(top.name)}</b><span class="muted"><span class="num">${wkVal(top,k)}</span> ${unit}</span>`:'<span class="muted">עוד אין. אולי אתם?</span>'}</div>`};
  const w=wkOf(p);
  const today=dayStr(),dl=ms.filter(m=>m.dly&&m.dly.d===today&&m.dly.done).sort((a,b)=>(b.dly.c-a.dly.c)||(a.dly.t-b.dly.t));
  const dRows=dl.map((m,i)=>`<tr class="${m.uid===me?'me':''}"><td class="num">${i===0?'🥇':i===1?'🥈':i===2?'🥉':i+1}</td><td><b>${esc(m.name)}</b></td><td class="num">${m.dly.c}/${DAILY_N}</td><td class="num">${fmtSec(m.dly.t)}</td></tr>`).join('');
  const mine=p.daily&&p.daily.d===today;
  return `<div class="box stars"><div class="section-title" style="margin-bottom:6px"><h3 style="margin:0">⭐ כוכבי השבוע</h3><span class="muted" style="font-size:13px">מתאפס ביום ראשון</span></div>
     <div class="stargrid">${STARS.map(star).join('')}</div>
     <p class="muted" style="font-size:13px;margin:8px 0 0">השבוע שלכם: <span class="num">${w.g}</span> גולים · <span class="num">${w.s}</span> הצלות · <span class="num">${w.c}</span> תשובות נכונות · <span class="num">${w.v}</span> ניצחונות</p></div>
   <div class="box"><div class="section-title" style="margin-bottom:6px"><h3 style="margin:0">🌟 האתגר היומי בליגה</h3>${mine?'':`<button class="btn small green" data-act="start" data-mode="daily">לאתגר של היום</button>`}</div>
     ${dRows?`<div class="tscroll"><table class="ltable"><thead><tr><th>#</th><th>שחקן</th><th>נכונות</th><th>זמן</th></tr></thead><tbody>${dRows}</tbody></table></div>`:'<p class="muted" style="margin:0;font-size:14px">עוד אף אחד בליגה לא עשה את האתגר של היום.</p>'}
     <p class="muted" style="font-size:13px;margin:8px 0 0">אותן ${DAILY_N} שאלות לכל מי שבאותה רמה, ניסיון אחד ביום. קודם מי שענה נכון על יותר, ובשוויון מי שהיה מהיר יותר.</p></div>`;
}
const fmtSec=s=>s>=60?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):s+' שנ׳';

/* ---------- the daily challenge: the same 5 questions for everyone in the same grade band, once a day ---------- */
const DAILY_N=5,DAILY_D=[1,1,2,2,3];
const DAILY_TYPES=['en2he','he2en','grammar','missing','tf','build','opp','odd','spell','grammar','en2he'];
function seedRand(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}
  let a=h>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function dailyQuestions(p){
  const band=bandOf(p.grade),fake={grade:p.grade,wrong:{}},r=seedRand('daily:'+dayStr()+':'+band),real=Math.random,out=[];
  Math.random=r;Q_USED=new Set();const qt=Q_TODAY;Q_TODAY=null;
  try{for(let i=0;i<DAILY_N;i++){let q,tries=0;
    do{const t=pick(DAILY_TYPES),d=DAILY_D[i];
      q=t==='build'?makeBuildQ(fake,d):t==='opp'?makeOppQ(fake,d):t==='odd'?makeOddQ(fake,d):t==='grammar'?makeGrammarQ(fake,d):makeVocabQ(fake,t,d);tries++}
    while(q&&Q_USED.has(qid(q))&&tries<10);
    markUsed(Q_USED,q);out.push(q)}}
  finally{Math.random=real;Q_USED=null;Q_TODAY=qt}
  return out;
}
function startDaily(){
  const p=cur(),today=dayStr();
  if(p.daily&&p.daily.d===today){toast(p.daily.done?`כבר עשיתם את האתגר של היום: ${p.daily.c}/${DAILY_N}. מחר יש אתגר חדש!`:'האתגר של היום כבר התחיל, ויש ניסיון אחד ביום. מחר יש אתגר חדש!');return}
  const qs=dailyQuestions(p);
  p.daily={d:today,c:0,t:0,done:false};save(p);   // starting counts as the attempt, so it cannot be retried after peeking
  LS.flash=null;LS.lesson={mode:'daily',len:DAILY_N,list:qs,i:0,results:[],combo:0,best:0,earned:0,q:null,answered:false,lastKey:null,used:new Set(),boost:false,learnt:0,moved:0,t0:Date.now()};
  Backend.ping('learn');nextQuestion();
}
function dailyFinish(L,ok){
  const p=cur(),t=Math.max(1,Math.round((Date.now()-L.t0)/1000)),bonus=ok*15+(ok===DAILY_N?50:0);
  p.daily={d:dayStr(),c:ok,t,done:true};p.dailyN=(p.dailyN||0)+1;if(ok===DAILY_N)p.dailyPerfect=(p.dailyPerfect||0)+1;
  if(bonus){addCoins(p,bonus);L.rewards.push([`האתגר היומי (${ok}/${DAILY_N} ב־${fmtSec(t)})`,bonus])}
  UI.ldata=null;
}
function dailyBanner(){
  const p=cur(),d=p.daily&&p.daily.d===dayStr()?p.daily:null;
  if(d&&d.done)return `<button class="dailybanner done" data-act="dailyTable"><span>🌟</span><b>האתגר היומי: <span class="num">${d.c}/${DAILY_N}</span> ב־<span class="num">${fmtSec(d.t)}</span></b><span class="muted">מחר יש אתגר חדש. לראות איפה אתם בטבלה של הליגה</span><em>לטבלה &larr;</em></button>`;
  if(d)return '';
  return `<button class="dailybanner" data-act="start" data-mode="daily"><span>🌟</span><b>האתגר היומי</b><span class="muted">${DAILY_N} שאלות, אותן שאלות לכל החברים ברמה שלכם. ניסיון אחד, והזמן נמדד. עד ‎+${DAILY_N*15+50} נקודות</span><em>להתחיל &larr;</em></button>`;
}

/* ---------- class league: every league is a class; each correct answer this week adds power to its class ---------- */
UI.cls=null;
async function loadClasses(){
  const p=cur();UI.cls={loading:true,list:[]};
  try{
    let codes=leagueCodes(p).slice();
    if(Backend.mode==='cloud'){try{const open=await Backend.listOpenLeagues();open.forEach(l=>{if(!codes.includes(l.code))codes.push(l.code)})}catch(e){}}
    codes=codes.slice(0,15);
    const list=(await Promise.all(codes.map(c=>Backend.getLeague(c).catch(()=>null)))).filter(d=>d&&d.info);
    UI.cls={loading:false,t:Date.now(),list:list.map(d=>{const ms=d.members||[],top=ms.slice().sort((a,b)=>wkVal(b,'c')-wkVal(a,'c'))[0];
      return {code:d.code,name:d.info.name,n:ms.length,pow:ms.reduce((s,m)=>s+wkVal(m,'c'),0),prev:ms.reduce((s,m)=>s+wkPrevVal(m,'c'),0),top:top&&wkVal(top,'c')?top:null,mine:leagueCodes(p).includes(d.code)}})};
    classPrize();
  }catch(e){UI.cls={loading:false,list:[],err:'לא הצלחנו לטעון את ליגת הכיתות.'}}
  if(UI.view==='hub'&&UI.tab==='league'&&UI.league==='classes'&&!M)render();
}
const CLASS_PRIZE=150;
// Last week's winning class: each of its students collects the prize once, the first time they open this page.
function classPrize(){
  const p=cur(),pk=prevWeekKey(),L=(UI.cls&&UI.cls.list)||[];if(!p||p.clsPrize===pk||L.length<2)return;
  const best=L.slice().sort((a,b)=>b.prev-a.prev)[0];if(!best||!best.prev||!best.mine)return;
  p.clsPrize=pk;addCoins(p,CLASS_PRIZE);save(p);toast(`🏫 הכיתה שלכם, ${best.name}, ניצחה בליגת הכיתות בשבוע שעבר! ‎+${CLASS_PRIZE} נקודות`);if(typeof confetti==='function')confetti();
}
function renderClasses(){
  if(!UI.cls||(!UI.cls.loading&&Date.now()-(UI.cls.t||0)>120000&&!UI.cls.err))loadClasses();
  const C=UI.cls||{loading:true,list:[]},list=C.list.slice().sort((a,b)=>b.pow-a.pow||b.n-a.n);
  const lead=list.slice().sort((a,b)=>b.prev-a.prev)[0];
  const rows=list.map((l,i)=>`<tr class="${l.mine?'me':''}"><td class="num">${i===0&&l.pow?'👑':i+1}</td><td><b>${esc(l.name)}</b>${l.mine?' <span class="status">שלכם</span>':''}<div class="muted" style="font-size:12px">${l.top?`הכי חרוץ: ${esc(l.top.name)} (<span class="num">${wkVal(l.top,'c')}</span>)`:'עוד אין תשובות השבוע'}</div></td>
     <td class="num">${l.n}</td><td class="num"><b>${fmt(l.pow)}</b></td><td class="num hide-sm">${l.n?Math.round(l.pow/l.n):0}</td></tr>`).join('');
  return `<div class="learn-grid"><div><div class="section-title"><h2>🏫 ליגת כיתות</h2><button class="btn small ghost" data-act="clsRefresh">רענון</button></div>
     <div class="box">${C.loading&&!list.length?'<p class="muted">טוען את הכיתות...</p>':C.err?`<p class="muted">${esc(C.err)}</p>`:list.length?`<div class="tscroll"><table class="ltable"><thead><tr><th>#</th><th>כיתה (ליגה)</th><th>תלמידים</th><th>כוח השבוע</th><th class="hide-sm">ממוצע לתלמיד</th></tr></thead><tbody>${rows}</tbody></table></div>`
       :'<p class="muted" style="margin:0">עוד אין כיתות. פותחים ליגה עם חברים לכיתה (בלשונית "ליגה עם חברים"), והיא מופיעה כאן.</p>'}</div></div>
   <aside class="side"><div class="box"><h3>איך זה עובד?</h3><p style="margin:0;font-size:14px">כל ליגה היא כיתה. <b>כל תשובה נכונה</b> של תלמיד השבוע, בשיעורים, באתגר היומי ובמשחקים, מוסיפה נקודת כוח אחת לכיתה שלו. ככה כולם תורמים, גם מי שעוד לא חזק בכדורגל.</p>
     <p class="muted" style="font-size:13px;margin:8px 0 0">הטבלה מתאפסת ביום ראשון. כל תלמיד בכיתה שמסיימת ראשונה מקבל <b class="num">${CLASS_PRIZE}</b> נקודות בפעם הבאה שהוא נכנס לכאן. מופיעות כאן הכיתות שלכם והליגות הפתוחות.</p>
     ${lead&&lead.prev?`<p style="font-size:14px;margin:10px 0 0">🏆 המנצחת בשבוע שעבר: <b>${esc(lead.name)}</b> (<span class="num">${fmt(lead.prev)}</span>)</p>`:''}</div></aside></div>`;
}

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="clsRefresh"],[data-act="dailyTable"]');if(!el)return;
  if(el.dataset.act==='clsRefresh'){UI.cls=null;render()}
  else{UI.tab='league';UI.league='friends';UI.ldata=null;render()}
});
