"use strict";
/* ============ TOPIC LESSONS: learn a grammar topic, then practise it ============
   Loaded after app.js. Each topic has a level per band (0 = grades 4-5, 1 = 6-7, 2 = 8-9, 3 = grades 1-3, 4 = grades 10-12) with
   explanation slides written for that age, and a practice pool.
   Slide: {t:title, p:[Hebrew paragraphs, may hold <b>], r:[[col1,col2],...] rule table, x:[English examples]}
   In examples, [brackets] mark the part to notice. Question: [prompt, [right, wrong...], why]. */

/* ---------- state and screens ---------- */
// LS.topic = {view:'list'|'learn'|'quiz'|'done', band, id, s (slide), qs, i, answered, chosen, right, earned}
const tpKey=(id)=>id;
const topicById=id=>TOPICS.find(t=>t.id===id);
function exHtml(x){
  // "He play[s] football." -> highlighted part, each word speakable
  return String(x).split(/(\[[^\]]+\])/).map(part=>part.startsWith('[')?`<mark>${sayWords(part.slice(1,-1))}</mark>`:sayWords(part)).join('');
}
// Keep each English run inside a Hebrew sentence in one piece (e.g. "a, e, i, o, u")
function bidiP(html){return String(html).split(/(<[^>]+>)/).map(part=>part.startsWith('<')?part:part.replace(/[A-Za-z][A-Za-z0-9 ,\/'’.+\-]*[A-Za-z0-9.']|[A-Za-z]/g,m=>{const t=m.replace(/[ .]+$/,''),tail=m.slice(t.length);return `<bdi dir="ltr">${t}</bdi>${tail}`})).join('')}
const plainEx=x=>String(x).replace(/[\[\]]/g,'').replace(/\(.*?\)/g,'').trim();
function topicHome(){LS.lesson=null;LS.flash=null;LS.topic={view:'list',band:bandOf(cur().grade)};render();window.scrollTo(0,0)}
function renderTopicList(T){
  const p=cur(),done=p.topics||{};
  const list=TOPICS.filter(t=>t.b===T.band);
  return `<div class="section-title"><h2>שיעורים</h2><button class="btn small ghost" data-act="tp_exit">חזרה</button></div>
    <p class="muted" style="margin:0 0 10px">בוחרים נושא, קוראים הסבר קצר עם דוגמאות, ומתרגלים. כל שיעור שמסיימים מקבל ⭐ ונקודות.</p>
    <div class="recent" style="margin:0 0 12px">${BAND_ORDER.map(b=>`<button class="chip" aria-pressed="${T.band===b}" data-act="tp_band" data-b="${b}">${BAND_NAMES[b]} <span class="muted">(${['ד-ה','ו-ז','ח-ט','א-ג','י-יב'][b]})</span></button>`).join('')}</div>
    <div class="tplist">${list.map(t=>{const d=done[t.id];return `<button class="tpcard ${d?'done':''}" data-act="tp_open" data-id="${t.id}">
      <span class="tpicon">${t.icon}</span><span class="tptxt"><b dir="ltr">${esc(t.en)}</b><span>${esc(t.he)}</span></span>
      <span class="tpstat">${d?`⭐ ${d.best}/${d.of}`:`${t.slides.length} שקפים`}</span></button>`}).join('')}</div>`;
}
function renderTopicLearn(T){
  const t=topicById(T.id),sl=t.slides[T.s],last=T.s===t.slides.length-1;
  const table=sl.r?`<table class="tprule">${sl.r.map(row=>`<tr>${row.map((c,i)=>`<td ${/[A-Za-z]/.test(c)?'dir="ltr"':''}>${/[A-Za-z]/.test(c)?exHtml(c):esc(c)}</td>`).join('')}</tr>`).join('')}</table>`:'';
  const ex=sl.x?`<div class="tpex"><div class="muted" style="font-size:13px;margin-bottom:4px">דוגמאות</div>${sl.x.map(x=>{const he=(x.match(/\((.*?)\)/)||[])[1];const en=x.replace(/\s*\(.*?\)/,'');
    return `<div class="tpexrow"><button class="tpsay" data-act="tp_say" data-t="${esc(plainEx(en))}" aria-label="השמעה">${I.speaker}</button><span dir="ltr" class="en">${exHtml(en)}</span>${he?`<span class="muted tphe">${esc(he)}</span>`:''}</div>`}).join('')}</div>`:'';
  return `<div class="section-title"><h2><span dir="ltr">${esc(t.en)}</span></h2><button class="btn small ghost" data-act="tp_list">כל השיעורים</button></div>
    <div class="tpdots">${t.slides.map((_,i)=>`<span class="${i<=T.s?'on':''}"></span>`).join('')}<span class="tpdotq">✏️</span></div>
    <div class="box tpslide"><h3>${bidiP(esc(sl.t))}</h3>${(sl.p||[]).map(x=>`<p>${bidiP(x)}</p>`).join('')}${table}${ex}</div>
    <div class="actions"><button class="btn primary" data-act="${last?'tp_quiz':'tp_next'}">${last?'בואו נתרגל ✏️':'הבא ←'}</button>
      ${T.s>0?`<button class="btn ghost" data-act="tp_prev">→ הקודם</button>`:''}${!last?`<button class="btn ghost small" data-act="tp_quiz">דלגו לתרגול</button>`:''}</div>`;
}
function startTopicQuiz(T){
  const t=topicById(T.id);
  T.qs=shuffle(t.q).slice(0,8).map(([q,o,w])=>{const opts=shuffle(o.map((x,i)=>({x,ok:i===0})));return {q,opts:opts.map(z=>z.x),answer:opts.findIndex(z=>z.ok),w}});
  Object.assign(T,{view:'quiz',i:0,answered:false,chosen:null,right:0,earned:0,res:[]});render();window.scrollTo(0,0);
}
function renderTopicQuiz(T){
  const t=topicById(T.id),Q=T.qs[T.i];
  const prompt=esc(Q.q).replace('___','<span class="blank"></span>');
  const promptHtml=prompt.split(/(\([^)]*\))/).map(s=>s.startsWith('(')?`<span class="muted tphe" dir="rtl">${s}</span>`:`<span dir="ltr">${s}</span>`).join(' ');
  return `<div class="section-title"><h2>תרגול: <span dir="ltr">${esc(t.en)}</span></h2><span class="muted num">${T.i+1}/${T.qs.length}</span></div>
    <div class="progress" style="margin-bottom:10px">${T.qs.map((_,i)=>`<span class="${T.res[i]===true?'ok':T.res[i]===false?'no':i===T.i?'now':''}"></span>`).join('')}</div>
    <div class="box tpq"><div class="qsent en" style="text-align:center;margin:10px 0 16px">${promptHtml}</div>
      <div class="opts">${Q.opts.map((o,i)=>{let cls='';if(T.answered){if(i===Q.answer)cls='right';else if(i===T.chosen)cls='wrong'}
        return `<button class="opt ${cls}" data-act="tp_opt" data-i="${i}" ${T.answered?'disabled':''}><span class="k">${i+1}</span><span dir="ltr">${esc(o)}</span></button>`}).join('')}</div>
      ${T.answered?`<div class="tpwhy ${T.chosen===Q.answer?'ok':'bad'}"><b>${T.chosen===Q.answer?'נכון!':'לא בדיוק.'}</b> ${bidiP(esc(Q.w))}</div>
        <div class="actions"><button class="btn primary" data-act="tp_qnext">${T.i+1<T.qs.length?'הבא ←':'לסיכום'}</button></div>`:''}</div>`;
}
function finishTopic(T){
  const p=cur(),n=T.qs.length;p.topics=p.topics||{};const prev=p.topics[T.id];
  let bonus=T.right>=Math.ceil(n*.75)?30:0;if(bonus&&!(prev&&prev.best>=Math.ceil(n*.75)))bonus+=50; // first pass bonus
  if(bonus){addCoins(p,bonus);T.earned+=bonus}
  T.ticket=T.right>=6&&p.tickets<MAX_TICKETS;if(T.ticket)p.tickets++;
  p.topics[T.id]={best:Math.max(T.right,prev?prev.best:0),of:n,t:Date.now()};
  save(p);T.view='done';render();window.scrollTo(0,0);if(T.right===n)confetti();
}
function renderTopicDone(T){
  const t=topicById(T.id),n=T.qs.length,good=T.right>=Math.ceil(n*.75);
  return `<div class="box tpdone"><div style="font-size:48px">${T.right===n?'🏆':good?'⭐':'💪'}</div>
    <h2>${T.right===n?'מושלם!':good?'כל הכבוד!':'עוד קצת תרגול'}</h2>
    <p class="bigscore num">${T.right}/${n}</p>
    <p><b class="num">+${T.earned}</b> נקודות${T.ticket?' · 🎟️ כרטיס למשחק':''}</p>
    <p class="muted">${good?'סיימתם את השיעור על <span dir="ltr">'+esc(t.en)+'</span>.':'כדאי לקרוא שוב את ההסבר ולנסות עוד פעם. צריך '+Math.ceil(n*.75)+' נכונות כדי לקבל ⭐.'}</p>
    <div class="actions" style="justify-content:center"><button class="btn primary" data-act="tp_quiz">תרגול נוסף</button><button class="btn" data-act="tp_open" data-force="1" data-id="${t.id}">לקרוא שוב</button><button class="btn ghost" data-act="tp_list">כל השיעורים</button></div></div>`;
}
function renderTopic(){
  const T=LS.topic;
  if(T.view==='learn')return renderTopicLearn(T);
  if(T.view==='quiz')return renderTopicQuiz(T);
  if(T.view==='done')return renderTopicDone(T);
  return renderTopicList(T);
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="tp_"]');if(!el)return;const T=LS.topic;
  const go=()=>{render();window.scrollTo(0,0)};
  switch(el.dataset.act){
    case 'tp_home':topicHome();break;
    case 'tp_exit':LS.topic=null;go();break;
    case 'tp_list':LS.topic={view:'list',band:T?T.band:bandOf(cur().grade)};go();break;
    case 'tp_band':T.band=+el.dataset.b;render();break;
    case 'tp_open':{const t=topicById(el.dataset.id);if(!t)break;LS.topic={view:'learn',band:t.b,id:t.id,s:0};Backend.ping('learn');go();break}
    case 'tp_next':T.s++;go();break;
    case 'tp_prev':T.s=Math.max(0,T.s-1);go();break;
    case 'tp_quiz':startTopicQuiz(T);break;
    case 'tp_say':speak(el.dataset.t);break;
    case 'tp_opt':{if(T.answered)break;const p=cur(),Q=T.qs[T.i],i=+el.dataset.i,ok=i===Q.answer;T.answered=true;T.chosen=i;T.res[T.i]=ok;
      p.answered++;touchDay(p);p.todayCount++;if(ok){T.right++;p.correct++;addCoins(p,10);T.earned+=10}save(p);render();
      if(ok&&canSpeak())speak(Q.q.replace(/\s*\(.*?\)/g,'').replace('___',Q.opts[Q.answer]));break}
    case 'tp_qnext':if(T.i+1<T.qs.length){T.i++;T.answered=false;T.chosen=null;go()}else finishTopic(T);break;
  }
});
