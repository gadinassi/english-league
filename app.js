"use strict";
/* ============ GAME CONFIG ============ */
const DIFF={1:{name:'קל',pts:10},2:{name:'בינוני',pts:20},3:{name:'קשה',pts:30}};
const TYPE_INFO={en2he:{name:'תרגום לעברית',bonus:0},he2en:{name:'תרגום לאנגלית',bonus:0},listen:{name:'האזנה',bonus:5},spell:{name:'איות',bonus:5},grammar:{name:'דקדוק',bonus:0},reading:{name:'הבנת הנקרא',bonus:10},
 type:{name:'הקלדה',bonus:10},missing:{name:'אות חסרה',bonus:0},tf:{name:'נכון או לא?',bonus:0},build:{name:'בניית משפט',bonus:5},opp:{name:'הפכים',bonus:5},odd:{name:'מה לא שייך?',bonus:5}};
const ROUND=10, DAILY_GOAL=20, MAX_TICKETS=5;
const COLORS=['#d4413f','#2c5bd6','#1c9a52','#e07b16','#7b3fc4','#0e8f8f','#c2338a','#3a3f4a'];
const HE_NAMES=['איתי','נועם','עומר','ליאור','יואב','אורי','תמר','מאיה','שירה','רוני','אדם','יונתן','דניאל','נוי','גיל','אלון','הילה','עדי','רז','בן'];
const POS_HE={GK:'שוער',DEF:'בלם',MID:'קשר',FWD:'חלוץ'};
const POS_STATS={GK:['gk','spd','pas'],DEF:['def','spd','pas'],MID:['pas','sht','spd'],FWD:['sht','spd','pas']};
const STAT_HE={gk:'שערות',def:'הגנה',spd:'מהירות',pas:'מסירה',sht:'בעיטה'};
const ABIL={
 power:{name:'בעיטת תותח',desc:'‎+10% סיכוי לגול בכל הזדמנות שלכם.',cost:400,pos:['FWD','MID'],icon:'boot'},
 boots:{name:'נעלי ברק',desc:'‎+6 מהירות לשחקן שבוחרים.',cost:250,pos:['GK','DEF','MID','FWD'],icon:'bolt'},
 gloves:{name:'כפפות זהב',desc:'השוער עוצר יותר: ‎-10% לסיכויי היריב.',cost:450,pos:['GK'],icon:'glove'},
 wall:{name:'חומת ברזל',desc:'הבלם סוגר את ההגנה: ‎-6% לסיכויי היריב.',cost:350,pos:['DEF'],icon:'shield'},
 magic:{name:'מסירת קסם',desc:'הקשר מייצר הזדמנות נוספת בכל משחק.',cost:500,pos:['MID'],icon:'spark'}};
const KITS={base:{name:'מדים רגילים',cost:0},stripes:{name:'מדי פסים',cost:200},hoops:{name:'מדי פסים רוחביים',cost:250},neon:{name:'מדי ניאון',cost:300},gold:{name:'מדי זהב',cost:350},galaxy:{name:'מדי גלקסיה',cost:350},flame:{name:'מדי להבה',cost:400}};
const OPP=[
 {name:'Grammar Gators',str:40,c:'#d94f8a'},{name:'Vocab Vikings',str:46,c:'#3c6fd1'},
 {name:'Spelling Sharks',str:52,c:'#2a8fb0'},{name:'Phonics Falcons',str:58,c:'#b5651d'},
 {name:'Tense Tigers',str:64,c:'#d3812a'},{name:'Idiom Eagles',str:70,c:'#7a4bc2'},
 {name:'Syntax Stallions',str:77,c:'#9b2f4a'},{name:'Lexicon Lions',str:85,c:'#b8932a'}];
const BADGES=[
 {id:'first',name:'צעד ראשון',ok:p=>p.answered>=1},
 {id:'c100',name:'100 תשובות נכונות',ok:p=>p.correct>=100},
 {id:'perfect',name:'סבב מושלם',ok:p=>p.perfect>=1},
 {id:'week',name:'שבוע רצוף',ok:p=>p.maxStreak>=7},
 {id:'win',name:'ניצחון ראשון',ok:p=>p.wins>=1},
 {id:'rich',name:'הרוויח 2,000 נקודות',ok:p=>p.earned>=2000},
 {id:'champ',name:'אלופי הליגה',ok:p=>p.seasons>=1}];

/* ============ ICONS ============ */
const I={
 coin:'<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor" opacity=".25"/><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 8v8M9.5 10h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
 flame:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-2.5 1.2-4 2.5-5 .2 1.8 1 3 2 3.5C11 9 10.8 5.5 12 2z" fill="currentColor"/></svg>',
 ticket:'<svg class="ico" viewBox="0 0 24 24"><path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 7v10" stroke="currentColor" stroke-width="2" stroke-dasharray="2 2"/></svg>',
 ball:'<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#fff" stroke="#222" stroke-width="1.5"/><path d="M12 7.2l3.6 2.6-1.4 4.2H9.8L8.4 9.8z" fill="#222"/><path d="M12 7.2V2.5M15.6 9.8l4.4-1.6M14.2 14l2.7 3.8M9.8 14l-2.7 3.8M8.4 9.8L4 8.2" stroke="#222" stroke-width="1.3"/></svg>',
 speaker:'<svg class="ico" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 trophy:'<svg class="ico" viewBox="0 0 24 24"><path d="M7 4h10v4a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M9 17h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 book:'<svg class="ico" viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
 shirt:'<svg class="ico" viewBox="0 0 24 24"><path d="M8 3l-5 3 2 4 2-1v12h10V9l2 1 2-4-5-3a4 4 0 0 1-8 0z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
 cart:'<svg class="ico" viewBox="0 0 24 24"><path d="M3 4h2l2.5 11h10L20 7H6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="19" r="1.6" fill="currentColor"/><circle cx="17" cy="19" r="1.6" fill="currentColor"/></svg>',
 users:'<svg class="ico" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 boot:'<svg class="ico" viewBox="0 0 24 24"><path d="M5 4h6v7l7 3a3 3 0 0 1 2 3v2H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M6 21v-2M10 21v-2M14 21v-2M18 21v-2" stroke="currentColor" stroke-width="2"/></svg>',
 bolt:'<svg class="ico" viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="currentColor"/></svg>',
 glove:'<svg class="ico" viewBox="0 0 24 24"><path d="M7 21v-5L4 12l1.5-1.5L8 12V5a1.5 1.5 0 0 1 3 0v5V3.5a1.5 1.5 0 0 1 3 0V10V5a1.5 1.5 0 0 1 3 0v6a1.5 1.5 0 0 1 3 0v3a7 7 0 0 1-3 6v1z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
 shield:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
 spark:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 2l2 7 7 3-7 3-2 7-2-7-7-3 7-3z" fill="currentColor"/></svg>',
 star:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="currentColor"/></svg>',
 armband:'<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="10" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14.5 10a2.5 2.5 0 1 0 0 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 can:'<svg class="ico" viewBox="0 0 24 24"><path d="M8 3h8l1 3v14a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M11 9l-1 4h3l-1 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
 lock:'<svg class="ico" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>'};

/* ============ HELPERS ============ */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const fmt=n=>Number(n||0).toLocaleString('he-IL');
const dayStr=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const yesterday=()=>{const d=new Date();d.setDate(d.getDate()-1);return dayStr(d)};
const initial=n=>(String(n||'?').trim()[0]||'?');
const say=t=>`<span class="say" data-say="${esc(t)}">${esc(t)}</span>`;
function sayWords(str){return String(str).split(/([A-Za-z][A-Za-z'’-]*)/).map((part,i)=>i%2?say(part):esc(part)).join('')}
function optLabel(q,o,hide){return q.optLang==='en'?`<span class="en">${hide?esc(o):say(o)}</span>`:`<span>${esc(o)}</span>`}
const safeColor=c=>/^#[0-9a-fA-F]{3,8}$/.test(String(c))?c:'#3a3f4a';
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;$('#fxLayer').appendChild(t);setTimeout(()=>t.remove(),2800)}
function confetti(){if(reduceMotion)return;const box=document.createElement('div');box.className='confetti';const cols=['#f0a823','#23824a','#2c5bd6','#d4413f','#ffffff'];for(let i=0;i<70;i++){const c=document.createElement('i');c.style.left=Math.random()*100+'%';c.style.background=pick(cols);c.style.animationDuration=(1.8+Math.random()*1.8)+'s';c.style.animationDelay=(Math.random()*.6)+'s';box.appendChild(c)}$('#fxLayer').appendChild(box);setTimeout(()=>box.remove(),4200)}

/* ============ SPEECH ============ */
const noSound=()=>{try{return localStorage.getItem('el_nosound')==='1'}catch(e){return false}};
const canSpeak=()=>('speechSynthesis' in window)&&!noSound();
function speak(t){if(noSound())return;try{const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}

/* ============ PROFILE MODEL ============ */
function makePlayers(){
  const names=shuffle(HE_NAMES);
  return [
   {id:'gk',pos:'GK',num:1,name:names[0],st:{gk:46,spd:40,pas:38},ab:[]},
   {id:'d1',pos:'DEF',num:4,name:names[1],st:{def:45,spd:42,pas:38},ab:[]},
   {id:'d2',pos:'DEF',num:5,name:names[2],st:{def:44,spd:43,pas:39},ab:[]},
   {id:'m1',pos:'MID',num:8,name:names[3],st:{pas:46,sht:40,spd:44},ab:[]},
   {id:'f1',pos:'FWD',num:9,name:names[4],st:{sht:47,spd:46,pas:38},ab:[]}];
}
function newProfile(name,uid,grade,team,color){
  return {uid,name,grade,team,color,kit:'base',kits:['base'],
   coins:60,earned:0,streak:0,maxStreak:0,lastDay:'',todayCount:0,goalDay:'',bonusDay:'',weekDays:[],tickets:1,
   answered:0,correct:0,perfect:0,wins:0,draws:0,losses:0,goalsFor:0,seasons:0,season:1,stage:0,
   wrong:{},players:makePlayers(),captain:false,energy:0,leagues:[],lstats:{},created:Date.now(),updated:Date.now()};
}
const cur=()=>Backend.profile;
// The captain's armband (bought in the shop) is worn by one player slot (p.capId); default: the midfielder. Subs inherit the band.
const capOf=p=>p&&p.captain?((p.players||[]).some(x=>x.id===p.capId)?p.capId:'m1'):null;
const save=p=>Backend.saveProfile(p);
function touchDay(p){
  const t=dayStr();
  if(p.lastDay!==t){
    p.streak=(p.lastDay===yesterday())?p.streak+1:1;
    p.maxStreak=Math.max(p.maxStreak||0,p.streak);
    p.lastDay=t;p.todayCount=0;
    p.weekDays=(p.weekDays||[]).filter(d=>d>=dayStr(new Date(Date.now()-6*864e5)));
    if(!p.weekDays.includes(t))p.weekDays.push(t);
  }
}
function addCoins(p,n){p.coins+=n;p.earned+=n;if(typeof rankAdd==='function')rankAdd(p,n)}

/* ============ TEAM MATH ============ */
const P=(p,id)=>p.players.find(x=>x.id===id);
function ratings(p){
  const g=P(p,'gk').st,d1=P(p,'d1').st,d2=P(p,'d2').st,m=P(p,'m1').st,f=P(p,'f1').st;
  let r={ATT:.6*f.sht+.2*f.spd+.2*m.sht,MID:.6*m.pas+.2*m.spd+.1*d1.pas+.1*d2.pas,DEF:.4*(d1.def+d2.def)+.1*(d1.spd+d2.spd),GK:.85*g.gk+.15*g.spd};
  const it=p.items||{};r.ATT+=it.attcoach?4:0;r.MID+=it.midcoach?4:0;r.DEF+=it.defcoach?4:0;r.GK+=it.gkcoach?4:0;
  if(it.fitcoach)for(const k in r)r[k]+=2;if(it.pitchpro)r.MID+=3;
  if(typeof coachBonus==='function')coachBonus(p,r);
  for(const k in r){r[k]=Math.round(r[k]+(p.captain?3:0))}
  return r;
}
window.teamRatings=ratings;
const abilCount=(p,key)=>p.players.reduce((n,pl)=>n+(pl.ab.includes(key)?1:0),0);
const upCost=v=>Math.round(25+(v-35)*5);
const oppStr=(p,i)=>Math.min(95,OPP[i].str+(p.season-1)*8);

/* ============ UI STATE ============ */
const UI={open:null,openLoading:false,hoverSay:(()=>{try{return localStorage.getItem('el-hover-say')!=='0'}catch(e){return true}})(),pendingJoin:null,view:'boot',tab:'learn',diff:1,selPlayer:'f1',modal:null,league:'ai',lcode:null,ldata:null,lloading:false,lerr:'',busy:false,authErr:'',note:''};
const LS={lesson:null,flash:null};

/* ============ QUESTION ENGINE ============ */
// Keys already asked in the current lesson / duel. Generators prefer items not in it, so nothing repeats in one round.
let Q_USED=null;
// Items answered correctly today (saved in the profile as p.solved={d,k:[]}): they do not come back the same day.
// A wrong answer is not recorded, so the item can return (review). Q_TODAY is set only for the student's own questions.
let Q_TODAY=null,SOLVED=null;
function todaySet(p){p=p||cur();if(!p)return null;const d=dayStr();
  if(!p.solved||p.solved.d!==d||!Array.isArray(p.solved.k))p.solved={d,k:[]};
  if(!SOLVED||SOLVED.p!==p||SOLVED.d!==d)SOLVED={p,d,s:new Set(p.solved.k)};return SOLVED.s}
function markSolved(p,q){const s=todaySet(p);if(!s||!q)return;[q.key,qid(q)].forEach(k=>{if(k&&!s.has(k)){s.add(k);p.solved.k.push(k)}});
  if(p.solved.k.length>1500){p.solved.k=p.solved.k.slice(-1500);SOLVED=null}}
const solvedNow=k=>!!(Q_TODAY&&Q_TODAY.has(k));
// Long-term: an item answered correctly (p.doneQ) is not asked again while there are unseen items left. A wrong answer is
// not recorded here, and it also leaves doneQ, so it comes back (spaced review). Only the student's own questions use it (Q_TODAY set).
let DONEQ=null;
function doneSet(p){p=p||cur();if(!p)return null;if(!Array.isArray(p.doneQ))p.doneQ=[];if(!DONEQ||DONEQ.p!==p||DONEQ.n!==p.doneQ.length)DONEQ={p,n:p.doneQ.length,s:new Set(p.doneQ)};return DONEQ.s}
function markDone(p,q,ok){const s=doneSet(p);if(!s||!q)return;const ks=[q.key,qid(q)].filter(Boolean);
  if(ok){let ch=false;ks.forEach(k=>{if(!s.has(k)){s.add(k);p.doneQ.push(k);ch=true}});if(p.doneQ.length>4000){p.doneQ=p.doneQ.slice(-3500);DONEQ=null}else if(ch)DONEQ.n=p.doneQ.length}
  else if(ks.some(k=>s.has(k))){p.doneQ=p.doneQ.filter(k=>!ks.includes(k));DONEQ=null}}
const notDone=k=>!(Q_TODAY&&DONEQ&&DONEQ.s.has(k));
const fresh=k=>(!Q_USED||!Q_USED.has(k))&&!solvedNow(k);
// The identity of one concrete question: a category can come back in odd-one-out, but with a different odd word.
const qid=q=>q.uid||q.key;
const markUsed=(set,q)=>{set.add(q.key);set.add(qid(q))};
// Pick from items of difficulty d that were not asked yet; widen to any difficulty, then allow repeats only as a last resort.
function freshPick(items,d,keyOf,dOf){
  if(Q_TODAY)doneSet();
  // 1) never answered correctly before, 2) anything not asked in this round / today, 3) last resort: repeats
  let ok=items.filter(x=>fresh(keyOf(x))&&notDone(keyOf(x)));
  if(!ok.length)ok=items.filter(x=>fresh(keyOf(x)));
  // everything was solved today: a word from today is better than one from this same round
  if(!ok.length&&Q_TODAY)ok=items.filter(x=>!Q_USED||!Q_USED.has(keyOf(x)));
  const same=ok.filter(x=>dOf(x)===d);
  return pick(same.length?same:ok.length?ok:items.filter(x=>dOf(x)===d).length?items.filter(x=>dOf(x)===d):items);
}
function vocabPool(p,d){const b=bandOf(p.grade);let pool=VOCAB[b].filter(w=>w.d===d);if(pool.length<4)pool=VOCAB[b];return pool}
function distractors(p,w,field,n){const b=bandOf(p.grade);return shuffle(VOCAB[b].filter(x=>x[field]!==w[field]&&x.en!==w.en)).slice(0,n).map(x=>x[field])}
function makeVocabQ(p,type,d,w){
  w=w||freshPick(VOCAB[bandOf(p.grade)],d,x=>'v:'+x.en,x=>x.d);
  const key='v:'+w.en;
  if(type==='spell'){
    if(w.en.includes(' ')||w.en.length>11){type='en2he'}
    else{const letters=w.en.split('');let extra=[];if(d===3){extra=shuffle('abcdefghilmnoprstu'.split('')).slice(0,2)}
      return{type,d:w.d,key,w,answer:w.en,tiles:shuffle(letters.concat(extra)).map((ch,i)=>({ch,i,used:false})),slots:[]}}
  }
  if((type==='missing'||type==='type')&&(w.en.includes(' ')||w.en.length<3))type='he2en';
  if(type==='missing'){
    const idx=shuffle(w.en.split('').map((c,i)=>i).filter(i=>/[a-z]/i.test(w.en[i])))[0];const ch=w.en[idx].toLowerCase();
    const opts=shuffle([ch].concat(shuffle('abcdefghijklmnoprstuwy'.split('').filter(c=>c!==ch)).slice(0,3)));
    return{type,d:w.d,key,w,idx,options:opts,answer:opts.indexOf(ch),optLang:'en',hideSay:true};
  }
  if(type==='type')return{type,d:w.d,key,w,answer:w.en,typed:''};
  if(type==='tf'){
    const ok=Math.random()<.5;const shown=ok?w.he:(distractors(p,w,'he',1)[0]||w.he);
    return{type,d:w.d,key,w,shown,options:['נכון','לא נכון'],answer:shown===w.he?0:1,optLang:'he'};
  }
  if(type==='listen'&&!canSpeak())type='he2en';
  if(type==='en2he'){const opts=shuffle([w.he].concat(distractors(p,w,'he',3)));return{type,d:w.d,key,w,options:opts,answer:opts.indexOf(w.he),optLang:'he'}}
  const opts=shuffle([w.en].concat(distractors(p,w,'en',3)));
  return{type,d:w.d,key,w,options:opts,answer:opts.indexOf(w.en),optLang:'en'};
}
function makeGrammarQ(p,d,idx){
  const b=bandOf(p.grade);const list=GRAMMAR[b];
  if(idx==null)idx=freshPick(list.map((g,i)=>i),d,i=>'g:'+b+':'+i,i=>list[i].d);
  const g=list[idx];const order=shuffle(g.o.map((o,i)=>i));
  return{type:'grammar',d:g.d,key:'g:'+b+':'+idx,g,options:order.map(i=>g.o[i]),answer:order.indexOf(g.a),optLang:'en'};
}
function makeReadingQ(p,d,pi,qi){
  const b=bandOf(p.grade);const list=READING[b];if(!list.length)return makeGrammarQ(p,d);
  if(pi==null){const all=[];list.forEach((r,i)=>r.q.forEach((q,j)=>all.push([i,j])));const c=freshPick(all,d,c=>'r:'+b+':'+c[0]+':'+c[1],c=>list[c[0]].q[c[1]].d);pi=c[0];qi=c[1]}
  const r=list[pi],q=r.q[qi];const order=shuffle(q.o.map((o,i)=>i));
  return{type:'reading',d:q.d,key:'r:'+b+':'+pi+':'+qi,r,q,options:order.map(i=>q.o[i]),answer:order.indexOf(q.a),optLang:/[֐-׿]/.test(q.o[0])?'he':'en'};
}
function makeBuildQ(p,d,idx){
  const b=bandOf(p.grade);const list=SENTENCES[b];
  if(idx==null)idx=freshPick(list.map((s,i)=>i),d,i=>'s:'+b+':'+i,i=>list[i].d);
  const s=list[idx];const words=s.en.split(' ');let pool=words.slice();
  if(s.d>=3||d===3){const extra=['is','are','the','a','did','was','do','to'].filter(x=>!words.map(y=>y.toLowerCase()).includes(x));pool.push(pick(extra))}
  return{type:'build',d:s.d,key:'s:'+b+':'+idx,s,words,answer:words.join(' '),tiles:shuffle(pool).map((w,i)=>({w,i,used:false})),slots:[]};
}
function makeOppQ(p,d,idx){
  const b=bandOf(p.grade);const list=OPPOSITES[b];
  if(idx==null)idx=freshPick(list.map((o,i)=>i),d,i=>'o:'+b+':'+i,i=>list[i].d);
  const it=list[idx];const flip=Math.random()<.5;const word=flip?it.o:it.a,right=flip?it.a:it.o;
  const wrong=shuffle(list.filter((x,i)=>i!==idx).map(x=>pick([x.a,x.o]))).slice(0,3);
  const opts=shuffle([right].concat(wrong));
  return{type:'opp',d:it.d,key:'o:'+b+':'+idx,it,word,right,options:opts,answer:opts.indexOf(right),optLang:'en'};
}
function makeOddQ(p,d,ci){
  const b=bandOf(p.grade);const cats=CATEGORIES[b];if(ci==null)ci=freshPick(cats.map((c,i)=>i),0,i=>'c:'+b+':'+i,()=>0);
  const cat=cats[ci];const other=pick(cats.filter((c,i)=>i!==ci));
  const three=shuffle(cat.w).slice(0,3),odd=pick(other.w);const opts=shuffle(three.concat(odd));
  return{type:'odd',d:d||2,key:'c:'+b+':'+ci,uid:'c:'+b+':'+ci+':'+odd,cat,other,odd,options:opts,answer:opts.indexOf(odd),optLang:'en'};
}
function fromKey(p,key){
  const parts=key.split(':');
  if(parts[0]==='v'){const w=VOCAB.flat().find(x=>x.en===parts[1]);if(!w)return null;return makeVocabQ(p,pick(['en2he','he2en','spell','type','missing']),w.d,w)}
  if(['s','o','c'].includes(parts[0])&&+parts[1]!==bandOf(p.grade))return null;
  if(parts[0]==='s')return SENTENCES[+parts[1]][+parts[2]]?makeBuildQ(p,null,+parts[2]):null;
  if(parts[0]==='o')return OPPOSITES[+parts[1]][+parts[2]]?makeOppQ(p,null,+parts[2]):null;
  if(parts[0]==='c')return CATEGORIES[+parts[1]][+parts[2]]?makeOddQ(p,null,+parts[2]):null;
  if(parts[0]==='g'){if(+parts[1]!==bandOf(p.grade))return null;return makeGrammarQ(p,null,+parts[2])}
  if(parts[0]==='r'){if(+parts[1]!==bandOf(p.grade))return null;return makeReadingQ(p,null,+parts[2],+parts[3])}
  return null;
}
/* ============ SPACED REVIEW ============ */
// A mistake goes into box 0 and is due at once. Each correct answer on a due item moves it one box up:
// next review after 1, 3, 7 and 14 days. A correct answer in the last box means the item is learnt and leaves the review.
const SRS_GAP=[0,1,3,7,14],DAY_MS=864e5;
const dayStart=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};
function srsItem(p,k){p.wrong=p.wrong||{};let v=p.wrong[k];if(v==null)return null;if(typeof v!=='object'){v={b:0,due:0};p.wrong[k]=v}return v}
function srsValid(p,k){const s=k.split(':');if(s[0]==='v')return VOCAB.some(b=>b.some(w=>w.en===s[1]));return +s[1]===bandOf(p.grade)}
// Returns 'new', 'reset', 'up', 'learnt' or '' (no change: a correct answer on an item that is not due yet).
function srsMark(p,k,ok){
  const it=srsItem(p,k),now=Date.now();
  if(!ok){p.wrong[k]={b:0,due:now};return it?'reset':'new'}
  if(!it||it.due>now)return '';
  const b=it.b+1;
  if(b>=SRS_GAP.length){delete p.wrong[k];p.mastered=(p.mastered||0)+1;return 'learnt'}
  it.b=b;it.due=dayStart(now)+SRS_GAP[b]*DAY_MS;return 'up';
}
function srsAdd(p,k){if(!srsItem(p,k))p.wrong[k]={b:0,due:Date.now()}}
function srsDue(p){const now=Date.now();return Object.keys(p.wrong||{}).filter(k=>{const it=srsItem(p,k);return it.due<=now&&srsValid(p,k)})}
function srsStats(p){
  const now=Date.now(),boxes=[0,0,0,0,0];let due=0,later=0,next=0;
  for(const k of Object.keys(p.wrong||{})){if(!srsValid(p,k))continue;const it=srsItem(p,k);boxes[Math.min(4,it.b)]++;
    if(it.due<=now)due++;else{later++;if(!next||it.due<next)next=it.due}}
  return{due,later,next,boxes,mastered:p.mastered||0};
}
function whenText(t){const d=Math.round((dayStart(t)-dayStart(Date.now()))/DAY_MS);return d<=0?'היום':d===1?'מחר':d===2?'מחרתיים':'בעוד '+d+' ימים'}
window.srsMark=srsMark;window.srsStats=srsStats;

function buildQuestion(p,mode,d){
  const wrongKeys=srsDue(p).filter(fresh);
  if(mode==='review'){const k=pick(wrongKeys);const q=k&&fromKey(p,k);if(q)return q;mode='mixed'}
  if(mode==='mixed'&&wrongKeys.length&&Math.random()<.2){const q=fromKey(p,pick(wrongKeys));if(q)return q}
  let type=mode;
  if(mode==='mixed'){const types=['en2he','he2en','spell','grammar','grammar','type','missing','tf','build','build','opp','odd'];if(canSpeak())types.push('listen');if(READING[bandOf(p.grade)].length)types.push('reading','reading');type=pick(types)}
  if(mode==='vocab')type=pick(['en2he','he2en']);
  if(mode==='words')type=pick(['en2he','he2en','missing','tf','opp','odd']);
  if(type==='build')return makeBuildQ(p,d);
  if(type==='opp')return makeOppQ(p,d);
  if(type==='odd')return makeOddQ(p,d);
  if(type==='grammar')return makeGrammarQ(p,d);
  if(type==='reading')return makeReadingQ(p,d);
  return makeVocabQ(p,type,d);
}
const questionPoints=(q,combo)=>DIFF[q.d].pts+TYPE_INFO[q.type].bonus+Math.min(combo*2,10);

/* ============ LESSON FLOW ============ */
function startLesson(mode){
  if(mode==='daily'&&typeof startDaily==='function')return startDaily();
  if(mode==='speak'&&typeof startSpeak==='function')return startSpeak();
  if(mode==='story'&&typeof startStory==='function')return startStory();
  if(mode==='packs'&&typeof startPacks==='function')return startPacks();
  const p=cur();
  let len=ROUND;
  if(mode==='review'){const st=srsStats(p);if(!st.due){toast(st.later?'אין חזרות להיום. החזרה הבאה '+whenText(st.next)+'.':'אין כרגע טעויות לחזרה. כל הכבוד!');return}len=Math.min(ROUND,st.due)}
  if(mode==='reading'&&!READING[bandOf(p.grade)].length){toast('אין עדיין קטעי קריאה לכיתה הזו');return}
  const boost=(p.boosts||0)>0;if(boost){p.boosts--;save(p);setTimeout(()=>toast('בוסטר x2 פעיל: כל תשובה נכונה שווה פי 2!'),400)}
  LS.lesson={mode,len,i:0,results:[],combo:0,best:0,earned:0,q:null,answered:false,lastKey:null,used:new Set(),boost,learnt:0,moved:0};Backend.ping('learn');nextQuestion();
}
function nextQuestion(){
  const L=LS.lesson,p=cur();
  if(L.i>=L.len){finishLesson();return}
  // A word may come back as a different exercise type, but never twice in the same round.
  Q_USED=L.used;Q_TODAY=todaySet(p);let q,tries=0;
  if(L.list){q=L.list[L.i];Q_USED=null;Q_TODAY=null}
  else try{do{q=buildQuestion(p,L.mode,UI.diff);tries++}while((L.used.has(qid(q))||q.key===L.lastKey||solvedNow(qid(q)))&&tries<12)}finally{Q_USED=null;Q_TODAY=null}
  markUsed(L.used,q);L.q=q;L.lastKey=q.key;L.answered=false;L.chosen=null;L.gain=0;L.srs='';
  render();
  if(q.type==='listen')setTimeout(()=>speak(q.w.en),350);
  if(q.type==='type')setTimeout(()=>{const i=$('#typeIn');if(i)i.focus()},60);
}
function answer(correct,chosen){
  const L=LS.lesson,p=cur(),q=L.q;if(L.answered)return;
  L.answered=true;L.chosen=chosen;
  touchDay(p);p.answered++;p.todayCount++;
  if(correct){
    const g=Math.round(questionPoints(q,L.combo)*(L.boost?2:1)*((p.items||{}).scout?1.1:1)*((p.items||{}).c_tutor?1.05:1));L.gain=g;L.earned+=g;addCoins(p,g);
    L.combo++;L.best=Math.max(L.best,L.combo);p.correct++;
    const r=srsMark(p,q.key,true);L.srs=r;markSolved(p,q);markDone(p,q,true);if(typeof wkAdd==='function')wkAdd(p,'c');
    if(r==='up')L.moved++;
    if(r==='learnt'){L.learnt++;addCoins(p,10);L.earned+=10;L.gain+=10}
  }else{L.combo=0;L.srs=srsMark(p,q.key,false);markDone(p,q,false)}
  L.results.push(correct);
  if(p.todayCount>=DAILY_GOAL&&p.goalDay!==dayStr()){p.goalDay=dayStr();addCoins(p,100);L.goalBonus=100;setTimeout(()=>toast('יעד יומי הושלם! ‎+100 נקודות'),300)}
  save(p);render();
  if(correct&&['en2he','spell','type','missing'].includes(q.type))setTimeout(()=>speak(q.w.en),150);
  if(correct&&q.type==='build')setTimeout(()=>speak(q.s.en),150);
}
function finishLesson(){
  const L=LS.lesson,p=cur();const ok=L.results.filter(Boolean).length;
  L.rewards=[[L.boost?'נקודות מתשובות (כולל בוסטר x2)':'נקודות מתשובות',L.earned]];
  if(ok===L.len&&L.len>=5){addCoins(p,50);p.perfect++;L.rewards.push(['בונוס סבב מושלם',50])}
  if(p.bonusDay!==dayStr()&&ok>=5){const b=15*Math.min(p.streak,10);p.bonusDay=dayStr();addCoins(p,b);L.rewards.push(['בונוס התמדה ('+p.streak+' ימים ברצף)',b])}
  if(L.goalBonus)L.rewards.push(['יעד יומי (20 תשובות)',L.goalBonus]);
  L.ticket=false;if(ok>=6&&p.tickets<MAX_TICKETS){p.tickets++;L.ticket=true}
  if(L.mode==='daily'&&typeof dailyFinish==='function')dailyFinish(L,ok);
  L.done=true;save(p);render();Backend.ping('menu');Backend.track('q');if(ok>=8||(L.mode==='daily'&&ok===L.len))confetti();
}

/* ============ RENDER ============ */
function render(){
  const app=$('#app');
  if(UI.view==='boot'){app.innerHTML=`<div class="loading"><div>${I.ball.replace('class="ico"','class="spinball"')}טוען...</div></div>`;return}
  if(UI.view==='hub'&&cur())app.innerHTML=renderHub();else{UI.view='login';app.innerHTML=renderLogin()}
  renderModal();
}
/* ---------- site counter ---------- */
UI.stats=null;
function statsInner(){const s=UI.stats;if(!s)return '';
  return `<span class="st"><b class="num">${fmt(s.total)}</b> משתמשים</span><span class="st on"><i class="pdot on inline"></i><b class="num">${fmt(s.online)}</b> מחוברים עכשיו</span>`}
function statsChip(where){return `<div class="sitestats ${where}" ${UI.stats?'':'hidden'}>${statsInner()}</div>`}
async function refreshStats(){
  if(document.visibilityState!=='visible')return;
  try{const s=await Backend.siteStats(ONLINE_MS);if(!s)return;UI.stats=s}catch(e){return}
  document.querySelectorAll('.sitestats').forEach(el=>{el.innerHTML=statsInner();el.hidden=false});
}
setInterval(refreshStats,60000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refreshStats()});
function modeNote(){
  const cloud=Backend.mode==='cloud';
  return `<div class="note"><span class="dot ${cloud?'':'warn'}"></span>${esc(UI.note||(cloud?'מחובר לשרת: אפשר להיכנס מכל מחשב ולשחק בליגה עם חברים.':'מצב מקומי: המשתמשים והליגה שמורים במחשב הזה בלבד.'))}</div>`;
}
function renderLogin(){
  const recent=Backend.recent();
  return `
  <header class="grass hero"><div class="wrap">
    <div><h1>ליגת האנגלית</h1><p>לומדים אנגלית לכיתות א׳ עד י״ב, צוברים נקודות, ובונים קבוצת כדורגל שמשחקת בליגה מול החברים.</p>${statsChip('hero')}</div>
    <div class="chalk-circle" aria-hidden="true"><span></span></div>
  </div></header>
  <main class="wrap">
    <div class="login-grid">
      <form class="box login" id="loginForm" novalidate>
        <h2>כניסה</h2>
        ${UI.pendingJoin?`<div class="invite">הוזמנתם לליגה <b class="num" dir="ltr">${esc(UI.pendingJoin)}</b>. היכנסו או צרו משתמש חדש, וההצטרפות תתבצע אוטומטית.</div>`:''}
        ${recent.length?`<div class="recent">${recent.map(n=>`<button type="button" class="chip" data-act="pickRecent" data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div>`:''}
        <div class="field"><label for="l-user">שם משתמש</label><input id="l-user" autocomplete="username" maxlength="12" required></div>
        <div class="field"><label for="l-pass">סיסמה</label><input id="l-pass" type="password" autocomplete="current-password" required></div>
        <label class="nosnd"><input type="checkbox" id="l-nosound" ${noSound()?'checked':''}> 🔇 ללא קול (בלי תרגילי האזנה והקראה)</label>
        <div class="err" id="l-err" role="alert">${esc(UI.authErr)}</div>
        <div class="actions"><button class="btn primary" type="submit" ${UI.busy?'disabled':''}>${I.lock}כניסה</button><button class="btn ghost" type="button" data-act="signupOpen">משתמש חדש</button></div>
        <button type="button" class="linkbtn" data-act="ac_forgot" style="margin-top:8px">שכחתי את הסיסמה</button>
        ${googleBtn()}
        ${modeNote()}
      </form>
      <div class="howto" style="margin-top:0">
        <div><h3>1. לומדים</h3><p>מילים, האזנה, איות, דקדוק והבנת הנקרא, בהתאם לכיתה.</p></div>
        <div><h3>2. צוברים נקודות</h3><p>קל 10, בינוני 20, קשה 30. רצף תשובות, יעד יומי וימים רצופים מוסיפים בונוס.</p></div>
        <div><h3>3. משחקים בליגה</h3><p>משדרגים שחקנים, קונים יכולות, ומצטרפים לליגה של הכיתה עם קוד.</p></div>
      </div>
    </div>
  </main>`;
}
function renderHub(){
  if(!(UI.tab==='league'&&UI.league==='friends'))detachWatch();
  const p=cur();
  const tabs=[['learn','לימוד',I.book],['team','הקבוצה',I.shirt],['shop','חנות',I.cart],['league','ליגה',I.trophy],['rank','דירוג',I.star]];
  let body='';
  if(UI.tab==='learn')body=LS.duel?renderDuel():LS.notebook&&typeof renderNotebook==='function'?renderNotebook():LS.topic&&typeof renderTopic==='function'?renderTopic():LS.flash?renderFlash():LS.lesson?(LS.lesson.done?renderSummary():renderLesson()):renderLearnHome();
  else if(UI.tab==='team')body=renderTeam();
  else if(UI.tab==='shop')body=renderShop();
  else if(UI.tab==='rank'&&typeof renderRank==='function')body=renderRank();
  else if(UI.tab==='settings'&&typeof renderSettings==='function')body=renderSettings();
  else body=renderLeague();
  return `
  <header class="grass hero hubbar"><div class="wrap">
    <div class="who"><button class="back" data-act="logout">יציאה</button>
      <button class="avatar" style="background:${safeColor(p.color)}" data-act="openSettings" title="הגדרות ותמונה" aria-label="הגדרות ותמונה">${(typeof avatarInner==='function'?avatarInner(p):esc(initial(p.name)))}<span class="avgear" aria-hidden="true">⚙</span></button>
      <div><h2>${esc(p.name)}</h2><small>${esc(p.team)} · כיתה ${GRADES[p.grade]}</small></div></div>
    <div class="pills">
      <div class="pill coin" title="נקודות">${I.coin}<span class="num">${fmt(p.coins)}</span></div>
      <div class="pill" title="ימים ברצף">${I.flame}<span class="num">${p.streak}</span></div>
      <div class="pill" title="כרטיסים למשחק">${I.ticket}<span class="num">${p.tickets}/${MAX_TICKETS}</span></div>
    </div>
  </div></header>
  <main class="wrap" style="padding-top:0">
    <nav class="tabs" role="tablist">${tabs.map(t=>`<button class="tab" role="tab" aria-selected="${UI.tab===t[0]}" data-act="tab" data-tab="${t[0]}">${t[2]}${t[1]}</button>`).join('')}</nav>
    <section class="panel">${body}</section>
    <div class="hubfoot">${statsChip('foot')}${modeNote()}<span class="acctlinks"><button class="linkbtn" data-act="openSettings">הגדרות</button>${p.google&&!p.pw?'<button class="linkbtn" data-act="ac_addpw">הוספת סיסמה (לאפליקציה)</button>':'<button class="linkbtn" data-act="ac_pw">שינוי סיסמה</button><button class="linkbtn" data-act="ac_rc">קוד שחזור</button>'}<button class="linkbtn" data-act="askDeleteAccount">מחיקת החשבון</button></span></div>
  </main>`;
}
function renderLearnHome(){
  const p=cur();const b=bandOf(p.grade);const st=srsStats(p),wrongN=st.due;
  const today=p.lastDay===dayStr()?p.todayCount:0;const pct=Math.min(100,Math.round(today/DAILY_GOAL*100));
  const week=[];for(let i=6;i>=0;i--){const d=dayStr(new Date(Date.now()-i*864e5));week.push((p.weekDays||[]).includes(d))}
  const groups=[
   ['',[['topics','שיעורים: לומדים נושא חדש','הסבר מותאם לגיל, דוגמאות ותרגול: Present Simple, s/es/ies ועוד','חדש','feature tpfeat'],['mixed','סבב מעורב','כל סוגי התרגילים יחד','מומלץ','feature'],['speak','דיבור: אומרים באנגלית','אומרים מילים ומשפטים, והמיקרופון בודק את ההגייה','חדש'],['story','📖 סיפור הקריירה שלי','סיפור באנגלית שנפתח פרק אחרי פרק ככל שהקבוצה מנצחת','חדש'],['packs','🎒 חבילות מילים לפי נושא','בית ספר, אוכל, טיולים ועוד. כל חבילה שמשלימים נותנת מדים','חדש'],['duel','דו קרב: פנדלים או מרוץ שאלות','שני שחקנים: בעיטות לשער, או מי עונה נכון ראשון','חדש','feature duelcard']]],
   ['מילים',[
    ['vocab','אוצר מילים','מאנגלית לעברית ובחזרה',''],
    ['flash','כרטיסיות','לומדים מילים חדשות, בלי לחץ','לימוד'],
    ['listen','האזנה','שומעים מילה ובוחרים','‎+5',canSpeak()?'':'off'],
    ['spell','איות','מרכיבים את המילה מאותיות','‎+5'],
    ['type','הקלדה','כותבים את המילה באנגלית','‎+10'],
    ['missing','אות חסרה','משלימים את האות שחסרה',''],
    ['tf','נכון או לא?','האם התרגום נכון? מהר!',''],
    ['opp','הפכים','מוצאים את המילה ההפוכה','‎+5'],
    ['odd','מה לא שייך?','איזו מילה לא מתאימה לקבוצה','‎+5']]],
   ['משפטים וקריאה',[
    ['build','בניית משפט','מסדרים מילים למשפט באנגלית','‎+5'],
    ['grammar','דקדוק','משלימים את המשפט',''],
    ['reading','הבנת הנקרא','קוראים קטע ועונים','‎+10',READING[b].length?'':'off'],
    ['review','חזרה חכמה על טעויות',wrongN?(wrongN===1?'פריט אחד מחכה':wrongN+' פריטים מחכים')+' לחזרה היום':st.later?'החזרה הבאה '+whenText(st.next):'אין טעויות כרגע',wrongN?String(wrongN):'',wrongN?'':'off']]]];
  const BOXN=['היום','מחר','3 ימים','שבוע','שבועיים'];
  const srsBox=`<div class="box srsbox"><h3>🔁 החזרות שלי</h3>
        <div class="srsbars">${st.boxes.map((c,i)=>`<div class="sb"><b class="num">${c}</b><i style="height:${Math.min(46,4+c*4)}px"></i><span>${i===0?'טעויות':'שלב '+i}</span></div>`).join('')}<div class="sb done"><b class="num">${st.mastered}</b><i style="height:${Math.min(46,4+st.mastered*2)}px"></i><span>נלמדו</span></div></div>
        <p class="muted" style="font-size:13px;margin:8px 0 0">כל טעות חוזרת אחרי יום, 3 ימים, שבוע ושבועיים. 5 תשובות נכונות בזמן והיא נלמדה (‎+10).${st.due?'':st.later?' החזרה הבאה '+whenText(st.next)+'.':''}</p>
        ${st.due?`<button class="btn green small" style="margin-top:8px" data-act="start" data-mode="review">חזרה עכשיו (${st.due})</button>`:''}</div>`;
  const srsBanner=st.due?`<button class="srsbanner" data-act="start" data-mode="review"><span>🔁</span><b>${st.due} ${st.due===1?'פריט מחכה':'פריטים מחכים'} לחזרה היום</b><span class="muted">${st.due===1?'שאלה אחת':Math.min(ROUND,st.due)+' שאלות'} · חוזרים עליהן כדי שלא יישכחו</span><em>להתחיל &larr;</em></button>`:'';
  const modeBtn=m=>`
        <button class="mode ${m[4]&&m[4]!=='off'?m[4]:''}" data-act="start" data-mode="${m[0]}" ${m[4]==='off'?'disabled style="opacity:.5;cursor:not-allowed"':''}>
          ${m[3]?`<span class="tag">${m[3]}</span>`:''}<b>${m[1]}</b><span>${m[2]}</span></button>`;
  return `
  <div class="learn-grid">
    <div>
      <div class="section-title"><h2>מה לומדים היום?</h2><span class="muted">${BAND_NAMES[b]} · ${ROUND} שאלות בסבב</span></div>
      ${typeof eventBanner==='function'?eventBanner():''}${typeof dailyBanner==='function'?dailyBanner():''}${typeof coachTalkBanner==='function'?coachTalkBanner():''}${srsBanner}
      <div class="muted" style="font-size:14px">רמת קושי</div>
      <div class="diff">${[1,2,3].map(d=>`<button class="chip" aria-pressed="${UI.diff===d}" data-act="diff" data-d="${d}">${DIFF[d].name}<span class="num">${DIFF[d].pts} נק׳</span></button>`).join('')}</div>
      ${groups.map(g=>`${g[0]?`<h3 class="modegroup">${g[0]}</h3>`:''}<div class="modes">${g[1].map(modeBtn).join('')}</div>`).join('')}
    </div>
    <aside class="side">
      ${srsBox}
      <div class="box"><h3>הקראה</h3><button class="chip" aria-pressed="${noSound()}" data-act="noSoundTog">🔇 ${noSound()?'ללא קול: פועל':'ללא קול: כבוי'}</button> <button class="chip" aria-pressed="${UI.hoverSay}" data-act="hoverSay" ${canSpeak()?'':'disabled'}>${I.speaker}${UI.hoverSay?'הקראה במעבר עכבר: פועלת':'הקראה במעבר עכבר: כבויה'}</button>
        <p class="muted" style="font-size:13px;margin:8px 0 0">${canSpeak()?'עומדים עם העכבר על מילה באנגלית ושומעים אותה. בטלפון נוגעים במילה.':'הדפדפן הזה לא תומך בהקראה.'}</p></div>
      <div class="box"><h3>יעד יומי</h3><div class="ringrow"><div class="ring" style="--p:${pct}"><div>${today}/${DAILY_GOAL}</div></div>
        <div class="muted" style="font-size:14px">עונים על ${DAILY_GOAL} שאלות היום ומקבלים <b>100</b> נקודות בונוס.</div></div>
        <div class="week" title="7 הימים האחרונים">${week.map(on=>`<span class="${on?'on':''}"></span>`).join('')}</div>
        <div class="muted" style="font-size:13px;margin-top:6px">${p.streak} ימים ברצף · השיא שלך: ${p.maxStreak||0}</div></div>
      <div class="box"><h3>איך מרוויחים</h3><table class="ptable">
        <tr><td>תשובה נכונה (קל / בינוני / קשה)</td><td class="num">10/20/30</td></tr>
        <tr><td>רצף תשובות נכונות</td><td class="num">עד ‎+10</td></tr>
        <tr><td>סבב מושלם</td><td class="num">‎+50</td></tr>
        <tr><td>סבב ראשון היום (לפי ימי רצף)</td><td class="num">15×</td></tr>
        <tr><td>6 תשובות נכונות בסבב</td><td>כרטיס</td></tr></table></div>
      <div class="box"><h3>תגים</h3><div class="badges">${BADGES.map(bd=>`<span class="badge ${bd.ok(p)?'on':''}">${I.star}${bd.name}</span>`).join('')}</div>
        <div class="muted" style="font-size:13px;margin-top:8px">${fmt(p.correct)} נכונות מתוך ${fmt(p.answered)} · ${p.answered?Math.round(p.correct/p.answered*100):0}% דיוק</div></div>
    </aside>
  </div>`;
}
function optButtons(q,L){
  return `<div class="opts">${q.options.map((o,i)=>{
    let cls='';if(L.answered){if(i===q.answer)cls='right';else if(i===L.chosen)cls='wrong'}
    return `<button class="opt ${cls}" data-act="opt" data-i="${i}" ${L.answered?'disabled':''}><span class="k">${i+1}</span>${optLabel(q,o,(q.type==='listen'&&!L.answered)||q.hideSay)}</button>`}).join('')}</div>`;
}
function renderLesson(){
  const L=LS.lesson,q=L.q;
  const prog=Array.from({length:L.len||ROUND},(_,i)=>`<span class="${i<L.results.length?(L.results[i]?'ok':'no'):(i===L.i?'now':'')}"></span>`).join('');
  let prompt='',inputs='';
  const sp=(t,big)=>`<button class="speak ${big?'big':''}" data-act="speak" data-t="${esc(t)}" aria-label="השמעה">${I.speaker}</button>`;
  if(q.type==='en2he'){prompt=`<span class="qword en">${say(q.w.en)}</span>${canSpeak()?sp(q.w.en):''}`;inputs=optButtons(q,L)}
  else if(q.type==='he2en'){prompt=`<span class="qword">${esc(q.w.he)}</span>`;inputs=optButtons(q,L)}
  else if(q.type==='listen'){prompt=`<div style="display:flex;flex-direction:column;align-items:center;gap:8px">${sp(q.w.en,true)}<span class="muted">לחצו כדי לשמוע שוב</span></div>`;inputs=optButtons(q,L)}
  else if(q.type==='grammar'){const parts=q.g.s.split('___');prompt=`<span class="qsent en">${sayWords(parts[0])}<span class="blank"></span>${sayWords(parts[1]||'')}</span>`;inputs=optButtons(q,L)}
  else if(q.type==='reading'){prompt=`<div style="width:100%"><div class="passage en"><h4>${sayWords(q.r.t)}</h4>${sayWords(q.r.p)}</div><div class="qsent en" style="text-align:left;font-size:20px;font-weight:700">${sayWords(q.q.q)}</div></div>`;inputs=optButtons(q,L)}
  else if(q.type==='missing'){const wd=q.w.en.split('').map((c,i)=>i===q.idx?(L.answered?`<u>${esc(c)}</u>`:'<span class="gap">_</span>'):esc(c)).join('');
    prompt=`<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><span class="qword en" dir="ltr">${wd}</span><span class="muted">${esc(q.w.he)}</span></div>`;inputs=optButtons(q,L)}
  else if(q.type==='tf'){prompt=`<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><span class="qword en">${say(q.w.en)}</span><span class="muted">פירושו</span><span class="qword" style="font-size:clamp(24px,5vw,36px)">${esc(q.shown)}</span><span class="muted">נכון או לא?</span></div>`;inputs=optButtons(q,L)}
  else if(q.type==='opp'){prompt=`<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><span class="muted">מה ההפך של</span><span class="qword en">${say(q.word)}</span></div>`;inputs=optButtons(q,L)}
  else if(q.type==='odd'){prompt=`<div class="muted" style="font-size:18px">איזו מילה לא שייכת לשאר?</div>`;inputs=optButtons(q,L)}
  else if(q.type==='type'){
    const res=L.answered?(L.results[L.results.length-1]?'right':'wrong'):'';
    prompt=`<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><span class="qword">${esc(q.w.he)}</span>${canSpeak()&&q.d<3?sp(q.w.en):''}<span class="muted num" dir="ltr">${q.w.en.length} letters</span></div>`;
    inputs=`<form id="typeForm" class="typeform" novalidate><input id="typeIn" class="typein ${res}" dir="ltr" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="30" value="${esc(L.answered?q.typed:'')}" placeholder="type in English" ${L.answered?'disabled':''}>
      ${L.answered?'':`<button class="btn primary" type="submit">בדיקה</button>`}</form>
      ${L.answered||q.hint?'':`<div style="text-align:center;margin-top:8px"><button class="btn small ghost" type="button" data-act="typeHint">רמז: האות הראשונה</button></div>`}
      ${q.hint&&!L.answered?`<div class="muted" style="text-align:center;margin-top:8px">מתחילה ב-<b class="en" dir="ltr">${esc(q.w.en[0])}</b></div>`:''}`;
  }
  else if(q.type==='build'){
    const res=L.answered?(L.chosen?'right':'wrong'):'';
    prompt=`<span class="qsent" style="font-weight:700">${esc(q.s.he)}</span>`;
    inputs=`<div class="wline ${res}">${q.slots.length?q.slots.map((t,k)=>`<button class="wtile placed" data-act="bunslot" data-k="${k}" ${L.answered?'disabled':''}>${esc(q.tiles[t].w)}</button>`).join(''):'<span class="muted">לחצו על המילים לפי הסדר</span>'}</div>
      <div class="wtiles">${q.tiles.map((t,i)=>`<button class="wtile" data-act="btile" data-i="${i}" ${t.used||L.answered?'disabled':''}>${esc(t.w)}</button>`).join('')}</div>
      ${!L.answered?`<div style="text-align:center;margin-top:12px"><button class="btn small ghost" data-act="bclear">ניקוי</button></div>`:''}`;
  }
  else if(q.type==='spell'){
    prompt=`<span class="qword">${esc(q.w.he)}</span>${canSpeak()?sp(q.w.en):''}`;
    const res=L.answered?(L.chosen?'right':'wrong'):'';
    inputs=`<div class="slots">${q.answer.split('').map((c,i)=>{const s=q.slots[i];return `<button class="slot ${s!=null?'f':''} ${res}" data-act="unslot" data-i="${i}" ${L.answered?'disabled':''} aria-label="אות ${i+1}">${s!=null?esc(q.tiles[s].ch):''}</button>`}).join('')}</div>
      <div class="tiles">${q.tiles.map((t,i)=>`<button class="tile" data-act="tile" data-i="${i}" ${t.used||L.answered?'disabled':''}>${esc(t.ch)}</button>`).join('')}</div>
      ${!L.answered?`<div style="text-align:center;margin-top:12px"><button class="btn small ghost" data-act="clearSpell">ניקוי</button></div>`:''}`;
  }
  let fb='';
  if(L.answered){
    const ok=L.results[L.results.length-1];
    let ans='';
    if(['spell','en2he','he2en','listen','type','missing','tf'].includes(q.type))ans=`<span class="en"><b>${say(q.w.en)}</b></span> = ${esc(q.w.he)}${q.type==='type'&&!ok&&q.typed?` <span class="muted">(כתבתם: <span class="en">${esc(q.typed)}</span>)</span>`:''}`;
    else if(q.type==='build')ans=`<span class="en"><b>${sayWords(q.s.en)}</b></span><br>${esc(q.s.he)}`;
    else if(q.type==='opp')ans=`<span class="en"><b>${say(q.it.a)}</b> &harr; <b>${say(q.it.o)}</b></span>`;
    else if(q.type==='odd')ans=`<span class="en"><b>${say(q.odd)}</b></span> שייכת ל${esc(q.other.he)}. השאר הן ${esc(q.cat.he)}.`;
    else if(q.type==='grammar')ans=`<span class="en">${sayWords(q.g.s.replace('___',q.g.o[q.g.a]))}</span><br>${esc(q.g.h)}`;
    else ans=`התשובה: <span class="${q.optLang==='en'?'en':''}">${esc(q.q.o[q.q.a])}</span>`;
    fb=`<div class="feedback ${ok?'ok':'no'}"><div><b>${ok?pick(['מצוין!','כל הכבוד!','גול!','בדיוק!']):'לא נורא, ממשיכים'}</b><p>${ans}</p>${L.srs?`<p class="srsnote">${{learnt:'🎓 נלמד סופית! יוצא מהחזרות (‎+10)',up:'🔁 עלה שלב בחזרה החכמה',new:'🔁 נכנס לחזרה החכמה: נחזור עליו בקרוב',reset:'🔁 חוזר להתחלה בחזרה החכמה'}[L.srs]}</p>`:''}</div>
      <button class="btn ${ok?'green':'primary'}" data-act="next">${L.i+1>=(L.len||ROUND)?'לסיכום':'הבא'} &larr;</button></div>`;
  }
  return `<div class="lesson">
    <div class="lhead"><button class="btn small ghost" data-act="quitLesson">יציאה</button><div class="progress">${prog}</div>
      <span class="combo ${L.combo>1?'':'off'}">רצף ×${L.combo}</span></div>
    <div class="qcard">
      <div class="qtype"><span>${TYPE_INFO[q.type].name} · ${DIFF[q.d].name}</span><span class="num">${L.i+1}/${L.len||ROUND}</span></div>
      <div class="qprompt">${prompt}</div>${inputs}${fb}
      ${L.answered&&L.gain?`<div class="float">+${L.gain}</div>`:''}
    </div>
    <p class="muted" style="text-align:center;font-size:13px;margin-top:10px">אפשר לענות גם במקשים 1 עד 4, ולהמשיך ב-Enter.</p>
  </div>`;
}
function startFlash(){
  const p=cur();const b=bandOf(p.grade);let list=VOCAB[b].filter(w=>w.d===UI.diff);if(list.length<5)list=VOCAB[b];
  LS.flash={list:shuffle(list),i:0,flip:false,known:0,learn:0};Backend.ping('learn');render();
  setTimeout(()=>{if(LS.flash)speak(LS.flash.list[0].en)},300);
}
function flashMove(dir){const F=LS.flash;F.i=clamp(F.i+dir,0,F.list.length);F.flip=false;render();if(F.i<F.list.length)speak(F.list[F.i].en)}
function renderFlash(){
  const F=LS.flash;const n=F.list.length;
  if(F.i>=n)return `<div class="summary"><h2 style="font-size:28px">סיימתם את כל ${n} הכרטיסיות!</h2>
    <p class="muted">ידעתם ${F.known} · ${F.learn} מילים נוספו לחזרה על טעויות</p>
    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button class="btn green" data-act="flashAgain">עוד סבב כרטיסיות</button><button class="btn primary" data-act="start" data-mode="words">לתרגל את המילים</button><button class="btn ghost" data-act="flashQuit">חזרה</button></div></div>`;
  const w=F.list[F.i];
  return `<div class="lesson">
    <div class="lhead"><button class="btn small ghost" data-act="flashQuit">יציאה</button><div class="muted num">${F.i+1}/${n}</div><span class="combo off">כרטיסיות</span></div>
    <button class="flashcard ${F.flip?'flip':''}" data-act="flashFlip" aria-label="הפיכת הכרטיס">
      <span class="fc-front"><span class="qword en">${esc(w.en)}</span><span class="muted">לחצו כדי לראות את הפירוש</span></span>
      <span class="fc-back"><span class="qword">${esc(w.he)}</span><span class="en muted">${esc(w.en)}</span></span></button>
    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px">
      ${canSpeak()?`<button class="btn ghost" data-act="speak" data-t="${esc(w.en)}">${I.speaker}השמעה</button>`:''}
      <button class="btn green" data-act="flashKnow">ידעתי ✓</button>
      <button class="btn primary" data-act="flashLearn">עוד לא, לחזרה</button>
    </div>
    <div style="display:flex;gap:10px;justify-content:center;margin-top:10px">
      <button class="btn small ghost" data-act="flashPrev" ${F.i?'':'disabled'}>&rarr; הקודם</button>
      <button class="btn small ghost" data-act="flashNext">דילוג &larr;</button></div>
    <p class="muted" style="text-align:center;font-size:13px;margin-top:10px">רווח הופך את הכרטיס, חיצים מעבירים. מילים ש"עוד לא" יופיעו ב"חזרה חכמה" מחר, בעוד 3 ימים, בשבוע ובשבועיים.</p>
  </div>`;
}
function renderSummary(){
  const L=LS.lesson,p=cur();const ok=L.results.filter(Boolean).length;const total=L.rewards.reduce((s,r)=>s+r[1],0);
  const n=L.len||ROUND,fr=ok/n;const msg=ok===n?'סבב מושלם!':fr>=.8?'משחק מצוין!':fr>=.6?'עבודה טובה!':'כל אימון מקדם. עוד סבב?';
  const st=srsStats(p);
  const srsLine=(L.learnt||L.moved||L.mode==='review')?`<div class="srssum">${L.learnt?`<b>${L.learnt}</b> פריטים נלמדו סופית ויצאו מהחזרות (‎+10 לכל אחד). `:''}${L.moved?`<b>${L.moved}</b> עלו שלב ויחזרו בעוד כמה ימים. `:''}${st.due?`עוד <b>${st.due}</b> מחכים לחזרה היום.`:st.later?`החזרה הבאה ${whenText(st.next)}.`:'אין יותר טעויות לחזרה!'}</div>`:'';
  return `<div class="summary">
    <h2 style="font-size:30px">${msg}</h2>
    <div class="bigscore num" style="margin:14px 0 4px">${ok}/${n}</div><div class="muted">תשובות נכונות · הרצף הארוך: ${L.best}</div>${srsLine}
    <div class="reward-list">${L.rewards.map(r=>`<div><span>${r[0]}</span><b>+${r[1]}</b></div>`).join('')}
      <div style="background:var(--accent);color:var(--accent-ink)"><span><b style="font-family:inherit">סה״כ</b></span><b>+${total}</b></div>
      ${L.ticket?`<div><span>כרטיס למשחק ליגה</span><b>+1</b></div>`:(ok<6?`<div><span>כרטיס למשחק</span><span class="muted">צריך 6 נכונות</span></div>`:'')}
    </div>
    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
      <button class="btn green" data-act="again">סבב נוסף</button>
      ${p.tickets>0?`<button class="btn primary" data-act="tab" data-tab="league">למשחק בליגה</button>`:''}
      <button class="btn ghost" data-act="tab" data-tab="team">לשדרג שחקנים</button>
    </div></div>`;
}
function kitFill(p,id){
  const kit=p.kit||'base';
  return kit==='stripes'?`url(#kstripe${id})`:kit==='hoops'?`url(#khoop${id})`:kit==='neon'?`url(#kneon${id})`:kit==='flame'?`url(#kflame${id})`:kit==='gold'?`url(#kgold${id})`:kit==='galaxy'?`url(#kgal${id})`:safeColor(p.color);
}
function pitchSVG(p,interactive){
  const pos={gk:[50,88],d1:[28,66],d2:[72,66],m1:[50,44],f1:[50,20]};
  const defs=`<defs><pattern id="kstripe0" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="${safeColor(p.color)}"/><rect width="4" height="8" fill="#fff" opacity=".85"/></pattern>
   <linearGradient id="kgold0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#b8860b"/></linearGradient>
   <radialGradient id="kgal0"><stop offset="0" stop-color="#7b3fc4"/><stop offset="1" stop-color="#12082a"/></radialGradient>
   <pattern id="khoop0" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="${safeColor(p.color)}"/><rect width="8" height="3.5" fill="#fff" opacity=".85"/></pattern>
   <linearGradient id="kneon0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#39ff14"/><stop offset="1" stop-color="#00e5ff"/></linearGradient>
   <linearGradient id="kflame0" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#b3200e"/><stop offset=".55" stop-color="#ff5e1a"/><stop offset="1" stop-color="#ffde59"/></linearGradient></defs>`;
  const fill=kitFill(p,0);
  const stripes=Array.from({length:6},(_,i)=>`<rect x="0" y="${i*20}" width="100" height="10" fill="#fff" opacity=".05"/>`).join('');
  const tokens=p.players.map(pl=>{const [x,y]=pos[pl.id];const sel=interactive&&UI.selPlayer===pl.id;
    return `<g ${interactive?`data-act="selPlayer" data-pl="${pl.id}" style="cursor:pointer"`:''} role="button" aria-label="${esc(pl.name)}">
      ${sel?`<circle cx="${x}" cy="${y}" r="8.6" fill="none" stroke="#ffcf5a" stroke-width="1.2"/>`:''}
      <circle cx="${x}" cy="${y}" r="6.6" fill="${fill}" stroke="#fff" stroke-width="1"/>
      <text x="${x}" y="${y+2.1}" text-anchor="middle" font-family="Oxanium,monospace" font-weight="800" font-size="5.6" fill="#fff" stroke="#000" stroke-width=".25" paint-order="stroke">${pl.num}</text>
      <text x="${x}" y="${y+11.6}" text-anchor="middle" font-family="Rubik,sans-serif" font-size="3.8" fill="#fff" font-weight="700">${esc(pl.name)}</text>
      ${pl.ab.length?`<circle cx="${x+5.2}" cy="${y-5}" r="2.2" fill="#ffcf5a"/>`:''}
      ${capOf(p)===pl.id?`<circle cx="${x-5.2}" cy="${y-5}" r="2.5" fill="#ffd23a" stroke="#000" stroke-width=".35"/><text x="${x-5.2}" y="${y-3.9}" text-anchor="middle" font-family="Rubik,sans-serif" font-size="3.1" font-weight="800" fill="#000">C</text>`:''}</g>`}).join('');
  return `<svg class="pitchsvg" viewBox="0 0 100 110" role="img" aria-label="מגרש והשחקנים">${defs}
   <rect width="100" height="110" fill="#1f7a45"/>${stripes}
   <g fill="none" stroke="#fff" stroke-opacity=".7" stroke-width=".6"><rect x="4" y="4" width="92" height="102"/><line x1="4" y1="55" x2="96" y2="55"/><circle cx="50" cy="55" r="11"/>
   <rect x="28" y="4" width="44" height="15"/><rect x="28" y="91" width="44" height="15"/><rect x="40" y="4" width="20" height="5"/><rect x="40" y="101" width="20" height="5"/></g>
   ${tokens}</svg>`;
}
function renderTeam(){
  const seg=typeof teamSeg==='function'?teamSeg():'';if(seg&&UI.teamSeg==='club')return seg+renderClub();if(seg&&UI.teamSeg==='album'&&typeof renderAlbum==='function')return seg+renderAlbum();if(seg&&UI.teamSeg==='stadium'&&typeof renderStadium==='function')return seg+renderStadium();
  const p=cur();const r=ratings(p);const pl=P(p,UI.selPlayer)||p.players[4];
  const statRows=POS_STATS[pl.pos].map(k=>{const v=pl.st[k];const c=upCost(v);const max=v>=99;
    return `<div class="statrow"><span>${STAT_HE[k]}</span><div class="bar"><i style="width:${v}%"></i></div>
      <button class="btn small ${p.coins>=c&&!max?'primary':''}" data-act="upgrade" data-st="${k}" ${p.coins<c||max?'disabled':''} title="שדרוג +3">${max?'מקסימום':`<span class="num">${v}+3</span> · ${I.coin}<span class="num">${c}</span>`}</button></div>`}).join('');
  return seg+`<div class="team-grid">
    <div>
      <div class="section-title"><h2>${esc(p.team)}</h2><span class="muted">לחצו על שחקן כדי לשדרג אותו</span></div>
      <div class="ratings">${[['ATT','התקפה'],['MID','קישור'],['DEF','הגנה'],['GK','שער']].map(x=>`<div class="rate"><small>${x[1]}</small><span class="num">${r[x[0]]}</span></div>`).join('')}</div>
      ${pitchSVG(p,true)}
    </div>
    <div class="pdetail box">
      <div class="muted" style="font-size:13px;font-weight:700">${POS_HE[pl.pos]} · מספר ${pl.num}</div>
      <label class="muted" for="pname" style="font-size:12px">שם השחקן</label><br>
      <input id="pname" class="namein" maxlength="14" value="${esc(pl.name)}" data-pl="${pl.id}">
      <div style="margin-top:12px">${statRows}</div>
      <div class="abil-list">${pl.ab.length?pl.ab.map(a=>`<span class="badge on">${I[ABIL[a].icon]}${ABIL[a].name}</span>`).join(''):'<span class="muted" style="font-size:14px">אין עדיין יכולות מיוחדות. אפשר לקנות בחנות.</span>'}</div>
      <p class="muted" style="font-size:13px;margin:14px 0 0">כל שדרוג מוסיף 3 נקודות יכולת. ככל שהשחקן חזק יותר, השדרוג הבא יקר יותר.</p>
      ${p.captain?`<div class="capbox"><span class="badge on">${I.armband}סרט קפטן: ‎+3 לכל הדירוגים</span>
        ${capOf(p)===pl.id?`<p class="muted" style="font-size:13px;margin:8px 0 0">🎽 ${esc(pl.name)} הוא הקפטן. הסרט מופיע על הזרוע שלו במשחק.</p>`:`<p style="margin:8px 0 0"><button class="btn small" data-act="setCaptain" data-pl="${pl.id}">🎽 למנות את ${esc(pl.name)} לקפטן</button></p><p class="muted" style="font-size:13px;margin:6px 0 0">הקפטן עכשיו: ${esc((P(p,capOf(p))||{}).name||'')}. אפשר להחליף בכל רגע, בחינם.</p>`}</div>`:`<p class="muted" style="font-size:13px;margin:10px 0 0">🎽 סרט קפטן (‎+3 לכל הדירוגים) אפשר לקנות בחנות, ואז לבחור מי עונד אותו.</p>`}
    </div></div>`;
}
function renderShop(){
  const p=cur();
  const abil=Object.entries(ABIL).map(([k,a])=>{
    const eligible=p.players.filter(pl=>a.pos.includes(pl.pos)&&!pl.ab.includes(k));
    const can=p.coins>=a.cost;
    return `<div class="item"><div class="ihead"><div class="iicon">${I[a.icon]}</div><div><b>${a.name}</b><div class="price">${I.coin}<span class="num">${a.cost}</span></div></div></div>
      <p>${a.desc}</p><p style="font-size:12px">מתאים ל: ${a.pos.map(x=>POS_HE[x]).join(', ')}</p>
      <div class="buyrow">${eligible.length?eligible.map(pl=>`<button class="btn small ${can?'green':''}" data-act="buyAbil" data-k="${k}" data-pl="${pl.id}" ${can?'':'disabled'}>ל${esc(pl.name)}</button>`).join(''):'<span class="badge on">נרכש לכל השחקנים</span>'}</div></div>`}).join('');
  const team=[
    {k:'captain',name:'סרט קפטן',desc:'‎+3 לכל דירוגי הקבוצה. קונים פעם אחת, ובוחרים מי עונד אותו (אפשר להחליף בחינם).',cost:600,icon:'armband',owned:p.captain},
    {k:'energy',name:'משקה אנרגיה',desc:'למשחק הבא: יותר גולים לכם, פחות ליריב. עד 3 במלאי.',cost:120,icon:'can',owned:p.energy>=3,count:p.energy}];
  const teamHtml=team.map(t=>`<div class="item"><div class="ihead"><div class="iicon">${I[t.icon]}</div><div><b>${t.name}</b><div class="price">${I.coin}<span class="num">${t.cost}</span></div></div></div>
    <p>${t.desc}</p>${t.count!=null?`<p style="font-size:13px">במלאי: <b class="num">${t.count}</b></p>`:''}
    <div class="buyrow">${t.owned?`<span class="badge on">${t.k==='energy'?'המלאי מלא':'נרכש'}</span>`:`<button class="btn small ${p.coins>=t.cost?'green':''}" data-act="buyTeam" data-k="${t.k}" ${p.coins>=t.cost?'':'disabled'}>קנייה</button>`}</div></div>`).join('');
  const kits=Object.entries(KITS).map(([k,kt])=>{const own=(p.kits||['base']).includes(k);const on=p.kit===k;
    const c=safeColor(p.color);
    const sw=kt.sw?kt.sw:k==='stripes'?`repeating-linear-gradient(90deg,${c} 0 8px,#fff 8px 16px)`:k==='hoops'?`repeating-linear-gradient(0deg,${c} 0 7px,#fff 7px 13px)`:k==='neon'?'linear-gradient(135deg,#39ff14,#00e5ff)':k==='flame'?'linear-gradient(0deg,#b3200e,#ff5e1a 55%,#ffde59)':k==='gold'?'linear-gradient(135deg,#ffe08a,#b8860b)':k==='galaxy'?'radial-gradient(#7b3fc4,#12082a)':c;
    return `<div class="item"><div class="ihead"><div class="iicon" style="background:${sw}"></div><div><b>${kt.name}</b><div class="price">${kt.pack?'🎒 פרס על חבילת מילים':kt.cost?I.coin+`<span class="num">${kt.cost}</span>`:'חינם'}</div></div></div>
      <div class="buyrow">${on?'<span class="badge on">לובשים עכשיו</span>':own?`<button class="btn small" data-act="wearKit" data-k="${k}">ללבוש</button>`:kt.pack?`<span class="badge">🔒 משלימים את חבילת המילים</span>`:`<button class="btn small ${p.coins>=kt.cost?'green':''}" data-act="buyKit" data-k="${k}" ${p.coins>=kt.cost?'':'disabled'}>קנייה</button>`}</div></div>`}).join('');
  return `<div class="section-title"><h2>החנות</h2><span class="pill coin" style="padding:6px 14px">${I.coin}<span class="num">${fmt(p.coins)}</span></span></div>
   <p class="muted" style="margin-top:0">מרוויחים נקודות בלימוד ומשקיעים אותן בקבוצה. שדרוגי יכולות רגילים נמצאים בלשונית "הקבוצה".</p>
   <h3 class="shop-group">יכולות מיוחדות לשחקנים</h3><div class="shop-grid">${abil}</div>
   <h3 class="shop-group">לכל הקבוצה</h3><div class="shop-grid">${teamHtml}</div>
   <h3 class="shop-group">מדים</h3><div class="shop-grid">${kits}</div>${typeof awayShop==='function'?awayShop(p):''}${typeof atmosShop==='function'?atmosShop(p):''}
   ${typeof shopExtra==='function'?shopExtra(p):''}`;
}
function renderLeague(){
  const seg=`<div class="seg" role="tablist"><button class="chip" aria-pressed="${UI.league==='ai'}" data-act="lseg" data-s="ai">${I.trophy}ליגת האלופים</button><button class="chip" aria-pressed="${UI.league==='friends'}" data-act="lseg" data-s="friends">${I.users}ליגה עם חברים</button>${typeof renderCup==='function'?`<button class="chip" aria-pressed="${UI.league==='cup'}" data-act="lseg" data-s="cup">🏆 גביע</button>`:''}${typeof renderSeason==='function'?`<button class="chip" aria-pressed="${UI.league==='season'}" data-act="lseg" data-s="season">📅 עונה</button>`:''}${typeof renderWC==='function'?`<button class="chip" aria-pressed="${UI.league==='wc'}" data-act="lseg" data-s="wc">🌍 מונדיאל</button>`:''}${typeof renderClasses==='function'?`<button class="chip" aria-pressed="${UI.league==='classes'}" data-act="lseg" data-s="classes">🏫 ליגת כיתות</button>`:''}${typeof eventChip==='function'?eventChip():''}</div>`;
  return seg+(UI.league==='ai'?renderAiLeague():UI.league==='cup'&&typeof renderCup==='function'?renderCup():UI.league==='season'&&typeof renderSeason==='function'?renderSeason():UI.league==='wc'&&typeof renderWC==='function'?renderWC():UI.league==='classes'&&typeof renderClasses==='function'?renderClasses():UI.league==='event'&&typeof renderEvent==='function'?renderEvent():renderFriends());
}
function ticketsBox(p){
  return `<div class="box"><h3>כרטיסים: <span class="num">${p.tickets}/${MAX_TICKETS}</span></h3><p class="muted" style="margin:0;font-size:14px">כל משחק עולה כרטיס אחד. מקבלים כרטיס על כל סבב לימוד עם 6 תשובות נכונות ומעלה.</p>
    ${p.tickets<1?`<button class="btn green" style="margin-top:10px" data-act="tab" data-tab="learn">להרוויח כרטיס</button>`:''}</div>`;
}
function renderAiLeague(){
  const p=cur();const r=ratings(p);const next=Math.min(p.stage,OPP.length-1);const ns=oppStr(p,next);
  const rows=OPP.map((o,i)=>{const s=oppStr(p,i);const won=i<p.stage;const isNext=i===p.stage;const locked=i>p.stage;
    return `<div class="opp ${isNext?'next':''} ${locked?'locked':''}"><div class="crest" style="background:${o.c}">${esc(o.name[0])}</div>
      <div><b class="en">${esc(o.name)}</b><div class="muted" style="font-size:13px">שלב ${i+1} · ${typeof venueTag==='function'?venueTag(i):''}${won?'ניצחתם':isNext?'היריבה הבאה':'נעול'}</div></div>
      <span class="str num" title="חוזק">${s}</span>
      ${locked?'<span class="status">נעול</span>':`<button class="btn small ${isNext?'primary':''}" data-act="play" data-i="${i}" ${p.tickets<1?'disabled':''}>${I.ticket}${won?'משחק חוזר':'למשחק'}</button>`}</div>`}).join('');
  const comp=[['ATT','התקפה'],['MID','קישור'],['DEF','הגנה'],['GK','שער']].map(x=>`<span>${x[1]}</span>
    <div class="cbar" title="אתם ${r[x[0]]}"><i style="width:${r[x[0]]}%;background:${safeColor(p.color)}"></i></div>
    <div class="cbar" title="יריבה ${ns}"><i style="width:${ns}%;background:${OPP[next].c}"></i></div>`).join('');
  return `<div class="learn-grid">
   <div><div class="section-title"><h2>ליגת האלופים · עונה ${p.season}</h2><span class="muted">${p.wins} ניצחונות · ${p.draws} תיקו · ${p.losses} הפסדים</span></div>
     <div class="ladder">${rows}</div></div>
   <aside class="side">${ticketsBox(p)}
     <div class="box"><h3>אתם מול <span class="en">${esc(OPP[next].name)}</span></h3>
       <div class="compare"><span></span><small class="muted">אתם</small><small class="muted">יריבה</small>${comp}</div>
       <p class="muted" style="font-size:13px;margin:10px 0 0">במשחק תקבלו הזדמנויות לבעוט. שאלת אנגלית נכונה לפני הבעיטה מוסיפה דיוק.</p>
       ${p.energy?`<p style="font-size:13px;margin:6px 0 0">משקה אנרגיה ייכנס לפעולה במשחק הבא</p>`:''}</div>
   </aside></div>`;
}
function leagueCodes(p){return Backend.mode==='cloud'?(p.leagues||[]):['LOCAL']}
function renderFriends(){
  const p=cur();const codes=leagueCodes(p);const cloud=Backend.mode==='cloud';
  if(UI.lcode&&!codes.includes(UI.lcode))UI.lcode=null;
  if(!UI.lcode&&codes.length)UI.lcode=codes[0];
  if(UI.lcode&&(!UI.ldata||UI.ldata.code!==UI.lcode)&&!UI.lloading)loadLeague(UI.lcode);
  const joinBox=`<div class="box"><h3>הצטרפות לליגה</h3>
      <form id="joinForm" class="inline-form" novalidate><input id="j-code" class="codein" maxlength="8" placeholder="קוד, למשל K7PQ2M" autocomplete="off" ${cloud?'':'disabled'}><button class="btn green" type="submit" ${cloud?'':'disabled'}>הצטרפות</button></form>
      <h3 style="margin-top:16px">פתיחת ליגה חדשה</h3>
      <form id="createForm" class="inline-form" novalidate><input id="c-name" maxlength="30" placeholder="שם הליגה, למשל כיתה ז׳2" autocomplete="off" ${cloud?'':'disabled'}><button class="btn primary" type="submit" ${cloud?'':'disabled'}>פתיחה</button>
        <label class="check"><input type="checkbox" id="c-public" ${cloud?'':'disabled'}> ליגה פתוחה: כל אחד יכול למצוא אותה ולהצטרף בלי קוד</label></form>
      <div class="err" role="alert">${esc(UI.lerr)}</div>
      ${cloud?'<p class="muted" style="font-size:13px;margin:4px 0 0">פותחים ליגה, ומשתפים את הקוד עם החברים או עם הכיתה.</p>':'<p class="muted" style="font-size:13px;margin:4px 0 0">ליגה עם קוד בין מחשבים שונים תעבוד אחרי שהאתר יחובר לשרת. בינתיים יש ליגה של כל המשתמשים במחשב הזה.</p>'}</div>`;
  let table='';
  if(UI.lcode){
    const D=UI.ldata&&UI.ldata.code===UI.lcode?UI.ldata:null;
    const chips=codes.length>1?`<div class="recent">${codes.map(c=>`<button class="chip" aria-pressed="${c===UI.lcode}" data-act="lpick" data-c="${esc(c)}">${esc(c==='LOCAL'?'המחשב הזה':c)}</button>`).join('')}</div>`:'';
    if(!D)table=`${chips}<div class="box"><p class="muted">${UI.lloading?'טוען את הטבלה...':esc(UI.lerr||'')}</p></div>`;
    else if(!D.info)table=`${chips}<div class="box"><p>הליגה ${esc(UI.lcode)} כבר לא קיימת.</p><button class="btn small" data-act="leave" data-c="${esc(UI.lcode)}">הסרה מהרשימה</button></div>`;
    else{
      const me=Backend.uid;
      const rows=D.members.slice().sort((a,b)=>(b.lp-a.lp)||(b.xp-a.xp)).map((m,i)=>{const isMe=m.uid===me;const owner=D.info.owner&&D.info.owner===me&&!isMe;const on=isOnline(m);
        return `<tr class="${isMe?'me':''}"><td class="num">${i+1}</td>
          <td><div class="mrow"><span class="crest sm" style="background:${safeColor(m.color)}">${(typeof avatarInner==='function'?avatarInner(m):esc(initial(m.name)))}<i class="pdot ${on?'on':''}" title="${on?'מחובר עכשיו':'לא מחובר'}"></i></span><div><b>${esc(m.name)}</b><div class="muted" style="font-size:12px">${esc(m.team)}${m.stad&&m.stad.cap?` · <span title="${esc(m.stad.n||'')}">🏟️ ${fmt(m.stad.cap)}</span>`:''} · כיתה ${GRADES[m.grade]||''}</div><div class="pres ${on?'on':''}">${presenceText(m,on)}</div></div></div></td>
          <td class="num">${m.w||0}-${m.d||0}-${m.l||0}</td><td class="num"><b>${m.lp||0}</b></td><td class="num hide-sm">${fmt(m.xp)}</td>
          <td>${isMe?'<span class="status">אתם</span>':`<button class="btn small primary" data-act="challenge" data-u="${esc(m.uid)}" ${p.tickets<1||!m.ratings?'disabled':''}>אתגר</button>`}
          ${!isMe&&m.stad&&m.stad.L&&m.stad.L.main?`<button class="btn small" data-act="visit" data-u="${esc(m.uid)}" title="ביקור באצטדיון של ${esc(m.team)}">🏟️ ביקור</button>`:''}
          ${!isMe&&on&&cloud&&UI.lcode!=='LOCAL'?`<button class="btn small green" data-act="d_invite" data-u="${esc(m.uid)}" title="דו קרב פנדלים בזמן אמת">דו קרב</button>`:''}
          ${!isMe&&m.name!==p.name&&typeof giftBtn==='function'?giftBtn(m.uid,m.name,m.team):''}${!isMe&&m.name!==p.name&&typeof tradeBtn==='function'?tradeBtn(m.uid,m.name,m.team):''}
          ${owner?`<button class="linkbtn" data-act="kick" data-u="${esc(m.uid)}" title="הסרה מהליגה">הסרה</button>`:''}</td></tr>`}).join('');
      table=`${chips}<div class="box">
        <div class="section-title" style="margin-bottom:6px"><h2 style="font-size:22px">${esc(D.info.name)} ${UI.lcode!=='LOCAL'?`<span class="status">${D.info.public?'פתוחה':'עם קוד'}</span>`:''}</h2>
          ${UI.lcode!=='LOCAL'?`<span class="codechip">קוד: <b class="num" dir="ltr">${esc(UI.lcode)}</b><button class="btn small ghost" data-act="copyCode" data-c="${esc(UI.lcode)}">העתקה</button></span>`:''}</div>
        ${UI.lcode!=='LOCAL'?shareBar(UI.lcode,D.info.name):''}
        ${onlineBar(D.members)}
        <div class="tscroll"><table class="ltable"><thead><tr><th>#</th><th>קבוצה</th><th>נ-ת-ה</th><th>נק׳ ליגה</th><th class="hide-sm">נק׳ לימוד</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
        <div style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap;margin-top:10px">
          <button class="btn small ghost" data-act="lrefresh">רענון</button>
          ${UI.lcode!=='LOCAL'&&D.info.owner===Backend.uid?`<button class="btn small ghost" data-act="togglePublic" data-c="${esc(UI.lcode)}" data-v="${D.info.public?'0':'1'}">${D.info.public?'להפוך לליגה סגורה (רק עם קוד)':'להפוך לליגה פתוחה לכולם'}</button>`:''}
          ${UI.lcode!=='LOCAL'?`<button class="linkbtn" data-act="leave" data-c="${esc(UI.lcode)}">עזיבת הליגה</button>`:''}</div>
        <p class="muted" style="font-size:13px;margin:8px 0 0">מאתגרים חבר ומשחקים מול הקבוצה שלו. ניצחון 3 נקודות ליגה, תיקו נקודה אחת. ליד חבר מחובר יש גם כפתור דו קרב: פנדלים בזמן אמת, כל בעיטה היא שאלה.</p></div>`;
    }
  }else table=`<div class="box"><h3>עוד לא בליגה</h3><p class="muted" style="margin:0">הצטרפו עם קוד שקיבלתם מהמורה או מחבר, או פתחו ליגה חדשה.</p></div>`;
  const D2=UI.lcode&&UI.ldata&&UI.ldata.code===UI.lcode&&UI.ldata.info?UI.ldata:null;
  return `<div class="learn-grid"><div style="display:flex;flex-direction:column;gap:12px">${table}${D2&&typeof leagueExtras==='function'?leagueExtras(D2):''}${openBox(p)}</div><aside class="side">${joinBox}${ticketsBox(p)}</aside></div>`;
}
function openBox(p){
  if(Backend.mode!=='cloud')return `<div class="box"><h3>ליגות פתוחות</h3><p class="muted" style="margin:0;font-size:14px">ליגות פתוחות לכולם יופיעו כאן כשהאתר מחובר לשרת.</p></div>`;
  if(UI.open===null&&!UI.openLoading)loadOpen();
  const mine=new Set(p.leagues||[]);
  const list=(UI.open||[]).filter(l=>!mine.has(l.code));
  const rows=list.map(l=>`<div class="openrow"><div class="crest sm" style="background:var(--pitch)">${esc(initial(l.name))}</div>
    <div style="min-width:0"><b>${esc(l.name)}</b><div class="muted" style="font-size:12px">${l.count!=null?l.count+' קבוצות · ':''}פתח: ${esc(l.ownerName||'')}</div></div>
    <button class="btn small green" data-act="joinOpen" data-c="${esc(l.code)}">הצטרפות</button></div>`).join('');
  return `<div class="box"><div class="section-title" style="margin-bottom:6px"><h3 style="margin:0">ליגות פתוחות</h3><button class="btn small ghost" data-act="openRefresh">רענון</button></div>
    ${UI.openLoading&&UI.open===null?'<p class="muted">טוען...</p>':rows||'<p class="muted" style="margin:0;font-size:14px">אין כרגע ליגות פתוחות שלא הצטרפתם אליהן. אפשר לפתוח אחת ולסמן "ליגה פתוחה".</p>'}</div>`;
}
async function loadOpen(){
  UI.openLoading=true;
  try{UI.open=await Backend.listOpenLeagues()}catch(e){UI.open=[];toast('לא הצלחנו לטעון ליגות פתוחות. אולי צריך לעדכן את כללי Firestore.');console.error(e)}
  UI.openLoading=false;if(UI.view==='hub'&&UI.tab==='league'&&UI.league==='friends'&&!M)render();
}
function inviteUrl(code){return location.origin+location.pathname+'?join='+encodeURIComponent(code)}
function inviteText(code,name,withUrl){return 'הצטרפו לליגה "'+name+'" בליגת האנגלית! קוד הליגה: '+code+(withUrl?'\n'+inviteUrl(code):'')}
function shareBar(code,name){const t=encodeURIComponent(inviteText(code,name,true));
  return `<div class="sharebar"><span class="muted" style="font-size:13px">הזמנת חברים:</span>
    ${navigator.share?`<button class="btn small green" data-act="shareNative" data-c="${esc(code)}" data-n="${esc(name)}">שיתוף</button>`:''}
    <a class="btn small" href="https://wa.me/?text=${t}" target="_blank" rel="noopener">WhatsApp</a>
    <a class="btn small" href="mailto:?subject=${encodeURIComponent('הזמנה לליגת האנגלית')}&amp;body=${t}">מייל</a>
    <button class="btn small ghost" data-act="copyLink" data-c="${esc(code)}" data-n="${esc(name)}">העתקת הזמנה</button></div>`}
async function handlePendingJoin(){
  const code=UI.pendingJoin;UI.pendingJoin=null;try{history.replaceState(null,'',location.pathname)}catch(e){}
  if(Backend.mode!=='cloud'){toast('ההצטרפות לליגה דורשת חיבור לשרת');return}
  try{await Backend.joinLeague(code);UI.tab='league';UI.league='friends';UI.lcode=code;UI.ldata=null;render();toast('הצטרפתם לליגה '+code)}catch(e){toast(e.message)}
}
async function loadLeague(code){
  UI.lloading=true;UI.lerr='';
  try{UI.ldata=await Backend.getLeague(code);if(UI.ldata&&UI.ldata.info)attachWatch(code)}catch(e){UI.ldata=null;UI.lerr=e.message||'הטעינה נכשלה'}
  UI.lloading=false;if(UI.view==='hub'&&UI.tab==='league'&&!M)render();
}

/* ============ WHO IS ONLINE ============ */
const ONLINE_MS=150000;
const ACT_HE={learn:'לומד עכשיו',match:'משחק עכשיו',duel:'בדו קרב',menu:'באתר'};
const isOnline=m=>!!m&&(m.uid===Backend.uid||(m.act!=='off'&&m.lastSeen>0&&Date.now()-m.lastSeen<ONLINE_MS));
function ago(ts){const mins=Math.max(1,Math.round((Date.now()-ts)/60000));if(mins<60)return 'לפני '+mins+' דק׳';const h=Math.round(mins/60);if(h<24)return 'לפני '+h+' שע׳';return 'לפני '+Math.round(h/24)+' ימים'}
function presenceText(m,on){
  if(on){const a=m.uid===Backend.uid?(M?'match':LS.duel?'duel':LS.lesson&&!LS.lesson.done?'learn':'menu'):m.act;return 'מחובר'+(a&&a!=='menu'&&ACT_HE[a]?' · '+ACT_HE[a]:'')}
  return m.lastSeen>0?'נראה '+ago(m.lastSeen):'';
}
function onlineBar(members){
  const on=members.filter(isOnline);
  return `<div class="onlinebar"><i class="pdot on inline"></i><b>מחוברים עכשיו: <span class="num">${on.length}</span></b>${on.map(m=>`<span class="chip">${esc(m.name)}${m.uid===Backend.uid?' (אתם)':m.act==='match'?' · במשחק':m.act==='learn'?' · לומד':''}</span>`).join('')}</div>`;
}
let LW={code:null,off:null};
function attachWatch(code){
  if(LW.code===code)return;detachWatch();LW.code=code;
  LW.off=Backend.watchLeague(code,members=>{if(UI.ldata&&UI.ldata.code===code){UI.ldata.members=members;softRender()}},()=>{});
}
function detachWatch(){if(LW.off)LW.off();LW={code:null,off:null}}
function softRender(){
  if(UI.view!=='hub'||UI.tab!=='league'||UI.league!=='friends'||M||UI.modal)return;
  const a=document.activeElement;if(a&&a.tagName==='INPUT')return;
  render();
}
setInterval(()=>{if(LW.code||(UI.ldata&&UI.ldata.code==='LOCAL'))softRender()},30000);

/* ============ MODALS ============ */
function renderModal(){
  const L=$('#modalLayer');const m=UI.modal;
  if(!m){L.innerHTML='';return}
  if(m.type==='signup'){
    L.innerHTML=`<div class="modal-bg" data-act="closeModalBg"><form class="modal" id="sform" novalidate>
      <h2>${m.google?'מחוברים עם Google! עוד רגע מתחילים':'משתמש חדש'}</h2>
      ${m.google?'<p class="muted" style="font-size:14px;margin:0 0 10px">בוחרים כינוי, כיתה וקבוצה. הכינוי הוא מה שהחברים יראו בליגה (לא השם המלא ולא המייל).</p>':''}
      <div class="field"><label for="f-name">שם משתמש (כינוי, לא שם מלא)</label><input id="f-name" maxlength="12" autocomplete="username" value="${esc(m.name)}" placeholder="לדוגמה: noa7"></div>
      ${m.google?'':`<div class="field"><label for="f-pass">סיסמה (לפחות 6 תווים)</label><input id="f-pass" type="password" autocomplete="new-password" value="${esc(m.pass)}"></div>
      <div class="field"><label for="f-pass2">סיסמה שוב</label><input id="f-pass2" type="password" autocomplete="new-password" value="${esc(m.pass2)}"></div>`}
      <div class="field"><label>כיתה</label><div class="gradepick">${GRADE_LIST.map(g=>`<button type="button" aria-pressed="${m.grade===g}" data-act="pickGrade" data-g="${g}">${GRADES[g]}</button>`).join('')}</div></div>
      <div class="field"><label for="f-team">שם הקבוצה</label><input id="f-team" maxlength="22" autocomplete="off" value="${esc(m.team)}" placeholder="לדוגמה: הכוכבים"></div>
      <div class="field"><label>צבע הקבוצה</label><div class="swatches">${COLORS.map(c=>`<button type="button" style="background:${c}" aria-label="צבע" aria-pressed="${m.color===c}" data-act="pickColor" data-c="${c}"></button>`).join('')}</div></div>
      ${m.google?'<p class="muted" style="font-size:13px;margin:0 0 6px">בפעם הבאה נכנסים בלחיצה על "התחברות עם Google".</p>':'<p class="muted" style="font-size:13px;margin:0 0 6px">שמרו את הסיסמה במקום בטוח. אין אפשרות לשחזר אותה דרך מייל.</p>'}
      <div class="err" role="alert">${esc(m.err||'')}</div>
      <div class="actions"><button class="btn primary" type="submit" ${UI.busy?'disabled':''}>יצירה והתחלה</button><button class="btn ghost" type="button" data-act="closeModal">ביטול</button></div>
    </form></div>`;
    const n=$('#f-name');if(n&&!m.focused){n.focus();m.focused=true}
  }else if(typeof renderPrizeModal==='function'&&renderPrizeModal(L,m)){
  }else if(typeof renderGiftModal==='function'&&renderGiftModal(L,m)){
  }else if(typeof renderAccountModal==='function'&&renderAccountModal(L,m)){
  }else if(window.MODALS&&MODALS[m.type]){L.innerHTML=MODALS[m.type](m);
  }else if(m.type==='deleteAccount'){
    L.innerHTML=`<div class="modal-bg" data-act="closeModalBg"><div class="modal"><h2>למחוק את החשבון?</h2>
      <p>כל הנקודות, הקבוצה וההתקדמות של ${esc(cur()?.name)} יימחקו, והקבוצה תוסר מכל הליגות. אי אפשר לשחזר.</p>
      <div class="err" role="alert">${esc(m.err||'')}</div>
      <div class="actions"><button class="btn" style="background:var(--bad);color:#fff" data-act="confirmDeleteAccount">מחיקה</button><button class="btn ghost" data-act="closeModal">ביטול</button></div></div></div>`;
  }
}
function syncForm(){const m=UI.modal;if(!m||m.type!=='signup')return;['name','pass','pass2','team'].forEach(k=>{const el=$('#f-'+k);if(el)m[k]=el.value})}
// closing the Google "first time" form signs the half-made Google session out again
function dropModal(){const m=UI.modal;UI.modal=null;renderModal();if(m&&m.google)Backend.googleCancel()}

/* ============ MATCH ============ */
let M=null;
const FORM=[[.06,.5],[.25,.28],[.25,.72],[.46,.5],[.66,.5]];
function startMatch(opp){
  const p=cur();if(p.tickets<1){toast('צריך כרטיס. סבב לימוד עם 6 נכונות נותן כרטיס.');return}
  p.tickets--;const energy=p.energy>0;if(energy)p.energy--;save(p);Backend.track('m');
  const me=ratings(p),or=opp.r;
  const a=me.MID*me.MID,b=or.MID*or.MID;const base=clamp(Math.round(7*a/(a+b)),1,6);
  const lucky=(p.lucky||0)>0;if(lucky){p.lucky--;save(p);setTimeout(()=>toast('🍀 תלתן מזל: הזדמנות נוספת במשחק הזה!'),600)}
  const mine=base+abilCount(p,'magic')+(lucky?1:0),theirs=Math.max(1,7-base);
  const ev=[];for(let k=0;k<mine;k++)ev.push({side:0});for(let k=0;k<theirs;k++)ev.push({side:1});
  const n=ev.length;const mins=[];for(let k=0;k<n;k++)mins.push(Math.round(6+(82/n)*k+Math.random()*(82/n-4)));
  const events=shuffle(ev).map((e,k)=>({...e,min:mins[k]}));
  const mk=(side,col)=>FORM.map((f,k)=>({bx:side?1-f[0]:f[0],by:f[1],x:side?1-f[0]:f[0],y:f[1],num:side?[1,2,3,6,10][k]:p.players[k].num,side,col,
    name:side?OPP_NAMES[(k+opp.name.length)%OPP_NAMES.length]:p.players[k].name,gk:k===0,phase:Math.random()*6,face:side?-1:1,spd:0,
    ...look(side?opp.name+k:p.players[k].name+p.name+k)}));
  M={opp:{...opp,r:{...opp.r}},me:{...me},energy,events,ei:0,minute:0,score:[0,0],running:true,ball:{x:.5,y:.5},tgt:{x:.5,y:.5},poss:0,holder:3,holdT:.8,
     mine:mk(0,safeColor(p.color)),theirs:mk(1,safeColor(opp.c)),last:performance.now(),log:'שריקת פתיחה!',chance:null,over:false,kit:p.kit,ballKind:p.ball||'classic'};
  {const cid=capOf(p);if(cid)M.mine.forEach((pl,k)=>{pl.cap=p.players[k].id===cid})}
  if(typeof planSpecials==='function')planSpecials();
  if(typeof initSquad==='function')initSquad();
  renderMatch();M.raf=requestAnimationFrame(loop);Backend.ping('match');
  if(typeof comm==='function'){comm('kickoff');sfx('whistle')}
}
function shotP(side){
  const p=cur(),o=M.opp.r;
  const it=p.items||{};
  if(side===0)return clamp(.35+(M.me.ATT-o.GK)/100*.8+abilCount(p,'power')*.10+(M.energy?.08:0)+(it.fans?.04:0)+(it.analyst?.05:0)-(M.fx&&M.fx.wind?.05:0)+(typeof tacticMod==='function'?tacticMod(0):0)+(typeof coachShot==='function'?coachShot(0):0),.12,.9);
  return clamp(.35+(o.ATT-(M.me.DEF*.5+M.me.GK*.5))/100*.8-abilCount(p,'gloves')*.10-abilCount(p,'wall')*.06-(M.energy?.05:0)-(it.drums?.04:0)-(M.fx&&M.fx.wind?.05:0)+(typeof tacticMod==='function'?tacticMod(1):0)+(typeof coachShot==='function'?coachShot(1):0),.08,.85);
}
function pickHolder(){
  if(Math.random()<.25)M.poss=Math.random()<(M.me.MID/(M.me.MID+M.opp.r.MID))?0:1;
  const t=M.poss?M.theirs:M.mine;let h;do{h=1+rnd(4)}while(h===M.holder);M.holder=h;
  M.tgt={x:t[h].x,y:t[h].y};M.holdT=.6+Math.random()*.7;
}
function loop(t){
  if(!M)return;const dt=Math.min(.05,(t-M.last)/1000);M.last=t;
  if(M.running&&!M.over){
    M.minute+=dt*2;M.holdT-=dt;if(M.holdT<=0)pickHolder();
    if(typeof tickSpecials==='function')tickSpecials();
    if(M.ei<M.events.length&&M.minute>=M.events[M.ei].min){triggerEvent(M.events[M.ei++])}
    else if(M.minute>=90){M.minute=90;endMatch()}
  }
  if(typeof tickSquad==='function')tickSquad(dt);
  const k=Math.min(1,dt*(M.shooting?4.5:3.2));M.ball.x+=(M.tgt.x-M.ball.x)*k;M.ball.y+=(M.tgt.y-M.ball.y)*k;
  const shift=(M.ball.x-.5)*.25;
  const chaser=arr=>{let best=1,bd=9;for(let i=1;i<5;i++){const d=Math.hypot(arr[i].x-M.ball.x,arr[i].y-M.ball.y);if(d<bd){bd=d;best=i}}return best};
  const ch=[chaser(M.mine),chaser(M.theirs)];
  const CEL=M.cel&&t-M.cel.t<M.cel.dur?M.cel:null;
  [M.mine,M.theirs].forEach((arr,side)=>arr.forEach((pl,i)=>{
    let tx,ty,sp=1.5;
    if(CEL){
      // the scorer runs to the corner flag, team-mates chase him, the other team walks back slowly
      if(side===CEL.side){const sc=arr[CEL.s],back=side?1:-1;
        if(i===CEL.s){tx=CEL.cx;ty=CEL.cy;sp=CEL.pose==='slide'?2.6:2.1}
        else if(i===0){tx=pl.bx;ty=.5+Math.sin(t/300)*.02;sp=1}
        else{tx=clamp(sc.x+back*(.035+.03*(i%2)),.02,.98);ty=clamp(sc.y+((i%3)-1)*.055,.02,.98);sp=1.3+i*.25}}
      else{tx=pl.x+(pl.bx-pl.x)*.25;ty=pl.y+(pl.by-pl.y)*.25;sp=.5}
    }
    else if(i===0){tx=pl.bx+shift*.1;ty=.5+(M.ball.y-.5)*.35}
    else if(side===0&&i===M.ctlP&&M.ctl&&(M.ctl.x||M.ctl.y)&&M.running&&!M.shooting){tx=clamp(pl.x+M.ctl.x*.14,.03,.97);ty=clamp(pl.y+M.ctl.y*.14,.03,.97);sp=2.9}   // you steer this player (matchctl.js)
    else if(i===ch[side]&&M.running){tx=M.ball.x+(side?.02:-.02);ty=M.ball.y;sp=2.6}
    else{tx=clamp(pl.bx+shift,.03,.97)+Math.sin(t/900+i+side*5)*.02;ty=pl.by+(M.ball.y-.5)*.25+Math.cos(t/1100+i*2)*.02}
    if(pl.hurt){if(!pl.hurt.limp){tx=pl.x;ty=pl.y}else sp*=.5}
    // steering: accelerate towards a wanted velocity (slowing down on arrival), so runs start and stop smoothly
    const dx=tx-pl.x,dy=ty-pl.y,dd=Math.hypot(dx,dy),vmax=.055*sp,want=Math.min(vmax,dd*sp*1.2),acc=Math.min(1,dt*(pl.gk?7:5));
    pl.vx=(pl.vx||0)+((dd>1e-5?dx/dd*want:0)-(pl.vx||0))*acc;pl.vy=(pl.vy||0)+((dd>1e-5?dy/dd*want:0)-(pl.vy||0))*acc;
    pl.x+=pl.vx*dt;pl.y+=pl.vy*dt;
    const v=Math.hypot(pl.vx,pl.vy);pl.spd=v;
    // stride cadence rises with speed (about 1.2 strides a second jogging, 2.3 sprinting)
    pl.phase+=dt*Math.PI*2*(v>.004?1.2+v*8:0);
    // face the way you run; when nearly still, turn towards the ball (with a little hysteresis)
    if(Math.abs(pl.vx)>.012)pl.face=pl.vx>0?1:-1;else if(v<.02&&Math.abs(M.ball.x-pl.x)>.03)pl.face=M.ball.x>pl.x?1:-1;
    pl.ready=pl.gk&&!CEL&&Math.abs(M.ball.x-pl.x)<.32;
  }));
  M.ballRot=(M.ballRot||0)+Math.hypot(M.tgt.x-M.ball.x,M.tgt.y-M.ball.y)*k*40;
  // ball height: a new target starts a pass; long passes and shots are lofted
  if(!M.lt||M.lt.x!==M.tgt.x||M.lt.y!==M.tgt.y){const d=Math.hypot(M.tgt.x-M.ball.x,M.tgt.y-M.ball.y);M.lt={x:M.tgt.x,y:M.tgt.y,d,loft:M.shooting?.5:d>.3?.4:.06};
    let kb=null,kd=.07;[...M.mine,...M.theirs].forEach(pl=>{const dk=Math.hypot(pl.x-M.ball.x,pl.y-M.ball.y);if(dk<kd&&!pl.hurt){kd=dk;kb=pl}});
    if(kb&&d>.02){kb.kick=t;kb.kickPow=M.shooting?1.35:d>.3?1.15:.9;kb.face=M.tgt.x>kb.x?1:-1}}
  {const rem=Math.hypot(M.tgt.x-M.ball.x,M.tgt.y-M.ball.y),pr=M.lt.d>.01?clamp(1-rem/M.lt.d,0,1):1;M.ball.z=Math.sin(Math.PI*pr)*M.lt.d*M.lt.loft}
  draw();const clk=$('#mclock');if(clk)clk.textContent=Math.floor(M.minute)+"'";
  M.raf=requestAnimationFrame(loop);
}
const SKINS=['#f6d2b5','#eab892','#cf946a','#a06a45','#70452a'];
const HAIRS=['#2b1d14','#5a3a1e','#a0522d','#d9a441','#111111','#8a8a8a'];
const OPP_NAMES=['Max','Leo','Sam','Jack','Tom','Finn','Noah','Eli'];
function look(seed){let h=7;for(const c of String(seed))h=(h*31+c.charCodeAt(0))>>>0;let mx=Math.imul(h^(h>>>15),2246822507)>>>0;mx=Math.imul(mx^(mx>>>13),3266489909)>>>0;mx^=mx>>>16;mx>>>=0;return{skin:SKINS[h%SKINS.length],hair:HAIRS[(h>>3)%HAIRS.length],style:mx%6,beard:(mx>>>8)%6===0,boots:['#121212','#121212','#e8e8e8','#e0412b','#1f6fd6'][(mx>>>12)%5]}}
function jerseyFill(g,kit,col,x,y,wd,ht){
  if(kit==='gold'){const gr=g.createLinearGradient(x,y,x+wd,y+ht);gr.addColorStop(0,'#ffe08a');gr.addColorStop(1,'#b8860b');return gr}
  if(kit==='galaxy'){const gr=g.createRadialGradient(x+wd/2,y+ht/2,1,x+wd/2,y+ht/2,wd);gr.addColorStop(0,'#8f55dd');gr.addColorStop(1,'#12082a');return gr}
  if(kit==='neon'){const gr=g.createLinearGradient(x,y,x+wd,y+ht);gr.addColorStop(0,'#39ff14');gr.addColorStop(1,'#00e5ff');return gr}
  if(kit==='flame'){const gr=g.createLinearGradient(x,y+ht,x,y);gr.addColorStop(0,'#b3200e');gr.addColorStop(.55,'#ff5e1a');gr.addColorStop(1,'#ffde59');return gr}
  return col;
}
function rrect(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function drawFigure(g,x,y,u,pl,col,kit,t,cel,label){
  const pose=cel===true?'jump':cel||'',slide=pose==='slide',happy=['jump','plane','slide','flip','dance'].includes(pose);cel=happy;
  const amp=slide?0:clamp((pl.spd-.003)/.03,0,1),moving=amp>.05;let sw=Math.sin(pl.phase)*amp;
  const kp=pl.kick&&!pose?(t-pl.kick)/330:9,kicking=kp<1,kpow=pl.kickPow||1;
  // kick: small back-swing, fast swing through the ball, then the leg comes back down
  const kickS=!kicking?0:(kp<.3?-kp/.3*.8:kp<.55?-.8+(kp-.3)/.25*2.2*kpow:(1.4*kpow)*(1-(kp-.55)/.45));
  const ready=pl.ready&&!pose&&!kicking&&amp<.6;
  const jump=pose==='jump'?Math.abs(Math.sin(t/150+pl.phase))*u*1.8:pose==='flip'?Math.abs(Math.sin(t/330))*u*3.4:pose==='dance'?Math.abs(Math.sin(t/170))*u*.45:0;const f=(pl.face||1)*(M&&M.flip?-1:1);
  const jersey=pl.gk?(pl.side?'#7fd14b':(M&&M.gk0)||'#ffcf3a'):col;const jkit=pl.gk?null:kit;
  const shorts=pl.side?'#f3f3f3':'#1d2a22',socks=pl.gk?'#2a2a2a':pl.side?jersey:'#f4f4f4';
  const lean=pose==='dance'?Math.sin(t/170)*.28:slide?-.38*f:pose==='plane'?Math.sin(t/220)*.22:pose==='sad'?.14*f:kicking?-.12*f*Math.max(0,kickS):ready?.1*f:moving&&!cel?clamp(pl.spd*2.2,0,.24)*f:0;
  const bob=moving?-Math.abs(Math.cos(pl.phase))*u*.22*amp:ready?0:Math.sin(t/650+(pl.bx||0)*40)*u*.05;
  g.save();g.translate(x,y);
  // stadium floodlights: one soft shadow under the player and two faint long ones
  const sk=Math.max(.3,1-jump/(u*5));
  g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(u*.2,0,u*1.25*sk,u*.4*sk,0,0,7);g.fill();
  g.fillStyle='rgba(0,0,0,.1)';[-1,1].forEach(d=>{g.beginPath();g.ellipse(d*u*1.7,u*.1,u*1.9*sk,u*.26*sk,d*.1,0,7);g.fill()});
  g.translate(0,-jump+bob);g.lineCap='round';g.lineJoin='round';
  // every player has a slightly different build: height 0.96-1.04, slimmer than the old cartoon shape
  const bs=.96+(((parseInt(pl.num,10)||7)*37)%9)/100+(pl.gk?.03:0),bsx=bs*.9;g.scale(bsx,bs);
  if(pose==='down'){g.translate(0,-u*.5);g.rotate(f*Math.PI/2*.95+Math.sin(t/160)*.06)}
  if(pose==='flip'){const a=((t/660)%1)*Math.PI*2*f;g.translate(0,-u*2.4);g.rotate(a);g.translate(0,u*2.4)}
  // legs: thigh and shin bend at the knee; sock and boot
  const crouch=ready?u*.32:0,hipY=-u*2.25+crouch;   // longer legs: closer to real body proportions (legs about half the height)
  if(slide){
    // knee slide: kneeling on the grass, shins flat behind, a little grass flying up
    g.translate(0,u*.7);
    [[-u*.25,1],[u*.25,0]].forEach(([lx,back])=>{const kx=lx+f*u*.55,ky=u*.42,fx=lx-f*u*.95,fy=u*.6;
      g.strokeStyle=pl.skin;g.lineWidth=u*.5;g.beginPath();g.moveTo(lx,hipY);g.lineTo(kx,ky);g.stroke();
      g.strokeStyle=socks;g.lineWidth=u*.46;g.beginPath();g.moveTo(kx,ky);g.lineTo(fx,fy);g.stroke();
      if(back){g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=u*.5;g.beginPath();g.moveTo(lx,hipY);g.lineTo(kx,ky);g.lineTo(fx,fy);g.stroke()}
      g.fillStyle='#121212';g.beginPath();g.ellipse(fx-f*u*.15,fy,u*.36,u*.17,0,0,7);g.fill()});
    if(pl.spd>.01){g.fillStyle='rgba(170,230,160,.75)';for(let i=0;i<5;i++){const a=(t/90+i*1.3)%3;g.fillRect(f*u*(.6+a*.5),u*(.5-a*.35)+Math.sin(i)*u*.2,u*.16,u*.16)}}
  }else
  [[-u*.28,kicking?-.15:sw,1],[u*.28,kicking?kickS:-sw,0]].forEach(([lx,s2,back],li)=>{
    const kickLeg=kicking&&li===1,wide=ready?(li?1:-1)*u*.35:0;
    const fx=lx+wide+s2*u*.8*f,fy=kickLeg?-Math.max(0,s2-.3)*u*.55:-Math.max(0,-s2)*u*.45*(moving?1:.3);
    const kx=(lx+fx)/2+wide*.6+f*u*(.08+.3*Math.abs(s2))+(ready?f*u*.25:0),ky=(hipY+fy)/2-u*.05;
    g.strokeStyle=pl.skin;g.lineWidth=u*.5;g.beginPath();g.moveTo(lx,hipY);g.lineTo(kx,ky);g.stroke();
    g.strokeStyle=socks;g.lineWidth=u*.47;g.beginPath();g.moveTo(kx,ky);g.lineTo(fx,fy-u*.15);g.stroke();
    if(back){g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=u*.5;g.beginPath();g.moveTo(lx,hipY);g.lineTo(kx,ky);g.lineTo(fx,fy-u*.15);g.stroke()}
    g.fillStyle=pl.gk?'#121212':(pl.boots||'#121212');g.beginPath();g.ellipse(fx+f*u*.16,fy-u*.09,u*.4,u*.19,0,0,7);g.fill();
    g.fillStyle='rgba(255,255,255,.55)';g.fillRect(fx+f*u*.16-u*.12,fy-u*.15,u*.24,u*.06)});
  // upper body leans into the run
  g.translate(0,crouch);g.translate(0,hipY-crouch);g.rotate(lean);g.translate(0,-(hipY-crouch));g.translate(0,-u*.5);
  g.fillStyle=shorts;rrect(g,-u*.8,-u*2.3,u*1.6,u*.75,u*.2);g.fill();
  g.fillStyle=figShade(g,-u*.8,-u*2.3,u*1.6,u*.75);rrect(g,-u*.8,-u*2.3,u*1.6,u*.75,u*.2);g.fill();
  g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=u*.08;g.beginPath();g.moveTo(0,-u*2.15);g.lineTo(0,-u*1.6);g.stroke();     // seam between the legs of the shorts
  g.fillStyle=jersey;g.globalAlpha=.9;g.fillRect(-u*.8,-u*1.72,u*1.6,u*.1);g.globalAlpha=1;                                // hem in shirt colour
  const armY=cel?-u*4.7:-u*2.35;const asw=moving&&!cel?sw*u*.6:0;
  const arm=(side)=>{const sx=side*u*.82;let ex=side*u*(cel?1.25:1.12)-asw*side*f,ey=armY+(cel?0:Math.abs(asw)*.3-amp*u*.5),mx,my;
    if(kicking){ex=side*u*1.7;ey=-u*3.1+side*f*u*.2}else if(ready){ex=side*u*1.55;ey=-u*2.75}
    if(pose==='plane'){ex=side*u*2.15;ey=-u*3.25}else if(pose==='sad'){ex=side*u*.55;ey=-u*4.95}
    else if(pose==='dance'){const up=side*Math.sin(t/170)>0;ex=side*u*(up?1.05:1.45);ey=up?-u*4.9:-u*2.6}
    if(pose==='sad'){mx=side*u*1.35;my=-u*4.05}else{mx=(sx+ex)/2+(moving&&!cel?side*u*.22*amp:0);my=(-u*3.35+ey)/2+(moving&&!cel?u*.3*amp:0)}
    g.strokeStyle=jkit==='galaxy'?'#4b2a7a':jkit==='gold'?'#d9a520':jkit==='neon'?'#2bd6a0':jkit==='flame'?'#ff5e1a':jersey;g.lineWidth=u*.46;g.beginPath();g.moveTo(sx,-u*3.35);g.lineTo(mx,my);g.stroke();
    g.strokeStyle=pl.skin;g.lineWidth=u*.38;g.beginPath();g.moveTo(mx,my);g.lineTo(ex,ey);g.stroke();
    if(pl.cap&&side===-1){const k=.52,bx=sx+(mx-sx)*k,by=-u*3.35+(my+u*3.35)*k,dx=mx-sx,dy=my+u*3.35,l=Math.hypot(dx,dy)||1,ux=dx/l*u*.2,uy=dy/l*u*.2;
      g.save();g.lineCap='butt';g.strokeStyle='#ffd23a';g.lineWidth=u*.62;g.beginPath();g.moveTo(bx-ux,by-uy);g.lineTo(bx+ux,by+uy);g.stroke();
      g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=u*.08;g.beginPath();g.moveTo(bx-ux*1.05,by-uy*1.05);g.lineTo(bx+ux*1.05,by+uy*1.05);g.stroke();g.restore()}
    g.fillStyle=pl.gk?'#ff8a3d':pl.skin;g.beginPath();g.arc(ex,ey,u*(pl.gk?.32:.22),0,7);g.fill()};
  arm(-1);
  // torso: shoulders wider than the waist, light from above
  const torso=()=>{g.beginPath();g.moveTo(-u*.95,-u*3.45);g.quadraticCurveTo(-u*.95,-u*3.65,-u*.7,-u*3.65);g.lineTo(u*.7,-u*3.65);g.quadraticCurveTo(u*.95,-u*3.65,u*.95,-u*3.45);
    g.lineTo(u*.8,-u*2.15);g.lineTo(-u*.8,-u*2.15);g.closePath()};
  g.fillStyle=jerseyFill(g,jkit,jersey,-u*.95,-u*3.65,u*1.9,u*1.5);torso();g.fill();
  if(jkit==='stripes'){g.save();torso();g.clip();g.fillStyle='rgba(255,255,255,.85)';for(let s=-u*.8;s<u*.95;s+=u*.6)g.fillRect(s,-u*3.7,u*.28,u*1.6);g.restore()}
  if(jkit==='hoops'){g.save();torso();g.clip();g.fillStyle='rgba(255,255,255,.85)';for(let s=-u*3.55;s<-u*2.1;s+=u*.5)g.fillRect(-u,s,u*2,u*.22);g.restore()}
  g.fillStyle=figShade(g,-u*.95,-u*3.65,u*1.9,u*1.5);torso();g.fill();
  g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=1;torso();g.stroke();
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=u*.14;g.beginPath();g.moveTo(-u*.28,-u*3.63);g.lineTo(0,-u*3.35);g.lineTo(u*.28,-u*3.63);g.stroke();
  g.save();torso();g.clip();   // soft folds and a darker side, so the shirt looks like cloth
  g.strokeStyle='rgba(0,0,0,.13)';g.lineWidth=u*.1;[[-.5,-3.3,-.35,-2.3],[.45,-3.4,.55,-2.4],[0,-2.9,.12,-2.2]].forEach(([a,b,c2,d2])=>{g.beginPath();g.moveTo(a*u,b*u);g.quadraticCurveTo((a+c2)/2*u+u*.12,(b+d2)/2*u,c2*u,d2*u);g.stroke()});
  g.fillStyle='rgba(0,0,0,.14)';g.fillRect(f>0?-u*.95:u*.5,-u*3.7,u*.45,u*1.6);
  g.fillStyle='rgba(255,255,255,.1)';g.fillRect(-u*.95,-u*3.7,u*1.9,u*.3);g.restore();
  g.font=`800 ${Math.round(u*1.0)}px Oxanium,monospace`;g.textAlign='center';g.textBaseline='middle';
  g.lineWidth=Math.max(2,u*.25);g.strokeStyle='rgba(0,0,0,.55)';g.strokeText(pl.num,0,-u*2.8);g.fillStyle='#fff';g.fillText(pl.num,0,-u*2.8);
  arm(1);
  // neck, head, hair
  const hx=0,hy=-u*4.3,hr=u*.58;
  g.fillStyle=pl.skin;g.fillRect(-u*.2,-u*4.05,u*.4,u*.55);
  g.beginPath();g.arc(hx,hy,hr,0,7);g.fill();
  g.fillStyle=pl.hair;
  if(pl.style===0){g.beginPath();g.arc(hx,hy-u*.05,hr*1.02,Math.PI*1.05,Math.PI*1.95);g.fill()}
  else if(pl.style===1){g.beginPath();g.moveTo(hx-hr,hy-u*.1);for(let i=0;i<=5;i++){const ax=hx-hr+i*hr*.4;g.lineTo(ax,hy-hr*(i%2?1.45:1.05))}g.lineTo(hx+hr,hy-u*.1);g.closePath();g.fill()}
  else if(pl.style===2){g.beginPath();g.arc(hx,hy-u*.05,hr*1.05,Math.PI*.95,Math.PI*2.05);g.fill();g.fillRect(f>0?hx-hr*1.02:hx+hr*.67,hy-u*.1,hr*.35,hr*1.1)}
  else if(pl.style===3){g.globalAlpha=.55;g.beginPath();g.arc(hx,hy-u*.02,hr*1.0,Math.PI*1.12,Math.PI*1.88);g.fill();g.globalAlpha=1}   // buzz cut
  else if(pl.style===4){g.beginPath();g.moveTo(hx-hr*1.02,hy+u*.05);g.quadraticCurveTo(hx-hr*1.1,hy-hr*1.25,hx+f*hr*.3,hy-hr*1.18);g.quadraticCurveTo(hx+f*hr*1.15,hy-hr*.95,hx+f*hr*1.0,hy-u*.05);g.quadraticCurveTo(hx+f*hr*.3,hy-hr*.62,hx-hr*.4,hy-hr*.5);g.closePath();g.fill()}   // side part, swept forward
  else{for(let i=0;i<7;i++){const a=Math.PI*(1.02+i*.16);g.beginPath();g.arc(hx+Math.cos(a)*hr*.95,hy-u*.05+Math.sin(a)*hr*.95,hr*.34,0,7);g.fill()}g.beginPath();g.arc(hx,hy-u*.12,hr*.9,Math.PI*1.05,Math.PI*1.95);g.fill()}   // curls
  if(pl.beard){g.fillStyle=pl.hair;g.globalAlpha=.8;g.beginPath();g.arc(hx+f*hr*.1,hy+u*.05,hr*1.0,Math.PI*.12,Math.PI*.88);g.lineTo(hx-f*hr*.1,hy+hr*.5);g.closePath();g.fill();g.globalAlpha=1}
  const hg=g.createRadialGradient(hx-hr*.35,hy-hr*.4,hr*.1,hx,hy,hr*1.05);hg.addColorStop(0,'rgba(255,255,255,.22)');hg.addColorStop(.6,'rgba(255,255,255,0)');hg.addColorStop(1,'rgba(0,0,0,.25)');
  g.fillStyle=hg;g.beginPath();g.arc(hx,hy,hr,0,7);g.fill();
  g.fillStyle='#1a1a1a';g.beginPath();g.arc(hx+f*hr*.38,hy+u*.05,u*.11,0,7);g.arc(hx+f*hr*.02,hy+u*.05,u*.11,0,7);g.fill();
  // ear, brow, nose and a calm mouth
  g.fillStyle='rgba(0,0,0,.13)';g.beginPath();g.arc(hx-f*hr*.92,hy+u*.1,u*.13,0,7);g.fill();
  g.strokeStyle='rgba(30,20,15,.55)';g.lineWidth=u*.07;g.beginPath();g.moveTo(hx+f*hr*.22,hy-u*.12);g.lineTo(hx+f*hr*.55,hy-u*.13);g.moveTo(hx-f*hr*.12,hy-u*.11);g.lineTo(hx+f*hr*.08,hy-u*.12);g.stroke();
  g.strokeStyle='rgba(0,0,0,.2)';g.beginPath();g.moveTo(hx+f*hr*.38,hy+u*.1);g.lineTo(hx+f*hr*.52,hy+u*.26);g.lineTo(hx+f*hr*.32,hy+u*.27);g.stroke();
  if(!cel&&pose!=='sad'){g.strokeStyle='rgba(90,40,40,.5)';g.beginPath();g.moveTo(hx+f*hr*.1,hy+u*.4);g.lineTo(hx+f*hr*.45,hy+u*.4);g.stroke()}
  if(cel){g.strokeStyle='#5a1f1f';g.lineWidth=u*.14;g.beginPath();g.arc(hx+f*hr*.2,hy+u*.3,u*.22,0,Math.PI);g.stroke()}
  if(pose==='sad'){g.strokeStyle='#5a1f1f';g.lineWidth=u*.12;g.beginPath();g.arc(hx+f*hr*.2,hy+u*.5,u*.2,Math.PI*1.15,Math.PI*1.85);g.stroke();
    g.fillStyle=pl.skin;[-1,1].forEach(sd=>{g.beginPath();g.arc(sd*u*.55,-u*4.95,u*.24,0,7);g.fill()})}
  if(label){g.rotate(-lean);g.scale(1/bsx,1/bs);g.font=`700 ${Math.round(u*.95)}px Rubik,sans-serif`;g.textAlign='center';const tw2=g.measureText(label).width+u;g.fillStyle='rgba(0,0,0,.6)';rrect(g,-tw2/2,hy-hr-u*1.9,tw2,u*1.25,u*.4);g.fill();g.fillStyle='#fff';g.fillText(label,0,hy-hr-u*1.25)}
  g.restore();
}
function figShade(g,x,y,w,h){const gr=g.createLinearGradient(x,y,x+w*.5,y+h);gr.addColorStop(0,'rgba(255,255,255,.26)');gr.addColorStop(.45,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(0,0,0,.3)');return gr}

/* ---- broadcast camera: field x 0..1 runs goal to goal, y 0..1 runs far touchline to near touchline ---- */
const GOAL={w:.2,d:.035,h:7};   // mouth width (field y), net depth (field x), height (in player units)
function pitchView(w,h){
  const st=Math.round(h*.2),sb=Math.round(h*.06),top=st+Math.round(h*.04),bot=h-sb-Math.round(h*.05),a=.74,wn=w*.86,H=bot-top;
  const u=Math.max(5.5,w*.0135);
  // second half: the teams change sides, so the whole pitch is drawn mirrored (the game itself keeps one direction)
  const P=(x,y)=>{if(M&&M.flip)x=1-x;const s=a+(1-a)*y;return[w/2+(x-.5)*wn*s,top+H*(a*y+(1-a)*y*y),s]};
  // a point on a goal: side 0 = left goal, depth 0 mouth .. 1 back of net, across 0 far post .. 1 near post, z 0 ground .. 1 crossbar
  const goalPt=(side,depth,across,z)=>{const gx=side?1+GOAL.d*depth:-GOAL.d*depth,q=P(gx,.5-GOAL.w/2+GOAL.w*across);
    return[q[0],q[1]-u*GOAL.h*q[2]*z*(1-.2*depth)]};
  return{w,h,st,sb,top,bot,a,wn,H,u,P,goalPt};
}
function pitchBg(V,dpr){
  const {w,h,st,sb,top,u,P,goalPt}=V;const c=document.createElement('canvas');c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);
  const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
  // far stand: roof, floodlights, seat tiers
  let gr=g.createLinearGradient(0,0,0,st);gr.addColorStop(0,'#070d16');gr.addColorStop(1,'#1b2733');g.fillStyle=gr;g.fillRect(0,0,w,st);
  const rows=7,ry0=st*.16;
  for(let r=0;r<rows;r++){const y=ry0+r*(st-ry0)/rows;g.fillStyle=r%2?'#202d3a':'#263544';g.fillRect(0,y,w,(st-ry0)/rows+1)}
  g.fillStyle='#05090f';g.fillRect(0,0,w,ry0);
  for(let i=0;i<6;i++){const lx=w*(.08+i*.168),ly=ry0*.55;gr=g.createRadialGradient(lx,ly,1,lx,ly,w*.06);gr.addColorStop(0,'rgba(255,250,225,.95)');gr.addColorStop(.12,'rgba(255,245,200,.5)');gr.addColorStop(1,'rgba(255,245,200,0)');
    g.fillStyle=gr;g.fillRect(lx-w*.06,0,w*.12,st*.6);g.fillStyle='#fffbe8';g.fillRect(lx-w*.012,ly-2,w*.024,4)}
  // grass: far side darker, mowing stripes that follow the perspective, fine texture
  gr=g.createLinearGradient(0,st,0,h-sb);gr.addColorStop(0,'#1a5e35');gr.addColorStop(1,'#2b8d4e');g.fillStyle=gr;g.fillRect(0,st,w,h-sb-st);
  g.save();g.beginPath();g.rect(0,st,w,h-sb-st);g.clip();
  const quad=(x0,x1)=>{const A=P(x0,-.15),B=P(x1,-.15),C=P(x1,1.15),D=P(x0,1.15);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.lineTo(C[0],C[1]);g.lineTo(D[0],D[1]);g.closePath();g.fill()};
  for(let i=-3;i<15;i++){g.fillStyle=i%2?'rgba(255,255,255,.055)':'rgba(0,0,0,.06)';quad(i/12,(i+1)/12)}
  for(let i=0;i<Math.round(w*h/90);i++){const x=Math.random()*w,y=st+Math.random()*(h-sb-st);g.fillStyle=Math.random()<.5?'rgba(0,0,0,.07)':'rgba(255,255,255,.05)';g.fillRect(x,y,1.2,1.6)}
  g.restore();
  // ad boards behind the far touchline and in front of the camera
  const boards=(y,bh,n)=>{for(let i=0;i<n;i++){const x=i*w/n;gr=g.createLinearGradient(0,y,0,y+bh);gr.addColorStop(0,i%2?'#1f4fbf':'#178a49');gr.addColorStop(1,i%2?'#123077':'#0d5a2f');
      g.fillStyle=gr;g.fillRect(x,y,w/n+1,bh)}
    g.fillStyle='rgba(255,255,255,.9)';g.font=`800 ${Math.max(6,Math.round(bh*.62))}px Oxanium,monospace`;g.textAlign='center';g.textBaseline='middle';
    for(let i=0;i<n;i++)g.fillText(i%2?'ENGLISH':'LEAGUE',i*w/n+w/n/2,y+bh/2+.5);
    g.fillStyle='rgba(255,255,255,.18)';g.fillRect(0,y,w,1)};
  boards(st,Math.max(7,Math.round((top-st)*.5)),10);boards(h-sb,sb,6);
  // markings
  g.strokeStyle='rgba(255,255,255,.82)';g.lineCap='round';g.lineJoin='round';g.lineWidth=Math.max(1.2,w*.0026);
  const line=pts=>{g.beginPath();pts.forEach((q,i)=>{const r=P(q[0],q[1]);i?g.lineTo(r[0],r[1]):g.moveTo(r[0],r[1])});g.stroke()};
  const seg=(x0,y0,x1,y1,n=14)=>Array.from({length:n+1},(_,i)=>[x0+(x1-x0)*i/n,y0+(y1-y0)*i/n]);
  const ell=(cx,cy,rx,ry,a0,a1,n=48)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return[cx+rx*Math.cos(a),cy+ry*Math.sin(a)]});
  line([...seg(0,0,1,0),...seg(1,0,1,1),...seg(1,1,0,1),...seg(0,1,0,0)]);
  line(seg(.5,0,.5,1));line(ell(.5,.5,.09,.16,0,Math.PI*2));
  const dot=(x,y)=>{const r=P(x,y);g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.ellipse(r[0],r[1],w*.0035*r[2],w*.002*r[2],0,0,7);g.fill()};
  dot(.5,.5);
  [0,1].forEach(sd=>{const X=x=>sd?1-x:x,box=(d,wd)=>line([[X(0),.5-wd/2],[X(d),.5-wd/2],...seg(X(d),.5-wd/2,X(d),.5+wd/2),[X(0),.5+wd/2]]);
    box(.16,.56);box(.055,.32);dot(X(.11),.5);
    const th=Math.acos((.16-.11)/.09);line(ell(X(.11),.5,sd?-.09:.09,.16,-th,th,20));
    [0,1].forEach(cy=>line(ell(X(0),cy,sd?-.014:.014,cy?-.025:.025,0,Math.PI/2,8)))});
  // goals: shadow, net, frame
  [0,1].forEach(sd=>{
    const q=(d,a,z)=>goalPt(sd,d,a,z),poly=(pts,fill)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=fill;g.fill()};
    const S=(d,a)=>{const p=q(d,a,0),o=u*GOAL.h*.5;return[p[0]+(sd?o*.4:-o*.4),p[1]+o*.12]};
    poly([q(0,0,0),q(0,1,0),S(1.6,1),S(1.6,0)],'rgba(0,0,0,.18)');
    const back=[q(1,0,0),q(1,1,0),q(1,1,1),q(1,0,1)],roof=[q(0,0,1),q(0,1,1),q(1,1,1),q(1,0,1)],far=[q(0,0,0),q(1,0,0),q(1,0,1),q(0,0,1)],near=[q(0,1,0),q(1,1,0),q(1,1,1),q(0,1,1)];
    [back,far,roof,near].forEach(pp=>poly(pp,'rgba(230,240,235,.08)'));
    g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=.8;
    const mesh=(f,n,m)=>{for(let i=0;i<=n;i++){g.beginPath();for(let j=0;j<=8;j++){const p=f(i/n,j/8);j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke()}
      for(let j=0;j<=m;j++){g.beginPath();for(let i=0;i<=8;i++){const p=f(i/8,j/m);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke()}};
    mesh((a,z)=>q(1,a,z),12,6);mesh((d,a)=>q(d,a,1),3,12);mesh((d,z)=>q(d,0,z),3,6);mesh((d,z)=>q(d,1,z),3,6);
    g.strokeStyle='rgba(200,210,205,.7)';g.lineWidth=Math.max(1,u*.18);[[q(1,0,0),q(1,0,1)],[q(1,1,0),q(1,1,1)],[q(1,0,1),q(1,1,1)]].forEach(([a,b])=>{g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()});
    const post=(a,b,wd)=>{g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=wd+1.5;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.strokeStyle='#fafafa';g.lineWidth=wd;g.stroke()};
    const pw=Math.max(2,u*.42);post(q(0,0,0),q(0,0,1),pw*.85);post(q(0,0,1),q(0,1,1),pw);post(q(0,1,1),q(0,1,0),pw)});
  if(typeof stadBg==='function')stadBg(g,V);
  return c;
}
function draw(){
  const c=$('#pitch');if(!c||!M)return;const w=c.parentElement.clientWidth,h=Math.round(w*.64);const dpr=window.devicePixelRatio||1;
  if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);c.style.height=h+'px'}
  const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);const t=performance.now();
  if(!M.view||M.view.w!==w||M.view.h!==h){M.view=pitchView(w,h);M.bg=pitchBg(M.view,dpr);M.vg=null}
  const V=M.view,{P,u,st}=V;
  g.drawImage(M.bg,0,0,w,h);
  // crowd in the far stand: rows get bigger towards the pitch
  if(!M.crowd){const cols=['#d4413f','#2c5bd6','#f0a823','#ffffff','#1c9a52','#7b3fc4','#e07b16','#f2c9a0','#111827'];M.crowd=[];
    for(let i=0;i<360;i++)M.crowd.push({x:Math.random(),r:Math.floor(Math.random()*7),c:cols[i%cols.length],skin:SKINS[i%SKINS.length],p:Math.random()*6});
    M.crowd.sort((a,b)=>a.r-b.r);if(typeof stadCrowd==='function')M.crowd=stadCrowd(M.crowd)}
  const CEL=M.cel&&t-M.cel.t<(M.cel.dur||2600)?M.cel:null,cheer=!!CEL,ry0=st*.16,rh=(st-ry0)/7;
  M.crowd.forEach(cr=>{const sz=w*(.0032+cr.r*.00045),by=ry0+(cr.r+1)*rh-1;
    const jy=(cheer?Math.abs(Math.sin(t/110+cr.p))*sz*1.6:Math.sin(t/900+cr.p)*.5)+(typeof crowdLift==='function'?crowdLift(cr,t)*sz*.25:0);
    g.fillStyle=cr.c;g.fillRect(cr.x*w-sz*.8,by-sz*1.7-jy,sz*1.6,sz*1.7);
    if(cheer){g.fillRect(cr.x*w-sz*1.1,by-sz*3.2-jy,sz*.35,sz*1.4);g.fillRect(cr.x*w+sz*.75,by-sz*3.2-jy,sz*.35,sz*1.4)}
    g.fillStyle=cr.skin;g.beginPath();g.arc(cr.x*w,by-sz*2.3-jy,sz*.62,0,7);g.fill()});
  // ball: rises on long passes and shots, its shadow stays on the grass
  const B=M.ball,bp=P(B.x,B.y),br=u*.7*bp[2],lift=(B.z||0)*V.H,bx=bp[0],by=bp[1]-br-lift;
  const X=x=>P(x,.5)[0],Y=y=>P(.5,y)[1];
  const fxc={w,h,sh:st,m:0,X,Y,P,u,t,gy:0,gh:0,bx,by,br,goalPt:V.goalPt,V};
  const hold=M.poss?M.theirs[M.holder]:M.mine[M.holder];
  const all=[...M.mine.map(pl=>[pl,M.mine[0].col,M.kit]),...M.theirs.map(pl=>[pl,M.theirs[0].col,M.opp.kit||null])].sort((a,b)=>a[0].y-b[0].y);
  const scorer=CEL&&CEL.s!=null?(CEL.side?M.theirs:M.mine)[CEL.s]:null;
  const poseOf=pl=>{if(pl.hurt&&!pl.hurt.limp)return 'down';if(!CEL)return false;if(!scorer)return CEL.side===pl.side;
    if(pl.side!==CEL.side)return pl.gk?false:'sad';
    if(pl===scorer){const d=Math.hypot(pl.x-CEL.cx,pl.y-CEL.cy);return d<.1?CEL.pose:CEL.pose==='plane'?'plane':false}
    return pl.gk||Math.hypot(pl.x-scorer.x,pl.y-scorer.y)<.11?'jump':false};
  const fig=([pl,col,kit])=>{const q=P(pl.x,pl.y),pu=u*q[2];drawFigure(g,q[0],q[1],pu,pl,col,kit,t,poseOf(pl),pl===scorer?pl.name:M.running&&pl===hold&&!pl.gk?pl.name:'');
    if(typeof drawStam==='function')drawStam(g,q[0],q[1],pu,pl);
    // injured players carry a red cross over the head for the rest of the match
    if(pl.hurt&&pl.hurt.limp){const cx=q[0],cy=q[1]-pu*6.8;g.fillStyle='#fff';g.beginPath();g.arc(cx,cy,pu*.75,0,7);g.fill();g.fillStyle='#d62f2f';g.fillRect(cx-pu*.45,cy-pu*.15,pu*.9,pu*.3);g.fillRect(cx-pu*.15,cy-pu*.45,pu*.3,pu*.9)}};
  all.filter(a=>a[0].y<=B.y).forEach(fig);
  if(typeof drawFxUnder==='function')drawFxUnder(g,fxc);
  const k=Math.min(1,lift/(u*8));
  g.fillStyle=`rgba(0,0,0,${.35*(1-k*.6)})`;g.beginPath();g.ellipse(bx+br*.25+lift*.15,bp[1],br*(1-k*.3),br*.36*(1-k*.3),0,0,7);g.fill();
  drawBall(g,bx,by,br,M.ballRot||0,M.ballKind);
  all.filter(a=>a[0].y>B.y).forEach(fig);
  // floodlit vignette
  if(!M.vg){M.vg=g.createRadialGradient(w/2,h*.62,w*.25,w/2,h*.62,w*.8);M.vg.addColorStop(0,'rgba(0,0,0,0)');M.vg.addColorStop(1,'rgba(0,0,0,.38)')}
  g.fillStyle=M.vg;g.fillRect(0,0,w,h);
  if(typeof drawFxOver==='function')drawFxOver(g,fxc);
}
function drawBall(g,x,y,r,rot,kind){
  g.save();g.translate(x,y);
  g.fillStyle=typeof ballFill==='function'?ballFill(g,kind,r):'#fff';g.beginPath();g.arc(0,0,r,0,7);g.fill();
  g.save();g.clip();g.rotate(rot);g.fillStyle=kind&&kind!=='classic'?'rgba(0,0,0,.45)':'#151515';
  const pent=(cx,cy,s,a0)=>{g.beginPath();for(let i=0;i<5;i++){const a=a0+i*Math.PI*2/5;g.lineTo(cx+Math.cos(a)*s,cy+Math.sin(a)*s)}g.closePath();g.fill()};
  pent(0,0,r*.38,-Math.PI/2);for(let i=0;i<5;i++){const a=-Math.PI/2+Math.PI/5+i*Math.PI*2/5;pent(Math.cos(a)*r*1.02,Math.sin(a)*r*1.02,r*.36,a)}
  g.restore();
  const hl=g.createRadialGradient(-r*.35,-r*.4,r*.05,0,0,r*1.05);hl.addColorStop(0,'rgba(255,255,255,.75)');hl.addColorStop(.35,'rgba(255,255,255,0)');hl.addColorStop(1,'rgba(0,0,0,.4)');
  g.fillStyle=hl;g.beginPath();g.arc(0,0,r,0,7);g.fill();
  g.lineWidth=1;g.strokeStyle='rgba(0,0,0,.55)';g.stroke();g.restore();
}
function renderMatch(){
  const L=$('#matchLayer');if(!M){L.innerHTML='';document.body.classList.remove('in-match');return}
  document.body.classList.add('in-match');
  const p=cur();
  L.innerHTML=`<div class="match-bg"><div class="match-wrap">
    <div class="board"><div class="tname"><span class="sw" style="background:${M.mine[0].col}"></span><span dir="auto">${esc(p.team)}</span></div>
      <div><div class="score" id="mscore">${M.score[0]} : ${M.score[1]}</div><div class="clock" id="mclock">0'</div></div>
      <div class="tname right"><span dir="auto">${esc(M.opp.name)}</span><span class="sw" style="background:${safeColor(M.opp.c)}"></span></div></div>
    ${typeof venueStrip==='function'?venueStrip():''}
    <div class="canvas-box"><canvas id="pitch" aria-label="המשחק"></canvas><div class="banner" id="mbanner"></div><div id="mmove"></div></div>
    <div class="mlog"><span class="ev" id="mlog">${esc(M.log)}</span><button class="btn small ghost" style="color:#eaf6ee;border-color:#2d5a3f" data-act="endEarly">סיום מוקדם</button></div>
    ${typeof commStrip==='function'?commStrip():''}
    ${typeof squadPanel==='function'?squadPanel():''}
    <div id="mextra"></div>
  </div></div><div id="chanceLayer"></div>`;
  draw();
}
function setLog(t){M.log=t;const e=$('#mlog');if(e)e.textContent=t}
function showBanner(t,sad,cls){const b=$('#mbanner');if(!b)return;b.innerHTML=`<div class="${sad?'sad':''} ${cls||''}">${esc(t)}</div>`;setTimeout(()=>{if(b)b.innerHTML=''},cls?1800:1300)}
const fx=(f,...a)=>{if(typeof window[f]==='function')window[f](...a)};
function updateScore(){const e=$('#mscore');if(e)e.textContent=M.score[0]+' : '+M.score[1]}
// each wrong answer in a match costs more than the last: 12%, 20%, 28%, ... (max 60%)
function wrongPen(n){return Math.min(.6,.12+.08*(Math.max(1,n)-1))}
function wrongHit(){M.rightRun=0;if(localStorage.lvTrain==='1')return 0;M.wrongN=(M.wrongN||0)+1;M.wrongT=Date.now();return wrongPen(M.wrongN)}
// a run of right answers adds up too: +15%, +20%, +25% ... (max +35%)
function rightBonus(){return Math.min(.35,.15+.05*(M.rightRun||0))}
function rightHit(){const b=rightBonus();M.rightRun=(M.rightRun||0)+1;return b}
function triggerEvent(e){
  M.running=false;const min=Math.floor(M.minute)+"' ";
  if(e.side===1){
    setLog(min+M.opp.name+' בהתקפה...');M.shooting=true;M.tgt={x:.12,y:.5+(Math.random()-.5)*.2};fx('comm','attack');
    // the student is the goalkeeper: picks where to dive. pr = goal chance when the dive is right, pw = when it is wrong
    const keepStart=()=>{if(!M)return;const q=shotP(1),gk=typeof coachKeep==='function'?coachKeep():0;
      const wr=M.wrongT&&Date.now()-M.wrongT<60000?Math.min(.2,wrongPen(M.wrongN||1)*.5):0;   // a wrong answer in the last minute weakens the defence
      M.chance={keep:true,phase:'shoot',min,pr:clamp(q*.35-gk+wr,.03,.9),pw:Math.min(.95,q*1.35+wr)};renderChance();fx('comm','keepask')};
    setTimeout(()=>{if(!M)return;if(typeof tackleChance==='function')tackleChance(min,keepStart);else keepStart()},1100);
  }else{
    M.shooting=true;M.tgt=e.pen?{x:.86,y:.5}:{x:.8,y:.5};
    if(e.pen){setLog(min+'פנדל לטובתכם!');fx('specialBanner','🎯 פנדל!');fx('comm','pen');fx('sfx','whistle')}else{setLog(min+'הזדמנות שלכם!');fx('comm','chance')}
    setTimeout(()=>{if(!M)return;Q_TODAY=todaySet();let q;try{q=buildQuestion(cur(),pick(['en2he','he2en','grammar']),Math.min(UI.diff,2))}finally{Q_TODAY=null}M.chance={phase:'q',q,boost:0,answered:false,pen:!!e.pen};renderChance()},e.pen?1600:700);
  }
}
// After the keeper card closes: the opponent's goal (with a VAR check when armed) or the save, then play goes on
// Your shot at zone z (L / C / R). The power meter (matchplay.js) may have added powB (accuracy) and powOver (risk of going over).
function doShoot(z){
  const C=M&&M.chance,p=cur();if(!C||C.shot)return;C.shot=z;const r=Math.random();C.dive=r<.3?'C':r<.65?'L':'R';
  let pr=C.p+(C.powB||0);if(C.dive===C.shot)pr*=C.pow!=null&&C.pow<.25?.3:.45;else pr=Math.min(.95,pr+.15);C.goal=Math.random()<clamp(pr,.03,.95);
  C.miss=C.goal?null:C.dive===C.shot?'save':(Math.random()<.5?'over':'wide');
  if(C.powOver&&Math.random()<C.powOver){C.goal=false;C.miss='over'}
  C.side=Math.random()<.5?-1:1;
  if(C.goal){M.score[0]++;updateScore();M.tgt={x:1.01,y:.5};C.call=M.golden||Math.random()<.4}else M.tgt={x:.85,y:Math.random()<.5?.15:.85};
  setLog(Math.floor(M.minute)+"' "+(C.goal?'גול! '+P(p,'f1').name+' כבש':C.miss==='save'?'השוער הציל':C.miss==='over'?'הבעיטה עפה מעל המשקוף':'הבעיטה עברה ליד הקורה'));renderChance();
  fx('sfx','kick');setTimeout(()=>{if(!M)return;if(C.goal){fx(C.call&&typeof goalCall==='function'?'goalCall':'comm','goal',P(p,'f1').name);fx('sfx','roar')}else{fx('comm',C.miss==='save'?'miss':C.miss);fx('sfx','groan')}},450);
}
function keepDone(C){
  const min=C.min;let wait=400;
  if(C.goal){M.score[1]++;wait=3700;fx('startCel',1);M.tgt={x:-.01,y:.5+(Math.random()-.5)*.15};showBanner('גול ליריבה',true);setLog(min+'גול של '+M.opp.name);
        fx('goalFx',1);
        if(M.varArmed){M.varArmed=false;wait=4400;
          setTimeout(()=>{if(!M)return;fx('specialBanner','📺 בדיקת VAR');fx('comm','varchk');fx('sfx','beep');
            setTimeout(()=>{if(!M)return;if(Math.random()<.5){M.score[1]--;updateScore();fx('specialBanner','הגול נפסל!');fx('comm','varno');fx('sfx','cheer');setLog(min+'ה-VAR פסל את הגול של '+M.opp.name)}else fx('comm','varyes')},1700)},1300)}}
  else{M.tgt={x:.18,y:Math.random()<.5?.2:.8};showBanner(C.miss==='save'?pick(['הצלה!','איזו עצירה!','השוער שלכם!']):'מעל המשקוף!')}
  updateScore();setTimeout(()=>{if(!M)return;M.shooting=false;M.tgt={x:.5,y:.5};M.poss=0;M.running=true},wait);
}
const MATCH_BALL='<svg width="26" height="26" viewBox="0 0 24 24"><defs><radialGradient id="mbHl" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#f1f1f1"/><stop offset="1" stop-color="#8d8d8d"/></radialGradient></defs><circle cx="12" cy="12" r="11" fill="url(#mbHl)" stroke="#333" stroke-width=".8"/><path d="M12 7.4l3.4 2.5-1.3 4H9.9l-1.3-4z" fill="#1a1a1a"/><path d="M12 7.4V2.4M15.4 9.9l4.6-1.5M14.1 13.9l2.8 4M9.9 13.9l-2.8 4M8.6 9.9L4 8.4" stroke="#1a1a1a" stroke-width="1.2"/><path d="M3 7l2-4 3 1z M21 7l-2-4-3 1z M8 22l-2-3 3-1z M16 22l2-3-3-1z" fill="#1a1a1a" opacity=".85"/></svg>';
function renderChance(){
  const L=$('#chanceLayer');if(!L)return;const C=M&&M.chance;if(!C){L.innerHTML='';return}
  const ghost='style="color:#eaf6ee;border-color:#2d5a3f"';
  if(C.phase==='q'){
    const q=C.q;let pr='';
    if(q.type==='en2he')pr=`<div class="qword en" style="text-align:center;margin:8px 0 14px">${say(q.w.en)}</div>`;
    else if(q.type==='he2en')pr=`<div class="qword" style="text-align:center;margin:8px 0 14px">${esc(q.w.he)}</div>`;
    else pr=`<div class="qsent en" style="text-align:center;margin:8px 0 14px">${sayWords(q.g.s).replace('___','<span class="blank"></span>')}</div>`;
    L.innerHTML=`<div class="chance"><div class="card"><h3>${C.pen?'🎯 פנדל!':C.sp==='corner'?'🚩 קרן לטובתכם!':C.sp==='fk'?'🎯 בעיטה חופשית!':M.golden?'✨ הזדמנות עם כדור הזהב!':'הזדמנות לבעוט!'}</h3>
      <p style="margin:4px 0 0;color:#9fc3ad">ענו נכון וקבלו ‎+15% דיוק לבעיטה. כל תשובה שגויה במשחק מורידה יותר: 12%, אחר כך 20%, 28% וכך הלאה.${C.pen?' בפנדל יש עוד ‎+12% סיכוי.':''}${M.golden?' גול עכשיו = 50 נקודות בונוס.':''}</p>${pr}
      <div class="opts">${q.options.map((o,i)=>{let cls='';if(C.answered){if(i===q.answer)cls='right';else if(i===C.chosen)cls='wrong'}return `<button class="opt ${cls}" data-act="copt" data-i="${i}" ${C.answered?'disabled':''}><span class="k">${i+1}</span>${optLabel(q,o,false)}</button>`}).join('')}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;gap:10px;flex-wrap:wrap">
        <span style="color:#ffcf5a;font-weight:700">${C.answered?(C.boost>0?`בונוס דיוק: +${Math.round(C.boost*100)}%`:`תשובה שגויה: הסיכוי לגול יורד ב-${Math.round(-C.boost*100)}%`):''}</span>
        ${C.answered?`<button class="btn primary" data-act="toShoot">לבעיטה &larr;</button>`:`<button class="btn small ghost" ${ghost} data-act="toShoot">לבעוט בלי שאלה</button>`}</div></div></div>`;
  }else{
    const shot=C.shot;const zoneX={L:-110,C:0,R:110};
    const sgn=shot==='L'?-1:shot==='R'?1:(C.side||1);
    // where the ball ends: x/y in px from the penalty spot, s = scale (smaller = further away)
    const endOf=gw=>!shot?null:C.goal?{x:zoneX[shot],y:-150,s:.72}:C.miss==='save'?{x:zoneX[C.dive]*.85+(C.dive==='L'?45:C.dive==='R'?-45:55),y:-30,s:.85}
      :C.miss==='over'?{x:zoneX[shot]*1.15,y:-215,s:.55}:{x:sgn*(gw||C.gw||260),y:-105,s:.66};
    const tf=e=>e?`transform:translate(${e.x}px,${e.y}px) scale(${e.s})`:'';
    const E=endOf();
    const MISS={save:['השוער הציל!','השוער ניחש את הכיוון ועצר את הכדור.'],over:['מעל המשקוף!','הבעיטה הייתה גבוהה מדי ועפה מעל השער.'],wide:['ליד הקורה!','הכדור עבר ממש ליד השער. כמעט!']};
    const keepT=C.dive?`transform:translate(${zoneX[C.dive]*.85}px,${C.dive==='C'?-6:10}px) rotate(${C.dive==='L'?-70:C.dive==='R'?70:0}deg)`:'';
    const zl={L:'שמאל',C:'מרכז',R:'ימין'},K=C.keep;const kc=safeColor(K?M.mine[0].col:M.opp.c),mc=safeColor(K?M.opp.c:M.mine[0].col);
    // keeper mode: the student dives, the opponent shoots
    const KMISS={save:['🧤 הצלה!','קפצתם לכיוון הנכון ועצרתם את הכדור!'],over:['מעל המשקוף!','קפצתם לצד השני, אבל הבעיטה עפה מעל השער. מזל!'],wide:['ליד הקורה!','קפצתם לצד השני, אבל הכדור עבר ליד השער. איזה מזל!']};
    const pct=v=>`<b class="num">${Math.round(v*100)}%</b>`,gkName=K?esc(P(cur(),'gk').name):'';
    const title=K?(shot?(C.goal?'גול ליריבה':KMISS[C.miss][0]):'🧤 אתם השוער! לאן לקפוץ?')
      :shot?(C.goal?(C.call?'<span class="gooool">GOOOOOOOOOOOLLLLLLL!</span>':'גוווול!'):MISS[C.miss][0]):'בחרו לאן לבעוט';
    const sub=K?(shot?(C.goal?(C.dive===shot?'קפצתם נכון, אבל הבעיטה הייתה חזקה מדי.':'הבעיטה הלכה לצד השני. הכדור ברשת.'):KMISS[C.miss][1])
        :`${esc(M.opp.name)} בועטים, ו${gkName} בשער. אם תקפצו לכיוון של הבעיטה: סיכוי עצירה ${pct(1-C.pr)}. לכיוון הלא נכון: ${pct(1-C.pw)}. השוער שלכם חזק יותר = יותר עצירות.`)
      :shot?(C.goal?(C.dive===shot?'השוער ניחש נכון, אבל הבעיטה חזקה מדי!':'השוער קפץ לצד השני. הכדור ברשת!'):MISS[C.miss][1]):'סיכוי משוער: '+Math.round(C.p*100)+'%. השוער מנסה לנחש את הכיוון.';
    L.innerHTML=`<div class="chance"><div class="card ${K?'keepcard':''}"><h3>${title}</h3>
      <p style="margin:4px 0 0;color:#9fc3ad">${sub}</p>
      <div class="goal"><div class="stands"></div><div class="net"></div><div class="frame"></div><div class="spot"></div>
        <svg class="keeper" viewBox="0 0 56 86" style="${keepT}"><defs><linearGradient id="kSh" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>
          <g class="kbody ${shot?'still':''}"><rect x="17" y="58" width="9" height="24" rx="4" fill="#e9b48f"/><rect x="30" y="58" width="9" height="24" rx="4" fill="#e9b48f"/>
          <rect x="17" y="68" width="9" height="14" rx="3" fill="#20262e"/><rect x="30" y="68" width="9" height="14" rx="3" fill="#20262e"/>
          <path d="M14 81h13v5H12z M29 81h13l2 5H29z" fill="#111"/><rect x="15" y="50" width="26" height="12" rx="4" fill="#111a24"/>
          <path d="M14 27L5 37 M42 27l9 10" stroke="${kc}" stroke-width="7" stroke-linecap="round"/><circle cx="4" cy="38" r="5" fill="#ff8a3d" stroke="#b9531c"/><circle cx="52" cy="38" r="5" fill="#ff8a3d" stroke="#b9531c"/>
          <path d="M12 29q0-5 6-6h20q6 1 6 6l-3 25H15z" fill="${kc}"/><path d="M12 29q0-5 6-6h20q6 1 6 6l-3 25H15z" fill="url(#kSh)"/>
          <text x="28" y="44" text-anchor="middle" font-family="Oxanium,monospace" font-weight="800" font-size="12" fill="#fff" stroke="#000" stroke-width=".5">1</text>
          <rect x="24.5" y="19" width="7" height="5" fill="#e0a984"/><circle cx="28" cy="13" r="7.5" fill="#e9b48f"/><path d="M20.5 12.5a7.5 7.5 0 0 1 15 0q-3-2.2-7.5-2.2T20.5 12.5z" fill="#2b1d14"/>
          <circle cx="25.3" cy="13.8" r="1.05" fill="#1a1a1a"/><circle cx="30.7" cy="13.8" r="1.05" fill="#1a1a1a"/><path d="M26 17.4h4" stroke="#8a4a3a" stroke-width=".8" stroke-linecap="round"/></g></svg>
        <div class="bshadow" style="${E?`transform:translate(${E.x*.92}px,${Math.min(0,E.y*.4)}px) scale(.45);opacity:.25`:''}"></div>
        <svg class="shooter ${shot?'kick':''}" viewBox="0 0 60 92" aria-hidden="true"><defs><linearGradient id="sSh" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>
          <ellipse cx="30" cy="88" rx="17" ry="4" fill="rgba(0,0,0,.3)"/>
          <rect x="20" y="54" width="9" height="30" rx="4" fill="#e9b48f"/><rect x="20" y="68" width="9" height="15" rx="3" fill="#f4f4f4"/><rect x="16" y="80" width="15" height="8" rx="4" fill="#161616"/>
          <g class="leg"><rect x="30" y="54" width="9" height="30" rx="4" fill="#e9b48f"/><rect x="30" y="68" width="9" height="15" rx="3" fill="#f4f4f4"/><rect x="29" y="80" width="15" height="8" rx="4" fill="#161616"/></g>
          <rect x="16" y="46" width="28" height="13" rx="5" fill="#1d2a22"/><path d="M14 30q0-6 7-6h18q7 0 7 6l-2 20H16z" fill="${mc}"/><path d="M14 30q0-6 7-6h18q7 0 7 6l-2 20H16z" fill="url(#sSh)"/>
          <text x="30" y="42" text-anchor="middle" font-family="Oxanium,monospace" font-weight="800" font-size="13" fill="#fff" stroke="#000" stroke-width=".6">9</text>
          <rect x="27" y="20" width="6" height="6" fill="#e0a984"/><circle cx="30" cy="15" r="8" fill="#e9b48f"/><path d="M22 14a8 8 0 0 1 16 0z" fill="#2b1d14"/></svg>
        <div class="ballx" style="${tf(E)}">${MATCH_BALL}</div>
        <div class="zones">${['L','C','R'].map(z=>`<button data-act="${K?'dive':'shoot'}" data-z="${z}" ${shot?'disabled':''} aria-label="${K?'לקפוץ ל':''}${zl[z]}">${shot?'':(K?'🧤 ':'')+zl[z]}</button>`).join('')}</div></div>
      ${shot?`<div style="text-align:left"><button class="btn primary" data-act="afterShot">המשך המשחק &larr;</button></div>`:''}</div></div>`;
    if(shot&&!C.animated){C.animated=true;const b=L.querySelector('.ballx'),k=L.querySelector('.keeper'),gl=L.querySelector('.goal'),sh=L.querySelector('.bshadow'),net=L.querySelector('.net');
      let e=E;if(C.miss==='wide'&&gl){C.gw=Math.round(gl.clientWidth*.47+18);e=endOf(C.gw);b.style.transform=`translate(${e.x}px,${e.y}px) scale(${e.s})`;sh.style.transform=`translate(${e.x*.92}px,${e.y*.4}px) scale(.45)`}
      if(b.animate&&!reduceMotion){
        const rot=d=>` rotate(${d}deg)`,T=(x,y,s)=>`translate(${x}px,${y}px) scale(${s})`,save=C.miss==='save',hit=save?{x:zoneX[C.dive]*.85,y:-112,s:.75}:e;
        // run-up first, then the ball curls: halfway it is high and a little behind the straight line
        const kf=[{transform:T(0,0,1)+rot(0)},{transform:T(hit.x*.38,hit.y*.6-22,(1+hit.s)/2)+rot(360),offset:save?.3:.5},{transform:T(hit.x,hit.y,hit.s)+rot(720),offset:save?.6:1}];
        if(save)kf.push({transform:T(e.x,e.y,e.s)+rot(1080)});
        b.animate(kf,{duration:save?950:580,delay:230,easing:'cubic-bezier(.25,.7,.35,1)',fill:'backwards'});
        sh.animate([{transform:'none',opacity:1},{transform:sh.style.transform,opacity:.25}],{duration:580,delay:230,easing:'ease-out',fill:'backwards'});
        const kx=zoneX[C.dive]*.85,kr=C.dive==='L'?-70:C.dive==='R'?70:0;
        k.animate([{transform:'none'},{transform:`translate(${kx*.1}px,4px)`,offset:.2},{transform:`translate(${kx*.6}px,${C.dive==='C'?-26:-16}px) rotate(${kr*.55}deg)`,offset:.6},{transform:k.style.transform}],{duration:700,delay:150,easing:'ease-out',fill:'backwards'});
        if(C.goal&&net)net.animate([{transform:'none'},{transform:'scale(1.035,1.05) translateY(-2px)'},{transform:'scale(.99)'},{transform:'none'}],{duration:650,delay:760,easing:'ease-out'});
      }}
  }
}
function endMatch(early){
  if(!M||M.over)return;M.over=true;M.running=false;
  const p=cur();const [a,b]=M.score;const o=M.opp;
  const res=(early&&a<=b)?'loss':a>b?'win':a===b?'draw':'loss';
  let reward,champ=false,tip='',cupTitle=null;
  if(o.kind==='cup'){
    if(res==='win')p.wins++;else if(res==='draw')p.draws++;else p.losses++;
    const r=typeof cupResult==='function'?cupResult(res,a,b):{reward:10,tip:''};reward=r.reward;tip=r.tip;cupTitle=r.title;
  }else if(o.kind==='season'&&typeof seasonResult==='function'){
    if(res==='win')p.wins++;else if(res==='draw')p.draws++;else p.losses++;
    const r=seasonResult(res,a,b);reward=r.reward;tip=r.tip;cupTitle=r.title;
  }else if(o.kind==='wc'&&typeof wcResult==='function'){
    if(res==='win')p.wins++;else if(res==='draw')p.draws++;else p.losses++;
    const r=wcResult(res,a,b);reward=r.reward;tip=r.tip;cupTitle=r.title;
  }else if(o.kind==='event'&&typeof eventResult==='function'){
    if(res==='win')p.wins++;else if(res==='draw')p.draws++;else p.losses++;
    const r=eventResult(res,a,b);reward=r.reward;tip=r.tip;cupTitle=r.title;
  }else if(o.kind==='ai'){
    if(res==='win'){reward=60+o.i*15;p.wins++;if(o.i===p.stage)p.stage++}else if(res==='draw'){reward=25;p.draws++}else{reward=10;p.losses++}
    if(p.stage>=OPP.length){champ=true;p.seasons++;p.season++;p.stage=0;reward+=300}
    tip=res==='loss'?'שדרגו את החלוץ והשוער ונסו שוב. כל סבב לימוד מקרב אתכם לניצחון.':champ?'עונה חדשה נפתחת עם יריבות חזקות יותר. בונוס אליפות: 300 נקודות!':(res==='win'&&o.i+1===p.stage?'היריבה הבאה נפתחה בליגה.':'');
  }else{
    p.lstats=p.lstats||{};const ls=p.lstats[o.code]||(p.lstats[o.code]={lp:0,w:0,d:0,l:0});
    if(res==='win'){reward=50;ls.w++;ls.lp+=3;p.wins++}else if(res==='draw'){reward=20;ls.d++;ls.lp+=1;p.draws++}else{reward=10;ls.l++;p.losses++}
    tip=res==='win'?'‎+3 נקודות בטבלת הליגה.':res==='draw'?'‎+1 נקודה בטבלת הליגה.':'נסו שוב אחרי שדרוג.';
    UI.ldata=null;
  }
  if(p.items&&p.items.sponsor)reward=Math.round(reward*1.25);
  const gate=typeof clubIncome==='function'?clubIncome():0;if(gate){reward+=gate;tip=(tip?tip+' ':'')+`🏟️ ${M.att?fmt(M.att)+' צופים. ':''}הכנסות מכרטיסים: ‎+${gate}.`}
  if(typeof clubAfterMatch==='function')clubAfterMatch(res,a,b,o.name);
  if(typeof wkAdd==='function'){wkAdd(p,'m');if(res==='win')wkAdd(p,'v')}
  p.goalsFor+=a;addCoins(p,reward);save(p);
  setLog('שריקת סיום');M.chance=null;renderChance();fx('comm','full');fx('sfx','whistle3');if(res==='win')setTimeout(()=>fx('comm','win'),2200);
  const ctrl=document.querySelector('[data-act="endEarly"]');if(ctrl)ctrl.remove();
  const title=(o.kind==='event'||o.kind==='wc'||o.kind==='season')&&cupTitle?cupTitle:cupTitle==='זוכי הגביע!'?cupTitle:o.kind==='cup'&&res==='draw'?(cupTitle?'עולים בפנדלים!':'הודחתם בפנדלים'):o.kind==='cup'&&res==='win'?'עולים שלב!':champ?'אלופי הליגה!':res==='win'?'ניצחון!':res==='draw'?'תיקו':'הפסד, לא נורא';
  $('#mextra').innerHTML=`<div class="chance"><div class="card result"><h3 style="font-size:34px">${title}</h3>
    <div class="bigscore num" style="margin:10px 0">${a} : ${b}</div>
    <p style="color:#9fc3ad;margin:0 0 6px">נגד <span dir="auto">${esc(o.name)}</span></p>
    <p style="font-size:20px;margin:8px 0"><b class="num">+${reward}</b> נקודות</p>
    ${tip?`<p style="color:#cfe6d7">${tip}</p>`:''}
    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:10px"><button class="btn primary" data-act="closeMatch">${o.kind==='cup'?'חזרה לגביע':o.kind==='event'?'חזרה לאירוע':o.kind==='wc'?'חזרה למונדיאל':o.kind==='season'?'חזרה לעונה':'חזרה לליגה'}</button><button class="btn" data-act="closeMatchTeam">לשדרג שחקנים</button>${typeof interviewBtn==='function'?interviewBtn(res,a,b,o):''}</div></div></div>`;
  if(res==='win')confetti();
}
const GLOGO='<svg class="glogo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 6.9-10.3 6.9-17.7z"/><path fill="#FBBC05" d="M10.6 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.1 1.4-4.9 2.3-8.2 2.3-6.2 0-11.5-4.1-13.4-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';
// "Sign in with Google": in the browser only. Google blocks its sign-in window inside an app's WebView.
function googleBtn(){
  if(Backend.mode!=='cloud')return '';
  if(window.IN_APP)return '<p class="muted" style="font-size:13px;margin:12px 0 0">נרשמתם עם Google באתר? באפליקציה נכנסים עם שם משתמש וסיסמה. מוסיפים סיסמה באתר, למטה בעמוד: "הוספת סיסמה".</p>';
  return `<div class="orline"><span>או</span></div><button type="button" class="btn gbtn" data-act="googleLogin" ${UI.busy?'disabled':''}>${GLOGO}התחברות עם Google</button>`;
}
async function doGoogle(){
  if(UI.busy)return;UI.busy=true;UI.authErr='';render();
  try{const r=await Backend.googleStart();UI.busy=false;
    if(r.profile){enterHub();toast('ברוכים השבים, '+r.profile.name+'!');return}
    UI.modal={type:'signup',google:true,name:r.name||'',pass:'',pass2:'',team:'',grade:5,color:pick(COLORS)};render();renderModal();
  }catch(e){UI.busy=false;UI.authErr=e.code==='cancel'?'':e.message;render()}
}
function closeMatch(tab){if(M)cancelAnimationFrame(M.raf);M=null;renderMatch();UI.tab=tab;render();Backend.ping('menu')}

/* ============ AUTH ACTIONS ============ */
async function doLogin(){
  const u=$('#l-user').value,pw=$('#l-pass').value;UI.busy=true;UI.authErr='';
  try{await Backend.signIn(u,pw);enterHub()}catch(e){UI.authErr=e.message;render();const el=$('#l-user');if(el)el.value=u}
  UI.busy=false;
}
async function doSignup(){
  syncForm();const m=UI.modal;
  if(m.google){UI.busy=true;m.err='';renderModal();
    try{const team=(m.team||'').trim().slice(0,22);
      await Backend.googleFinish(m.name,(name,uid)=>newProfile(name,uid,m.grade,team||('הקבוצה של '+name),m.color));
      UI.modal=null;UI.busy=false;renderModal();enterHub();toast('ברוכים הבאים! קיבלתם 60 נקודות וכרטיס למשחק');
    }catch(e){m.err=e.message;UI.busy=false;renderModal()}
    return}
  if(m.pass!==m.pass2){m.err='שתי הסיסמאות לא זהות.';renderModal();return}
  UI.busy=true;m.err='';renderModal();
  try{
    const team=(m.team||'').trim().slice(0,22);
    await Backend.signUp(m.name,m.pass,(name,uid)=>newProfile(name,uid,m.grade,team||('הקבוצה של '+name),m.color));
    UI.modal=null;enterHub();toast('ברוכים הבאים! קיבלתם 60 נקודות וכרטיס למשחק');
    const pw=m.pass;Backend.createRecovery(pw).then(code=>{UI.modal={type:'recovery',code,why:'signup'};renderModal()}).catch(e=>{console.error(e);toast(e.message)});
  }catch(e){m.err=e.message;UI.busy=false;renderModal();return}
  UI.busy=false;
}
function enterHub(){
  const p=cur();UI.view='hub';UI.tab='learn';UI.league='ai';UI.lcode=null;UI.ldata=null;LS.lesson=null;UI.selPlayer='f1';UI.authErr='';
  UI.diff=bandOf(p.grade)===0||bandOf(p.grade)===3?1:2;
  p.leagues=p.leagues||[];p.lstats=p.lstats||{};
  render();window.scrollTo(0,0);
  Backend.startPresence();duelListen();setTimeout(refreshStats,1500);if(typeof checkPrizes==='function')setTimeout(checkPrizes,2500);if(typeof checkGifts==='function')setTimeout(checkGifts,5000);
  if(UI.pendingJoin)handlePendingJoin();
}
async function doLogout(){if(LS.duel)duelExit(true);duelUnlisten();LS.lesson=null;detachWatch();await Backend.signOut();if(typeof ntPushSync==='function')ntPushSync();UI.view='login';render()}

/* ============ EVENTS ============ */
document.addEventListener('click',e=>{
  const sw=e.target.closest('.say');if(sw&&!sw.closest('button')&&canSpeak())sayNow(sw.dataset.say);
  const el=e.target.closest('[data-act]');if(!el)return;
  const act=el.dataset.act;const p=cur();
  switch(act){
    case 'signupOpen':UI.modal={type:'signup',name:'',pass:'',pass2:'',team:'',grade:5,color:pick(COLORS)};renderModal();break;
    case 'pickRecent':{const u=$('#l-user');u.value=el.dataset.n;$('#l-pass').focus();break}
    case 'pickGrade':syncForm();UI.modal.grade=+el.dataset.g;renderModal();break;
    case 'pickColor':syncForm();UI.modal.color=el.dataset.c;renderModal();break;
    case 'closeModal':dropModal();break;
    case 'closeModalBg':if(e.target===el)dropModal();break;
    case 'googleLogin':doGoogle();break;
    case 'logout':doLogout();break;
    case 'askDeleteAccount':UI.modal={type:'deleteAccount'};renderModal();break;
    case 'confirmDeleteAccount':Backend.deleteAccount().then(()=>{UI.modal=null;UI.view='login';render();toast('החשבון נמחק')}).catch(err=>{UI.modal.err=err.message;renderModal()});break;
    case 'tab':if(LS.lesson&&LS.lesson.done)LS.lesson=null;if(LS.lesson&&!LS.lesson.done&&el.dataset.tab!=='learn'){toast('סיימו את הסבב או צאו ממנו קודם');break}UI.tab=el.dataset.tab;UI.lerr='';UI.set=null;render();if(UI.tab==='rank'&&typeof loadRank==='function')loadRank(UI.rank.period);break;
    case 'diff':UI.diff=+el.dataset.d;render();break;
    case 'start':if(el.dataset.mode==='topics'){topicHome();break}if(el.dataset.mode==='duel'){duelSetup();break}if(el.dataset.mode==='flash'){LS.lesson=null;startFlash();break}LS.flash=null;startLesson(el.dataset.mode);break;
    case 'flashFlip':LS.flash.flip=!LS.flash.flip;render();break;
    case 'flashNext':flashMove(1);break;
    case 'flashPrev':flashMove(-1);break;
    case 'flashKnow':{const F=LS.flash;F.known++;const k='v:'+F.list[F.i].en;if(srsMark(p,k,true))save(p);flashMove(1);break}
    case 'flashLearn':{const F=LS.flash;F.learn++;const k='v:'+F.list[F.i].en;srsAdd(p,k);save(p);flashMove(1);break}
    case 'flashAgain':startFlash();break;
    case 'flashQuit':LS.flash=null;render();Backend.ping('menu');break;
    case 'typeHint':LS.lesson.q.hint=true;render();setTimeout(()=>{const i=$('#typeIn');if(i)i.focus()},30);break;
    case 'btile':{const q=LS.lesson.q;const t=q.tiles[+el.dataset.i];if(t.used||q.slots.length>=q.words.length)break;q.slots.push(t.i);t.used=true;
      if(q.slots.length===q.words.length){const s=q.slots.map(i=>q.tiles[i].w).join(' ');answer(s===q.answer,s===q.answer)}else render();break}
    case 'bunslot':{const q=LS.lesson.q;const k=+el.dataset.k;const t=q.slots[k];if(t==null)break;q.tiles[t].used=false;q.slots.splice(k,1);render();break}
    case 'bclear':{const q=LS.lesson.q;q.tiles.forEach(t=>t.used=false);q.slots=[];render();break}
    case 'again':{const m=LS.lesson.mode;LS.lesson=null;startLesson(m);break}
    case 'quitLesson':LS.lesson=null;render();Backend.ping('menu');break;
    case 'speak':speak(el.dataset.t);break;
    case 'opt':{const L=LS.lesson;if(!L||L.answered)break;const i=+el.dataset.i;answer(i===L.q.answer,i);break}
    case 'tile':{const q=LS.lesson.q;const t=q.tiles[+el.dataset.i];if(t.used||q.slots.filter(s=>s!=null).length>=q.answer.length)break;
      const free=q.slots.findIndex(s=>s==null);if(free>=0)q.slots[free]=t.i;else q.slots.push(t.i);t.used=true;
      if(q.slots.filter(s=>s!=null).length===q.answer.length){const word=q.slots.map(s=>q.tiles[s].ch).join('');answer(word===q.answer,word===q.answer)}else render();break}
    case 'unslot':{const q=LS.lesson.q;const i=+el.dataset.i;const s=q.slots[i];if(s==null)break;q.tiles[s].used=false;q.slots[i]=null;render();break}
    case 'clearSpell':{const q=LS.lesson.q;q.tiles.forEach(t=>t.used=false);q.slots=[];render();break}
    case 'next':LS.lesson.i++;nextQuestion();break;
    case 'selPlayer':UI.selPlayer=el.dataset.pl;render();break;
    case 'upgrade':{const pl=P(p,UI.selPlayer);const k=el.dataset.st;const c=upCost(pl.st[k]);if(p.coins<c||pl.st[k]>=99)break;p.coins-=c;pl.st[k]=Math.min(99,pl.st[k]+3);save(p);render();toast(pl.name+': '+STAT_HE[k]+' עלתה ל-'+pl.st[k]);break}
    case 'buyAbil':{const k=el.dataset.k,a=ABIL[k];const pl=P(p,el.dataset.pl);if(p.coins<a.cost||pl.ab.includes(k))break;p.coins-=a.cost;pl.ab.push(k);if(k==='boots')pl.st.spd=Math.min(99,pl.st.spd+6);save(p);render();toast(pl.name+' קיבל: '+a.name);break}
    case 'setCaptain':{if(!p.captain)return;const pl=P(p,el.dataset.pl);if(!pl)return;p.capId=pl.id;save(p);render();toast('🎽 '+pl.name+' הוא הקפטן החדש');break}
    case 'buyTeam':{const k=el.dataset.k;if(k==='captain'&&!p.captain&&p.coins>=600){p.coins-=600;p.captain=true;toast('סרט הקפטן נרכש')}else if(k==='energy'&&p.energy<3&&p.coins>=120){p.coins-=120;p.energy++;toast('משקה אנרגיה נוסף למלאי')}save(p);render();break}
    case 'buyKit':{const k=el.dataset.k;const kt=KITS[k];if(!kt||kt.pack||p.coins<kt.cost)break;p.coins-=kt.cost;p.kits=(p.kits||['base']).concat(k);p.kit=k;save(p);render();toast(kt.name+' נרכשו');break}
    case 'wearKit':p.kit=el.dataset.k;save(p);render();break;
    case 'lseg':UI.league=el.dataset.s;UI.lerr='';render();break;
    case 'lpick':UI.lcode=el.dataset.c;UI.ldata=null;render();break;
    case 'lrefresh':UI.ldata=null;render();break;
    case 'play':{const i=+el.dataset.i,s=oppStr(p,i);startMatch({kind:'ai',i,name:OPP[i].name,c:OPP[i].c,r:{ATT:s,MID:s,DEF:s,GK:s}});break}
    case 'challenge':{const m=UI.ldata&&UI.ldata.members.find(x=>x.uid===el.dataset.u);if(!m||!m.ratings)break;startMatch({kind:'friend',code:UI.lcode,uid:m.uid,name:m.team+' ('+m.name+')',c:m.color,kit:m.kit,r:m.ratings,st:m.stad||null});break}
    case 'kick':Backend.removeMember(UI.lcode,el.dataset.u).then(()=>{UI.ldata=null;render()}).catch(err=>toast(err.message));break;
    case 'leave':{const c=el.dataset.c;Backend.leaveLeague(c).then(()=>{UI.lcode=null;UI.ldata=null;render();toast('יצאתם מהליגה')});break}
    case 'joinOpen':{const c=el.dataset.c;el.disabled=true;Backend.joinLeague(c).then(code=>{UI.lcode=code;UI.ldata=null;UI.open=null;render();toast('הצטרפתם לליגה')}).catch(err=>{toast(err.message);el.disabled=false});break}
    case 'openRefresh':UI.open=null;render();break;
    case 'togglePublic':Backend.setLeaguePublic(el.dataset.c,el.dataset.v==='1').then(()=>{UI.ldata=null;UI.open=null;render();toast(el.dataset.v==='1'?'הליגה פתוחה עכשיו לכולם':'הליגה סגורה, מצטרפים רק עם קוד')}).catch(err=>toast(err.message));break;
    case 'hoverSay':UI.hoverSay=!UI.hoverSay;try{localStorage.setItem('el-hover-say',UI.hoverSay?'1':'0')}catch(e){}render();break;
    case 'shareNative':navigator.share({title:'ליגת האנגלית',text:inviteText(el.dataset.c,el.dataset.n,false),url:inviteUrl(el.dataset.c)}).catch(()=>{});break;
    case 'copyLink':{const t=inviteText(el.dataset.c,el.dataset.n,true);(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('ההזמנה הועתקה. אפשר להדביק בווטסאפ או בקבוצת הכיתה')).catch(()=>toast(inviteUrl(el.dataset.c)));break}
    case 'copyCode':{const c=el.dataset.c;(navigator.clipboard?navigator.clipboard.writeText(c):Promise.reject()).then(()=>toast('הקוד הועתק: '+c)).catch(()=>toast('הקוד: '+c));break}
    case 'copt':{const C=M.chance;if(C.answered)break;const i=+el.dataset.i;C.answered=true;C.chosen=i;const ok=i===C.q.answer;C.boost=ok?rightHit():-wrongHit();
      p.answered++;touchDay(p);p.todayCount++;if(ok){p.correct++;addCoins(p,5);markSolved(p,C.q);if(typeof wkAdd==='function')wkAdd(p,'c')}else{srsMark(p,C.q.key,false)}save(p);renderChance();break}
    case 'toShoot':{const C=M.chance;C.phase='shoot';C.p=clamp(shotP(0)+C.boost+(C.pen?.12+(typeof coachPen==='function'?coachPen():0):0)+(C.sp==='fk'?-.02:C.sp==='corner'?-.07:0),.1,.95);renderChance();break}
    case 'shoot':{const C=M.chance;if(C.shot||C.meter)break;if(typeof shotMeter==='function'&&shotMeter(C,el.dataset.z))break;doShoot(el.dataset.z);break}
    case 'dive':{const C=M.chance;if(!C||!C.keep||C.shot)break;C.dive=el.dataset.z;const r=Math.random();C.shot=r<.3?'C':r<.65?'L':'R';
      C.goal=Math.random()<(C.dive===C.shot?C.pr:C.pw);C.miss=C.goal?null:C.dive===C.shot?'save':(Math.random()<.5?'over':'wide');C.side=Math.random()<.5?-1:1;
      if(C.miss==='save'&&typeof wkAdd==='function'){wkAdd(p,'s');save(p)}
      setLog(C.min+(C.goal?'גול של '+M.opp.name:C.miss==='save'?P(p,'gk').name+' עצר את הבעיטה!':'הבעיטה של '+M.opp.name+' החטיאה'));renderChance();fx('sfx','kick');
      setTimeout(()=>{if(!M)return;if(C.goal){fx('comm','against');fx('sfx','groan')}else{fx('comm',C.miss==='save'?'keepsave':'save',P(p,'gk').name);fx('sfx','cheer')}},450);break}
    case 'afterShot':{if(M.chance&&M.chance.keep){const C=M.chance;M.chance=null;renderChance();keepDone(C);break}
      const g=M.chance.goal;M.chance=null;renderChance();if(g&&typeof wkAdd==='function')wkAdd(p,'g');if(g){showBanner('גוווול!',false,'goal');fx('startCel',0);fx('goalFx',0);fx('sfx','cheer')}
      if(M.golden){M.golden=false;if(g){addCoins(p,50);save(p);setTimeout(()=>{fx('comm','goldgoal');toast('גול זהב! ‎+50 נקודות')},900)}}setTimeout(()=>{if(!M)return;M.shooting=false;M.tgt={x:.5,y:.5};M.poss=1;M.running=true},g?3900:400);break}
    case 'endEarly':endMatch(true);break;
    case 'closeMatch':closeMatch('league');break;
    case 'closeMatchTeam':closeMatch('team');break;
  }
});
document.addEventListener('submit',e=>{
  e.preventDefault();const id=e.target.id;
  if(id==='typeForm'){const L=LS.lesson;if(!L||L.answered)return;const norm=s=>String(s).toLowerCase().replace(/[’`]/g,"'").replace(/\s+/g,' ').trim();
    const v=$('#typeIn').value;if(!norm(v))return;L.q.typed=v.trim();answer(norm(v)===norm(L.q.answer),v);return}
  if(id==='loginForm'){if(!UI.busy)doLogin()}
  else if(id==='sform'){if(!UI.busy)doSignup()}
  else if(id==='joinForm'){const v=$('#j-code').value;UI.lerr='';Backend.joinLeague(v).then(code=>{UI.lcode=code;UI.ldata=null;render();toast('הצטרפתם לליגה '+code)}).catch(err=>{UI.lerr=err.message;render()})}
  else if(id==='createForm'){const v=$('#c-name').value;UI.lerr='';Backend.createLeague(v,$('#c-public')&&$('#c-public').checked).then(code=>{UI.open=null;UI.lcode=code;UI.ldata=null;render();toast('הליגה נפתחה. הקוד: '+code)}).catch(err=>{UI.lerr=err.message;render()})}
});
document.addEventListener('change',e=>{
  if(e.target.id==='pname'){const p=cur();const pl=P(p,e.target.dataset.pl);const v=e.target.value.trim().slice(0,14);if(v&&pl){pl.name=v;save(p);render()}}
});
document.addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT')return;
  if(M&&M.chance){const C=M.chance;if(C.phase==='q'&&!C.answered&&/^[1-4]$/.test(e.key)){const b=document.querySelector(`[data-act="copt"][data-i="${+e.key-1}"]`);if(b)b.click()}return}
  if(UI.modal&&e.key==='Escape'){dropModal();return}
  if(LS.flash&&UI.tab==='learn'&&UI.view==='hub'&&LS.flash.i<LS.flash.list.length){
    if(e.key===' '){e.preventDefault();LS.flash.flip=!LS.flash.flip;render()}
    else if(e.key==='ArrowLeft')flashMove(1);else if(e.key==='ArrowRight')flashMove(-1);return}
  const L=LS.lesson;if(!L||L.done||UI.tab!=='learn'||UI.view!=='hub')return;
  if(!L.answered&&L.q.type==='build'&&e.key==='Backspace'){if(L.q.slots.length){const t=L.q.slots.pop();L.q.tiles[t].used=false;render()}return}
  if(!L.answered&&L.q.options&&/^[1-4]$/.test(e.key)){const i=+e.key-1;if(i<L.q.options.length)answer(i===L.q.answer,i)}
  else if(!L.answered&&L.q.type==='spell'&&/^[a-z]$/i.test(e.key)){const t=L.q.tiles.find(t=>!t.used&&t.ch===e.key.toLowerCase());if(t){const b=document.querySelector(`[data-act="tile"][data-i="${L.q.tiles.indexOf(t)}"]`);if(b)b.click()}}
  else if(!L.answered&&L.q.type==='spell'&&e.key==='Backspace'){const q=L.q;for(let i=q.slots.length-1;i>=0;i--){if(q.slots[i]!=null){q.tiles[q.slots[i]].used=false;q.slots[i]=null;break}}render()}
  else if(L.answered&&e.key==='Enter'){e.preventDefault();L.i++;nextQuestion()}
});
/* hover to hear an English word */
let sayTimer=null,lastSaid='',lastSaidT=0;
function sayNow(t){if(!t)return;if(t===lastSaid&&Date.now()-lastSaidT<1200)return;lastSaid=t;lastSaidT=Date.now();speak(t)}
document.addEventListener('mouseover',e=>{const el=e.target.closest&&e.target.closest('.say');if(!el||!UI.hoverSay||!canSpeak())return;clearTimeout(sayTimer);sayTimer=setTimeout(()=>sayNow(el.dataset.say),250)});
document.addEventListener('mouseout',e=>{const el=e.target.closest&&e.target.closest('.say');if(el&&!el.contains(e.relatedTarget))clearTimeout(sayTimer)});
window.addEventListener('resize',()=>{if(M)draw()});

/* ============ ADS ============ */
function setupAds(){
  const C=window.APP_CONFIG||{};const box=$('#adFooter');if(!box||!C.adsenseClient||!C.adsenseSlot||window.IN_APP)return;
  box.innerHTML=`<div class="ad-label">פרסומת</div><ins class="adsbygoogle" style="display:block" data-ad-client="${esc(C.adsenseClient)}" data-ad-slot="${esc(C.adsenseSlot)}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;
  try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}
}

/* ============ BOOT ============ */
try{const pj=(new URLSearchParams(location.search).get('join')||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(pj.length===6)UI.pendingJoin=pj}catch(e){}
Backend.onMessage(msg=>{UI.note=msg;toast(msg)});
render();
Backend.init().then(r=>{
  if(r.error)UI.note=r.error;
  if(r.profile)enterHub();else{UI.view='login';render()}
  setupAds();refreshStats();
});
