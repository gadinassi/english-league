"use strict";
/* ============ HEAD COACH: one coach per team, rating bonuses + a special power in the match ============
   Loaded after club.js. Hooks: ratings -> coachBonus(p,r), shotP -> coachShot(side), keeper card -> coachKeep(),
   penalty -> coachPen(), initSquad -> coachDrain(), renderClub -> coachBox(p), startMatch -> coachHello(). */
const RN_HE={ATT:'התקפה',MID:'קישור',DEF:'הגנה',GK:'שער'};
const COACHES={
  young:{n:'יואב שמש',nick:'הצעיר',ico:'🧑‍🦱',cost:300,st:'מאמן צעיר ומלא מרץ',b:{ATT:2,MID:2},
    sp:'המון אנרגיה: השחקנים מתעייפים 8% לאט יותר.',drain:.92},
  gloves:{g:'f',n:'דנה רז',nick:'הכפפות',ico:'👩‍🦰',cost:550,st:'שוערת לשעבר',b:{GK:6},
    sp:'כשאתם בשער וקופצים לכיוון הנכון: עוד ‎+8% סיכוי עצירה.',keep:.08},
  wall:{n:'רון ברק',nick:'החומה',ico:'🧔',cost:600,st:'מומחה הגנה',b:{DEF:5,GK:2},
    sp:'הגנה צפופה: ‎-3% לסיכוי של היריב לכבוש.',th:-.03},
  brain:{n:'אבי גולן',nick:'המוח',ico:'🧑‍🏫',cost:650,st:'טקטיקן חכם',b:{MID:6},
    sp:'משחק חכם: השחקנים מתעייפים 15% לאט יותר.',drain:.85},
  storm:{g:'f',n:'מאיה אלון',nick:'הסערה',ico:'👩',cost:700,st:'מאמנת התקפית',b:{ATT:6},
    sp:'סיום חזק: ‎+5% לסיכוי שלכם לגול מהדקה ה־70.',late:.05},
  prof:{n:'הפרופסור',nick:'האגדה',ico:'👴',cost:1500,st:'אגדת כדורגל עם 30 שנות ניסיון',b:{ATT:4,MID:4,DEF:4,GK:4},
    sp:'ניסיון: ‎+2% לסיכוי לגול, ‎+6% בפנדלים, ועוד ‎+3% עצירות כשאתם בשער.',my:.02,pen:.06,keep:.03}};
const coachOf=p=>p&&p.coach&&COACHES[p.coach]?COACHES[p.coach]:null;
const coachNow=()=>coachOf(cur());
const bonusText=b=>Object.entries(b).map(([k,v])=>`<span class="cbon">${RN_HE[k]} <b class="num">‎+${v}</b></span>`).join('');

function coachBonus(p,r){const c=coachOf(p);if(c)for(const k in c.b)r[k]+=c.b[k]}
function coachShot(side){const c=coachNow();if(!c)return 0;
  if(side===1)return c.th||0;return (c.my||0)+(c.late&&M&&M.minute>=70?c.late:0)}
const coachKeep=()=>{const c=coachNow();return c&&c.keep||0};
const coachPen=()=>{const c=coachNow();return c&&c.pen||0};
const coachDrain=()=>{const c=coachNow();return c&&c.drain||1};
function coachHello(){const c=coachNow();if(c)setTimeout(()=>{if(M&&!M.over&&!M.chance&&typeof comm==='function')comm(c.g==='f'?'coachf':'coach',c.n)},9000)}

/* ---------- the club page box ---------- */
function coachBox(p){
  const mine=coachOf(p);
  const head=mine?`<div class="coachnow"><div class="cface">${mine.ico}</div><div><small class="muted">${mine.g==='f'?'המאמנת הראשית שלכם':'המאמן הראשי שלכם'}</small><b>${mine.n} <span class="muted">"${mine.nick}"</span></b>
      <div class="muted" style="font-size:13px">${mine.st}</div><div class="cbons">${bonusText(mine.b)}</div><div class="cspec">⚡ ${mine.sp}</div></div>
      <div style="display:flex;flex-direction:column;gap:6px"><button class="btn small green" data-act="ct_open">💬 שיחה</button><button class="btn small ghost" data-act="fireCoach">שחרור</button></div></div>`
    :`<p class="muted" style="margin:0 0 10px">אין לקבוצה מאמן ראשי. מאמן מוסיף לדירוגים של הקבוצה ונותן יכולת מיוחדת בכל משחק. אפשר להחזיק מאמן אחד בכל פעם.</p>`;
  const list=Object.entries(COACHES).filter(([k])=>k!==p.coach).map(([k,c])=>`<div class="item"><div class="ihead"><div class="iicon celico">${c.ico}</div><div><b>${c.n} "${c.nick}"</b>${priceTag(c.cost)}</div></div>
      <p><span class="muted">${c.st}</span><br>${bonusText(c.b)}<br>⚡ ${c.sp}</p>
      <div class="buyrow">${buyBtn(p,'hireCoach',k,c.cost,(mine?'להחליף למאמן הזה':'להחתים')+` · <span class="num">${c.cost}</span>`)}</div></div>`).join('');
  return `<div class="box coachbox"><h3>🧑‍💼 המאמן הראשי</h3>${head}</div><div class="shop-grid">${list}</div>`;
}

Object.assign(COMM,{
  coach:[['The coach is shouting from the touchline.','המאמן {n} צועק הוראות מהקווים.'],['The coach claps for the team.','המאמן {n} מוחא כפיים לקבוצה.'],['The coach is pointing forward. Attack!','המאמן {n} מצביע קדימה. להתקיף!']],
  coachf:[['The coach is shouting from the touchline.','המאמנת {n} צועקת הוראות מהקווים.'],['The coach claps for the team.','המאמנת {n} מוחאת כפיים לקבוצה.'],['The coach is pointing forward. Attack!','המאמנת {n} מצביעה קדימה. להתקיף!']]});
{const f=()=>[['A good coach makes every player better.','מאמן טוב משפר כל שחקן.'],['The players really listen to the coach.','השחקנים באמת מקשיבים לצוות האימון.']];Object.assign(PUND,{coach:{p:.8,f},coachf:{p:.8,f}})}

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="hireCoach"],[data-act="fireCoach"]');if(!el)return;
  const p=cur();if(!p)return;
  if(el.dataset.act==='hireCoach'){const k=el.dataset.k,c=COACHES[k];if(!c||p.coach===k||p.coins<c.cost)return;
    const old=coachOf(p);p.coins-=c.cost;p.coach=k;save(p);render();toast(`${c.ico} ${c.g==='f'?'המאמנת החדשה':'המאמן החדש'} של הקבוצה: ${c.n} "${c.nick}"${old?` (במקום ${old.n})`:''}`);if(typeof confetti==='function')confetti()}
  else{const c=coachOf(p);if(!c)return;if(!confirm(`לשחרר את ${c.n}? הנקודות ששילמתם לא חוזרות.`))return;p.coach=null;save(p);render();toast(c.n+(c.g==='f'?' עזבה':' עזב')+' את הקבוצה')}
});
