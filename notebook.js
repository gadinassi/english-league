"use strict";
/* ============ MISTAKES NOTEBOOK ============
   Every wrong answer already goes into the spaced review (p.wrong). The notebook shows them as a list, counts how many
   times each one was missed (p.wn), marks the hardest ones, and lets the student practise them at once (it makes the
   chosen items due now and starts the review round). Learn tab: a button above "החזרות שלי". */
const _sm=window.srsMark;
window.srsMark=function(p,k,ok){if(!ok){p.wn=p.wn||{};p.wn[k]=(p.wn[k]||0)+1}return _sm.apply(this,arguments)};

const NB_TYPE={v:'מילה',s:'משפט',o:'הפכים',c:'מה לא שייך',g:'דקדוק',r:'קריאה'};
function nbItem(p,k){
  const s=k.split(':'),b=+s[1],it=srsItem(p,k);if(!it||!srsValid(p,k))return null;
  let en='',he='',say='';
  try{
    if(s[0]==='v'){const w=VOCAB.flat().find(x=>x.en===s[1]);if(!w)return null;en=esc(w.en);he=esc(w.he);say=w.en}
    else if(s[0]==='s'){const x=SENTENCES[b][+s[2]];if(!x)return null;en=esc(x.en);he=esc(x.he);say=x.en}
    else if(s[0]==='o'){const x=OPPOSITES[b][+s[2]];if(!x)return null;en=esc(x.a)+' ↔ '+esc(x.o);say=x.a}
    else if(s[0]==='c'){const x=CATEGORIES[b][+s[2]];if(!x)return null;en=esc(x.w.slice(0,5).join(', '));he='קבוצה: '+esc(x.he)}
    else if(s[0]==='g'){const x=GRAMMAR[b][+s[2]];if(!x)return null;const parts=x.s.split('___');en=esc(parts[0])+'<b>'+esc(x.o[x.a])+'</b>'+esc(parts.slice(1).join('___'));he=esc(x.h||'');say=x.s.replace('___',x.o[x.a])}
    else if(s[0]==='r'){const t=READING[b][+s[2]],x=t&&t.q[+s[3]];if(!x)return null;en=esc(x.q)+' → <b>'+esc(x.o[x.a])+'</b>';he='קטע: '+esc(t.t)}
    else return null;
  }catch(e){return null}
  return {k,type:NB_TYPE[s[0]]||'',en,he,say,box:it.b,due:it.due,miss:(p.wn&&p.wn[k])||1};
}
function nbItems(p){return Object.keys(p.wrong||{}).map(k=>nbItem(p,k)).filter(Boolean)}
const NB_FILTERS=[['all','הכול'],['due','לחזרה היום'],['hard','הכי קשים (3 טעויות ומעלה)']];

function renderNotebook(){
  const p=cur(),N=LS.notebook,all=nbItems(p),now=Date.now();
  const hard=all.filter(x=>x.miss>=3),due=all.filter(x=>x.due<=now);
  let list=N.f==='due'?due:N.f==='hard'?hard:all;
  list=list.slice().sort((a,b)=>b.miss-a.miss||a.due-b.due);
  const shown=list.slice(0,N.more?200:30);
  return `<div class="section-title"><h2>📒 מחברת הטעויות</h2><button class="btn small ghost" data-act="nb_exit">חזרה</button></div>
   <div class="nbstats"><div><b class="num">${all.length}</b><small>בתהליך</small></div><div><b class="num">${due.length}</b><small>לחזרה היום</small></div><div><b class="num">${hard.length}</b><small>קשים</small></div><div><b class="num">${p.mastered||0}</b><small>נלמדו</small></div></div>
   ${all.length?`<div class="actions" style="margin:10px 0"><button class="btn primary" data-act="nb_drill" data-w="hard" ${hard.length?'':'disabled'}>🔥 תרגול הקשים (${Math.min(hard.length,ROUND)})</button><button class="btn green" data-act="nb_drill" data-w="all">🔁 תרגול מהמחברת</button></div>`
     :`<div class="box" style="text-align:center"><div style="font-size:42px">🎉</div><p>אין טעויות במחברת כרגע. כל טעות שתהיה תירשם כאן, ותחזור אליכם בזמן הנכון.</p></div>`}
   ${all.length?`<div class="recent" style="margin:0 0 10px">${NB_FILTERS.map(([k,n])=>`<button class="chip" aria-pressed="${N.f===k}" data-act="nb_f" data-f="${k}">${n}</button>`).join('')}</div>
   <div class="nblist">${shown.map(x=>`<div class="nbrow ${x.miss>=3?'hard':''}"><div class="nbtype">${x.type}</div><div class="nbtxt"><div class="en" dir="ltr">${x.en}</div>${x.he?`<div class="muted nbhe">${x.he}</div>`:''}
      <small class="muted">טעיתם ‎<b class="num">${x.miss}</b>× · ${x.box?'שלב '+x.box+' מתוך 4':'ממתין לחזרה'}${x.due>now?' · חוזר '+whenText(x.due):' · לחזרה עכשיו'}</small></div>
      ${x.say&&typeof canSpeak==='function'&&canSpeak()?`<button class="tpsay" data-act="nb_say" data-t="${esc(x.say)}" aria-label="השמעה">${I.speaker}</button>`:''}</div>`).join('')||'<p class="muted">אין פריטים בסינון הזה.</p>'}</div>
   ${list.length>shown.length?`<button class="btn ghost" data-act="nb_more">עוד ${list.length-shown.length} פריטים</button>`:''}`:''}`;
}
// the learn home: a button above the review box
const _rlh=window.renderLearnHome;
window.renderLearnHome=function(){
  let html=_rlh.apply(this,arguments);
  try{const p=cur(),n=Object.keys(p.wrong||{}).length,hard=Object.keys(p.wn||{}).filter(k=>p.wrong&&p.wrong[k]&&p.wn[k]>=3).length;
    const box=`<button class="srsbanner nbbanner" data-act="nb_open"><span>📒</span><b>מחברת הטעויות</b><span class="muted">${n?n+' פריטים'+(hard?' · '+hard+' קשים':''):'אין טעויות כרגע'}</span></button>`;
    const m='<div class="box srsbox">';if(html.includes(m))html=html.replace(m,box+m)}catch(e){}
  return html};
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="nb_"]');if(!el)return;const p=cur(),a=el.dataset.act;
  if(a==='nb_open'){LS.notebook={f:'all'};render();window.scrollTo(0,0);return}
  if(a==='nb_exit'){LS.notebook=null;render();return}
  if(a==='nb_f'){LS.notebook.f=el.dataset.f;LS.notebook.more=false;render();return}
  if(a==='nb_more'){LS.notebook.more=true;render();return}
  if(a==='nb_say'){speak(el.dataset.t);return}
  if(a==='nb_drill'){
    const all=nbItems(p),now=Date.now();let pool=el.dataset.w==='hard'?all.filter(x=>x.miss>=3):all;
    pool=pool.sort((x,y)=>y.miss-x.miss).slice(0,ROUND);if(!pool.length)return;
    pool.forEach(x=>{p.wrong[x.k].due=now});save(p);LS.notebook=null;startLesson('review')}
});
