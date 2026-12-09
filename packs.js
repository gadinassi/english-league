"use strict";
/* ============ TOPIC WORD PACKS: 12 words on one subject, learn them, pass the quiz, win the pack's kit ============
   Each pack: look at the words (hear them, flip for Hebrew), then a 10-question quiz built from the pack.
   8 right or more completes the pack: points, a badge, and a kit in the pack's colours (worn from the shop).
   Hook: startLesson('packs') -> startPacks(). Progress: p.packs = {id: best score}. Pack kits live in KITS as 'pk_<id>'. */
const PACK_N=10,PACK_PASS=8,PACK_PRIZE=100,PACK_Q=5;
const PACKS=[
 {id:'school',ico:'🏫',he:'בית הספר',g:['#2c5bd6','#ffd34d'],w:'pencil|עיפרון,ruler|סרגל,eraser|מחק,notebook|מחברת,teacher|מורה,classroom|כיתה,homework|שיעורי בית,desk|שולחן כתיבה,board|לוח,lesson|שיעור,bag|תיק,break|הפסקה'},
 {id:'family',ico:'👪',he:'משפחה',g:['#ff6f91','#ffd6e0'],w:'grandmother|סבתא,grandfather|סבא,uncle|דוד,aunt|דודה,cousin|בן דוד,baby|תינוק,parents|הורים,son|בן,daughter|בת,husband|בעל,wife|אישה,twins|תאומים'},
 {id:'food',ico:'🍕',he:'אוכל',g:['#ff7b2e','#ffd166'],w:'bread|לחם,cheese|גבינה,egg|ביצה,rice|אורז,chicken|עוף,soup|מרק,salad|סלט,juice|מיץ,banana|בננה,tomato|עגבנייה,sandwich|כריך,cake|עוגה'},
 {id:'travel',ico:'✈️',he:'טיולים',g:['#00a6d6','#d9f4ff'],w:'airport|שדה תעופה,ticket|כרטיס,passport|דרכון,suitcase|מזוודה,hotel|מלון,map|מפה,train|רכבת,beach|חוף,trip|טיול,flight|טיסה,tourist|תייר,museum|מוזיאון'},
 {id:'sport',ico:'⚽',he:'ספורט',g:['#1c9a52','#e9ffe9'],w:'goal|שער,referee|שופט,coach|מאמן,team|קבוצה,player|שחקן,score|תוצאה,whistle|משרוקית,match|משחק,fans|אוהדים,kick|בעיטה,win|לנצח,lose|להפסיד'},
 {id:'animals',ico:'🦁',he:'בעלי חיים',g:['#d99a1e','#5a3a1e'],w:'elephant|פיל,monkey|קוף,lion|אריה,horse|סוס,rabbit|ארנב,snake|נחש,bird|ציפור,fish|דג,cow|פרה,sheep|כבשה,tiger|נמר,bear|דוב'},
 {id:'body',ico:'🧍',he:'הגוף',g:['#e85d5d','#ffc2b8'],w:'head|ראש,hand|יד,foot|כף רגל,eye|עין,ear|אוזן,nose|אף,mouth|פה,leg|רגל,arm|זרוע,finger|אצבע,knee|ברך,shoulder|כתף'},
 {id:'weather',ico:'🌦️',he:'מזג אוויר',g:['#5b8def','#cfe9ff'],w:'rain|גשם,snow|שלג,wind|רוח,cloud|ענן,storm|סערה,hot|חם,cold|קר,sunny|שמשי,warm|חמים,umbrella|מטרייה,rainbow|קשת בענן,thunder|רעם'},
 {id:'home',ico:'🏠',he:'הבית',g:['#8a5a2b','#ecd2a8'],w:'kitchen|מטבח,bedroom|חדר שינה,bathroom|חדר אמבטיה,door|דלת,window|חלון,bed|מיטה,chair|כיסא,table|שולחן,sofa|ספה,floor|רצפה,garden|גינה,stairs|מדרגות'},
 {id:'clothes',ico:'👕',he:'בגדים',g:['#7b3fc4','#ff8fd1'],w:'shirt|חולצה,pants|מכנסיים,dress|שמלה,shoes|נעליים,socks|גרביים,hat|כובע,coat|מעיל,skirt|חצאית,jacket|ז׳קט,scarf|צעיף,gloves|כפפות,boots|מגפיים'}];
PACKS.forEach(pk=>{pk.words=pk.w.split(',').map(x=>{const [en,he]=x.split('|');return {en,he}})});
const packById=id=>PACKS.find(x=>x.id===id);
const packDone=(p,id)=>((p.packs||{})[id]||0)>=PACK_PASS;
const inVocab=en=>typeof VOCAB!=='undefined'&&VOCAB.some(b=>b.some(w=>w.en===en));

/* ---------- the kits ---------- */
PACKS.forEach(pk=>{KITS['pk_'+pk.id]={name:'מדי '+pk.he,cost:0,pack:pk.id,sw:`linear-gradient(135deg,${pk.g[0]},${pk.g[1]})`}});
if(typeof jerseyFill==='function'){const _jf=jerseyFill;jerseyFill=function(g,kit,col,x,y,wd,ht){
  const pk=String(kit||'').startsWith('pk_')&&packById(kit.slice(3));
  if(pk){const gr=g.createLinearGradient(x,y,x+wd,y+ht);gr.addColorStop(0,pk.g[0]);gr.addColorStop(.5,pk.g[0]);gr.addColorStop(.5,pk.g[1]);gr.addColorStop(1,pk.g[1]);return gr}
  return _jf(g,kit,col,x,y,wd,ht)}}
if(typeof kitFill==='function'){const _kf=kitFill;kitFill=function(p,id){const k=p.kit||'';return k.startsWith('pk_')&&packById(k.slice(3))?`url(#kpk_${k.slice(3)})`:_kf(p,id)}}
if(typeof pitchSVG==='function'){const _ps=pitchSVG;pitchSVG=function(p,inter){let s=_ps(p,inter);const k=p.kit||'';const pk=k.startsWith('pk_')&&packById(k.slice(3));
  if(pk)s=s.replace('<defs>',`<defs><linearGradient id="kpk_${pk.id}" x1="0" y1="0" x2="1" y2="1"><stop offset=".5" stop-color="${pk.g[0]}"/><stop offset=".5" stop-color="${pk.g[1]}"/></linearGradient>`);return s}}

/* ---------- flow ---------- */
function startPacks(){UI.modal={type:'packs',view:'list'};renderModal()}
function packQuiz(pk){
  const types=['en2he','he2en','en2he','he2en'];if(canSpeak())types.push('listen','listen');
  return shuffle(pk.words).slice(0,PACK_N).map(w=>{const t=pick(types),toEn=t!=='en2he';
    const others=shuffle(pk.words.filter(x=>x.en!==w.en)).slice(0,3);
    const opts=shuffle([w].concat(others));
    return {w,t,opts:opts.map(o=>toEn?o.en:o.he),a:opts.indexOf(w),en:toEn}});
}
(window.MODALS=window.MODALS||{}).packs=m=>{
  const p=cur();
  if(m.view==='list'){
    const n=PACKS.filter(pk=>packDone(p,pk.id)).length;
    return `<div class="modal-bg"><div class="modal pkmodal"><h2>🎒 חבילות מילים לפי נושא</h2>
      <p class="muted" style="margin:0 0 10px;font-size:14px">בכל חבילה 12 מילים על נושא אחד. לומדים, עוברים מבחן של ${PACK_N} שאלות (${PACK_PASS} נכונות ומעלה) ומקבלים <b>מדים בצבעי החבילה</b>, תג ו־${PACK_PRIZE} נקודות. השלמתם <b class="num">${n}/${PACKS.length}</b>.</p>
      <div class="pklist">${PACKS.map(pk=>{const best=(p.packs||{})[pk.id],done=packDone(p,pk.id);
        return `<button class="pkcard ${done?'done':''}" data-act="pk_open" data-id="${pk.id}" style="--g1:${pk.g[0]};--g2:${pk.g[1]}">
          <span class="pkico">${pk.ico}</span><b>${esc(pk.he)}</b><span class="pkshirt"></span>
          <small>${done?'✓ הושלמה · '+best+'/'+PACK_N:best!=null?'שיא '+best+'/'+PACK_N:'12 מילים'}</small></button>`}).join('')}</div>
      <div class="actions"><button class="btn ghost" data-act="closeModal">סגירה</button></div></div></div>`;
  }
  const pk=packById(m.id);
  if(m.view==='learn'){
    return `<div class="modal-bg"><div class="modal pkmodal"><h2>${pk.ico} ${esc(pk.he)}</h2>
      <p class="muted" style="margin:0 0 8px;font-size:14px">נוגעים בכרטיס כדי לשמוע את המילה ולראות את התרגום.</p>
      <div class="pkwords">${pk.words.map((w,i)=>`<button class="pkword ${m.flip[i]?'flip':''}" data-act="pk_flip" data-i="${i}"><b dir="ltr" class="en">${esc(w.en)}</b>${m.flip[i]?`<span>${esc(w.he)}</span>`:''}</button>`).join('')}</div>
      <div class="actions"><button class="btn primary" data-act="pk_quiz">למבחן ✏️</button><button class="btn ghost" data-act="pk_list">כל החבילות</button></div></div></div>`;
  }
  if(m.view==='quiz'){
    const Q=m.qs[m.i],ans=m.chosen!=null;
    const prompt=Q.t==='listen'?`<button class="speak big" data-act="pk_hear" aria-label="השמעה">${I.speaker}</button><div class="muted">שומעים ובוחרים את המילה</div>`
      :Q.t==='en2he'?`<span class="qword en">${say(Q.w.en)}</span>`:`<span class="qword">${esc(Q.w.he)}</span>`;
    return `<div class="modal-bg"><div class="modal pkmodal"><div class="sthead"><small class="muted">${pk.ico} ${esc(pk.he)} · שאלה ${m.i+1}/${PACK_N} · <span class="num">${m.right}</span> נכונות</small></div>
      <div class="qprompt" style="text-align:center;margin:10px 0 14px">${prompt}</div>
      <div class="opts">${Q.opts.map((o,k)=>{let c='';if(ans){if(k===Q.a)c='right';else if(k===m.chosen)c='wrong'}
        return `<button class="opt ${c}" data-act="pk_opt" data-k="${k}" ${ans?'disabled':''}><span class="k">${k+1}</span><span ${Q.en?'dir="ltr" class="en"':''}>${esc(o)}</span></button>`}).join('')}</div>
      ${ans?`<div class="actions"><button class="btn primary" data-act="pk_next">${m.i+1<PACK_N?'הבא ←':'לתוצאה'}</button></div>`:''}</div></div>`;
  }
  const pass=m.right>=PACK_PASS;
  return `<div class="modal-bg"><div class="modal pkmodal" style="text-align:center"><h2>${pass?'🎉 החבילה הושלמה!':'כמעט!'}</h2>
    <p style="font-size:18px"><b class="num">${m.right}/${PACK_N}</b> נכונות · <b class="num">‎+${m.pts}</b> נקודות</p>
    ${m.first?`<div class="pkprize" style="--g1:${pk.g[0]};--g2:${pk.g[1]}"><span class="pkshirt big"></span><div><b>קיבלתם את מדי ${esc(pk.he)}!</b><br><span class="muted">אפשר ללבוש אותם בחנות, בקטגוריית מדים.</span></div></div>`:''}
    ${pass?'':`<p class="muted">צריך ${PACK_PASS} תשובות נכונות כדי לקבל את המדים. חזרו על המילים ונסו שוב.</p>`}
    <div class="actions">${pass?'':`<button class="btn primary" data-act="pk_open" data-id="${pk.id}">לחזור על המילים</button>`}${m.first?`<button class="btn green" data-act="pk_wear">ללבוש עכשיו</button>`:''}<button class="btn ghost" data-act="pk_list">כל החבילות</button></div></div></div>`;
};
function packFinish(m){
  const p=cur(),pk=packById(m.id);p.packs=p.packs||{};
  const was=packDone(p,pk.id);p.packs[pk.id]=Math.max(p.packs[pk.id]||0,m.right);
  m.first=!was&&packDone(p,pk.id);
  if(m.first){addCoins(p,PACK_PRIZE);m.pts+=PACK_PRIZE;const k='pk_'+pk.id;p.kits=(p.kits||['base']);if(!p.kits.includes(k))p.kits=p.kits.concat(k)}
  save(p);m.view='done';renderModal();render();if(m.first)confetti();
}
PACKS.forEach(pk=>{if(typeof BADGES!=='undefined')BADGES.push({id:'pk_'+pk.id,name:pk.ico+' '+pk.he,ok:p=>packDone(p,pk.id)})});

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="pk_"]');if(!el)return;const m=UI.modal;if(!m||m.type!=='packs')return;const p=cur();
  switch(el.dataset.act){
    case 'pk_list':UI.modal={type:'packs',view:'list'};renderModal();break;
    case 'pk_open':UI.modal={type:'packs',view:'learn',id:el.dataset.id,flip:{}};renderModal();break;
    case 'pk_flip':{const i=+el.dataset.i;m.flip[i]=!m.flip[i];renderModal();speak(packById(m.id).words[i].en);break}
    case 'pk_quiz':Object.assign(m,{view:'quiz',qs:packQuiz(packById(m.id)),i:0,chosen:null,right:0,pts:0});renderModal();if(m.qs[0].t==='listen')setTimeout(()=>speak(m.qs[0].w.en),300);break;
    case 'pk_hear':speak(m.qs[m.i].w.en);break;
    case 'pk_opt':{if(m.chosen!=null)break;const Q=m.qs[m.i];m.chosen=+el.dataset.k;const ok=m.chosen===Q.a;
      touchDay(p);p.answered++;p.todayCount++;
      if(ok){m.right++;m.pts+=PACK_Q;addCoins(p,PACK_Q);p.correct++;if(typeof wkAdd==='function')wkAdd(p,'c')}
      if(inVocab(Q.w.en))srsMark(p,'v:'+Q.w.en,ok);
      save(p);fx('sfx',ok?'beep':'groan');renderModal();if(ok)speak(Q.w.en);break}
    case 'pk_next':if(m.i+1<PACK_N){m.i++;m.chosen=null;renderModal();if(m.qs[m.i].t==='listen')setTimeout(()=>speak(m.qs[m.i].w.en),300)}else packFinish(m);break;
    case 'pk_wear':p.kit='pk_'+m.id;save(p);toast('לובשים את מדי '+packById(m.id).he);UI.modal=null;renderModal();render();break;
  }
});
