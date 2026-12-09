"use strict";
/* ============ QUIZ RACE: the same question for both players at the same moment, the faster right answer scores ============
   A second kind of duel next to penalties (duel.js keeps the lobby, invites, chat and the duels document).
   - local : two players on one screen. Player 1 answers with keys 1-4, player 2 with 7, 8, 9, 0 (or taps).
             First right answer scores; a wrong answer locks that player out of the question.
   - online: the inviter builds the 10 questions and stores them in the duel (rq), so both screens see the same ones.
             Each side writes its own answers (ra / rb): milliseconds for a right answer, -1 wrong, -2 too late.
             The goal goes to the faster right answer. Both move to the next question together. */
const RACE_N=10,RACE_SECS=15,RACE_REVEAL=2600;
const RACE_TYPES=['en2he','he2en','grammar','missing','opp','odd'];
const RZ={rev:null,stall:null};
// the other side vanished without leaving (closed the tab, lost the connection): after 30 s of silence the race ends
function raceStall(D){clearTimeout(RZ.stall);const st=D.status,i=D.i,n=D.res[1-D.me].length;
  RZ.stall=setTimeout(()=>{if(LS.duel===D&&D.status===st&&D.i===i&&D.res[1-D.me].length===n){D.quitOther=true;raceFinish(D)}},30000)}
function raceQs(grade){
  const used=new Set(),out=[];
  try{for(let i=0;i<RACE_N;i++){const d=i<3?1:i<7?2:3;let q,t=0;Q_USED=used;
    do{q=buildQuestion({grade,wrong:{}},pick(RACE_TYPES),d);t++}while(used.has(qid(q))&&t<12);
    markUsed(used,q);out.push(q)}}finally{Q_USED=null}
  return out;
}
// who scored question i: 0, 1, or -1 (nobody)
function raceGoal(D,i){const a=D.res[0][i],b=D.res[1][i];if(a==null||b==null)return null;
  if(a>=0&&(b<0||a<=b))return 0;if(b>=0)return 1;return -1}
function raceScore(D,k){let n=0;for(let i=0;i<RACE_N;i++)if(raceGoal(D,i)===k)n++;return n}
const raceDone=D=>D.res[0].length>=RACE_N&&D.res[1].length>=RACE_N;

// the guest gets the team colour that looks most different from the student's own
function raceOtherColor(c){if(typeof hexRgb!=='function')return '#2c5bd6';const a=hexRgb(c);let best='#2c5bd6',bd=-1;
  COLORS.forEach(x=>{const b=hexRgb(x),d=(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;if(d>bd){bd=d;best=x}});return best}
function raceStartLocal(name){
  duelOnlineStop();Backend.leaveLobby();
  const p=cur(),D0=LS.duel||{},other=raceOtherColor(p.color);
  const g=Math.min(p.grade,D0.grade||p.grade);
  LS.duel={kind:'race',mode:'local',P:[{name:p.name,team:p.team,color:p.color,grade:p.grade,av:p.av||''},{name:name||'אורח',team:'',color:other,grade:D0.grade||p.grade}],
    res:[[],[]],qs:raceQs(g),status:'ready',coins:0};
  Backend.ping('duel');raceNext(LS.duel);
}
function raceNext(D){
  if(LS.duel!==D)return;clearTimeout(DZ.timer);clearTimeout(RZ.rev);
  if(D.mode==='local'){
    const i=D.res[0].length;if(i>=RACE_N){raceFinish(D);return}
    Object.assign(D,{status:'play',i,q:D.qs[i],t0:Date.now(),lock:[false,false],pick:[null,null]});
  }else{
    const me=D.me,i=D.res[me].length;
    if(raceDone(D)){raceFinish(D);return}
    if(i>=RACE_N||D.res[1-me].length<i){D.status='wait';D.i=i;raceStall(D);render();return}
    Object.assign(D,{status:'play',i,q:D.qs[i],t0:Date.now(),pick:[null,null]});
  }
  render();
  DZ.timer=setTimeout(()=>raceTimeout(D),RACE_SECS*1000);
}
function raceTimeout(D){
  if(LS.duel!==D||D.status!=='play')return;
  if(D.mode==='local'){[0,1].forEach(k=>{if(D.res[k].length===D.i)D.res[k].push(D.lock[k]?-1:-2)});raceReveal(D)}
  else raceAnswer(D,D.me,-1);
}
function racePoints(D,k,ok){
  if(!(D.mode==='online'?k===D.me:k===0))return;   // only the signed-in student earns points
  const p=cur(),q=D.q;touchDay(p);p.answered++;p.todayCount++;
  if(ok){const g=questionPoints(q,0);addCoins(p,g);D.coins+=g;p.correct++;srsMark(p,q.key,true);if(typeof wkAdd==='function')wkAdd(p,'c')}
  else srsMark(p,q.key,false);
  save(p);
}
// k = player, choice = option index (-1 = time is up)
function raceAnswer(D,k,choice){
  if(LS.duel!==D||D.status!=='play')return;
  const ok=choice>=0&&choice===D.q.answer,ms=Date.now()-D.t0;
  if(D.mode==='local'){
    if(D.lock[k]||D.res[k].length>D.i)return;
    D.pick[k]=choice;
    if(ok){D.res[k].push(ms);D.res[1-k].push(D.lock[1-k]?-1:-2);racePoints(D,k,true);raceReveal(D);return}
    D.lock[k]=true;racePoints(D,k,false);
    if(D.lock[0]&&D.lock[1]){D.res[0].push(-1);D.res[1].push(-1);raceReveal(D);return}
    render();return;
  }
  if(k!==D.me||D.res[k].length>D.i)return;
  clearTimeout(DZ.timer);D.pick[k]=choice;
  D.res[k]=D.res[k].concat(ok?ms:choice<0?-2:-1);racePoints(D,k,ok);
  Backend.updateDuel(D.id,{[D.me?'rb':'ra']:D.res[D.me]}).catch(e=>toast(e.message));
  if(D.res[1-k].length>D.i)raceReveal(D);else{D.status='mine';raceStall(D);render()}
}
function raceReveal(D){
  clearTimeout(DZ.timer);clearTimeout(RZ.stall);D.status='rev';const g=raceGoal(D,D.i);D.goal=g;render();
  if(g!=null&&g>=0)fx('sfx','cheer');
  if(D.q.w)setTimeout(()=>{if(LS.duel===D)speak(D.q.w.en)},300);
  RZ.rev=setTimeout(()=>raceNext(D),RACE_REVEAL);
}
// called by duelOnSnap after the other side's answers came in
function raceSnap(D){
  if(D.status==='done')return;
  if(D.status==='wait'){raceNext(D);return}
  if(D.status==='mine'&&D.res[1-D.me].length>D.i){raceReveal(D);return}
  const b=$('#raceBoard');if(b)b.outerHTML=raceBoard(D);
}
function raceFinish(D){
  if(D.status==='done')return;clearTimeout(DZ.timer);clearTimeout(RZ.rev);clearTimeout(RZ.stall);D.status='done';
  const p=cur(),s0=raceScore(D,0),s1=raceScore(D,1);let celebrate=false;
  if(D.mode==='online'){
    const my=D.me?s1:s0,their=D.me?s0:s1;
    D.outcome=D.quitOther||my>their?'win':my<their?'lose':'draw';
    if(p.duelDay!==dayStr()){p.duelDay=dayStr();p.duelN=0}
    if(D.outcome!=='lose'&&(p.duelN||0)<DUEL_DAILY){D.bonus=D.outcome==='win'?DUEL_WIN:DUEL_DRAW;addCoins(p,D.bonus);p.duelN=(p.duelN||0)+1}
    p.duels=(p.duels||0)+1;p.races=(p.races||0)+1;if(D.outcome==='win')p.duelWins=(p.duelWins||0)+1;save(p);
    Backend.updateDuel(D.id,{status:'done'}).catch(()=>{});celebrate=D.outcome==='win';
  }else{D.winner=s0>s1?0:s0<s1?1:-1;p.races=(p.races||0)+1;save(p);celebrate=D.winner>=0}
  render();Backend.ping('menu');if(celebrate)confetti();
}

/* ---------- render ---------- */
function raceBoard(D){
  const side=k=>{const pl=D.P[k];
    const dots=Array.from({length:RACE_N},(_,i)=>{const g=raceGoal(D,i);return `<i class="${g===k?'g':g==null?(i===D.i&&D.status!=='done'?'now':''):g<0?'':'m'}">${g===k?'⚽':''}</i>`}).join('');
    return `<div class="dside"><div class="dname"><span class="crest sm dav" style="background:${safeColor(pl.color)}">${(typeof avatarInner==='function'?avatarInner(pl):esc(initial(pl.name)))}${typeof duelBubble==='function'?duelBubble(D,k):''}</span>
      <div><b>${esc(pl.name)}</b><div class="muted" style="font-size:12px">${D.mode==='local'?(k===0?'מקשים 1–4':'מקשים 7, 8, 9, 0'):pl.team?esc(pl.team):''}</div></div></div><div class="dshots rdots">${dots}</div></div>`};
  return `<div class="dboard" id="raceBoard">${side(0)}<div class="dscore num" dir="ltr">${raceScore(D,0)} : ${raceScore(D,1)}</div>${side(1)}</div>`;
}
const RKEYS=[['1','2','3','4'],['7','8','9','0']];
function raceOpts(D,k){
  const q=D.q,rev=D.status==='rev'||D.status==='done',mine=D.mode==='online';
  const locked=mine?D.status!=='play':(D.lock[k]||D.status!=='play');
  return `<div class="opts ropts">${q.options.map((o,i)=>{let c='';
    if(rev){if(i===q.answer)c='right';else if(i===D.pick[k])c='wrong'}else if(D.pick[k]===i)c=mine?'picked':'wrong';
    return `<button class="opt ${c}" data-act="r_opt" data-k="${k}" data-i="${i}" ${locked?'disabled':''}><span class="k">${mine?i+1:RKEYS[k][i]}</span>${optLabel(q,o,!rev&&(q.type==='listen'||q.hideSay))}</button>`}).join('')}</div>`;
}
function renderRace(D){
  const head=`<div class="lhead"><button class="btn small ghost" data-act="d_exit">${D.status==='done'?'סיום':'יציאה'}</button><b>⚡ מרוץ שאלות</b><span class="combo off">${D.mode==='online'?'בזמן אמת':'על מסך אחד'}</span></div>`;
  let main='';
  if(D.status==='done'){
    const s0=raceScore(D,0),s1=raceScore(D,1);let title,sub='';
    if(D.mode==='online'){title=D.outcome==='win'?'ניצחתם במרוץ!':D.outcome==='lose'?D.P[1-D.me].name+' היה מהיר יותר הפעם':'תיקו!';if(D.quitOther)sub=D.P[1-D.me].name+' עזב את המשחק.'}
    else title=D.winner<0?'תיקו!':D.P[D.winner].name+' ניצח!';
    const rewards=[];if(D.coins)rewards.push(['נקודות מתשובות נכונות',D.coins]);if(D.bonus)rewards.push([D.outcome==='win'?'בונוס ניצחון':'בונוס תיקו',D.bonus]);
    main=`<div class="qcard summary" style="padding-top:18px"><h2 style="font-size:30px">${esc(title)}</h2>${sub?`<p class="muted">${esc(sub)}</p>`:''}
      <div class="bigscore num" dir="ltr">${s0} : ${s1}</div>
      ${rewards.length?`<div class="reward-list">${rewards.map(r=>`<div><span>${r[0]}</span><b>+${r[1]}</b></div>`).join('')}</div>`:''}
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        ${D.mode==='local'?`<button class="btn green" data-act="r_again">מרוץ חוזר</button>`:`<button class="btn green" data-act="d_toLeague">מרוץ נוסף מהליגה</button>`}
        <button class="btn ghost" data-act="d_exit">חזרה ללימוד</button></div></div>`;
  }else if(D.status==='wait'){
    main=`<div class="qcard" style="text-align:center"><div class="dinv-ball spin">⚡</div><h3>מחכים ל${esc(D.P[1-D.me].name)}...</h3><p class="muted">השאלה הבאה תופיע לשניכם יחד.</p></div>`;
  }else if(D.q){
    const q=D.q,el=Math.min(RACE_SECS,(Date.now()-D.t0)/1000);
    let banner='';
    if(D.status==='rev'){const g=D.goal;const ms=k=>D.res[k][D.i];
      banner=`<div class="rbanner ${g>=0?'ok':'no'}">${g>=0?`⚽ גול ל<b>${esc(D.P[g].name)}</b>${ms(g)>=0?` · <span class="num">${(ms(g)/1000).toFixed(1)}</span> שנ׳`:''}`:'אף אחד לא ענה נכון'}<p>${duelSolution(q)}</p></div>`}
    else if(D.status==='mine')banner=`<div class="rbanner wait">התשובה שלכם נרשמה. מחכים ל${esc(D.P[1-D.me].name)}...</div>`;
    const panels=D.mode==='local'
      ?`<div class="rpanels">${[0,1].map(k=>`<div class="rpanel ${D.lock[k]&&D.status==='play'?'locked':''}" style="--c:${safeColor(D.P[k].color)}"><div class="rpname">${esc(D.P[k].name)}${D.lock[k]&&D.status==='play'?' · ✗ טעות, מחכים':''}</div>${raceOpts(D,k)}</div>`).join('')}</div>`
      :raceOpts(D,D.me);
    main=`<div class="qcard"><div class="qtype"><span>${TYPE_INFO[q.type].name} · ${DIFF[q.d].name}</span><span class="num">שאלה ${D.i+1}/${RACE_N}</span></div>
      ${D.status==='play'?`<div class="dtimer"><i style="animation-duration:${RACE_SECS}s;animation-delay:-${el.toFixed(2)}s"></i></div>`:''}
      <div class="qprompt">${duelPrompt(q)}</div>${panels}${banner}</div>`;
  }
  return `<div class="lesson duel race">${head}${raceBoard(D)}${main}${typeof duelChat==='function'?duelChat(D):''}</div>`;
}

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="r_"]');if(!el)return;const D=LS.duel;if(!D||D.kind!=='race')return;
  if(el.dataset.act==='r_opt')raceAnswer(D,+el.dataset.k,+el.dataset.i);
  else if(el.dataset.act==='r_again'){const P=D.P;LS.duel={kind:'race',mode:'local',P,res:[[],[]],qs:raceQs(Math.min(P[0].grade,P[1].grade)),status:'ready',coins:0};raceNext(LS.duel)}
});
document.addEventListener('keydown',e=>{
  const D=LS.duel;if(!D||D.kind!=='race'||D.status!=='play'||UI.tab!=='learn'||UI.view!=='hub'||e.target.tagName==='INPUT')return;
  if(D.mode==='local'){for(const k of [0,1]){const i=RKEYS[k].indexOf(e.key);if(i>=0&&i<D.q.options.length){raceAnswer(D,k,i);return}}}
  else if(/^[1-4]$/.test(e.key)){const i=+e.key-1;if(i<D.q.options.length)raceAnswer(D,D.me,i)}
});
