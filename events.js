"use strict";
/* ============ SEASONAL EVENTS: a holiday cup with 3 special opponents and a ball sold only during the event ============
   Loaded after shop.js and cup.js. Hooks: league tabs -> eventChip()/renderEvent(), learn home -> eventBanner(),
   endMatch -> eventResult(), shop balls -> BALLS[k].fam (shown only during that event or once owned), ballFill -> evBallFill(). */
const EV_FAM={
  hanukkah:{ico:'🕎',name:'חנוכה',cup:'גביע החנוכייה',col:'#f5b301',ball:'sufgan',
    teams:[['Dreidel Dragons','#1e5bd8'],['Candle Kings','#e8a317'],['Maccabi Lights','#2c3e8f']],
    d:'שמונה ימים של אור: שלוש קבוצות חג, ובסוף גביע החנוכייה.'},
  winter:{ico:'❄️',name:'החורף',cup:'גביע החורף',col:'#5fa8d3',ball:'snow',
    teams:[['Snowy Owls','#7fb8e0'],['Frost Giants','#3a6ea5'],['Blizzard United','#1d3557']],
    d:'משחקים בקור, גם כשיורד שלג. מי יחזיק את גביע החורף?'},
  purim:{ico:'🎭',name:'פורים',cup:'גביע המסכות',col:'#c2185b',ball:'party',
    teams:[['Masked Jesters','#8e24aa'],['Costume City','#d81b60'],['Grogger Rovers','#5e35b1']],
    d:'כולם מחופשים, אפילו השוערים. שלוש קבוצות תחפושות ובסוף גביע המסכות.'},
  spring:{ico:'🌸',name:'האביב',cup:'גביע האביב',col:'#e91e63',ball:'flower',
    teams:[['Blossom Rovers','#f06292'],['Green Valley','#43a047'],['Sunny Meadows','#fbc02d']],
    d:'הכל פורח, גם הקבוצה שלכם. שלושה משחקי אביב וגביע.'},
  summer:{ico:'☀️',name:'הקיץ',cup:'גביע הקיץ',col:'#ff9800',ball:'sun',
    teams:[['Beach Boys FC','#29b6f6'],['Heatwave','#ff7043'],['Golden Sands','#f9a825']],
    d:'החופש הגדול! שלושה משחקי קיץ חמים וגביע הקיץ.'}};
const EVENTS=[
  {id:'hanukkah26',fam:'hanukkah',from:'2026-12-04',to:'2026-12-12'},
  {id:'winter27',fam:'winter',from:'2026-12-13',to:'2027-02-28'},
  {id:'purim27',fam:'purim',from:'2027-03-19',to:'2027-03-26'},
  {id:'spring27',fam:'spring',from:'2027-04-18',to:'2027-04-30'},
  {id:'summer27',fam:'summer',from:'2027-06-20',to:'2027-08-31'},
  {id:'hanukkah27',fam:'hanukkah',from:'2027-12-24',to:'2028-01-01'},
  {id:'winter28',fam:'winter',from:'2028-01-02',to:'2028-02-29'}];
const EV_BASE=[56,64,72],EV_WIN=[80,120,300],EV_BALL_COST=150;
function evNow(){const t=dayStr();const e=EVENTS.find(x=>x.from<=t&&t<=x.to);return e?{...EV_FAM[e.fam],...e}:null}
const evDaysLeft=e=>Math.max(1,Math.round((new Date(e.to+'T23:59:59')-Date.now())/864e5));
const evDate=s=>{const [y,m,d]=s.split('-');return +d+'.'+ +m};
function evState(p,e){p.ev=p.ev||{};if(!p.ev[e.id])p.ev[e.id]={st:0};return p.ev[e.id]}
const evStr=(p,i)=>Math.min(95,EV_BASE[i]+((p.season||1)-1)*6);

/* ---------- balls sold only during an event ---------- */
Object.assign(BALLS,{
  sufgan:{name:'כדור סופגנייה',cost:EV_BALL_COST,fam:'hanukkah',sw:'radial-gradient(circle at 50% 50%,#c0262b 0 18%,#f6e7c9 20% 26%,#e3a457 30%,#9a5a1e)'},
  snow:{name:'כדור שלג',cost:EV_BALL_COST,fam:'winter',sw:'radial-gradient(#ffffff 45%,#cfe8ff 75%,#8fbbe8)'},
  party:{name:'כדור מסיבה',cost:EV_BALL_COST,fam:'purim',sw:'conic-gradient(#ff4081,#7c4dff,#ffd740,#00e5ff,#ff4081)'},
  flower:{name:'כדור פרחים',cost:EV_BALL_COST,fam:'spring',sw:'radial-gradient(#fff59d 0 20%,#f8bbd0 24%,#e91e63)'},
  sun:{name:'כדור שמש',cost:EV_BALL_COST,fam:'summer',sw:'radial-gradient(#fffde7,#ffeb3b 50%,#ff9800)'}});
function evBallFill(g,kind,r){
  const rad=(stops,ox=-.3)=>{const gr=g.createRadialGradient(r*ox,r*ox,1,0,0,r);stops.forEach(([o,c])=>gr.addColorStop(o,c));return gr};
  if(kind==='sufgan')return rad([[0,'#c0262b'],[.2,'#f6e7c9'],[.32,'#e3a457'],[1,'#9a5a1e']],0);
  if(kind==='snow')return rad([[0,'#ffffff'],[.6,'#e3f1ff'],[1,'#8fbbe8']]);
  if(kind==='flower')return rad([[0,'#fff59d'],[.25,'#f8bbd0'],[1,'#e91e63']]);
  if(kind==='sun')return rad([[0,'#fffde7'],[.5,'#ffeb3b'],[1,'#ff9800']]);
  if(kind==='party'&&g.createConicGradient){const gr=g.createConicGradient(0,0,0);['#ff4081','#7c4dff','#ffd740','#00e5ff','#ff4081'].forEach((c,i)=>gr.addColorStop(i/4,c));return gr}
  return null;
}
// a ball of an event shows in the shop only while that event runs (or once you own it)
const ballVisible=(p,k,b)=>!b.fam||(p.balls||[]).includes(k)||(evNow()&&evNow().fam===b.fam);

/* ---------- banner, league tab, the event page ---------- */
function eventBanner(){const e=evNow();if(!e)return '';const s=evState(cur(),e);
  return `<button class="evbanner" style="--evc:${e.col}" data-act="evOpen"><span>${e.ico}</span><b>${e.name} בליגה! ${e.cup}</b><span class="muted">${s.done?'זכיתם בגביע! 🏆':`שלב ${s.st+1} מתוך 3`} · עד ${evDate(e.to)} (נשארו ${evDaysLeft(e)} ימים)</span><em>לאירוע &larr;</em></button>`}
function eventChip(){const e=evNow();return e?`<button class="chip evchip" aria-pressed="${UI.league==='event'}" data-act="lseg" data-s="event">${e.ico} ${e.name}</button>`:''}
function renderEvent(){
  const p=cur(),e=evNow();
  if(!e)return `<div class="box"><h3>אין כרגע אירוע</h3><p class="muted" style="margin:0">האירוע הבא: ${nextEventText()}</p></div>`;
  const s=evState(p,e);
  const rows=e.teams.map(([n,c],i)=>{const won=i<s.st,next=i===s.st&&!s.done,locked=i>s.st;
    return `<div class="opp ${next?'next':''} ${locked?'locked':''}"><div class="crest" style="background:${c}">${esc(n[0])}</div>
      <div><b class="en">${esc(n)}</b><div class="muted" style="font-size:13px">${i===2?'גמר':'שלב '+(i+1)} · ניצחון: ‎+${EV_WIN[i]}${i===2?' + הגביע + '+BALLS[e.ball].name:''}</div></div>
      <span class="str num" title="חוזק">${evStr(p,i)}</span>
      ${won?'<span class="status">ניצחתם</span>':locked?'<span class="status">נעול</span>':`<button class="btn small primary" data-act="evPlay" data-i="${i}" ${p.tickets<1?'disabled':''}>${I.ticket}למשחק</button>`}</div>`}).join('');
  const cups=(p.evCups||[]).map(id=>{const x=EVENTS.find(v=>v.id===id),f=x&&EV_FAM[x.fam];return f?`<span class="evcup" title="${f.cup} ${x.from.slice(0,4)}">${f.ico}🏆<small>${f.cup}</small></span>`:''}).join('');
  const b=BALLS[e.ball],own=(p.balls||[]).includes(e.ball);
  return `<div class="learn-grid"><div><div class="section-title"><h2>${e.ico} ${e.cup}</h2><span class="muted">עד ${evDate(e.to)} · נשארו ${evDaysLeft(e)} ימים</span></div>
     <div class="box evintro" style="--evc:${e.col}"><p style="margin:0">${e.d} כל משחק עולה כרטיס, כמו בליגה. מפסידים? אפשר לנסות שוב, כל עוד האירוע פתוח.</p></div>
     ${s.done?`<div class="box"><h3>🏆 זכיתם ב${e.cup}!</h3><p class="muted" style="margin:0">הגביע נשמר בארון. אפשר לשחק שוב מול האלופה בשביל הכיף:</p><div class="buyrow" style="margin-top:8px"><button class="btn small" data-act="evPlay" data-i="2" ${p.tickets<1?'disabled':''}>משחק חוזר בגמר</button></div></div>`:''}
     <div class="ladder">${rows}</div></div>
   <aside class="side">${ticketsBox(p)}
     <div class="box"><h3>מבצע ${e.name}</h3><div class="ihead" style="display:flex;gap:10px;align-items:center"><span class="bigball" style="background:${b.sw}"></span><div><b>${b.name}</b><div class="muted" style="font-size:13px">נמכר רק בזמן האירוע</div></div></div>
       <div class="buyrow" style="margin-top:8px">${own?'<span class="badge on">כבר שלכם</span>':buyBtn(p,'buyBall',e.ball,b.cost,`קנייה · <span class="num">${b.cost}</span>`)}</div>
       <p class="muted" style="font-size:13px;margin:8px 0 0">מי שזוכה בגביע מקבל את הכדור במתנה.</p></div>
     <div class="box"><h3>ארון גביעי האירועים</h3>${cups?`<div class="evcups">${cups}</div>`:'<p class="muted" style="margin:0;font-size:14px">עוד אין. הראשון מחכה לכם כאן.</p>'}</div></aside></div>`;
}
function nextEventText(){const t=dayStr(),e=EVENTS.find(x=>x.from>t);return e?`${EV_FAM[e.fam].ico} ${EV_FAM[e.fam].cup}, מ־${evDate(e.from)}`:'בקרוב'}
function eventResult(res,a,b){
  const p=cur(),e=evNow(),i=M.opp.evI;if(!e||M.opp.evId!==e.id)return {reward:res==='win'?40:10,tip:'',title:null};
  const s=evState(p,e);let reward=res==='win'?EV_WIN[i]:res==='draw'?25:10,tip='',title=null;
  if(res==='win'&&i===s.st&&!s.done){
    s.st++;
    if(s.st>=3){s.done=true;p.evCups=(p.evCups||[]).concat(e.id);title=`זכיתם ב${e.cup}!`;
      if(!(p.balls||[]).includes(e.ball)){p.balls=(p.balls||[]).concat(e.ball);p.ball=e.ball}
      tip=`${e.ico} הגביע נכנס לארון, ו${BALLS[e.ball].name} עכשיו שלכם ובמשחק.`}
    else tip=`עולים לשלב הבא באירוע: ${e.teams[s.st][0]}.`}
  else if(res==='win')tip='ניצחון במשחק חוזר.';
  else tip=res==='draw'?'תיקו. צריך ניצחון כדי לעלות שלב.':'הפסד. אפשר לנסות שוב כל עוד האירוע פתוח.';
  return {reward,tip,title};
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="evOpen"],[data-act="evPlay"]');if(!el)return;
  const p=cur(),ev=evNow();if(!p||!ev)return;
  if(el.dataset.act==='evOpen'){UI.tab='league';UI.league='event';render();return}
  const i=+el.dataset.i,s=evState(p,ev);if(p.tickets<1||(i>s.st&&!s.done))return;
  const [name,c]=ev.teams[i],st=evStr(p,i);
  startMatch({kind:'event',evId:ev.id,evI:i,name,c,venue:'home',r:{ATT:st,MID:st,DEF:st,GK:st}});
});
