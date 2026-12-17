"use strict";
/* ============ TIP OWL: "יובל" the owl (separate from the paid team mascot in mascot.js) ============
   Every now and then an animated owl pops up on a quiet screen and recommends a lesson topic chosen from the student's history:
   1. a topic they tried but did not pass (lowest score first), 2. the next topic they have not opened, 3. a passed topic they can still perfect.
   Accepting the tip gives YV_BONUS points at once. If the student then finishes that topic with a good score (75%+) they get a DOUBLE bonus.
   Limits: one appearance per YV_GAP, at most YV_DAY a day. State (flat, in the profile): p.yv = {t last shown, d day, n today, id last tip, open: accepted topic id, at: accepted time}.
   Loaded after polish.js. Wraps render() and finishTopic() / renderTopicDone(). */
const YV_BONUS=40,YV_GAP=2*3600e3,YV_DAY=3,YV_WAIT=4000;
let YV_TIMER=null;
const yvDay=()=>new Date().toISOString().slice(0,10);
function yvPick(p){
  const band=bandOf(p.grade),list=TOPICS.filter(t=>t.b===band&&t.q&&t.q.length>=6),done=p.topics||{},last=(p.yv&&p.yv.id)||'';
  const need=d=>Math.ceil(d.of*.75);
  const weak=list.filter(t=>done[t.id]&&done[t.id].best<need(done[t.id])).sort((a,b)=>done[a.id].best/done[a.id].of-done[b.id].best/done[b.id].of);
  const fresh=list.filter(t=>!done[t.id]);
  const polish=list.filter(t=>done[t.id]&&done[t.id].best<done[t.id].of).sort((a,b)=>done[a.id].best/done[a.id].of-done[b.id].best/done[b.id].of);
  const tryList=(arr,why)=>{const t=arr.find(x=>x.id!==last)||arr[0];return t?{t,why:why(t)}:null};
  return tryList(weak,t=>`בפעם האחרונה ענית נכון על ${done[t.id].best} מתוך ${done[t.id].of} בנושא הזה. בוא ננסה שוב ונעבור את זה!`)
      ||tryList(fresh,t=>done&&Object.keys(done).length?`סיימת כבר ${Object.keys(done).length} שיעורים. הנושא הבא בתור הוא זה!`:'עוד לא ניסית את הנושא הזה, והוא מתאים לכיתה שלך!')
      ||tryList(polish,t=>`היית קרוב! ${done[t.id].best} מתוך ${done[t.id].of}. אפשר להגיע לציון מושלם.`);
}
function yvOwlSvg(){return `<svg class="yv-owl" viewBox="0 0 120 130" aria-hidden="true">
  <g class="yv-body"><ellipse cx="60" cy="78" rx="38" ry="42" fill="#8a5a2b"/><ellipse cx="60" cy="90" rx="24" ry="28" fill="#f4dcb0"/>
  <path d="M30 40 L24 14 L46 30 Z" fill="#6e4520"/><path d="M90 40 L96 14 L74 30 Z" fill="#6e4520"/>
  <circle cx="45" cy="52" r="17" fill="#fff"/><circle cx="75" cy="52" r="17" fill="#fff"/>
  <g class="yv-eyes"><circle cx="45" cy="53" r="8" fill="#1d2b3a"/><circle cx="75" cy="53" r="8" fill="#1d2b3a"/><circle cx="48" cy="50" r="2.6" fill="#fff"/><circle cx="78" cy="50" r="2.6" fill="#fff"/></g>
  <path d="M54 62 L60 74 L66 62 Z" fill="#f0a823"/>
  <path class="yv-wing yv-wl" d="M24 70 Q8 92 28 110 Q34 90 34 74 Z" fill="#6e4520"/><path class="yv-wing yv-wr" d="M96 70 Q112 92 92 110 Q86 90 86 74 Z" fill="#6e4520"/>
  <path d="M44 118 l-4 8 M52 120 l-2 8 M76 118 l4 8 M68 120 l2 8" stroke="#f0a823" stroke-width="4" stroke-linecap="round"/>
  <rect x="36" y="8" width="48" height="8" rx="2" fill="#1d2b3a"/><path d="M46 8 L60 0 L74 8 Z" fill="#1d2b3a"/><path d="M84 12 v14" stroke="#f0a823" stroke-width="2"/><circle cx="84" cy="28" r="3" fill="#f0a823"/></g></svg>`}
function yvHide(){const e=document.getElementById('yvBox');if(e)e.remove();clearTimeout(YV_TIMER)}
function yvOk(){
  if(typeof cur!=='function')return false;let p;try{p=cur()}catch(e){return false}
  if(!p||UI.modal||UI.view!=='hub'||typeof pzPlain!=='function'||!pzPlain()||(typeof M!=='undefined'&&M))return false;
  const c=p.yv||{};if(c.t&&Date.now()-c.t<YV_GAP)return false;
  if(c.d===yvDay()&&(c.n||0)>=YV_DAY)return false;
  return true;
}
function yvShow(){
  if(!yvOk()||document.getElementById('yvBox'))return;
  const p=cur(),r=yvPick(p);if(!r)return;const t=r.t;
  p.yv=Object.assign({},p.yv,{t:Date.now(),d:yvDay(),n:(p.yv&&p.yv.d===yvDay()?p.yv.n||0:0)+1,id:t.id});save(p);
  const b=document.createElement('div');b.id='yvBox';b.className='yvbox';b.setAttribute('role','dialog');b.setAttribute('aria-label','המלצה מיובל');
  b.innerHTML=`${yvOwlSvg()}<div class="yv-bub"><button class="yv-x" data-act="yv_no" aria-label="סגירה">✕</button>
    <b>היי, אני יובל! 🦉</b><p>${esc(r.why)}</p><p class="yv-rec">מומלץ: <b dir="ltr">${esc(t.en)}</b> · ${esc(t.he)}</p>
    <small>מקבלים ‎+${YV_BONUS}‎ נקודות כשמתחילים, ו-‎+${YV_BONUS*2}‎ נוספות אם מסיימים בציון טוב (75% ומעלה).</small>
    <div class="actions"><button class="btn primary small" data-act="yv_yes" data-id="${t.id}">בואו ננסה! ${t.icon}</button><button class="btn ghost small" data-act="yv_no">לא עכשיו</button></div></div>`;
  document.body.appendChild(b);
}
const _yvRender=window.render;
window.render=function(){
  const r=_yvRender.apply(this,arguments);
  try{
    const e=document.getElementById('yvBox');
    if(e&&false)e.remove();
    if(e&&(UI.modal||UI.view!=='hub'||!pzPlain()))yvHide();
    else if(!e){clearTimeout(YV_TIMER);if(yvOk())YV_TIMER=setTimeout(yvShow,YV_WAIT)}
  }catch(x){console.warn('mascot',x)}
  return r};
document.addEventListener('click',ev=>{
  const el=ev.target.closest('[data-act^="yv_"]');if(!el)return;const a=el.dataset.act;
  if(a==='yv_no'){yvHide();return}
  if(a==='yv_yes'){
    const p=cur(),t=topicById(el.dataset.id);yvHide();if(!t)return;
    if(!(p.yv&&p.yv.open===t.id)){addCoins(p,YV_BONUS);p.yv=Object.assign({},p.yv,{open:t.id,at:Date.now()});save(p);
      toast('🦉 תודה שהקשבת! +'+YV_BONUS+' נקודות')}
    LS.lesson=null;LS.flash=null;LS.notebook=null;UI.tab='learn';
    LS.topic={view:'learn',band:t.b,id:t.id,s:0};Backend.ping('learn');render();window.scrollTo(0,0)}
});
// finishing the recommended topic with a good score pays double
const _yvFinish=window.finishTopic;
window.finishTopic=function(T){
  try{const p=cur(),n=T.qs.length,c=p.yv;
    if(c&&c.open===T.id&&Date.now()-(c.at||0)<48*3600e3){
      if(T.right>=Math.ceil(n*.75)){const b=YV_BONUS*2;addCoins(p,b);T.earned+=b;T.yvBonus=b}
      p.yv=Object.assign({},c,{open:''});
    }}catch(e){console.warn('mascot finish',e)}
  return _yvFinish.apply(this,arguments)};
const _yvDone=window.renderTopicDone;
window.renderTopicDone=function(T){
  const h=_yvDone.apply(this,arguments);
  return T.yvBonus?h.replace('<p class="muted">',`<p class="yv-done">${yvOwlSvg()}<span>יובל גאה בך! בונוס כפול על ההמלצה: <b class="num">+${T.yvBonus}</b></span></p><p class="muted">`):h};

/* ---------- Yuval reacts to successes ----------
   A small animated cheer (owl + one line) pops up for ~5 s: a great or perfect lesson, a streak milestone, a "learnt" milestone,
   a passed topic, a match win. No bonus points here (those are the recommendation bonuses above); it never blocks the screen. */
const YV_STREAKS=[3,7,14,30,50,100,200,365],YV_LEARNT=[10,25,50,100,250,500,1000];
let YV_CHEER_T=null;
function yvCheer(msg,sub){
  try{
    const old=document.getElementById('yvCheer');if(old)old.remove();clearTimeout(YV_CHEER_T);
    const b=document.createElement('div');b.id='yvCheer';b.className='yvbox yvcheer';b.setAttribute('role','status');
    b.innerHTML=`${yvOwlSvg()}<div class="yv-bub"><b>${msg}</b>${sub?`<small>${sub}</small>`:''}</div>`;
    document.body.appendChild(b);YV_CHEER_T=setTimeout(()=>b.remove(),5200);
  }catch(e){console.warn('cheer',e)}
}
const _yvFL=window.finishLesson;
window.finishLesson=function(){
  const L=LS.lesson,p=cur();let ok=0,n=0,m0=0;
  try{ok=L.results.filter(Boolean).length;n=L.len||L.results.length;m0=p.mastered||0}catch(e){}
  const r=_yvFL.apply(this,arguments);
  try{
    p.yv=p.yv||{};const lines=[];
    if(n>=5&&ok===n)lines.push(['🦉 מושלם! כל התשובות נכונות!','יובל מוחא כפיים'])
    else if(n>=5&&ok>=Math.ceil(n*.8))lines.push(['🦉 כל הכבוד! סבב מצוין','יובל גאה בך']);
    const sk=YV_STREAKS.filter(x=>p.streak>=x).pop();
    if(sk&&(p.yv.sk||0)<sk){p.yv.sk=sk;lines.unshift(['🔥 '+sk+' ימים ברצף!','יובל מתרשם מההתמדה'])}
    const ms=YV_LEARNT.filter(x=>(p.mastered||0)>=x).pop();
    if(ms&&(p.yv.ms||0)<ms&&(p.mastered||0)>m0){p.yv.ms=ms;lines.unshift(['📚 '+ms+' פריטים נלמדו!','הם כבר נשארו בזיכרון'])}
    if(lines.length){save(p);setTimeout(()=>yvCheer(lines[0][0],lines[0][1]),700)}
  }catch(e){console.warn('yv lesson',e)}
  return r};
const _yvFT=window.finishTopic;
window.finishTopic=function(T){
  const n=T.qs.length,good=T.right>=Math.ceil(n*.75),first=!((cur().topics||{})[T.id]);
  const r=_yvFT.apply(this,arguments);
  if(good&&!T.yvBonus)setTimeout(()=>yvCheer(T.right===n?'🦉 נושא סגור בציון מושלם!':'🦉 עברת את הנושא!',first?'שיעור חדש בתיק שלך':'עוד ציון טוב'),700);
  return r};
const _yvEM=window.endMatch;
window.endMatch=function(){
  const r=_yvEM.apply(this,arguments);
  try{if(typeof M!=='undefined'&&M&&M.over&&M.score[0]>M.score[1])setTimeout(()=>yvCheer('🦉 ניצחון!','יובל שר את שיר הקבוצה'),1800)}catch(e){}
  return r};
