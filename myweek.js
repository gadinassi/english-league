"use strict";
/* ============ MY WORDS OF THE WEEK ============
   Words a student sent from send-words.html with "add to my practice" and the owner approved arrive in userWords/<uid>.
   They are kept in p.myWords [{e,h,t,until,n}] and, until they expire (a week after approval):
   - a task box on the learning home lists them and starts a round made of only these words,
   - they come back often inside ordinary rounds (about 1 question in 3), even if the word is already in the question bank. */
const MW={CHANCE:.33,ROUND:12};
function mwActive(p){const now=Date.now();return (p&&Array.isArray(p.myWords)?p.myWords:[]).filter(w=>w&&w.e&&w.h&&w.until>now)}
async function mwSync(){
  const p=cur();if(!p||UI.view!=='hub'||!Backend.myWords)return;
  const d=await Backend.myWords(),lw=Backend.leagueAssign?await Backend.leagueAssign():[];
  const all=(d&&Array.isArray(d.words)?d.words:[]).concat(lw);if(!all.length)return;
  const now=Date.now(),mine=Array.isArray(p.myWords)?p.myWords.filter(w=>w.until>now):[];let added=0;
  all.forEach(w=>{if(!w||!w.e||!w.h||!(w.until>now))return;
    const k=mine.find(x=>x.e.toLowerCase()===String(w.e).toLowerCase());
    if(!k){mine.push({e:String(w.e).slice(0,40),h:String(w.h).slice(0,60),t:w.t,until:w.until,n:0});added++}
    else if(w.t>(k.t||0)){k.h=String(w.h).slice(0,60);k.t=w.t;k.until=w.until;k.n=0;added++}});
  p.myWords=mine.slice(-150);if(added){save(p);toast(`📝 ${added} מילים חדשות מחכות לכם כמשימה לשבוע`);render()}else if(p.myWords.length!==all.length)save(p);
}
// start of the current calendar week (Sunday 00:00, local time)
function mwWeekStart(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-d.getDay());return d.getTime()}
// yellow reminder card: shown while there are words to practise and none were practised this week; gone after the first practice
function mwNeedsPractice(p){return mwActive(p).length>0&&!((p.mwLast||0)>=mwWeekStart())}
function mwQuestion(p,w){
  const types=['en2he','he2en','missing','spell'];if(canSpeak())types.push('listen');
  const q=makeVocabQ(p,pick(types),1,{en:w.e,he:w.h,d:1});q.my=w.e;return q}
(function(){
  const bq=window.buildQuestion;
  window.buildQuestion=function(p,mode,d){
    const act=mwActive(p);
    if(act.length&&['mixed','vocab','words'].includes(mode)&&Math.random()<MW.CHANCE){
      const a=pick(act),b=pick(act),w=(a.n||0)<=(b.n||0)?a:b;     // lean towards the less practised word
      try{return mwQuestion(p,w)}catch(e){}}
    return bq.apply(this,arguments)};
  const an=window.answer;
  window.answer=function(correct,chosen){
    const L=LS.lesson,q=L&&L.q,wasNew=L&&!L.answered;const r=an.apply(this,arguments);
    if(wasNew&&q&&q.my){const p=cur(),w=(p.myWords||[]).find(x=>x.e===q.my);p.mwLast=Date.now();if(w&&correct)w.n=(w.n||0)+1;save(p)}
    return r};
  const eh=window.enterHub;if(typeof eh==='function')window.enterHub=function(){const r=eh.apply(this,arguments);setTimeout(mwSync,3000);return r};
  const rl=window.renderLearnHome;
  if(typeof rl==='function')window.renderLearnHome=function(){
    const h=rl.apply(this,arguments),p=cur();if(!p)return h;const act=mwActive(p);if(!act.length)return h;
    const days=Math.max(1,Math.ceil((Math.max(...act.map(w=>w.until))-Date.now())/864e5)),done=act.reduce((s,w)=>s+(w.n||0),0);
    const warn=mwNeedsPractice(p)?`<div class="mwwarn" role="alert"><b>⚠️ עוד לא תרגלתם את המילים שלי השבוע</b><span>תרגול קצר של כמה דקות יספיק.</span><button class="btn" data-act="mwStart">תרגלו עכשיו</button></div>`:'';
    const box=warn+`<div class="box mwbox"><h3>📝 המילים שלי לשבוע</h3><p>${act.length} מילים ששלחתם מחכות לכם, ועוד ${days} ימים הן יחזרו בתרגילים. תרגלתם נכון ${done} פעמים.</p>
      <div class="mwwords">${act.slice(0,8).map(w=>`<span class="chip" dir="ltr">${esc(w.e)}</span>`).join('')}${act.length>8?`<span class="chip">+${act.length-8}</span>`:''}</div>
      <button class="btn primary" data-act="mwStart">תרגול המילים שלי</button></div>`;
    const mark='<div class="box"><h3>יעד יומי</h3>';return h.includes(mark)?h.replace(mark,box+mark):h.replace('<aside class="side">','<aside class="side">'+box)};
})();
document.addEventListener('click',e=>{
  if(!e.target.closest('[data-act="mwStart"]'))return;const p=cur();if(!p)return;const act=mwActive(p);if(!act.length)return;
  LS.flash=null;LS.topic=null;LS.duel=null;
  const list=[];let i=0;const ws=shuffle(act.slice());while(list.length<Math.min(MW.ROUND,Math.max(6,act.length*2))){list.push(mwQuestion(p,ws[i%ws.length]));i++}
  LS.lesson={mode:'my',len:list.length,i:0,results:[],combo:0,best:0,earned:0,q:null,answered:false,lastKey:null,used:new Set(),boost:false,learnt:0,moved:0,list};
  Backend.ping('learn');nextQuestion()});
