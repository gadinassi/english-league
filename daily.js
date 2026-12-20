/* daily.js v1: habit features.
   1) Streak freeze: missing exactly one day does not reset the streak if you own a freeze (p.freeze, max 2; +1 at every 7th streak day, 1 to start).
   2) Daily tasks: 3 tasks a day (chosen by date), 20-30 coins each, +50 for all three; plus one weekly task (practise on 5 days, +100).
      State (flat): p.dtDay, p.dtA correct answers today, p.dtL lessons today, p.dtM matches won today, p.dtC claimed flags like "101", p.dtW weekly claim key.
   3) "No mistakes" challenge: 10 word questions, one mistake ends it; finishing all ten = +60 coins once a day. p.nmBest, p.nmD. */
(function(){
  const dayBefore=d=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()-1);return dayStr(x)};
  // ---------- streak freeze ----------
  const td=window.touchDay;
  if(typeof td==='function')window.touchDay=function(p){
    try{
      if(p.freeze==null&&p.lastDay==null)p.freeze=1;
      const t=dayStr(),y=yesterday();
      if(p.lastDay&&p.lastDay!==t&&p.lastDay!==y&&p.lastDay===dayBefore(y)&&(p.freeze||0)>0){p.freeze--;p.lastDay=y;setTimeout(()=>toast('🧊 הקפאת הרצף הצילה את הרצף שלכם!'),600)}
    }catch(e){}
    const before=p.lastDay,r=td.apply(this,arguments);
    try{if(before!==p.lastDay&&p.streak>0&&p.streak%7===0&&(p.freeze||0)<2){p.freeze=(p.freeze||0)+1;setTimeout(()=>toast('🧊 קיבלתם הקפאת רצף חדשה!'),900)}}catch(e){}
    return r};
  // ---------- tasks ----------
  const POOL=[
    {k:'a',t:'ענו נכון על 15 שאלות',n:15,r:25,get:p=>p.dtA||0},
    {k:'l',t:'סיימו 2 שיעורים',n:2,r:25,get:p=>p.dtL||0},
    {k:'m',t:'נצחו במשחק כדורגל אחד',n:1,r:30,get:p=>p.dtM||0},
    {k:'w',t:'תרגלו את המילים שלי',n:1,r:20,get:p=>(p.mwLast||0)>=new Date().setHours(0,0,0,0)?1:0,need:p=>typeof mwActive==='function'&&mwActive(p).length>0},
    {k:'d',t:'סמנו את מילת היום',n:1,r:20,get:p=>p.wd===dayStr()?1:0}
  ];
  const weekKey=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-d.getDay());return dayStr(d)};
  function reset(p){if(p.dtDay!==dayStr()){p.dtDay=dayStr();p.dtA=0;p.dtL=0;p.dtM=0;p.dtC='000'}}
  function today(p){
    const ok=POOL.filter(x=>!x.need||x.need(p));let h=0;const s=dayStr();for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;
    const out=[];const idx=ok.map((_,i)=>i);while(out.length<3&&idx.length){const j=h%idx.length;out.push(ok[idx.splice(j,1)[0]]);h=(h>>>3)+7}
    return out}
  function card(p){
    reset(p);const ts=today(p),claimed=p.dtC||'000';
    const wk=(p.weekDays||[]).length,wdone=p.dtW===weekKey();
    const rows=ts.map((t,i)=>{const v=Math.min(t.n,t.get(p)),done=v>=t.n,got=claimed[i]==='1';
      return `<div class="dtrow${got?' got':''}"><span>${got?'✅':done?'🎁':'⬜'} ${t.t}</span><span class="muted">${v}/${t.n}</span>${done&&!got?`<button class="btn small primary" data-act="dt_claim" data-i="${i}">+${t.r}</button>`:''}</div>`}).join('');
    const all=claimed.slice(0,ts.length).split('').every(c=>c==='1')&&p.dtAll!==dayStr();
    const gotN=claimed.slice(0,ts.length).split('').filter(c=>c==='1').length,claimable=ts.some((t,i)=>t.get(p)>=t.n&&claimed[i]!=='1')||(wk>=5&&!wdone)||(claimed.slice(0,ts.length).split('').every(c=>c==='1')&&p.dtAll!==dayStr());
    return `<details class="dtcard"${claimable?' open':''}><summary>📋 משימות היום <b class="num">${gotN}/${ts.length}</b>${claimable?' 🎁':''} <small class="muted">🧊 ${p.freeze||0}</small></summary>${rows}
      <div class="dtrow${wdone?' got':''}"><span>${wdone?'✅':wk>=5?'🎁':'📅'} משימה שבועית: תרגלו ב-5 ימים</span><span class="muted">${Math.min(5,wk)}/5</span>${wk>=5&&!wdone?`<button class="btn small primary" data-act="dt_week">+100</button>`:''}</div>
      ${all?`<button class="btn primary" data-act="dt_all">🎉 בונוס כל המשימות +50</button>`:''}</details>`}
  const rl=window.renderLearnHome;
  if(typeof rl==='function')window.renderLearnHome=function(){
    const h=rl.apply(this,arguments),p=cur();if(!p||window.HOME_MERGE)return h;
    try{const mark='<div class="section-title"><h2>מה לומדים היום?';
      const c=card(p)+`<div class="xentry"><button class="btn" data-act="nm_start">🎯 אתגר ללא טעויות${p.nmBest?` (שיא ${p.nmBest})`:''}</button></div>`;
      return h.includes(mark)?h.replace(mark,c+mark):h}catch(e){return h}};
  window.dtHtml=card;
  // counters
  const an=window.answer;
  if(typeof an==='function')window.answer=function(correct){const p=cur(),L=LS.lesson,was=L&&L.answered;const r=an.apply(this,arguments);
    try{if(!was&&correct){reset(p);p.dtA=(p.dtA||0)+1;save(p)}}catch(e){}return r};
  const fl=window.finishLesson;
  if(typeof fl==='function')window.finishLesson=function(){const r=fl.apply(this,arguments);try{const p=cur();reset(p);p.dtL=(p.dtL||0)+1;save(p)}catch(e){}return r};
  const em=window.endMatch;
  if(typeof em==='function')window.endMatch=function(){const r=em.apply(this,arguments);try{if(M&&M.score&&M.score[0]>M.score[1]&&!M.dtCounted){M.dtCounted=1;const p=cur();reset(p);p.dtM=(p.dtM||0)+1;save(p)}}catch(e){}return r};

  // ---------- no-mistakes challenge ----------
  const $o=id=>document.getElementById(id);
  const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  function nmStart(){
    const p=cur();if(!p)return;
    const pool=(VOCAB[bandOf(p.grade)]||[]).filter(w=>w.en&&w.he&&w.en.length<=12&&w.he.length<=16);
    if(pool.length<14)return toast('אין מספיק מילים');
    const ws=shuf(pool).slice(0,10);let i=0;
    const show=(html)=>{const o=document.getElementById('xBox')||Object.assign(document.createElement('div'),{id:'xBox'});if(!o.isConnected)document.body.appendChild(o);o.innerHTML=`<div class="xcard"><button class="xclose btn ghost" id="xClose" type="button" aria-label="סגור">✕</button>${html}</div>`;$o('xClose').onclick=()=>o.remove();return o};
    const ask=()=>{
      if(i>=ws.length)return end(true);
      const w=ws[i],opts=shuf([w].concat(shuf(pool.filter(x=>x.he!==w.he)).slice(0,2)));
      const o=show(`<div class="muted">🎯 ללא טעויות · ${i+1}/10</div><div class="nmbar"><i style="width:${i*10}%"></i></div><h3 dir="ltr" style="text-align:center;font-size:30px">${esc(w.en)}</h3><div class="xopts">${opts.map(x=>`<button class="btn xopt" type="button" data-r="${x===w?1:0}">${esc(x.he)}</button>`).join('')}</div>`);
      speak(w.en);
      o.querySelectorAll('.xopt').forEach(bn=>bn.onclick=()=>{const r=bn.dataset.r==='1';
        o.querySelectorAll('.xopt').forEach(x=>{x.disabled=true;if(x.dataset.r==='1')x.classList.add('good')});if(!r)bn.classList.add('bad');
        setTimeout(()=>{if(r){i++;ask()}else end(false)},r?450:1100)})};
    const end=win=>{const best=Math.max(p.nmBest||0,i);p.nmBest=best;let msg='';
      if(win&&p.nmD!==dayStr()){p.nmD=dayStr();addCoins(p,60);msg=' +60 מטבעות!'}
      save(p);
      const o=show(`<h3>${win?'🏆 מושלם! 10 מתוך 10.'+msg:`נעצרתם אחרי ${i} תשובות נכונות`}</h3><p class="muted">השיא שלכם: ${best}</p><div class="buyrow"><button class="btn primary" id="nmAgain" type="button">עוד ניסיון</button><button class="btn" id="nmOk" type="button">סיום</button></div>`);
      $o('nmAgain').onclick=nmStart;$o('nmOk').onclick=()=>{o.remove();render()}};
    ask()}
  document.addEventListener('click',e=>{
    const el=e.target.closest('[data-act^="dt_"],[data-act="nm_start"]');if(!el)return;const p=cur();if(!p)return;const a=el.dataset.act;
    if(a==='nm_start')return nmStart();
    reset(p);const ts=today(p);
    if(a==='dt_claim'){const i=+el.dataset.i,t=ts[i];if(!t||(p.dtC||'000')[i]==='1'||t.get(p)<t.n)return;const c=(p.dtC||'000').split('');c[i]='1';p.dtC=c.join('');addCoins(p,t.r);save(p);toast(`🎁 +${t.r} מטבעות`);render()}
    else if(a==='dt_week'){if(p.dtW===weekKey()||(p.weekDays||[]).length<5)return;p.dtW=weekKey();addCoins(p,100);save(p);toast('🏅 משימה שבועית הושלמה! +100');render()}
    else if(a==='dt_all'){if(p.dtAll===dayStr())return;p.dtAll=dayStr();addCoins(p,50);save(p);toast('🎉 כל המשימות הושלמו! +50');render()}
  });
  window.nmStart=nmStart;
})();
