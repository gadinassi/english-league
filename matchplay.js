"use strict";
/* ============ PLAY THE MATCH: decisions and timing between the big chances ============
   1. Your move: when your team has the ball, every ~13 minutes you pick the next move (Short pass / Dribble / Long ball).
      The clock stops while you choose. Good moves build pressure; a run of them earns an extra chance (up to 2 a match).
   2. Tackle!: when the opponent breaks through, a marker sweeps a bar: tap in the green zone to win the ball.
      Win it and the attack is over; miss and you are the goalkeeper as before. Stronger defence = wider green zone.
   3. Power meter: after choosing where to shoot, stop the meter. Green = a perfect strike (+10%), too weak = easier
      for the keeper, too strong = the ball may fly over the bar.
   Hooks from app.js: tackleChance(min, then), shotMeter(C, zone), shotPowMod(C), renderMatch -> #mmove. */
const MP={t:null,move:null};
const MOVES=[
 {k:'pass',en:'Short pass',he:'מסירה קצרה',ico:'↔️',p:()=>.55+(M.me.MID-M.opp.r.MID)/200,gain:1,d:'בטוח יחסית, בונה לחץ'},
 {k:'drib',en:'Dribble',he:'כדרור',ico:'🌀',p:()=>.42+(M.me.ATT-M.opp.r.DEF)/200,gain:2,d:'קשה יותר, מתקדם מהר'},
 {k:'long',en:'Long ball',he:'כדור ארוך',ico:'🚀',p:()=>.3+(M.me.ATT-M.opp.r.DEF)/250,gain:3,d:'מסוכן, אבל אם מצליח: הזדמנות מיד'}];
const MOVE_EVERY=13,MOVE_SECS=7,PRESS_FOR_CHANCE=3,MAX_EXTRA=2;
// the triangle wave a meter marker follows: 0..1..0 every `per` ms
const sweep=(t0,per)=>{const x=((performance.now()-t0)%per)/per;return x<.5?x*2:2-x*2};

/* ---------- 1. your move ---------- */
function mpTick(){
  if(!M||M.over){mpHideMove();return}
  if(M.move||!M.running||M.chance||M.shooting||M.tackle)return;
  M.mvNext=M.mvNext||10+Math.random()*4;
  if(M.minute<M.mvNext||M.minute>86)return;
  const nextEv=M.events[M.ei];if(nextEv&&nextEv.min-M.minute<4){M.mvNext=nextEv.min+3;return}   // a big chance is coming anyway
  if(M.poss!==0){M.mvNext=M.minute+1.5;return}
  mpShowMove();
}
function mpShowMove(){
  M.running=false;M.move={t0:Date.now()};M.press=M.press||0;
  const el=$('#mmove');if(!el)return;
  el.innerHTML=`<div class="mmove"><div class="mmhead"><b>⚡ <span class="en">Your move!</span> הכדור אצלכם. מה עושים?</b><span class="mmbar"><i style="animation-duration:${MOVE_SECS}s"></i></span></div>
    <div class="mmopts">${MOVES.map(m=>`<button class="mmopt" data-act="mp_move" data-k="${m.k}"><span class="mmico">${m.ico}</span><b class="en">${say(m.en)}</b><span>${m.he}</span><small>${m.d} · ${Math.round(clamp(m.p(),.12,.9)*100)}%</small></button>`).join('')}</div>
    <div class="mmpress">לחץ על היריבה: ${Array.from({length:PRESS_FOR_CHANCE},(_,i)=>`<i class="${i<M.press?'on':''}"></i>`).join('')} <span class="muted">${M.extra||0}/${MAX_EXTRA} הזדמנויות נוספות</span></div></div>`;
  clearTimeout(MP.t);MP.t=setTimeout(()=>mpPick(null),MOVE_SECS*1000);
}
function mpHideMove(){const el=$('#mmove');if(el)el.innerHTML='';clearTimeout(MP.t)}
function mpPick(k){
  if(!M||!M.move)return;clearTimeout(MP.t);M.move=null;
  const mv=MOVES.find(m=>m.k===k),min=Math.floor(M.minute)+"' ";
  M.mvNext=M.minute+MOVE_EVERY*(.85+Math.random()*.3);
  if(!mv){mpHideMove();setLog(min+'המאמן שתק, השחקנים ממשיכים לבד');M.running=true;return}
  const ok=Math.random()<clamp(mv.p(),.12,.9),el=$('#mmove');
  let msg,chance=false;
  if(ok){M.press=(M.press||0)+mv.gain;
    // the ball travels the way the move went
    M.tgt={x:Math.min(.82,M.ball.x+.12*mv.gain),y:clamp(M.ball.y+(Math.random()-.5)*.4,.1,.9)};
    if(M.press>=PRESS_FOR_CHANCE&&(M.extra||0)<MAX_EXTRA){M.press=0;M.extra=(M.extra||0)+1;chance=true}
    msg=mv.k==='pass'?'מסירה מדויקת!':mv.k==='drib'?'כדרור מבריק, עקפתם שחקן!':'הכדור הארוך הגיע!';fx('sfx','kick');
  }else{M.press=Math.max(0,(M.press||0)-1);M.poss=1;M.tgt={x:Math.max(.2,M.ball.x-.15),y:M.ball.y};
    msg=mv.k==='pass'?'המסירה נחטפה.':mv.k==='drib'?'השחקן שלהם לקח את הכדור.':'הכדור הארוך יצא חוץ.';fx('sfx','groan')}
  setLog(min+(ok?'✓ ':'✗ ')+msg);
  if(el)el.innerHTML=`<div class="mmove res ${ok?'ok':'no'}"><b>${ok?'✓':'✗'} <span class="en">${esc(mv.en)}</span>: ${esc(msg)}</b>${chance?'<span>🔥 הלחץ השתלם: הזדמנות לבעוט!</span>':''}</div>`;
  setTimeout(()=>{if(M&&!M.move)mpHideMove()},chance?1200:1500);
  if(chance){
    // an extra chance of yours, right now: it goes into the match events and fires at once
    M.events.splice(M.ei,0,{side:0,min:M.minute});M.running=true;
  }else M.running=true;
}

/* ---------- 2. tackle ---------- */
function tackleChance(min,then){
  if(!M){return}
  const w=clamp(.12+(M.me.DEF-M.opp.r.ATT)/400,.08,.22),c=.25+Math.random()*.5;   // green zone: width w around c
  M.tackle={t0:performance.now(),per:1150,lo:c-w/2,hi:c+w/2,then,min,done:false};
  const L=$('#chanceLayer');if(!L){then();return}
  L.innerHTML=`<div class="chance"><div class="card tkcard"><h3>⚔️ ${esc(M.opp.name)} פורצים!</h3>
    <p style="margin:4px 0 10px;color:#9fc3ad">לחצו <b class="en">Tackle!</b> כשהסמן בתוך האזור הירוק, וקחו להם את הכדור.</p>
    <div class="meter tk"><span class="mzone" style="left:${M.tackle.lo*100}%;width:${w*100}%"></span><i class="mneedle" id="tkNeedle"></i></div>
    <div style="text-align:center;margin-top:12px"><button class="btn primary big" data-act="mp_tackle">🦵 <span class="en">Tackle!</span></button></div></div></div>`;
  const step=()=>{const T=M&&M.tackle;if(!T||T.done)return;const n=$('#tkNeedle');if(n)n.style.left=(sweep(T.t0,T.per)*100)+'%';requestAnimationFrame(step)};requestAnimationFrame(step);
  MP.tk=setTimeout(()=>tackleDo(true),3600);
}
function tackleDo(late){
  const T=M&&M.tackle;if(!T||T.done)return;T.done=true;clearTimeout(MP.tk);
  const x=sweep(T.t0,T.per),hit=!late&&x>=T.lo&&x<=T.hi,near=!late&&!hit&&x>=T.lo-.06&&x<=T.hi+.06;
  const won=hit?Math.random()<.85:near?Math.random()<.3:false;
  const L=$('#chanceLayer'),p=cur();
  if(won){
    if(L)L.innerHTML=`<div class="chance"><div class="card tkcard"><h3>✅ תיקול מושלם!</h3><p style="color:#9fc3ad">לקחתם את הכדור. ההתקפה שלהם נגמרה.</p></div></div>`;
    fx('sfx','cheer');setLog(T.min+P(p,'d1').name+' חטף את הכדור בתיקול!');if(typeof wkAdd==='function'){wkAdd(p,'s');save(p)}
    setTimeout(()=>{if(!M)return;M.tackle=null;if(L)L.innerHTML='';showBanner('תיקול!');M.shooting=false;M.tgt={x:.4,y:.5};M.poss=0;M.running=true},1300);
  }else{
    if(L)L.innerHTML=`<div class="chance"><div class="card tkcard"><h3>${late?'⏱️ מאוחר מדי!':'❌ התיקול פספס'}</h3><p style="color:#9fc3ad">הם עברו את ההגנה. עכשיו הכל על השוער!</p></div></div>`;
    fx('sfx','groan');setTimeout(()=>{if(!M)return;M.tackle=null;if(L)L.innerHTML='';T.then()},1100);
  }
}

/* ---------- 3. power meter on your shots ---------- */
function shotMeter(C,z){
  C.aim=z;C.meter={t0:performance.now(),per:1300};
  const card=document.querySelector('#chanceLayer .card');if(!card){C.pow=.6;return false}
  card.querySelectorAll('.zones button').forEach(b=>{b.disabled=true;if(b.dataset.z===z)b.classList.add('aimed')});
  const box=document.createElement('div');box.className='meterbox';
  box.innerHTML=`<div class="muted" style="color:#9fc3ad;margin-bottom:6px">עצרו את מד העוצמה באזור הירוק לבעיטה מושלמת</div>
    <div class="meter pw"><span class="mzone weak" style="left:0;width:25%"></span><span class="mzone" style="left:45%;width:30%"></span><span class="mzone hot" style="left:88%;width:12%"></span><i class="mneedle" id="pwNeedle"></i></div>
    <div style="text-align:center;margin-top:10px"><button class="btn primary big" data-act="mp_pow">⚽ <span class="en">Shoot!</span></button></div>`;
  card.appendChild(box);
  const step=()=>{if(!M||M.chance!==C||C.pow!=null)return;const n=$('#pwNeedle');if(n)n.style.left=(sweep(C.meter.t0,C.meter.per)*100)+'%';requestAnimationFrame(step)};requestAnimationFrame(step);
  MP.pw=setTimeout(()=>powStop(C),4000);
  return true;
}
function powStop(C){
  if(!M||M.chance!==C||C.pow!=null)return;clearTimeout(MP.pw);
  C.pow=sweep(C.meter.t0,C.meter.per);
  C.powB=C.pow>=.45&&C.pow<=.75?.1:C.pow<.25?-.12:0;C.powOver=C.pow>.88?.45:0;
  C.powTxt=C.powB>0?'💥 בעיטה מושלמת!':C.pow<.25?'בעיטה חלשה מדי':C.powOver?'חזק מדי!':'';
  if(C.powTxt)setTimeout(()=>{if(M)showBanner(C.powTxt)},250);
  doShoot(C.aim);
}

/* ---------- wiring ---------- */
setInterval(mpTick,250);
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="mp_move"],[data-act="mp_tackle"],[data-act="mp_pow"]');if(!el||!M)return;
  if(el.dataset.act==='mp_move')mpPick(el.dataset.k);
  else if(el.dataset.act==='mp_tackle')tackleDo(false);
  else if(M.chance)powStop(M.chance);
});
document.addEventListener('keydown',e=>{
  if(!M||e.target.tagName==='INPUT')return;
  if(e.key===' '||e.key==='Enter'){
    if(M.tackle&&!M.tackle.done){e.preventDefault();tackleDo(false)}
    else if(M.chance&&M.chance.meter&&M.chance.pow==null){e.preventDefault();powStop(M.chance)}
  }else if(M.move&&/^[1-3]$/.test(e.key))mpPick(MOVES[+e.key-1].k);
});
