"use strict";
/* ============ SPEAKING PRACTICE: say a word or a sentence in English, the microphone checks it ============
   Browser: Web Speech API (SpeechRecognition, Chrome / Edge). Android app 1.4+: AndroidApp.listen(lang), which answers
   through window.__elHeard(results, error). The answer is compared letter by letter, so a near miss still counts. */
const SPK_N=8,SPK_PTS=[8,4];
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const canHear=()=>!!(window.AndroidApp&&typeof AndroidApp.listen==='function')||!!SR;
const normEn=s=>String(s||'').toLowerCase().replace(/[’']/g,"'").replace(/[^a-z' ]+/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let prev=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){const cur=[i];for(let j=1;j<=n;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=cur}return prev[n]}
const simil=(a,b)=>{a=normEn(a);b=normEn(b);if(!a||!b)return 0;return 1-lev(a,b)/Math.max(a.length,b.length)};
// best match among the recogniser's alternatives
function bestHeard(target,alts){let best={t:'',s:0};(alts||[]).forEach(t=>{const s=simil(target,t);if(s>best.s)best={t,s}});return best}

function speakItems(p){
  const b=bandOf(p.grade),out=[],used=new Set();
  const words=(VOCAB[b]||[]).filter(w=>/^[a-z' -]+$/i.test(w.en)),sents=(SENTENCES[b]||[]).filter(s=>s.en.split(' ').length<=7);
  for(let i=0;i<SPK_N;i++){
    const useS=sents.length&&(i%3===2);let it,tries=0;
    do{const x=useS?pick(sents):pick(words);it={en:x.en,he:x.he||'',kind:useS?'s':'w'};tries++}while(used.has(it.en)&&tries<12);
    used.add(it.en);out.push(it)}
  return out;
}
function startSpeak(){
  if(typeof noSound==='function'&&noSound()){toast('מצב ללא קול פעיל. אפשר לכבות אותו בעמוד הלימוד.');return}
  if(!canHear()){toast('זיהוי דיבור לא זמין כאן. נסו בדפדפן Chrome במחשב, או באפליקציה לאנדרואיד (גרסה 1.4 ומעלה).');return}
  UI.modal={type:'speak',items:speakItems(cur()),i:0,tries:0,state:'ready',heard:'',score:0,ok:0,pts:0,res:[]};renderModal();
  setTimeout(()=>speak(UI.modal.items[0].en),400);
}
(window.MODALS=window.MODALS||{}).speak=m=>{
  if(m.done){const great=m.ok>=SPK_N-1;
    return `<div class="modal-bg"><div class="modal spkmodal"><h2>${great?'🏆 מדברים אנגלית!':'🎤 סיימתם את סבב הדיבור'}</h2>
      <div class="spkres">${m.res.map(r=>`<div class="${r.ok?'ok':'no'}"><span dir="ltr">${esc(r.en)}</span><b>${r.ok?'✓':'✗'}</b></div>`).join('')}</div>
      <p style="font-size:18px"><b class="num">${m.ok}/${SPK_N}</b> נאמרו נכון · <b class="num">‎+${m.pts}</b> נקודות</p>
      <div class="actions"><button class="btn primary" data-act="spk_again">סבב נוסף</button><button class="btn ghost" data-act="closeModal">סיום</button></div></div></div>`}
  const it=m.items[m.i],st=m.state;
  const msg=st==='listen'?'<span class="spklive">🔴 מקשיבים... דברו עכשיו</span>'
    :st==='ok'?`<span class="spkok">✓ מצוין! שמעתי: "<span dir="ltr">${esc(m.heard)}</span>"</span>`
    :st==='close'?`<span class="spkclose">כמעט! שמעתי: "<span dir="ltr">${esc(m.heard)}</span>". נסו שוב</span>`
    :st==='no'?`<span class="spkno">${m.heard?`שמעתי: "<span dir="ltr">${esc(m.heard)}</span>". `:''}${m.tries>=2?'לא נורא, ממשיכים':'נסו שוב'}</span>`
    :st==='err'?`<span class="spkno">${esc(m.err||'לא שמעתי כלום. נסו שוב, קרוב יותר למיקרופון')}</span>`:'<span class="muted">לוחצים על המיקרופון ואומרים את זה באנגלית</span>';
  const next=st==='ok'||(st==='no'&&m.tries>=2)||(st==='close'&&m.tries>=2);
  return `<div class="modal-bg"><div class="modal spkmodal"><div class="talkhead"><h2>🎤 דיבור באנגלית</h2><span class="muted num">${m.i+1}/${SPK_N}</span></div>
    <div class="spkbar"><i style="width:${m.i/SPK_N*100}%"></i></div>
    <div class="spkword ${it.kind}" dir="ltr">${esc(it.en)}</div>${it.he?`<div class="spkhe">${esc(it.he)}</div>`:''}
    <div class="spkbtns"><button class="btn ghost" data-act="spk_hear">🔊 להקשיב</button>
      <button class="spkmic ${st==='listen'?'on':''}" data-act="spk_mic" ${st==='listen'||next?'disabled':''} aria-label="להקליט">🎤</button></div>
    <div class="spkmsg" aria-live="polite">${msg}</div>
    <div class="actions">${next?`<button class="btn primary" data-act="spk_next">${m.i+1<SPK_N?'הבא':'לתוצאות'}</button>`:`<button class="linkbtn" data-act="spk_skip">דילוג</button>`}<button class="btn ghost" data-act="closeModal">יציאה</button></div></div></div>`;
};
function spkResult(alts,err){
  const m=UI.modal;if(!m||m.type!=='speak'||m.state!=='listen')return;
  if(err||!alts||!alts.length){m.state='err';m.err=err===9?'צריך לאשר גישה למיקרופון כדי לתרגל דיבור.':'';renderModal();return}
  const it=m.items[m.i],b=bestHeard(it.en,alts);m.heard=b.t;m.tries++;
  const p=cur();
  if(b.s>=.8){m.state='ok';m.ok++;const g=SPK_PTS[Math.min(1,m.tries-1)];m.pts+=g;addCoins(p,g);p.correct++;p.spoken=(p.spoken||0)+1;if(typeof wkAdd==='function')wkAdd(p,'c');save(p);m.res.push({en:it.en,ok:true});fx('sfx','beep')}
  else{m.state=b.s>=.55?'close':'no';if(m.tries>=2)m.res.push({en:it.en,ok:false})}
  renderModal();
}
window.__elHeard=(alts,err)=>spkResult(alts,err);
let spkRec=null;
function spkListen(){
  const m=UI.modal;if(!m||m.type!=='speak')return;
  try{speechSynthesis.cancel()}catch(e){}
  m.state='listen';m.heard='';renderModal();
  if(window.AndroidApp&&typeof AndroidApp.listen==='function'){try{AndroidApp.listen('en-US')}catch(e){spkResult(null,1)}return}
  try{
    spkRec=new SR();spkRec.lang='en-US';spkRec.maxAlternatives=5;spkRec.interimResults=false;
    let got=false;
    spkRec.onresult=e=>{got=true;const r=e.results[0];const alts=[];for(let i=0;i<r.length;i++)alts.push(r[i].transcript);spkResult(alts)};
    spkRec.onerror=e=>{got=true;spkResult(null,e.error==='not-allowed'||e.error==='service-not-allowed'?9:1)};
    spkRec.onend=()=>{if(!got)spkResult(null,1)};
    spkRec.start();
  }catch(e){spkResult(null,1)}
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="spk_"]');if(!el)return;const m=UI.modal;if(!m||m.type!=='speak')return;
  switch(el.dataset.act){
    case 'spk_hear':speak(m.items[m.i].en);break;
    case 'spk_mic':spkListen();break;
    case 'spk_skip':m.res.push({en:m.items[m.i].en,ok:false});m.tries=2;m.state='no';m.heard='';renderModal();break;
    case 'spk_next':
      if(m.state==='close'&&!m.res.find(r=>r.en===m.items[m.i].en))m.res.push({en:m.items[m.i].en,ok:false});
      if(m.i+1>=SPK_N){m.done=true;const p=cur();p.speakRounds=(p.speakRounds||0)+1;m.res.forEach(r=>{if(!r.ok&&typeof srsAdd==='function'&&VOCAB.some(b=>b.some(w=>w.en===r.en)))srsAdd(p,'v:'+r.en)});if(m.ok>=6&&p.tickets<MAX_TICKETS){p.tickets++;toast('🎟️ קיבלתם כרטיס למשחק!')}save(p);renderModal();render();if(m.ok>=SPK_N-1&&typeof confetti==='function')confetti();break}
      m.i++;m.tries=0;m.state='ready';m.heard='';renderModal();setTimeout(()=>speak(m.items[m.i].en),300);break;
    case 'spk_again':startSpeak();break;
  }
});
