/* lessonaid.js v1: easier, clearer practice.
   - Hint (💡, 3 coins, once per question): removes one wrong option, or shows the first letter / first word. Skip (⏭, twice per round): a new question, no penalty.
   - Summary: stars, a progress bar and the words you missed with a one-tap "practise them" button (smart review).
   - Text size A- / A+ (localStorage.el_fs 0|1|2) for questions and answers. */
(function(){
  const HINT_COST=3,SKIPS=2;
  const fsSet=n=>{try{localStorage.setItem('el_fs',String(n))}catch(e){}document.body.classList.remove('fs1','fs2');if(n)document.body.classList.add('fs'+n)};
  const fsGet=()=>{try{return +localStorage.getItem('el_fs')||0}catch(e){return 0}};
  fsSet(fsGet());

  // one short sentence about why, after a wrong answer
  function why(q){
    const w=q.w,b=bandOf(cur().grade);
    if((q.type==='type'||q.type==='spell')&&w){
      const t=(q.typed||'').toLowerCase().trim(),a=w.en.toLowerCase();
      if(t&&t!==a){let i=0;while(i<t.length&&i<a.length&&t[i]===a[i])i++;
        return `האיות מתחיל נכון עד האות ${i}, ובאות ${i+1} צריך "${a[i]||'(סוף)'}". ${w.en} = ${w.he}.`}
    }
    if(['en2he','he2en','listen','missing','tf','type','spell'].includes(q.type)&&w){
      const re=new RegExp('\\b'+w.en.replace(/[^a-z]/gi,'')+'\\b','i');
      const s=((typeof SENTENCES!=='undefined'&&SENTENCES[b])||[]).find(x=>re.test(x.en));
      return s?`${w.en} = ${w.he}. למשל: "${s.en}" (${s.he})`:`${w.en} = ${w.he}. נסו לומר את המילה בקול ולחבר אותה לתמונה בראש.`}
    if(q.type==='opp'&&q.it)return `הניגוד של ${q.it.a} הוא ${q.it.o}.`;
    return null}
  const rl=window.renderLesson;
  if(typeof rl==='function')window.renderLesson=function(){
    let h=rl.apply(this,arguments);const L=LS.lesson;
    if(L&&L.q&&L.answered&&!L.results[L.results.length-1]){
      try{const t=why(L.q);if(t&&!h.includes('class="why"'))h=h.replace('<div class="feedback no"><div><b>לא נורא, ממשיכים</b>','<div class="feedback no"><div><b>לא נורא, ממשיכים</b><div class="why" dir="auto">💡 '+esc(t)+'</div>')}catch(e){}
      return h}
    if(!L||!L.q||L.answered)return h;
    try{
      const q=L.q;
      if(q.elim!=null)h=h.replace(new RegExp('(data-act="opt" data-i="'+q.elim+'") '),'$1 disabled style="opacity:.28;text-decoration:line-through" ');
      const line=q.hintTxt?`<div class="hintline">💡 ${esc(q.hintTxt)}</div>`:'';
      const left=SKIPS-(L.skips||0);
      const row=`${line}<div class="aidrow"><button class="btn small ghost" data-act="la_hint" ${q.hinted?'disabled':''}>💡 רמז <small>(${HINT_COST} 🪙)</small></button><button class="btn small ghost" data-act="la_skip" ${left<=0?'disabled':''}>⏭ דלג <small>(${Math.max(0,left)})</small></button></div>`;
      const mark='<p class="muted" style="text-align:center;font-size:13px;margin-top:10px">אפשר לענות';
      h=h.includes(mark)?h.replace(mark,row+mark):h;
    }catch(e){console.warn('aid',e)}
    return h};

  function hint(){
    const L=LS.lesson,p=cur();if(!L||!L.q||L.answered)return;const q=L.q;if(q.hinted)return;
    if(p.coins<HINT_COST)return toast('אין מספיק מטבעות לרמז');
    if(Array.isArray(q.options)&&typeof q.answer==='number'){
      const w=q.options.map((_,i)=>i).filter(i=>i!==q.answer);if(w.length<2)return toast('אין רמז לשאלה הזו');
      q.elim=w[Math.floor(Math.random()*w.length)]}
    else if(['spell','type','missing'].includes(q.type)&&q.w){const e=q.w.en;q.hintTxt=`המילה מתחילה ב-${e[0]} ויש בה ${e.length} אותיות`}
    else if(q.type==='build'&&q.s){q.hintTxt=`המשפט מתחיל ב-"${q.s.en.split(' ')[0]}"`}
    else return toast('אין רמז לשאלה הזו');
    q.hinted=1;p.coins-=HINT_COST;save(p);render()}
  function skip(){
    const L=LS.lesson;if(!L||!L.q||L.answered||(L.skips||0)>=SKIPS)return;
    L.skips=(L.skips||0)+1;nextQuestion()}

  // collect missed words for the summary
  const an=window.answer;
  if(typeof an==='function')window.answer=function(correct){const L=LS.lesson,was=L&&L.answered,q=L&&L.q;const r=an.apply(this,arguments);
    try{if(!was&&!correct&&q){const t=q.w?q.w.en:q.s?q.s.en:q.it?q.it.a:null;if(t){L.miss=L.miss||[];if(!L.miss.includes(t))L.miss.push(t)}}}catch(e){}return r};

  const rs=window.renderSummary;
  if(typeof rs==='function')window.renderSummary=function(){
    let h=rs.apply(this,arguments);const L=LS.lesson;if(!L)return h;
    try{
      const n=L.len||ROUND,ok=L.results.filter(Boolean).length,fr=ok/n,stars=fr>=.9?3:fr>=.7?2:fr>=.4?1:0;
      const top=`<div class="stars" aria-label="${stars} כוכבים מתוך 3">${[0,1,2].map(i=>`<span class="${i<stars?'on':''}">★</span>`).join('')}</div><div class="sumbar"><i style="width:${Math.round(fr*100)}%"></i></div>`;
      const miss=(L.miss||[]).slice(0,6);
      const mb=miss.length?`<div class="missbox"><b>כדאי לחזור על:</b> <span dir="ltr">${miss.map(esc).join(' · ')}</span><br><button class="btn small primary" data-act="start" data-mode="review" style="margin-top:6px">🔁 תרגלו אותן עכשיו</button></div>`:'';
      h=h.replace('<div class="bigscore',top+'<div class="bigscore').replace('<div class="reward-list">',mb+'<div class="reward-list">');
    }catch(e){}
    return h};

  document.addEventListener('click',e=>{
    const el=e.target.closest('[data-act="la_hint"],[data-act="la_skip"],[data-act="la_fs"]');if(!el)return;
    if(el.dataset.act==='la_hint')hint();else if(el.dataset.act==='la_skip')skip();
    else{fsSet((fsGet()+1)%3);render()}});
  window.laFsHtml=()=>`<button class="chip" data-act="la_fs" aria-label="גודל כתב">🔠 גודל כתב: ${['רגיל','גדול','גדול מאוד'][fsGet()]}</button>`;
})();
