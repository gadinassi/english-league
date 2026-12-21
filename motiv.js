/* motiv.js v1: motivation layer.
   1) Badges (🏅 הישגים): earned automatically from streak, correct answers, wins, cups, titles, stories, word of the day, cards... one toast per new badge. p.bdg = "id,id".
   2) Player cards (🃏 אלבום): a card drops after a good lesson (8+ right), a won match, or all daily tasks; 24 cards, 4 rarities;
      a duplicate gives coins. Max 3 drops a day. p.cards = "id,id,id". Pack-opening pop-up.
   3) Seasonal quest: one per season (winter / spring / summer / autumn): 120 right answers -> 150 coins + a rare card + a season badge. p.evK, p.evN, p.evD.
   Counters: p.mvC (right answers), p.mvW (matches won). */
(function(){
  const CARDS=[
    ['c01','סמי הזריז','🏃','c'],['c02','נועה השוערת','🧤','c'],['c03','דני הקפטן','🧢','c'],['c04','מאיה החלוצה','⚽','c'],['c05','אורי המגן','🛡️','c'],['c06','ליאו המהיר','💨','c'],
    ['c07','תמר הקשרית','🎯','c'],['c08','יובל הינשוף','🦉','c'],['c09','רוני הבועט','🦵','c'],['c10','שירה החוטפת','🦊','c'],['c11','גל הרץ','🏅','c'],['c12','עדי הראש','🧠','c'],
    ['r01','ברק הרעם','⚡','r'],['r02','קשת הכובשת','🌈','r'],['r03','סער הסופה','🌪️','r'],['r04','אריאל האריה','🦁','r'],['r05','כוכב הצפון','⭐','r'],['r06','נמר הלילה','🐆','r'],
    ['e01','דרקון הזהב','🐲','e'],['e02','פניקס האש','🔥','e'],['e03','קוסם הכדור','🪄','e'],['e04','צבי הברזל','🤖','e'],
    ['l01','אגדת הגביע','🏆','l'],['l02','מלך המגרש','👑','l']];
  const RAR={c:['רגיל','#8fa39a'],r:['נדיר','#3b82f6'],e:['אפי','#a855f7'],l:['אגדי','#f0a823']};
  const SEAS=()=>{const m=new Date().getMonth()+1,y=new Date().getFullYear();
    if(m===12||m<=2)return{k:'w'+(m===12?y:y-1),n:'❄️ אתגר החורף',b:'❄️'};
    if(m<=5)return{k:'s'+y,n:'🌸 גביע האביב',b:'🌸'};
    if(m<=8)return{k:'u'+y,n:'☀️ קייטנת הקיץ',b:'☀️'};
    return{k:'a'+y,n:'🍂 סתיו של אלופים',b:'🍂'}};
  const EV_GOAL=120;
  const list=s=>(s||'').split(',').filter(Boolean);
  const day=()=>dayStr();
  const BADGES=[
    ['streak7','🔥','7 ימים ברצף',p=>(p.streak||0)>=7],['streak30','🔥','30 ימים ברצף',p=>(p.streak||0)>=30],
    ['ans100','📚','100 תשובות נכונות',p=>(p.mvC||0)>=100],['ans500','🎓','500 תשובות נכונות',p=>(p.mvC||0)>=500],
    ['win1','⚽','ניצחון ראשון',p=>(p.mvW||0)>=1],['win10','🥅','10 ניצחונות',p=>(p.mvW||0)>=10],
    ['cup','🏆','זכייה בגביע',p=>(p.cups||0)>=1],['title','👑','אליפות',p=>((p.sl||{}).titles||0)>=1],
    ['nm10','🎯','10 מתוך 10 ללא טעויות',p=>(p.nmBest||0)>=10],['story5','📖','5 סיפורים',p=>(p.stDone||[]).length>=5],
    ['wd7','🌟','7 מילות היום',p=>(p.wdN||0)>=7],['cards10','🃏','אספן: 10 קלפים שונים',p=>new Set(list(p.cards)).size>=10],
    ['ev','🎉','משימה עונתית',p=>list(p.bdg).some(x=>x.startsWith('ev_'))]];
  // ---------- state helpers ----------
  function evState(p){const S=SEAS();if(p.evK!==S.k){p.evK=S.k;p.evN=0;p.evD=0}return S}
  function checkBadges(p){
    const have=new Set(list(p.bdg));let add=[];
    BADGES.forEach(b=>{if(!have.has(b[0])&&b[3](p)){have.add(b[0]);add.push(b)}});
    if(add.length){p.bdg=[...have].join(',');save(p);add.forEach((b,i)=>setTimeout(()=>toast(`🏅 הישג חדש: ${b[1]} ${b[2]}`),i*1800))}}
  // ---------- cards ----------
  function roll(minR){
    const r=Math.random()*100;let t=r<2?'l':r<10?'e':r<35?'r':'c';
    if(minR==='r'&&t==='c')t='r';
    const pool=CARDS.filter(c=>c[3]===t);return pool[Math.floor(Math.random()*pool.length)]}
  function drop(p,why,minR){
    if(p.cdDay!==day()){p.cdDay=day();p.cdN=0}
    if(!minR&&p.cdN>=3)return;
    p.cdN=(p.cdN||0)+1;const c=roll(minR),own=list(p.cards),dup=own.includes(c[0]);
    p.cards=own.concat(c[0]).join(',');if(dup)addCoins(p,10);save(p);
    setTimeout(()=>reveal(c,dup,why),700)}
  function reveal(c,dup,why){
    const o=document.createElement('div');o.id='cdBox';
    const [rn,rc]=RAR[c[3]];
    o.innerHTML=`<div class="cdwrap"><div class="cdwhy">${esc(why)}</div><div class="cdcard" style="--rc:${rc}"><div class="cdface">${c[2]}</div><b>${esc(c[1])}</b><span class="cdr">${rn}</span></div>
      <div class="cdnote">${dup?'כבר יש לכם! +10 מטבעות':'קלף חדש באלבום!'}</div><button class="btn primary" type="button">יופי</button></div>`;
    document.body.appendChild(o);o.querySelector('button').onclick=()=>{o.remove();render()};setTimeout(()=>o.classList.add('on'),30)}
  // ---------- UI ----------
  function albumHtml(p){
    const own=list(p.cards),have=new Set(own),got=BADGES.filter(b=>list(p.bdg).includes(b[0])||b[3](p));
    const cards=CARDS.map(c=>have.has(c[0])?`<div class="cdmini own" style="--rc:${RAR[c[3]][1]}" title="${esc(c[1])}"><span>${c[2]}</span><small>${esc(c[1])}${own.filter(x=>x===c[0]).length>1?' ×'+own.filter(x=>x===c[0]).length:''}</small></div>`:`<div class="cdmini"><span>?</span><small>—</small></div>`).join('');
    const bad=BADGES.map(b=>{const on=list(p.bdg).includes(b[0]);return `<div class="bdg ${on?'on':''}" title="${esc(b[2])}"><span>${on?b[1]:'🔒'}</span><small>${esc(b[2])}</small></div>`}).join('');
    return `<details class="box motivbox"><summary>🃏 אלבום קלפים <b class="num">${have.size}/${CARDS.length}</b> · 🏅 הישגים <b class="num">${list(p.bdg).length}/${BADGES.length}</b></summary>
      <div class="cdgrid">${cards}</div><div class="bdgrid">${bad}</div></details>`}
  function eventHtml(p){
    const S=evState(p),n=Math.min(EV_GOAL,p.evN||0),pct=Math.round(n/EV_GOAL*100),done=!!p.evD;
    return `<div class="evcard"><div class="evh"><b>${S.n}</b><span class="muted">${done?'✅ הושלם':`${n}/${EV_GOAL} תשובות נכונות`}</span></div><div class="cabar"><i style="width:${pct}%"></i></div>
      ${n>=EV_GOAL&&!done?`<button class="btn primary small" data-act="ev_claim">🎁 קבלו: 150 מטבעות + קלף נדיר</button>`:`<div class="muted" style="font-size:12px">פרס: 150 מטבעות, קלף נדיר ותג עונה</div>`}</div>`}
  window.evHtml=()=>{const p=cur();return p?eventHtml(p):''};
  const rc=window.renderClub;
  if(typeof rc==='function')window.renderClub=function(){const h=rc.apply(this,arguments);try{return albumHtml(cur())+h}catch(e){return h}};
  document.addEventListener('click',e=>{const b=e.target.closest('[data-act="ev_claim"]');if(!b)return;const p=cur();if(!p)return;const S=evState(p);
    if((p.evN||0)<EV_GOAL||p.evD)return;p.evD=1;addCoins(p,150);p.bdg=list(p.bdg).concat('ev_'+S.k).join(',');save(p);drop(p,'פרס '+S.n,'r');toast('🎉 משימה עונתית הושלמה! +150');checkBadges(p);render()});
  // ---------- counters and drops ----------
  const an=window.answer;
  if(typeof an==='function')window.answer=function(correct){const L=LS.lesson,was=L&&L.answered;const r=an.apply(this,arguments);
    try{if(!was&&correct){const p=cur();p.mvC=(p.mvC||0)+1;evState(p);p.evN=(p.evN||0)+1;save(p)}}catch(e){}return r};
  const fl=window.finishLesson;
  if(typeof fl==='function')window.finishLesson=function(){const L=LS.lesson;const ok=L?L.results.filter(Boolean).length:0,n=L?(L.len||ROUND):0;const r=fl.apply(this,arguments);
    try{const p=cur();if(n&&ok>=Math.ceil(n*.8))drop(p,`שיעור מצוין: ${ok}/${n}`);checkBadges(p)}catch(e){}return r};
  const em=window.endMatch;
  if(typeof em==='function')window.endMatch=function(){const r=em.apply(this,arguments);
    try{if(M&&M.score&&M.score[0]>M.score[1]&&!M.mvCounted){M.mvCounted=1;const p=cur();p.mvW=(p.mvW||0)+1;save(p);drop(p,'ניצחון במשחק!');checkBadges(p)}}catch(e){}return r};
  document.addEventListener('click',e=>{if(e.target.closest('[data-act="dt_all"]')){const p=cur();if(p)setTimeout(()=>drop(p,'כל משימות היום!'),400)}},true);
  setInterval(()=>{const p=typeof cur==='function'&&cur();if(p&&!document.body.classList.contains('in-match'))checkBadges(p)},4000);
  window.mvDrop=(why,minR)=>drop(cur(),why||'קלף!',minR);
})();
