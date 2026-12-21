/* broadcast.js v1: TV-style touches for the live match:
   1) line-up card before kick-off (both teams, shirt numbers, captain), tap to skip;
   2) instant replay after every goal (the last 3 seconds, slow motion, with a label), tap to skip. */
(function(){
  const REC_MS=50,KEEP=64;let rec=[],lastCel=null,iv=0;
  const q=(id)=>document.getElementById(id);
  const snap=()=>({b:[M.ball.x,M.ball.y,M.ball.z||0],a:M.mine.concat(M.theirs).map(p=>[p.x,p.y,p.face,p.phase,p.spd,p.kick,p.hurt])});
  function useSnap(s){const bk=snap();M.ball.x=s.b[0];M.ball.y=s.b[1];M.ball.z=s.b[2];M.mine.concat(M.theirs).forEach((p,i)=>{const a=s.a[i];p.x=a[0];p.y=a[1];p.face=a[2];p.phase=a[3];p.spd=a[4];p.kick=a[5];p.hurt=a[6]});return bk}

  // ---- instant replay ----
  function startReplay(frames,side){
    if(!M||!frames||frames.length<10||M.rp)return;
    const was=M.running;M.running=false;M.rp={f:frames,i:0,t:performance.now(),was};
    let lab=q('rpLab');if(!lab){lab=document.createElement('div');lab.id='rpLab';const box=document.querySelector('.canvas-box');(box||document.body).appendChild(lab)}
    lab.innerHTML='🎬 הילוך חוזר <small>(לחצו לדילוג)</small>';lab.className=side?'sad':'';lab.onclick=stopReplay;
  }
  function stopReplay(){
    if(!M||!M.rp)return;const r=M.rp;M.rp=null;const lab=q('rpLab');if(lab)lab.remove();
    if(!M.over&&r.was)M.running=true;
  }
  function tick(){
    if(!M||!M.live||!M.mine){rec=[];return}
    if(M.rp){const r=M.rp,k=Math.floor((performance.now()-r.t)/(REC_MS/.55));if(k>=r.f.length){stopReplay()}else r.i=k;return}
    if(M.over)return;
    // goal celebration just started: keep the last 3 seconds, replay them when the celebration ends
    if(M.cel&&M.cel!==lastCel){lastCel=M.cel;const c=M.cel,frames=rec.slice(-KEEP);
      setTimeout(()=>{if(M&&M.cel===c&&!M.over)startReplay(frames,c.side)},(c.dur||3800)-200)}
    else if(!M.cel||performance.now()-M.cel.t>(M.cel.dur||2600))if(M.running&&!M.shooting)rec.push(snap());
    if(rec.length>KEEP*2)rec=rec.slice(-KEEP);
  }
  const od=window.draw;
  if(typeof od==='function')window.draw=function(){
    if(M&&M.rp&&M.rp.f[M.rp.i]){const bk=useSnap(M.rp.f[M.rp.i]);try{return od.apply(this,arguments)}finally{useSnap(bk)}}
    return od.apply(this,arguments)};

  // ---- line-up card ----
  function lineup(){
    if(!M||!M.live)return;const p=cur();
    const was=M.running;M.running=false;
    const cid=typeof capOf==='function'?capOf(p):null;
    const row=(arr,names)=>arr.map((pl,k)=>`<li><b>${pl.num||''}</b> ${esc((names&&names[k])||pl.name||'')}${names&&p.players[k]&&p.players[k].id===cid?' <span class="cb">C</span>':''}${pl.gk?' 🧤':''}</li>`).join('');
    const ov=document.createElement('div');ov.id='luBox';
    ov.innerHTML=`<div class="lucard"><div class="luh">⚽ הרכבים</div><div class="lucols">
      <div><h4>${esc(p.team||'הקבוצה שלכם')}</h4><ul>${row(M.mine,p.players.map(x=>x.name))}</ul></div>
      <div class="luvs">נגד</div>
      <div><h4>${esc(M.opp.name)}</h4><ul>${row(M.theirs)}</ul></div></div>
      <button class="btn primary" id="luGo" type="button">לשריקת הפתיחה! ▶</button></div>`;
    document.body.appendChild(ov);
    let done=false;const go=()=>{if(done)return;done=true;ov.remove();if(M&&!M.over)M.running=was!==false;};
    q('luGo').onclick=go;setTimeout(go,6000);
  }
  const sm=window.startMatch;
  if(typeof sm==='function')window.startMatch=function(){const r=sm.apply(this,arguments);try{if(M&&M.live&&!localStorage.noLineup)setTimeout(lineup,0)}catch(e){console.warn(e)}return r};
  iv=setInterval(tick,REC_MS);
  window.bcStopReplay=stopReplay;
})();

/* score + clock bug: a small always-visible scoreboard over the pitch (the normal board can sit under the status bar or scroll away in the installed app) */
(function(){
  let bug=null;
  function upd(){
    if(typeof M==='undefined'||!M||!M.mine||!document.body.classList.contains('in-match')){if(bug){bug.remove();bug=null}return}
    if(!bug){bug=document.createElement('div');bug.id='scBug';bug.dir='ltr';document.body.appendChild(bug)}
    const mn=Math.min(90,Math.floor(M.minute||0));
    const html=`<i style="background:${M.mine[0].col}"></i><b>${M.score[0]}</b><span>${mn}'</span><b>${M.score[1]}</b><i style="background:${M.theirs[0].col}"></i>`;
    if(bug._h!==html){bug._h=html;bug.innerHTML=html}
    // only when the normal board is not comfortably visible (under the status bar, scrolled away, or hidden)
    const bd=document.querySelector('.match-wrap .board'),r=bd&&bd.getBoundingClientRect();
    const pr=bug._p||(bug._p=Object.assign(document.createElement('div'),{style:'position:fixed;top:0;visibility:hidden;padding-top:env(safe-area-inset-top,0px)'}));if(!pr.isConnected)document.body.appendChild(pr);
    const safe=parseFloat(getComputedStyle(pr).paddingTop)||0;
    const vis=r&&r.width>0&&r.top>=safe&&r.bottom<=innerHeight*.6;
    bug.style.display=vis?'none':'flex'
  }
  setInterval(upd,250);
})();

/* confidence pill: what the next right / wrong answer is worth, so the chances feel fair and readable */
(function(){
  let el=null;
  setInterval(()=>{
    if(typeof M==='undefined'||!M||!M.mine||!document.body.classList.contains('in-match')){if(el){el.remove();el=null}return}
    const box=document.querySelector('.canvas-box');if(!box)return;
    if(!el||!el.isConnected){el=document.createElement('div');el.id='cfBar';box.appendChild(el)}
    const train=localStorage.lvTrain==='1',up=Math.round(rightBonus()*100),dn=Math.round(wrongPen((M.wrongN||0)+1)*100);
    const h=train?'🏋️ אימון: בלי עונשים':`🎯 נכונה <b class="g">+${up}%</b> · שגויה <b class="r">−${dn}%</b>`;
    if(el._h!==h){el._h=h;el.innerHTML=h}
  },400);
})();
