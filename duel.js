"use strict";
/* ============ PENALTY DUEL ============
   Two players take turns at penalties. Every kick is an English question:
   a correct answer before the clock runs out is a goal, a wrong one is a save.
   5 kicks each, then sudden death (up to 10). Two ways to play:
   - local : two players on the same computer, taking turns
   - online: two students from the same league, live, through Backend duels */
const DUEL_ROUNDS=5, DUEL_MAX=10, DUEL_SECS=20, DUEL_WIN=40, DUEL_DRAW=15, DUEL_DAILY=5;
const DZ={off:null,invOff:null,invites:[],seen:new Set(),timer:null,invT:null,lobOff:null,lobby:[],friends:[],fT:null,fLoading:false};
const LOBBY_MS=90000,FRIEND_MS=150000,INVITE_MS=180000;
DZ.first=new Map();DZ.retry=null;   // invite id -> when THIS device first saw it (phone and PC clocks may differ)
const duelTypes=()=>{const t=['en2he','he2en','grammar','grammar','missing','opp','odd'];if(canSpeak())t.push('listen');return t};
const duelScore=r=>r.filter(Boolean).length;
/* Quick chat: fixed phrases only (no free text). Stored as {m: phrase index, t: time} in ca / cb. */
const CHAT=[
 ['Good luck!','בהצלחה!','🍀'],['Nice shot!','בעיטה יפה!','⚽'],['Great save!','הצלה יפה!','🧤'],['Wow!','וואו!','😮'],
 ['Oops!','אופס!','😅'],['That was hard!','זה היה קשה!','🤯'],['You are good!','אתה טוב!','👏'],["Let's go!",'יאללה!','🔥'],
 ['Well played!','שיחקת יפה!','🤝'],['Thank you!','תודה!','😊'],['Good game!','משחק טוב!','🏆'],['Rematch?','עוד משחק?','🔄']];
const CHAT_KEEP=30,CHAT_GAP=1500;
function duelOver(res){
  const [a,b]=res,sa=duelScore(a),sb=duelScore(b);
  if(a.length<DUEL_ROUNDS||b.length<DUEL_ROUNDS){
    const leftA=DUEL_ROUNDS-Math.min(a.length,DUEL_ROUNDS),leftB=DUEL_ROUNDS-Math.min(b.length,DUEL_ROUNDS);
    return sa+leftA<sb||sb+leftB<sa;            // one side can no longer catch up
  }
  if(a.length!==b.length)return false;
  return sa!==sb||a.length>=DUEL_MAX;
}
function duelQ(grade,round,used){
  const d=round<2?1:round<4?2:3;
  Q_USED=used;let q,tries=0;
  try{do{q=buildQuestion({grade,wrong:{}},pick(duelTypes()),d);tries++}while(used&&used.has(qid(q))&&tries<12)}finally{Q_USED=null}
  if(used)markUsed(used,q);
  return q;
}

/* ---------- flow ---------- */
function duelSetup(){const p=cur();LS.lesson=null;LS.flash=null;LS.duel={status:'setup',name:'',grade:p.grade,kind:(LS.duel&&LS.duel.kind)||UI.duelKind||'pen'};render();duelOnlineStart();if(!DZ.invOff)duelListen()}
/* ---------- who can I duel right now ---------- */
function duelOnlineStart(){
  if(Backend.mode!=='cloud')return;
  duelOnlineStop();
  DZ.lobOff=Backend.watchLobby(list=>{DZ.lobby=list;duelSoftRender()});
  const pull=async()=>{if(!LS.duel||LS.duel.status!=='setup'){duelOnlineStop();return}
    DZ.fLoading=true;try{DZ.friends=await Backend.onlineFriends(FRIEND_MS)}catch(e){}DZ.fLoading=false;duelSoftRender()};
  pull();DZ.fT=setInterval(pull,20000);
}
function duelOnlineStop(){if(DZ.lobOff)DZ.lobOff();DZ.lobOff=null;clearInterval(DZ.fT);DZ.fT=null}
function duelSoftRender(){
  const D=LS.duel;if(!D||D.status!=='setup'||UI.view!=='hub'||UI.tab!=='learn'||UI.modal||M)return;
  const a=document.activeElement;if(a&&a.id==='d-name')return;render();
}
function duelCandidates(){
  const me=Backend.uid,now=Date.now(),map=new Map();
  DZ.friends.forEach(m=>{if(m.uid!==me)map.set(m.uid,{...m,src:'friend'})});
  DZ.lobby.forEach(m=>{if(m.uid!==me&&now-(m.lastSeen||0)<LOBBY_MS){const f=map.get(m.uid);map.set(m.uid,f?{...f,src:'both'}:{...m,src:'lobby'})}});
  return [...map.values()].sort((a,b)=>(a.src==='lobby')-(b.src==='lobby')||String(a.name).localeCompare(String(b.name)));
}
async function duelToggleLobby(){
  try{if(Backend.inLobby)await Backend.leaveLobby();else await Backend.enterLobby()}catch(e){toast(e.message)}render();
}
function duelStartLocal(){
  duelOnlineStop();Backend.leaveLobby();
  const p=cur(),D=LS.duel;const nm=($('#d-name')&&$('#d-name').value.trim().slice(0,12))||'אורח';
  const other=COLORS.find(c=>c!==p.color)||'#2c5bd6';
  LS.duel={mode:'local',P:[{name:p.name,team:p.team,color:p.color,grade:p.grade,av:p.av||''},{name:nm,team:'',color:other,grade:D.grade}],res:[[],[]],status:'ready',coins:0};
  Backend.ping('duel');duelNext();
}
function duelTurn(D){return D.mode==='local'?(D.res[0].length<=D.res[1].length?0:1):D.me}
function duelNext(){
  const D=LS.duel;if(!D)return;if(D.kind==='race'&&typeof raceNext==='function')return raceNext(D);clearTimeout(DZ.timer);
  if(duelOver(D.res)){duelFinish();return}
  const k=duelTurn(D);
  if(D.mode==='online'&&D.res[k].length>D.res[1-k].length){D.status='wait';D.q=null;render();return}
  D.status='play';D.k=k;D.q=duelQ(D.P[k].grade,D.res[k].length,D.used||(D.used=new Set()));D.answered=false;D.chosen=null;D.t0=Date.now();D.last=null;
  render();
  if(D.q.type==='listen')setTimeout(()=>{if(LS.duel===D&&!D.answered)speak(D.q.w.en)},350);
  DZ.timer=setTimeout(()=>duelAnswer(-1),DUEL_SECS*1000);
}
function duelAnswer(i){
  const D=LS.duel;if(D&&D.kind==='race')return;if(!D||D.status!=='play'||D.answered)return;clearTimeout(DZ.timer);
  const q=D.q,ok=i===q.answer;D.answered=true;D.chosen=i;D.last={k:D.k,ok,dir:Math.random()<.5?-1:1,late:i<0};
  D.res[D.k]=D.res[D.k].concat(ok);
  if(D.mode==='online'||D.k===0){                 // only the signed-in student's answers earn points
    const p=cur();touchDay(p);p.answered++;p.todayCount++;
    if(ok){const g=questionPoints(q,0);addCoins(p,g);D.coins+=g;p.correct++;srsMark(p,q.key,true)}
    else srsMark(p,q.key,false);
    save(p);
  }
  if(D.mode==='online')Backend.updateDuel(D.id,{[D.me?'rb':'ra']:D.res[D.me]}).catch(e=>toast(e.message));
  render();
  if(ok&&q.w&&q.type!=='listen')setTimeout(()=>speak(q.w.en),500);
}
function duelFinish(){
  const D=LS.duel;if(D&&D.kind==='race'&&typeof raceFinish==='function')return raceFinish(D);if(!D||D.status==='done')return;clearTimeout(DZ.timer);D.status='done';
  const p=cur();let celebrate=false;
  if(D.mode==='online'){
    const my=duelScore(D.res[D.me]),their=duelScore(D.res[1-D.me]);
    D.outcome=D.quitOther||my>their?'win':my<their?'lose':'draw';
    if(p.duelDay!==dayStr()){p.duelDay=dayStr();p.duelN=0}
    if(D.outcome!=='lose'&&(p.duelN||0)<DUEL_DAILY){D.bonus=D.outcome==='win'?DUEL_WIN:DUEL_DRAW;addCoins(p,D.bonus);p.duelN=(p.duelN||0)+1}
    p.duels=(p.duels||0)+1;if(D.outcome==='win')p.duelWins=(p.duelWins||0)+1;save(p);
    Backend.updateDuel(D.id,{status:'done'}).catch(()=>{});
    celebrate=D.outcome==='win';
  }else{const a=duelScore(D.res[0]),b=duelScore(D.res[1]);D.winner=a>b?0:a<b?1:-1;celebrate=D.winner>=0}
  render();Backend.ping('menu');if(celebrate)confetti();
}
function duelExit(silent){
  const D=LS.duel;clearTimeout(DZ.timer);
  if(D&&D.mode==='online'&&D.id){
    if(D.status==='inviting')Backend.updateDuel(D.id,{status:'cancelled'}).catch(()=>{});
    else if(D.status!=='done')Backend.updateDuel(D.id,{status:'done',quit:Backend.uid}).catch(()=>{});
  }
  if(DZ.off){DZ.off();DZ.off=null}
  duelOnlineStop();Backend.leaveLobby();
  LS.duel=null;if(!silent){Backend.ping('menu');render()}
}

/* ---------- online: invite, accept, live updates ---------- */
async function duelInvite(uid){
  const m=(LS.duel&&LS.duel.status==='setup'&&duelCandidates().find(x=>x.uid===uid))||(UI.ldata&&UI.ldata.members.find(x=>x.uid===uid));if(!m)return;
  const p=cur(),race=!!(LS.duel&&LS.duel.status==='setup'&&LS.duel.kind==='race'&&typeof raceQs==='function');duelOnlineStop();Backend.leaveLobby();
  const rqs=race?raceQs(Math.min(p.grade,m.grade||p.grade)):null;
  try{
    const id=await Backend.createDuel({b:m.uid,bn:m.name,bt:m.team,bc:m.color,bg:m.grade,ba:m.av||'',...(race?{k:'race',rq:JSON.stringify(rqs)}:{})});
    LS.lesson=null;LS.flash=null;UI.tab='learn';
    LS.duel={mode:'online',id,me:0,P:[{name:p.name,team:p.team,color:p.color,grade:p.grade,av:p.av||''},{name:m.name,team:m.team||'',color:safeColor(m.color),grade:m.grade||p.grade,av:m.av||''}],res:[[],[]],status:'inviting',coins:0,t0:Date.now(),ouid:m.uid,chat:[[],[]],kind:race?'race':'pen',qs:rqs};
    DZ.off=Backend.watchDuel(id,duelOnSnap);Backend.ping('duel');render();window.scrollTo(0,0);
  }catch(e){toast(e.message)}
}
function duelOnSnap(d){
  const D=LS.duel;if(!D||D.mode!=='online'||!d||d.id!==D.id)return;
  if(D.status==='inviting'&&d.status==='invite'&&Date.now()-D.t0>5000&&!DZ.invOff)duelListen();
  if(D.status==='inviting'){
    if(d.status==='live'){D.status='ready';duelNext();return}
    if(d.status==='declined'||d.status==='cancelled'){toast(D.P[1].name+' לא יכול לשחק עכשיו');duelExit();return}
    return;
  }
  duelChatIn(D,(D.me?d.ca:d.cb)||[]);
  if(D.status==='done')return;
  if(d.status==='cancelled'){toast('ההזמנה בוטלה');duelExit();return}
  D.res[1-D.me]=(D.me?d.ra:d.rb)||[];
  if(d.status==='done'&&d.quit&&d.quit!==Backend.uid){D.quitOther=true;duelFinish();return}
  if(D.kind==='race'){if(typeof raceSnap==='function')raceSnap(D);return}
  if(D.status==='wait'){duelNext();return}
  if(duelOver(D.res)&&!(D.status==='play'&&D.answered)){duelFinish();return}
  const b=$('#duelBoard');if(b)b.outerHTML=duelBoard(D);
}
/* ---------- quick chat ---------- */
function duelChatIn(D,theirs){
  if(!D.chat)D.chat=[[],[]];const k=1-D.me,before=D.chat[k].length;D.chat[k]=theirs.slice(-CHAT_KEEP);
  if(theirs.length>before&&before>=0){const last=theirs[theirs.length-1];if(last&&CHAT[last.m]){D.pop={k,m:last.m,t:Date.now()};D.seen=D.seen||{};D.seenAt=D.seenAt||{};D.seen[k]=last.t;D.seenAt[k]=Date.now();setTimeout(duelChatRefresh,BUBBLE_MS+100)}}
  if(theirs.length!==before)duelChatRefresh();
}
function duelSay(m){
  const D=LS.duel;if(!D||D.mode!=='online'||!CHAT[m]||['inviting','setup'].includes(D.status))return;
  const now=Date.now();if(now-(D.lastSay||0)<CHAT_GAP)return;D.lastSay=now;
  if(!D.chat)D.chat=[[],[]];D.chat[D.me]=D.chat[D.me].concat({m,t:now}).slice(-CHAT_KEEP);
  D.pop={k:D.me,m,t:now};setTimeout(duelChatRefresh,BUBBLE_MS+100);
  Backend.updateDuel(D.id,{[D.me?'cb':'ca']:D.chat[D.me]}).catch(e=>toast(e.message));
  duelChatRefresh();
}
function duelChatRefresh(){const c=$('#duelChat');if(c&&LS.duel)c.outerHTML=duelChat(LS.duel);duelBoardRefresh()}
function duelChat(D){
  if(D.mode!=='online'||['inviting','setup'].includes(D.status))return '';
  const all=[];(D.chat||[[],[]]).forEach((arr,k)=>arr.forEach(e=>{if(CHAT[e.m])all.push({k,m:e.m,t:e.t||0})}));
  all.sort((a,b)=>a.t-b.t);
  const recent=all.slice(-5).map(e=>{const c=CHAT[e.m],mine=e.k===D.me;
    return `<div class="cmsg ${mine?'mine':''}"><small>${esc(mine?'אתם':D.P[e.k].name)}</small><span class="cbub">${c[2]} <span class="en">${say(c[0])}</span> <span class="che">${esc(c[1])}</span></span></div>`}).join('');
  const bd=$('#duelBoard'),boardSeen=bd&&bd.getBoundingClientRect().bottom>0;
  const fresh=D.pop&&Date.now()-D.pop.t<BUBBLE_MS&&D.pop.k!==D.me&&!boardSeen;
  return `<div class="dchat" id="duelChat">
    ${fresh?`<div class="cpop" style="--c:${safeColor(D.P[D.pop.k].color)}">${esc(D.P[D.pop.k].name)}: ${CHAT[D.pop.m][2]} <span class="en">${esc(CHAT[D.pop.m][0])}</span></div>`:''}
    <div class="clog">${recent||'<span class="muted" style="font-size:13px">שלחו הודעה ליריב. ההודעות באנגלית, עם תרגום.</span>'}</div>
    <div class="cbtns">${CHAT.map((c,i)=>`<button class="cbtn" data-act="d_say" data-m="${i}" title="${esc(c[1])}">${c[2]} <span class="en">${esc(c[0])}</span></button>`).join('')}</div></div>`;
}
function duelListen(){
  duelUnlisten();clearTimeout(DZ.retry);
  if(Backend.mode!=='cloud'||!cur())return;
  DZ.invOff=Backend.watchInvites(list=>{
    const now=Date.now();list.forEach(d=>{if(!DZ.first.has(d.id))DZ.first.set(d.id,now)});
    // ignore invites left over from long ago (generous window, the two clocks may differ)
    DZ.invites=list.filter(d=>!DZ.seen.has(d.id)&&now-(d.created||now)<1800000);
    // both pressed "duel" on each other: one side (smaller id) accepts the other's invite, the other just waits
    const D=LS.duel;
    if(D&&D.status==='inviting'&&D.ouid){const mutual=DZ.invites.find(d=>d.a===D.ouid);if(mutual&&String(Backend.uid)<String(D.ouid)){duelAccept(mutual.id);return}}
    showInvite();
  },()=>{DZ.invOff=null;DZ.retry=setTimeout(duelListen,15000)});   // a failed listener is dead: start a new one
}
const inviteFresh=d=>!DZ.seen.has(d.id)&&Date.now()-(DZ.first.get(d.id)||Date.now())<INVITE_MS;
function duelUnlisten(){clearTimeout(DZ.retry);if(DZ.invOff)DZ.invOff();DZ.invOff=null;DZ.invites=[];showInvite()}
function showInvite(){
  let L=document.getElementById('duelLayer');if(!L){L=document.createElement('div');L.id='duelLayer';document.body.appendChild(L)}
  clearTimeout(DZ.invT);
  DZ.invites=DZ.invites.filter(inviteFresh);
  const d=DZ.invites[0];
  if(!d){L.innerHTML='';return}
  if((LS.duel&&!['setup','inviting'].includes(LS.duel.status))||M||UI.view!=='hub'){L.innerHTML='';DZ.invT=setTimeout(showInvite,4000);return}
  L.innerHTML=`<div class="modal-bg"><div class="modal duelinv">
    <div class="dinv-ball">${I.ball}</div>
    <h2>${d.k==='race'?'הזמנה למרוץ שאלות!':'הזמנה לדו קרב!'}</h2>
    <p><b>${esc(d.an)}</b>${d.at?' ('+esc(d.at)+')':''} ${d.k==='race'?'מזמין אתכם למרוץ שאלות: אותה שאלה לשניכם, מי שעונה נכון ראשון מבקיע.':'מזמין אתכם לדו קרב פנדלים באנגלית. כל תשובה נכונה היא גול.'}</p>
    <div class="actions"><button class="btn green" data-act="d_accept" data-id="${esc(d.id)}">קבלה, בואו נשחק</button><button class="btn ghost" data-act="d_decline" data-id="${esc(d.id)}">לא עכשיו</button></div></div></div>`;
  DZ.invT=setTimeout(showInvite,15000);   // drops the card once the invite is 3 minutes old
}
async function duelAccept(id){
  const d=DZ.invites.find(x=>x.id===id);DZ.seen.add(id);showInvite();if(!d)return;
  try{await Backend.updateDuel(id,{status:'live'})}catch(e){toast(e.message);return}
  const O=LS.duel;if(O&&O.mode==='online'&&O.status==='inviting'){Backend.updateDuel(O.id,{status:'cancelled'}).catch(()=>{});if(DZ.off){DZ.off();DZ.off=null}}
  duelOnlineStop();Backend.leaveLobby();
  const p=cur();LS.lesson=null;LS.flash=null;UI.tab='learn';
  LS.duel={mode:'online',id,me:1,P:[{name:d.an,team:d.at||'',color:safeColor(d.ac),grade:d.ag||p.grade,av:d.aa||''},{name:p.name,team:p.team,color:p.color,grade:p.grade,av:p.av||''}],res:[d.ra||[],d.rb||[]],status:'ready',coins:0,chat:[d.ca||[],d.cb||[]],kind:d.k==='race'?'race':'pen',qs:d.k==='race'&&d.rq?JSON.parse(d.rq):null};
  DZ.off=Backend.watchDuel(id,duelOnSnap);Backend.ping('duel');duelNext();window.scrollTo(0,0);
}
function duelDecline(id){DZ.seen.add(id);showInvite();Backend.updateDuel(id,{status:'declined'}).catch(()=>{})}

/* ---------- render ---------- */
// The latest quick-chat line of player i, floating over that player's avatar for 3.5 s (both screens see it).
const BUBBLE_MS=3500;
function duelBubble(D,i){
  if(D.mode!=='online'||!D.chat)return '';
  const last=(D.chat[i]||[]).slice(-1)[0];if(!last||!CHAT[last.m])return '';
  const t=i===D.me?(D.lastSay||last.t):(D.seen&&D.seen[i]===last.t?D.seenAt[i]:0);
  if(!t||Date.now()-t>BUBBLE_MS)return '';
  const c=CHAT[last.m];
  return `<span class="sbub ${i===0?'s0':'s1'}" role="status"><span class="sbe">${c[2]}</span> <span class="en">${esc(c[0])}</span><small>${esc(c[1])}</small></span>`;
}
function duelBoardRefresh(){const b=$('#duelBoard');if(b&&LS.duel)b.outerHTML=duelBoard(LS.duel)}
function duelBoard(D){
  const k=D.status==='play'?D.k:-1;
  const side=i=>{const pl=D.P[i],r=D.res[i],n=Math.max(DUEL_ROUNDS,r.length+(k===i&&!D.answered?1:0),D.res[1-i].length);
    const dots=Array.from({length:n},(_,j)=>j<r.length?`<i class="${r[j]?'g':'m'}">${r[j]?'✓':'✗'}</i>`:`<i class="${j===r.length&&k===i?'now':''}"></i>`).join('');
    return `<div class="dside ${k===i?'active':''}"><div class="dname"><span class="crest sm dav" style="background:${safeColor(pl.color)}">${(typeof avatarInner==='function'?avatarInner(pl):esc(initial(pl.name)))}${duelBubble(D,i)}</span>
      <div><b>${esc(pl.name)}</b><div class="muted" style="font-size:12px">${pl.team?esc(pl.team)+' · ':''}כיתה ${GRADES[pl.grade]||''}</div></div></div>
      <div class="dshots">${dots}</div></div>`};
  return `<div class="dboard" id="duelBoard">${side(0)}<div class="dscore num" dir="ltr">${duelScore(D.res[0])} : ${duelScore(D.res[1])}</div>${side(1)}</div>`;
}
function duelScene(D){
  const L=D.last,shooter=L?L.k:D.k,keeperColor=safeColor(D.P[1-(shooter||0)].color);
  const cls=L?(L.ok?'goal':'save'):'';const dir=L?L.dir:1;
  // crowd behind the goal: a fixed pseudo-random pattern so it does not jump between renders
  let sd=7,crowd='';const rnd=()=>(sd=(sd*9301+49297)%233280)/233280,cc=['#ffcf5a','#e85d5d','#dfe8f2','#4f8cff','#45c47a','#b07cff'];
  for(let i=0;i<150;i++){const x=(rnd()*300).toFixed(1),y=(14+rnd()*66).toFixed(1);crowd+=`<rect x="${x}" y="${y}" width="3.2" height="3.6" rx="1" fill="${cc[i%cc.length]}"/><circle cx="${(+x+1.6).toFixed(1)}" cy="${(y-1.6).toFixed(1)}" r="1.4" fill="#e9b48f"/>`}
  const stripes=Array.from({length:8},(_,i)=>{const x0=i*37.5,x1=x0+37.5,f=v=>(150+(v-150)*.82).toFixed(1);return i%2?`<path d="M${f(x0)} 108L${f(x1)} 108L${x1} 160L${x0} 160Z" fill="#000" fill-opacity=".07"/>`:''}).join('');
  return `<div class="dscene ${cls}" style="--dir:${dir}">
    <svg viewBox="0 0 300 160" role="img" aria-label="${L?(L.ok?'גול':'הצלה'):'השער'}">
      <defs><linearGradient id="dSt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070d16"/><stop offset=".18" stop-color="#1b2836"/><stop offset="1" stop-color="#26364a"/></linearGradient>
        <linearGradient id="dGr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d6a3b"/><stop offset="1" stop-color="#2f9655"/></linearGradient>
        <radialGradient id="dLt" cx=".5" cy="0" r=".5"><stop offset="0" stop-color="#fff8d8" stop-opacity=".9"/><stop offset="1" stop-color="#fff8d8" stop-opacity="0"/></radialGradient>
        <radialGradient id="dBl" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#eee"/><stop offset="1" stop-color="#8a8a8a"/></radialGradient>
        <linearGradient id="dKs" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
        <pattern id="dNet" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H8M0 0V8" stroke="#fff" stroke-opacity=".32" stroke-width=".8"/></pattern></defs>
      <rect width="300" height="92" fill="url(#dSt)"/>${crowd}<rect width="300" height="92" fill="#060c14" fill-opacity=".35"/>
      <ellipse cx="60" cy="4" rx="46" ry="22" fill="url(#dLt)"/><ellipse cx="240" cy="4" rx="46" ry="22" fill="url(#dLt)"/>
      <rect y="92" width="300" height="16" fill="#1f4fbf"/><rect y="92" width="150" height="16" fill="#178a49"/>
      <text x="75" y="103.5" text-anchor="middle" font-family="Oxanium,monospace" font-weight="800" font-size="9" fill="#fff" opacity=".9">ENGLISH</text><text x="225" y="103.5" text-anchor="middle" font-family="Oxanium,monospace" font-weight="800" font-size="9" fill="#fff" opacity=".9">LEAGUE</text>
      <rect y="108" width="300" height="52" fill="url(#dGr)"/>${stripes}
      <path d="M20 118h260" stroke="#fff" stroke-opacity=".75" stroke-width="2"/><path d="M95 118l-8 22h126l-8-22" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6"/>
      <ellipse cx="150" cy="150" rx="4" ry="1.8" fill="#fff" fill-opacity=".85"/>
      <path d="M64 120l6 4h160l6-4z" fill="#000" fill-opacity=".2"/>
      <g class="dnet"><path d="M60 118L72 108V30L60 20zM240 118l-12-10V30l12-10z" fill="url(#dNet)"/><rect x="72" y="30" width="156" height="78" fill="#0a140f" fill-opacity=".35"/><rect x="72" y="30" width="156" height="78" fill="url(#dNet)"/>
        <path d="M60 20L72 30H228L240 20z" fill="url(#dNet)"/><path d="M72 108V30H228V108" fill="none" stroke="#cfd8d2" stroke-opacity=".6" stroke-width="1.2"/></g>
      <path d="M62 120V22h180v98" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="6" stroke-linejoin="round"/>
      <path d="M60 118V20h180v98" fill="none" stroke="#fafafa" stroke-width="6" stroke-linejoin="round"/>
      <g class="dkeeper"><g class="dkready ${L?'still':''}"><ellipse cx="150" cy="118" rx="13" ry="2.5" fill="#000" fill-opacity=".25"/>
        <rect x="141" y="100" width="7" height="17" rx="3" fill="#e9b48f"/><rect x="152" y="100" width="7" height="17" rx="3" fill="#e9b48f"/><rect x="141" y="107" width="7" height="10" rx="2" fill="#20262e"/><rect x="152" y="107" width="7" height="10" rx="2" fill="#20262e"/>
        <path d="M139 116h10v3h-11zM151 116h10l1 3h-11z" fill="#111"/><rect x="139" y="95" width="22" height="9" rx="3" fill="#111a24"/>
        <path d="M139 77l-12 6M161 77l12 6" stroke="${keeperColor}" stroke-width="6" stroke-linecap="round"/><circle cx="125" cy="84" r="4.5" fill="#ff8a3d" stroke="#b9531c" stroke-width=".8"/><circle cx="175" cy="84" r="4.5" fill="#ff8a3d" stroke="#b9531c" stroke-width=".8"/>
        <path d="M137 79q0-5 5-5h16q5 0 5 5l-2 19h-22z" fill="${keeperColor}"/><path d="M137 79q0-5 5-5h16q5 0 5 5l-2 19h-22z" fill="url(#dKs)"/>
        <circle cx="150" cy="65" r="8.5" fill="#e9b48f"/><path d="M141.5 64.5a8.5 8.5 0 0 1 17 0q-3.5-2.4-8.5-2.4t-8.5 2.4z" fill="#2b1d14"/><circle cx="147" cy="66" r="1" fill="#1a1a1a"/><circle cx="153" cy="66" r="1" fill="#1a1a1a"/></g></g>
      <ellipse class="dshadow" cx="151" cy="151" rx="9" ry="2.6" fill="#000" fill-opacity=".35"/>
      <g class="dball"><circle cx="150" cy="142" r="9" fill="url(#dBl)" stroke="#333" stroke-width="1"/><path d="M150 137.2l4 2.9-1.5 4.6h-5l-1.5-4.6z" fill="#1a1a1a"/>
        <path d="M150 137.2v-4M154 140.1l4-1.3M152.5 144.7l2.3 3.3M147.5 144.7l-2.3 3.3M146 140.1l-4-1.3" stroke="#1a1a1a" stroke-width="1"/></g>
    </svg>${L?`<div class="dbig ${L.ok?'ok':'no'}">${L.ok?'גול!':L.late?'נגמר הזמן':'הצלה!'}</div>`:''}</div>`;
}
function duelPrompt(q){
  if(q.type==='en2he')return `<span class="qword en">${say(q.w.en)}</span>`;
  if(q.type==='he2en')return `<span class="qword">${esc(q.w.he)}</span>`;
  if(q.type==='listen')return `<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><button class="speak big" data-act="speak" data-t="${esc(q.w.en)}" aria-label="השמעה">${I.speaker}</button><span class="muted">לחצו כדי לשמוע</span></div>`;
  if(q.type==='grammar'){const parts=q.g.s.split('___');return `<span class="qsent en">${sayWords(parts[0])}<span class="blank"></span>${sayWords(parts[1]||'')}</span>`}
  if(q.type==='missing'){const wd=q.w.en.split('').map((c,i)=>i===q.idx?'<span class="gap">_</span>':esc(c)).join('');return `<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><span class="qword en" dir="ltr">${wd}</span><span class="muted">${esc(q.w.he)}</span></div>`}
  if(q.type==='opp')return `<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><span class="muted">מה ההפך של</span><span class="qword en">${say(q.word)}</span></div>`;
  if(q.type==='odd')return `<div class="muted" style="font-size:18px">איזו מילה לא שייכת לשאר?</div>`;
  return '';
}
function duelSolution(q){
  if(q.w)return `<span class="en"><b>${say(q.w.en)}</b></span> = ${esc(q.w.he)}`;
  if(q.type==='grammar')return `<span class="en">${sayWords(q.g.s.replace('___',q.g.o[q.g.a]))}</span>`;
  if(q.type==='opp')return `<span class="en"><b>${say(q.it.a)}</b> &harr; <b>${say(q.it.o)}</b></span>`;
  if(q.type==='odd')return `<span class="en"><b>${say(q.odd)}</b></span> שייכת ל${esc(q.other.he)}. השאר הן ${esc(q.cat.he)}.`;
  return '';
}
function renderDuelSetup(){
  const D=LS.duel,cloud=Backend.mode==='cloud';
  return `<div class="duelsetup">
    <div class="section-title"><h2>${D.kind==='race'?'⚡ מרוץ שאלות':'דו קרב פנדלים'}</h2><button class="btn small ghost" data-act="d_exit">חזרה</button></div>
    ${typeof raceQs==='function'?`<div class="seg dkind"><button class="chip" aria-pressed="${D.kind!=='race'}" data-act="d_kind" data-k="pen">⚽ פנדלים</button><button class="chip" aria-pressed="${D.kind==='race'}" data-act="d_kind" data-k="race">⚡ מרוץ שאלות</button></div>`:''}
    ${D.kind==='race'?`<p class="muted" style="margin-top:0">אותה שאלה מופיעה לשניכם באותו רגע. מי שעונה נכון ראשון מבקיע. ${RACE_N} שאלות, ${RACE_SECS} שניות לכל שאלה. על מסך אחד: שחקן 1 עונה במקשים 1–4 ושחקן 2 במקשים 7, 8, 9, 0 (או בנגיעה).</p>`:`<p class="muted" style="margin-top:0">כל שחקן בועט ${DUEL_ROUNDS} פנדלים. כל בעיטה היא שאלה באנגלית ברמה של הכיתה שלו: תשובה נכונה תוך ${DUEL_SECS} שניות היא גול. בתיקו ממשיכים לבעיטות הכרעה. השאלות נעשות קשות יותר מבעיטה לבעיטה.</p>`}
    <div class="duelopts">
      ${duelOnlineBox()}
      <form class="box" id="duelForm" novalidate>
        <h3>על המחשב הזה</h3>
        <p class="muted" style="font-size:14px;margin:0 0 10px">${D.kind==='race'?'שני שחקנים מול מסך אחד, עונים יחד.':'שני שחקנים מול מסך אחד, כל אחד בתורו.'}</p>
        <div class="field"><label for="d-name">שם החבר</label><input id="d-name" maxlength="12" autocomplete="off" value="${esc(D.name)}" placeholder="לדוגמה: נועם"></div>
        <div class="field"><label>הכיתה של החבר</label><div class="gradepick">${[4,5,6,7,8,9].map(g=>`<button type="button" aria-pressed="${D.grade===g}" data-act="d_grade" data-g="${g}">${GRADES[g]}</button>`).join('')}</div></div>
        <button class="btn primary" type="submit">${I.ball}מתחילים</button>
        <p class="muted" style="font-size:12px;margin:8px 0 0">נקודות מקבלים רק על התשובות של ${esc(cur().name)}.</p>
      </form>
      <div class="box">
        <h3>חבר מהליגה, כל אחד מהמחשב שלו</h3>
        <p class="muted" style="font-size:14px">${cloud?`נכנסים לליגה, ולוחצים <b>דו קרב</b> ליד חבר שמחובר עכשיו (נקודה ירוקה). החבר מקבל הזמנה, ושניכם בועטים באותו זמן.<br>ניצחון ‎+${DUEL_WIN}, תיקו ‎+${DUEL_DRAW} (עד ${DUEL_DAILY} דו קרבות ביום), ועוד נקודות על כל תשובה נכונה.`:'דו קרב מרחוק יעבוד כשהאתר מחובר לשרת.'}</p>
        ${cloud?`<button class="btn green" data-act="d_toLeague">לליגה עם החברים</button>`:''}
      </div>
    </div></div>`;
}
function duelOnlineBox(){
  if(Backend.mode!=='cloud')return `<div class="box donline"><h3>דו קרב מול מי שמחובר</h3><p class="muted" style="margin:0;font-size:14px">כשהאתר מחובר לשרת יופיעו כאן כל מי שמחובר עכשיו.</p></div>`;
  const list=duelCandidates(),inL=Backend.inLobby;
  const tag=c=>c.src==='lobby'?'<span class="status">מחפש יריב</span>':c.src==='both'?'<span class="status">מהליגה · מחפש יריב</span>':'<span class="status">מהליגה</span>';
  const rows=list.map(c=>`<div class="openrow"><span class="crest sm" style="background:${safeColor(c.color)}">${(typeof avatarInner==='function'?avatarInner(c):esc(initial(c.name)))}<i class="pdot on"></i></span>
      <div style="min-width:0"><b>${esc(c.name)}</b> ${tag(c)}<div class="muted" style="font-size:12px">${c.team?esc(c.team)+' · ':''}כיתה ${GRADES[c.grade]||''}${c.act==='duel'?' · בדו קרב':c.act==='match'?' · במשחק':''}</div></div>
      <button class="btn small green" data-act="d_invite" data-u="${esc(c.uid)}">דו קרב</button></div>`).join('');
  return `<div class="box donline">
    <div class="section-title" style="margin-bottom:6px"><h3 style="margin:0">דו קרב מול מי שמחובר <span class="num muted" style="font-size:14px">(${list.length})</span></h3>
      <button class="btn small ${inL?'green':'primary'}" data-act="d_lobby" aria-pressed="${inL}">${inL?'מחפש יריב… (לחצו להפסקה)':'אני מחפש יריב'}</button></div>
    <p class="muted" style="font-size:13px;margin:0 0 8px">${inL?'כל מי שנכנס עכשיו לדו קרב רואה אתכם ברשימה ויכול להזמין. ההזמנה תקפוץ אצלכם על המסך.':'מופיעים כאן חברים מהליגות שלכם שמחוברים, וכל מי שלחץ "אני מחפש יריב". לחצו גם אתם כדי שיוכלו למצוא אתכם.'}</p>
    ${rows||`<p class="muted" style="margin:0;font-size:14px">${DZ.fLoading&&!DZ.friends.length?'מחפשים מי מחובר...':'אין כרגע אף אחד מחובר. לחצו "אני מחפש יריב" וחכו להזמנה, או שלחו לחבר את הקישור לאתר.'}</p>`}
  </div>`;
}
function renderDuel(){
  const D=LS.duel;
  if(D.status==='setup')return renderDuelSetup();
  if(D.kind==='race'&&D.status!=='inviting'&&typeof renderRace==='function')return renderRace(D);
  const head=`<div class="lhead"><button class="btn small ghost" data-act="d_exit">${D.status==='done'?'סיום':'יציאה'}</button><b>${D.kind==='race'?'⚡ מרוץ שאלות':'דו קרב פנדלים'}</b><span class="combo off">${D.mode==='online'?'בזמן אמת':'על מחשב אחד'}</span></div>`;
  if(D.status==='inviting'){
    return `<div class="lesson">${head}<div class="qcard" style="text-align:center"><div class="dinv-ball spin">${I.ball}</div>
      <h2>מחכים ש${esc(D.P[1].name)} יקבל את ההזמנה...</h2><p class="muted">ההזמנה קופצת אצלו על המסך (גם אם הוא באמצע תרגול). אם שניכם הזמנתם זה את זה, המשחק יתחיל לבד. אם אין תגובה, בטלו ונסו שוב.</p>
      <button class="btn ghost" data-act="d_exit">ביטול ההזמנה</button></div></div>`;
  }
  let main='';
  if(D.status==='done'){
    let title,sub='';
    if(D.mode==='online'){title=D.outcome==='win'?'ניצחתם בדו קרב!':D.outcome==='lose'?D.P[1-D.me].name+' ניצח הפעם':'תיקו!';if(D.quitOther)sub=D.P[1-D.me].name+' עזב את המשחק.'}
    else title=D.winner<0?'תיקו!':D.P[D.winner].name+' ניצח!';
    const rewards=[];if(D.coins)rewards.push(['נקודות מתשובות נכונות',D.coins]);if(D.bonus)rewards.push([D.outcome==='win'?'בונוס ניצחון':'בונוס תיקו',D.bonus]);
    main=`<div class="qcard summary" style="padding-top:18px"><h2 style="font-size:30px">${esc(title)}</h2>${sub?`<p class="muted">${esc(sub)}</p>`:''}
      <div class="bigscore num" dir="ltr">${duelScore(D.res[0])} : ${duelScore(D.res[1])}</div>
      ${rewards.length?`<div class="reward-list">${rewards.map(r=>`<div><span>${r[0]}</span><b>+${r[1]}</b></div>`).join('')}</div>`:''}
      ${D.mode==='online'&&D.outcome!=='lose'&&!D.bonus?`<p class="muted" style="font-size:13px">בונוס ניצחון ניתן עד ${DUEL_DAILY} פעמים ביום.</p>`:''}
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        ${D.mode==='local'?`<button class="btn green" data-act="d_again">דו קרב חוזר</button>`:`<button class="btn green" data-act="d_toLeague">דו קרב נוסף מהליגה</button>`}
        <button class="btn ghost" data-act="d_exit">חזרה ללימוד</button></div></div>`;
  }else if(D.status==='wait'){
    main=`<div class="qcard" style="text-align:center"><div class="dinv-ball spin">${I.ball}</div><h3>מחכים ש${esc(D.P[1-D.me].name)} יבעט...</h3>
      <p class="muted">הבעיטה שלכם נרשמה. ברגע שהיריב יענה, ממשיכים.</p></div>`;
  }else if(D.status==='play'){
    const q=D.q,pl=D.P[D.k];const el=Math.min(DUEL_SECS,(Date.now()-D.t0)/1000);
    const opts=`<div class="opts">${q.options.map((o,i)=>{let c='';if(D.answered){if(i===q.answer)c='right';else if(i===D.chosen)c='wrong'}
      return `<button class="opt ${c}" data-act="d_opt" data-i="${i}" ${D.answered?'disabled':''}><span class="k">${i+1}</span>${optLabel(q,o,!D.answered&&(q.type==='listen'||q.hideSay))}</button>`}).join('')}</div>`;
    const turn=D.mode==='local'?`<div class="dturn" style="--c:${safeColor(pl.color)}">הבעיטה של <b>${esc(pl.name)}</b> · כיתה ${GRADES[pl.grade]}</div>`:'';
    const fb=D.answered?`<div class="feedback ${D.last.ok?'ok':'no'}"><div><b>${D.last.ok?'גול!':D.last.late?'נגמר הזמן':'השוער עצר'}</b><p>${duelSolution(q)}</p></div>
      <button class="btn ${D.last.ok?'green':'primary'}" data-act="d_next">${duelOver(D.res)?'לתוצאה':D.mode==='local'?'לבעיטה של '+esc(D.P[duelTurn(D)].name):'לבעיטה הבאה'} &larr;</button></div>`:'';
    main=`${turn}<div class="qcard"><div class="qtype"><span>${TYPE_INFO[q.type].name} · ${DIFF[q.d].name}</span><span class="num">בעיטה ${D.res[D.k].length+(D.answered?0:1)}</span></div>
      ${D.answered?'':`<div class="dtimer"><i style="animation-duration:${DUEL_SECS}s;animation-delay:-${el.toFixed(2)}s"></i></div>`}
      <div class="qprompt">${duelPrompt(q)}</div>${opts}${fb}</div>`;
  }
  return `<div class="lesson duel">${head}${duelBoard(D)}${D.status==='play'||D.status==='done'?duelScene(D):''}${main}${duelChat(D)}</div>`;
}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="d_"]');if(!el)return;
  const D=LS.duel;
  switch(el.dataset.act){
    case 'd_opt':duelAnswer(+el.dataset.i);break;
    case 'd_next':duelNext();break;
    case 'd_exit':if(D&&D.mode==='online'&&(D.status==='play'||D.status==='wait')&&!confirm('לצאת באמצע? היריב ינצח.'))break;duelExit();break;
    case 'd_again':{const P=D.P;LS.duel={mode:'local',P,res:[[],[]],status:'ready',coins:0};duelNext();break}
    case 'd_grade':D.grade=+el.dataset.g;D.name=($('#d-name')||{}).value||D.name;render();break;
    case 'd_kind':if(D&&D.status==='setup'){D.kind=el.dataset.k==='race'?'race':'pen';UI.duelKind=D.kind;D.name=($('#d-name')||{}).value||D.name;render()}break;
    case 'd_toLeague':duelExit(true);UI.tab='league';UI.league='friends';render();break;
    case 'd_invite':duelInvite(el.dataset.u);break;
    case 'd_lobby':duelToggleLobby();break;
    case 'd_say':duelSay(+el.dataset.m);break;
    case 'd_accept':duelAccept(el.dataset.id);break;
    case 'd_decline':duelDecline(el.dataset.id);break;
  }
});
document.addEventListener('submit',e=>{if(e.target.id==='duelForm'){e.preventDefault();if(LS.duel&&LS.duel.kind==='race'&&typeof raceStartLocal==='function')raceStartLocal(($('#d-name')&&$('#d-name').value.trim().slice(0,12))||'אורח');else duelStartLocal()}});
document.addEventListener('input',e=>{if(e.target.id==='d-name'&&LS.duel&&LS.duel.status==='setup')LS.duel.name=e.target.value});
document.addEventListener('keydown',e=>{
  const D=LS.duel;if(!D||D.kind==='race'||UI.tab!=='learn'||UI.view!=='hub'||e.target.tagName==='INPUT'||D.status!=='play')return;
  if(!D.answered&&/^[1-4]$/.test(e.key)){const i=+e.key-1;if(i<D.q.options.length)duelAnswer(i)}
  else if(D.answered&&e.key==='Enter'){e.preventDefault();duelNext()}
});
