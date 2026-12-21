/* easy.js v1: making the live match easier.
   - First match: a short 4-step guide (what to drag, pass, shoot, the English questions) that ends with a choice: easy or normal mode.
   - Easy mode (localStorage.lvMode='easy'): the game helps - it passes for you when you wait ~1s, shoots when you are in range
     (the English question still decides the shot), and starts the tackle question when an opponent is close.
   - The recommended pad button glows in both modes.
   - Lineup card gets two switches: easy/normal and left-handed (pad order mirrored: body.lefty).
   Flags: localStorage.lvMode, localStorage.lefty, p.tutDone. */
(function(){
  const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
  const easy=()=>get('lvMode')==='easy';
  const applyLefty=()=>document.body.classList.toggle('lefty',get('lefty')==='1');
  applyLefty();

  // ---- recommended button glow + easy-mode assists ----
  let lastAssist=0;
  setInterval(()=>{
    if(typeof M==='undefined'||!M||!M.live||!M.lv||!M.running||M.over)return;
    const L=M.lv,pd=document.getElementById('lvPad');
    try{
      const mine=L.carrier&&L.carrier.side===0,opp=L.carrier&&L.carrier.side===1?M.theirs[L.carrier.i]:null,me=M.mine[M.ctlP];
      let rec=null;
      if(mine){const pl=M.mine[L.carrier.i];rec=(lvAdv(0,pl.x)>=LV.ZONE-.06&&lvCanShoot(0))?'sh':'ps'}
      else if(opp&&me&&lvDist(me.x,me.y,opp.x,opp.y)<.16)rec='tk';
      if(pd)pd.querySelectorAll('button').forEach(b=>b.classList.toggle('rec',!!rec&&b.dataset.act==='lv_'+rec&&!b.classList.contains('dim')));
      if(!easy()||!lvUser())return;
      const now=performance.now();if(now-lastAssist<1100)return;
      if(mine&&L.carrier.i===M.ctlP){
        const pl=M.mine[M.ctlP];
        if(rec==='sh'){lastAssist=now;lvUserShoot();return}
        L.idle=Math.max(L.idle||0,1.5);   // pass after about a second of waiting (the normal rule waits 2.4s)
      }
    }catch(e){}
  },250);

  // ---- lineup card switches ----
  function addSwitches(box){
    const card=box.querySelector('.lucard');if(!card||card.querySelector('.luopts'))return;
    const d=document.createElement('div');d.className='luopts';
    const paint=()=>{d.innerHTML=`<button type="button" class="chip" data-o="mode" aria-pressed="${easy()}">🪄 מצב קל</button><button type="button" class="chip" data-o="lefty" aria-pressed="${get('lefty')==='1'}">🤚 שמאליים</button><button type="button" class="chip" data-o="train" aria-pressed="${get('lvTrain')==='1'}">🏋️ אימון (בלי עונשים)</button>`};
    paint();d.onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;
      if(b.dataset.o==='mode')set('lvMode',easy()?'normal':'easy');else if(b.dataset.o==='train')set('lvTrain',get('lvTrain')==='1'?'0':'1');else{set('lefty',get('lefty')==='1'?'0':'1');applyLefty()}paint()};
    card.insertBefore(d,card.querySelector('#luGo'));
  }
  // ---- first-match guide ----
  const STEPS=[
    ['👆','גוררים כדי לזוז','גררו את האצבע על המגרש כדי להזיז את השחקן שלכם. החץ הצהוב מראה מי השחקן שלכם.'],
    ['🎯','מוסרים ובועטים','הכפתור הזוהר בתחתית הוא הפעולה המומלצת כרגע: 🎯 מסירה, ⚽ בעיטה כשקרובים לשער, 🦵 חטיפה כשיש יריב קרוב.'],
    ['❓','שאלות באנגלית','בעיטות וחטיפות נפתחות בשאלה קצרה באנגלית. תשובה נכונה = סיכוי גבוה יותר להצליח.'],
    ['🪄','איך תרצו לשחק?','במצב קל המשחק מוסר ובועט בשבילכם, ואתם עונים על השאלות. אפשר לשנות בכל משחק.']];
  function guide(){
    const p=cur();if(!p||p.tutDone||typeof M==='undefined'||!M||!M.live)return;
    const was=M.running;M.running=false;let i=0;
    const o=document.createElement('div');o.id='tutBox';document.body.appendChild(o);
    const fin=m=>{if(m)set('lvMode',m);p.tutDone=1;save(p);o.remove();if(M&&!M.over)M.running=was!==false};
    const show=()=>{const s=STEPS[i],last=i===STEPS.length-1;
      o.innerHTML=`<div class="tutcard"><div class="tutic">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p><div class="tutdots">${STEPS.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
        ${last?`<div class="buyrow"><button class="btn primary" data-m="easy" type="button">🪄 מצב קל</button><button class="btn" data-m="normal" type="button">🎮 מצב רגיל</button></div>`:`<div class="buyrow"><button class="btn primary" data-n="1" type="button">הבא ←</button><button class="btn ghost" data-s="1" type="button">דלג</button></div>`}</div>`;
      o.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m)return fin(b.dataset.m);if(b.dataset.s)return fin(null);i++;show()}};
    show();
  }
  // watch the lineup card: add switches when it opens, start the guide when it closes
  new MutationObserver(ms=>{ms.forEach(m=>{
    m.addedNodes.forEach(n=>{if(n.id==='luBox')addSwitches(n)});
    m.removedNodes.forEach(n=>{if(n.id==='luBox')setTimeout(guide,120)});
  })}).observe(document.body,{childList:true});
})();
