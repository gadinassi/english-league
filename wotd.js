/* wotd.js v1: two small habit builders.
   1) "מילת היום": one word a day on the learning home (same word for the whole day, picked from the player's band), with sound.
      "ידעתי" = +5 coins once a day and a streak of word-days; "לא הכרתי" = goes into the spaced review. State: p.wd (day), p.wdS (streak), p.wdD (last day), p.wdN (known words).
   2) "הקריירה שלי": a career card at the top of the club tab: manager rank from wins, titles, cups and promotions, progress to the next rank. */
(function(){
  const day=()=>dayStr();
  const yday=()=>{const d=new Date();d.setDate(d.getDate()-1);return dayStr(d)};
  function wordOf(p){
    const list=(VOCAB[bandOf(p.grade)]||[]).filter(w=>w.en&&!w.en.includes(' ')&&w.en.length<=11);if(!list.length)return null;
    let h=0;const s=day()+'|'+(p.name||p.team||'');for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;
    return list[h%list.length]}
  function card(p){
    const w=wordOf(p);if(!w)return '';const done=p.wd===day();
    return `<div class="wdcard"><h3>🌟 מילת היום</h3>
      <div class="wdword"><b dir="ltr">${esc(w.en)}</b><button class="btn small" data-act="wd_say" aria-label="השמע">🔊</button></div>
      <p class="wdhe">${esc(w.he)}</p>
      ${done?`<p class="muted">✅ סימנתם את המילה של היום. ${p.wdS>1?`רצף של <b class="num">${p.wdS}</b> ימים!`:'נתראה מחר עם מילה חדשה.'}</p>`
        :`<div class="buyrow"><button class="btn primary small" data-act="wd_know">ידעתי ✓ (+5)</button><button class="btn small" data-act="wd_new">לא הכרתי, תחזירו לי אותה</button></div>`}</div>`}
  // ---- career ----
  const RANKS=[[0,'מאמן מתחיל','🌱'],[15,'מאמן צעיר','⚽'],[40,'מאמן מנוסה','📋'],[90,'מאמן בכיר','🎖️'],[160,'מאמן אגדי','👑']];
  function careerCard(p){
    const c=p.club||{},h=c.hist||[],sl=p.sl||{},w=h.filter(x=>x.r==='w').length,dr=h.filter(x=>x.r==='d').length;
    const score=w+Math.floor(dr/2)+5*(sl.titles||0)+8*(p.cups||0)+4*(sl.ups||0);
    let k=0;RANKS.forEach((r,i)=>{if(score>=r[0])k=i});const cur=RANKS[k],nx=RANKS[k+1];
    const pct=nx?Math.round((score-cur[0])/(nx[0]-cur[0])*100):100,div=typeof SDIV!=='undefined'?SDIV[Math.min(sl.div||0,SDIV.length-1)]:['',''];
    return `<div class="box careerbox"><h3>📖 הקריירה שלי</h3>
      <div class="carank"><span class="caico">${cur[2]}</span><div><b>${cur[1]}</b><div class="muted">${nx?`עוד ${nx[0]-score} נקודות ל${nx[1]}`:'הגעתם לדרגה הגבוהה ביותר'}</div></div></div>
      <div class="cabar"><i style="width:${pct}%"></i></div>
      <div class="castats"><span>🏆 <b class="num">${p.cups||0}</b> גביעים</span><span>👑 <b class="num">${sl.titles||0}</b> אליפויות</span><span>⬆️ <b class="num">${sl.ups||0}</b> עליות</span><span>${div[1]} ${div[0]}</span><span>✅ <b class="num">${w}</b> ניצחונות</span></div></div>`}

  const rl=window.renderLearnHome;
  if(typeof rl==='function')window.renderLearnHome=function(){
    const h=rl.apply(this,arguments),p=cur();if(!p)return h;
    try{const c=card(p);if(!c)return h;const mark='<div class="section-title"><h2>מה לומדים היום?';return h.includes(mark)?h.replace(mark,c+mark):h}catch(e){return h}};
  const rc=window.renderClub;
  if(typeof rc==='function')window.renderClub=function(){const h=rc.apply(this,arguments);try{return careerCard(cur())+h}catch(e){return h}};
  document.addEventListener('click',e=>{
    const el=e.target.closest('[data-act^="wd_"]');if(!el)return;const p=cur();if(!p)return;const w=wordOf(p);if(!w)return;
    if(el.dataset.act==='wd_say'){speak(w.en);return}
    if(p.wd===day())return;
    p.wd=day();
    if(el.dataset.act==='wd_know'){addCoins(p,5);p.wdN=(p.wdN||0)+1;toast('🌟 +5 מטבעות. מילה אחת נוספת בכיס!')}
    else{srsAdd(p,'v:'+w.en);toast('📒 המילה נוספה לחזרות שלכם')}
    p.wdS=p.wdD===yday()?(p.wdS||0)+1:1;p.wdD=day();
    save(p);render()});
})();
