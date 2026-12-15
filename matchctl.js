"use strict";
/* ============ MATCH CONTROLS + EXTRA ANIMATIONS ============
   Keyboard (arrows) and touch (swipe / drag) for the whole match:
   - Open play: hold the arrows (or drag a finger on the pitch) to run your marked player. Stay close to the ball
     while the other team has it and you win it back ("חטיפה"), which also builds pressure towards an extra chance.
   - Your move: left = short pass, right = dribble, up = long ball (or swipe the same way).
   - Shot / dive: left / up / right choose the corner (Enter or Space confirms); swipe on the goal picks at once.
   - Question: up/down move between the answers, Enter picks; 1-4 pick directly.
   - Tackle / power meter: space, Enter or the down arrow (or tap).
   Extra drawing: corner flags, dust puffs, a ring under your player, a REPLAY tag after your goal, screen shake. */
const MC={keys:{},kb:-1,ctx:'',tick:null,drag:null,sx:0,sy:0};
const ARROWS=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'];
function mcCtx(){
  if(!M||M.over)return '';
  if(M.tackle&&!M.tackle.done)return 'tackle';
  if(M.chance)return M.chance.meter&&M.chance.pow==null?'meter':M.chance.shot?'after':'c'+M.chance.phase;
  if(M.move)return 'move';
  return 'play';
}
function mcClick(sel){const b=document.querySelector(sel);if(b&&!b.disabled){b.click();return true}return false}
function mcMark(btns,i){btns.forEach((b,j)=>b.classList.toggle('kb',j===i))}

/* ---------- keyboard ---------- */
document.addEventListener('keydown',e=>{
  if(!M||e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'||e.ctrlKey||e.metaKey||e.altKey)return;
  const k=e.key,cx=mcCtx();
  if(ARROWS.includes(k))e.preventDefault();
  if(cx!==MC.ctx){MC.ctx=cx;MC.kb=-1}
  if(cx==='play'){if(ARROWS.includes(k)){MC.keys[k]=true;mcSteer()}return}
  if(e.repeat)return;
  if(cx==='move'){const m={ArrowLeft:'pass',ArrowRight:'drib',ArrowUp:'long',ArrowDown:'pass'}[k];if(m)mpPick(m);return}
  if(cx==='tackle'){if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();tackleDo(false)}return}
  if(cx==='meter'){if(k==='ArrowDown'||k==='ArrowUp')powStop(M.chance);return}
  if(cx==='cq'){
    const bs=[...document.querySelectorAll('#chanceLayer .opt')],C=M.chance;
    if(!C.answered){
      if(k==='ArrowDown'||k==='ArrowRight'){MC.kb=Math.min(bs.length-1,MC.kb+1);mcMark(bs,MC.kb)}
      else if(k==='ArrowUp'||k==='ArrowLeft'){MC.kb=Math.max(0,MC.kb-1);mcMark(bs,MC.kb)}
      else if(/^[1-9]$/.test(k)&&bs[+k-1])bs[+k-1].click();
      else if((k==='Enter'||k===' ')&&MC.kb>=0&&bs[MC.kb]){e.preventDefault();bs[MC.kb].click()}
    }else if(k==='Enter'||k===' '||k==='ArrowRight'||k==='ArrowLeft'){e.preventDefault();mcClick('[data-act="toShoot"]')}
    return}
  if(cx==='cshoot'){
    const bs=[...document.querySelectorAll('#chanceLayer .zones button')];if(!bs.length)return;
    const z={ArrowLeft:0,ArrowUp:1,ArrowRight:2}[k];
    if(z!==undefined){MC.kb=z;mcMark(bs,z)}
    else if((k==='Enter'||k===' ')&&MC.kb>=0){e.preventDefault();bs[MC.kb].click()}
    return}
  if(cx==='after'){if(k==='Enter'||k===' '||k==='ArrowRight'||k==='ArrowLeft'){e.preventDefault();mcClick('[data-act="afterShot"]')}}
});
document.addEventListener('keyup',e=>{if(ARROWS.includes(e.key)){delete MC.keys[e.key];mcSteer()}});
window.addEventListener('blur',()=>{MC.keys={};mcSteer()});

/* ---------- steering (keys or a finger dragged on the pitch) ---------- */
function mcNearest(){let b=1,bd=9;for(let i=1;i<5;i++){const d=Math.hypot(M.mine[i].x-M.ball.x,M.mine[i].y-M.ball.y);if(d<bd){bd=d;b=i}}return b}
function mcSteer(v){
  if(!M)return;
  let x=0,y=0;
  if(v){x=v.x;y=v.y}else{const K=MC.keys;x=(K.ArrowRight?1:0)-(K.ArrowLeft?1:0);y=(K.ArrowDown?1:0)-(K.ArrowUp?1:0)}
  const n=Math.hypot(x,y);if(n>1){x/=n;y/=n}
  if(M.flip)x=-x;    // the pitch may be mirrored after half time
  const on=!!(x||y);
  if(on&&(!M.ctlP||performance.now()>(M.ctlUntil||0)))M.ctlP=mcNearest();
  M.ctl=on?{x,y}:null;if(on)M.ctlUntil=performance.now()+1800;
}
// Win the ball back: stay on the ball for about 0.7 s while they have it
function mcTick(){
  if(!M||M.over||!M.ctl||!M.running||M.chance||M.move||M.tackle||M.shooting||(M.cel&&performance.now()-M.cel.t<(M.cel.dur||2600))){if(M)M.stealT=0;return}
  const pl=M.mine[M.ctlP||0];if(!pl)return;
  const d=Math.hypot(pl.x-M.ball.x,pl.y-M.ball.y);
  if(M.poss===1&&d<.07){M.stealT=(M.stealT||0)+.1;
    if(M.stealT>=.7&&(M.steals||0)<4&&M.minute>=(M.stealCd||0)){
      M.stealT=0;M.steals=(M.steals||0)+1;M.stealCd=M.minute+9;M.poss=0;M.holder=M.ctlP;M.holdT=1.2;
      M.press=Math.min(2,(M.press||0)+1);M.tgt={x:Math.min(.8,pl.x+.15),y:pl.y};pl.kick=performance.now();
      showBanner('👟 חטפתם את הכדור!');setLog(Math.floor(M.minute)+"' "+pl.name+' חטף את הכדור בריצה!');
      fx('sfx','kick');mcShake(1);if(typeof wkAdd==='function'){const p=cur();wkAdd(p,'s');save(p)}
      mcPuff(pl,10)}
  }else M.stealT=Math.max(0,(M.stealT||0)-.05);
}
MC.tick=setInterval(mcTick,100);

/* ---------- touch: swipes on the goal / move bar, drag on the pitch ---------- */
const mcDir=(dx,dy)=>Math.abs(dx)>Math.abs(dy)?(dx<0?'L':'R'):(dy<0?'U':'D');
document.addEventListener('touchstart',e=>{const t=e.touches[0];MC.sx=t.clientX;MC.sy=t.clientY;
  MC.on=e.target.closest&&(e.target.closest('#chanceLayer .goal')?'goal':e.target.closest('#mmove .mmove')?'move':'')||''},{passive:true});
document.addEventListener('touchend',e=>{
  if(!M||!MC.on)return;const t=e.changedTouches[0],dx=t.clientX-MC.sx,dy=t.clientY-MC.sy,on=MC.on;MC.on='';
  if(Math.hypot(dx,dy)<34)return;const d=mcDir(dx,dy);
  if(on==='move'&&M.move){mpPick({L:'pass',R:'drib',U:'long',D:'pass'}[d]);return}
  if(on==='goal'&&M.chance&&M.chance.phase==='shoot'&&!M.chance.shot&&!M.chance.meter){
    const z={L:0,U:1,R:2}[d];if(z===undefined)return;const bs=document.querySelectorAll('#chanceLayer .zones button');if(bs[z]&&!bs[z].disabled)bs[z].click()}
},{passive:true});
document.addEventListener('pointerdown',e=>{
  if(!M||e.pointerType==='mouse'||!e.target||e.target.id!=='pitch'||mcCtx()!=='play')return;
  MC.drag={id:e.pointerId,x:e.clientX,y:e.clientY}});
document.addEventListener('pointermove',e=>{
  const D=MC.drag;if(!D||D.id!==e.pointerId||!M)return;
  const dx=e.clientX-D.x,dy=e.clientY-D.y;
  if(Math.hypot(dx,dy)>90){const k=90/Math.hypot(dx,dy);D.x=e.clientX-dx*k;D.y=e.clientY-dy*k}     // the "stick" follows the finger
  mcSteer(Math.hypot(dx,dy)<10?{x:0,y:0}:{x:clamp(dx/45,-1,1),y:clamp(dy/45,-1,1)})});
const mcUp=e=>{if(MC.drag&&MC.drag.id===e.pointerId){MC.drag=null;mcSteer({x:0,y:0})}};
document.addEventListener('pointerup',mcUp);document.addEventListener('pointercancel',mcUp);

/* ---------- extra animation ---------- */
function mcShake(big){const b=document.querySelector('.canvas-box');if(!b||reduceMotion)return;const c=big?'mshake':'mzoom';
  b.classList.remove('mshake','mzoom');void b.offsetWidth;b.classList.add(c);setTimeout(()=>b.classList.remove(c),700)}
function mcPuff(pl,n){const F=M&&M.fx;if(!F||reduceMotion)return;F.dust=F.dust||[];const t=performance.now();
  for(let i=0;i<n;i++)F.dust.push({x:pl.x+(Math.random()-.5)*.02,y:pl.y+.012,vx:(Math.random()-.5)*.05,vy:-Math.random()*.03,t,life:520+Math.random()*300})}
const _goalFx=window.goalFx;
window.goalFx=function(side){_goalFx.apply(this,arguments);if(M&&M.fx){M.fx.replay={side,t:performance.now()}}mcShake(side===0?1:0);
  if(side===0&&M&&M.mine)M.mine.forEach(p=>mcPuff(p,2))};
const _tkDo=window.tackleDo;
window.tackleDo=function(){_tkDo.apply(this,arguments);setTimeout(()=>{const h=document.querySelector('#chanceLayer h3');if(h&&/✅/.test(h.textContent))mcShake(1)},60)};

const _under=window.drawFxUnder;
window.drawFxUnder=function(g,c){
  _under&&_under(g,c);const F=M&&M.fx;if(!F)return;const {P,u,t}=c;
  // corner flags flutter
  [[0,0],[1,0],[0,1],[1,1]].forEach(([fx0,fy0],i)=>{const q=P(fx0,fy0),s=u*q[2],x=q[0],y=q[1],dir=fx0?-1:1,wv=reduceMotion?0:Math.sin(t/220+i*1.3);
    g.strokeStyle='#f4f4f4';g.lineWidth=Math.max(1,s*.18);g.beginPath();g.moveTo(x,y);g.lineTo(x,y-s*3);g.stroke();
    g.fillStyle='#ffcf3a';g.beginPath();g.moveTo(x,y-s*3);g.quadraticCurveTo(x+dir*s*(1.1+wv*.3),y-s*2.95+wv*s*.2,x+dir*s*(1.8+wv*.4),y-s*2.5+wv*s*.35);g.lineTo(x,y-s*2.1);g.closePath();g.fill()});
  // dust puffs where players sprint or kick
  F.dust=F.dust||[];
  if(!reduceMotion){[...M.mine,...M.theirs].forEach(pl=>{
    if(pl.spd>.035&&Math.random()<.22)F.dust.push({x:pl.x-(pl.face||1)*.006,y:pl.y+.012,vx:-(pl.vx||0)*.4,vy:-.01-Math.random()*.01,t,life:420+Math.random()*250});
    if(pl.kick&&t-pl.kick<40&&!pl._pk){pl._pk=1;for(let i=0;i<5;i++)F.dust.push({x:pl.x,y:pl.y+.012,vx:(Math.random()-.5)*.06,vy:-Math.random()*.03,t,life:520});}
    if(!pl.kick||t-pl.kick>200)pl._pk=0});
  }
  F.dust=F.dust.filter(d=>t-d.t<d.life);if(F.dust.length>140)F.dust.splice(0,F.dust.length-140);
  F.dust.forEach(d=>{const a=(t-d.t)/1000,k=(t-d.t)/d.life,q=P(d.x+d.vx*a,d.y+d.vy*a);
    g.fillStyle=`rgba(214,196,150,${.38*(1-k)})`;g.beginPath();g.arc(q[0],q[1],u*q[2]*(.25+k*.55),0,7);g.fill()});
  // the team bus arrives at the stadium behind the far touchline (only if you bought it)
  mcBus(g,c);
  // the referee and two assistants (they follow the play, the referee keeps clear of the ball)
  mcOfficials(g,c);
  // ring + arrow under the player you steer
  if(M.ctlP&&M.ctl&&M.mine[M.ctlP]&&!M.over){const pl=M.mine[M.ctlP],q=P(pl.x,pl.y),s=u*q[2],pulse=1+Math.sin(t/160)*.08;
    g.strokeStyle='#ffcf3a';g.lineWidth=Math.max(2,s*.25);g.beginPath();g.ellipse(q[0],q[1]+s*.1,s*1.7*pulse,s*.62*pulse,0,0,7);g.stroke();
    g.fillStyle='#ffcf3a';g.beginPath();g.moveTo(q[0],q[1]-s*6.9);g.lineTo(q[0]-s*.7,q[1]-s*7.9);g.lineTo(q[0]+s*.7,q[1]-s*7.9);g.closePath();g.fill();
    // progress of winning the ball back
    if(M.stealT>0){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(q[0]-s*1.5,q[1]+s*.9,s*3,s*.35);g.fillStyle='#5ee07a';g.fillRect(q[0]-s*1.5,q[1]+s*.9,s*3*Math.min(1,M.stealT/.7),s*.35)}}
};
const _over=window.drawFxOver;
window.drawFxOver=function(g,c){
  _over&&_over(g,c);const F=M&&M.fx;if(!F||!F.replay)return;const {w,h,t}=c,a=t-F.replay.t;
  if(a>2600){F.replay=null;return}
  // a short "replay" look: scan lines, red frame and a blinking REPLAY tag
  g.fillStyle='rgba(0,0,0,.10)';for(let y=(a/40)%4;y<h;y+=4)g.fillRect(0,y,w,1);
  g.strokeStyle='rgba(255,60,60,.8)';g.lineWidth=4;g.strokeRect(2,2,w-4,h-4);
  if(Math.floor(a/350)%2===0){g.fillStyle='#d62f2f';g.beginPath();g.arc(w*.06,h*.09,6,0,7);g.fill()}
  g.fillStyle='#fff';g.font=`800 ${Math.round(w*.032)}px Oxanium,Rubik,sans-serif`;g.textAlign='left';g.fillText('REPLAY',w*.06+14,h*.09+w*.012);
};

// a short hint under the pitch, shown when the match starts
const _rm=window.renderMatch;
window.renderMatch=function(){_rm.apply(this,arguments);
  const box=document.querySelector('.canvas-box');if(!box||box.querySelector('.ctlhint'))return;
  const coarse=window.matchMedia&&matchMedia('(pointer:coarse)').matches;
  const d=document.createElement('div');d.className='ctlhint';
  d.textContent=coarse?'👆 גררו על המגרש כדי לרוץ עם השחקן, והחליקו לבחירת כיוון':'⌨️ חיצים: ריצה עם השחקן · ←↑→ כיוון בעיטה · Enter לאישור';
  box.appendChild(d);setTimeout(()=>d.remove(),9000)};

/* ---------- referee and assistant referees on the pitch ---------- */
function mcOfficials(g,c){
  const F=M.fx,{P,u,t}=c,dt=Math.min(.05,Math.max(0,(t-(F.ot||t))/1000));F.ot=t;
  if(!F.off){const mk=(x,y,kit,seed)=>Object.assign({x,y,vx:0,vy:0,spd:0,phase:Math.random()*6,face:1,num:'',gk:false,side:0,kit},look(seed));
    F.off=[mk(.5,.4,'#1b1b1b','ref'),mk(.5,-.045,'#e8c61c','ln1'),mk(.5,1.05,'#e8c61c','ln2')];F.off.forEach(o=>{o.beard=false;o.style=3;o.boots='#121212'})}
  const B=M.ball,[R,L1,L2]=F.off;
  const step=(o,tx,ty,sp)=>{const dx=tx-o.x,dy=ty-o.y,d=Math.hypot(dx,dy),vm=.05*sp,want=Math.min(vm,d*sp*1.1),ac=Math.min(1,dt*4);
    o.vx+=((d>1e-5?dx/d*want:0)-o.vx)*ac;o.vy+=((d>1e-5?dy/d*want:0)-o.vy)*ac;o.x+=o.vx*dt;o.y+=o.vy*dt;o.spd=Math.hypot(o.vx,o.vy);
    o.phase+=dt*Math.PI*2*(o.spd>.004?1.2+o.spd*8:0);if(Math.abs(o.vx)>.01)o.face=o.vx>0?1:-1};
  // referee: behind the play, on the far side of the ball from the middle of the pitch
  step(R,clamp(B.x-(B.x-.5)*.25-.06*(M.poss?-1:1),.1,.9),B.y<.5?B.y+.17:B.y-.17,.9);
  // assistants stay on their touchline, level with the second-last defender (here: with the ball, a little behind)
  step(L1,clamp(B.x,.08,.92),-.045,1.1);step(L2,clamp(B.x,.08,.92),1.05,1.1);
  // the two coaches on the technical area: they react to goals (jump / head in hands), and wave their arms now and then
  if(!F.coach){const mk=(x,col,seed)=>Object.assign({x,y:1.075,vx:0,vy:0,spd:0,phase:0,face:1,num:'',gk:false,side:0,col},look(seed),{beard:false,boots:'#121212'});
    F.coach=[mk(.22,M.mine[0].col,'coach'+(M.mine[0].col||'')),mk(.78,M.theirs[0].col,'coach2'+(M.opp&&M.opp.name||''))]}
  const CEL=M.cel&&t-M.cel.t<(M.cel.dur||2600)?M.cel:null;
  F.coach.forEach((o,i)=>{const q=P(o.x,o.y),pu=u*q[2];
    o.face=B.x>o.x?1:-1;o.spd=0;const pose=CEL?(CEL.side===i?'jump':'sad'):false;
    drawFigure(g,q[0],q[1],pu,Object.assign(o,{ready:!CEL&&Math.sin(t/2600+i*2)>.55}),'#1d2733',null,t,pose,'')});
  [L1,R,L2].forEach(o=>{const q=P(o.x,o.y),pu=u*q[2];drawFigure(g,q[0],q[1],pu,o,o.kit,null,t,false,'');
    if(o!==R){g.strokeStyle='#ddd';g.lineWidth=Math.max(1,pu*.12);g.beginPath();g.moveTo(q[0]+pu*1.2*o.face,q[1]-pu*4.2);g.lineTo(q[0]+pu*1.4*o.face,q[1]-pu*5.5);g.stroke();
      g.fillStyle='#ff3b3b';g.fillRect(q[0]+(o.face>0?pu*1.4:pu*1.4-pu*1.0),q[1]-pu*5.9,pu*1.0,pu*.7)}})}

/* ---------- set pieces: corners and free kicks ---------- */
// About 4 in 10 chances (not penalties) start from a corner or a free kick. The players walk to their places
// (a wall of three for a free kick, a crowd in the box for a corner); the usual question and shot follow.
const SP_TXT={corner:['קרן לטובתכם!','קרן ליריבה'],fk:['בעיטה חופשית לטובתכם!','בעיטה חופשית ליריבה']};
function mcPlace(sp,side){
  if(!M||M.spOrig)return;
  const all=[...M.mine,...M.theirs];M.spOrig=all.map(p=>[p.bx,p.by]);
  const atk=side===0?M.mine:M.theirs,def=side===0?M.theirs:M.mine,dir=side===0?1:-1,X=x=>side===0?x:1-x;      // X(): the attacking team always attacks "towards 1" in these numbers
  const up=Math.random()<.5;let bx,by;
  const set=(p,x,y)=>{p.bx=X(x);p.by=clamp(y,.04,.96)};
  if(sp==='corner'){bx=.985;by=up?.03:.97;
    set(atk[3],.975,by);set(atk[1],.9,.42);set(atk[2],.92,.52);set(atk[4],.88,.6);
    set(def[1],.93,.45);set(def[2],.94,.55);set(def[3],.9,.5);set(def[4],.96,.38)}
  else{bx=.68;by=up?.28:.72;const wy=by+(.5-by)*.5;
    set(atk[3],.665,by+(up?-.02:.02));set(atk[4],.82,.38);set(atk[2],.84,.5);set(atk[1],.8,.64);
    set(def[1],.77,wy-.04);set(def[2],.77,wy);set(def[3],.77,wy+.04);set(def[4],.88,.5)}
  M.tgt={x:X(bx),y:by};M.spKind=sp;
  fx('specialBanner',sp==='corner'?'🚩 קרן!':'🎯 בעיטה חופשית!');fx('sfx','whistle');
  setLog(Math.floor(M.minute)+"' "+SP_TXT[sp][side]);
}
function mcClearPlace(){
  if(!M||!M.spOrig)return;[...M.mine,...M.theirs].forEach((p,i)=>{if(M.spOrig[i]){p.bx=M.spOrig[i][0];p.by=M.spOrig[i][1]}});M.spOrig=null;M.spKind=null}
const _trig=window.triggerEvent;
window.triggerEvent=function(e){
  if(!e.pen&&e.sp===undefined)e.sp=Math.random()<.4?(Math.random()<.45?'corner':'fk'):null;
  _trig.apply(this,arguments);
  if(!e.sp||!M)return;
  if(e.side===0){M.pendSp=e.sp;setTimeout(()=>{if(M&&!M.over)mcPlace(e.sp,0)},80)}
  else{M.nextSp=e.sp;setTimeout(()=>{if(M&&!M.over)mcPlace(e.sp,1)},80)}
};
const _tkc=window.tackleChance;
window.tackleChance=function(min,then){
  const sp=M&&M.nextSp;if(!sp)return _tkc.apply(this,arguments);
  M.nextSp=null;      // a set piece: no breakthrough to tackle, straight to the keeper
  setTimeout(()=>{if(!M)return;then();if(M&&M.chance)M.chance.sp=sp},2200)};
setInterval(()=>{if(M&&M.spOrig&&M.running&&!M.chance&&!M.tackle&&!M.shooting)mcClearPlace()},150);

// The first question of a set piece waits a moment, so the players can be seen walking to their places.
const _rc=window.renderChance;
window.renderChance=function(){
  const C=M&&M.chance;
  if(C&&C.phase==='q'&&M.pendSp&&!C.sp){C.sp=M.pendSp;M.pendSp=null;C.hold=true;const L=document.getElementById('chanceLayer');if(L)L.innerHTML='';
    setTimeout(()=>{if(M&&M.chance===C){C.hold=false;_rc.call(window)}},2600);return}
  if(C&&C.hold)return;
  return _rc.apply(this,arguments)};

/* ---------- the team bus (shop item "bus") rolls past the far stand at the start of every match ---------- */
function mcBus(g,c){
  const p=cur();if(!p||!p.items||!p.items.bus||!M.fx)return;const {P,u,t}=c,F=M.fx;
  if(!F.busT){F.busT=t}
  const age=(t-F.busT)/1000;if(age>9)return;
  const x=M.flip?-.2+age/9*1.4:1.2-age/9*1.4,q=P(x,-.07),s=u*q[2],L=s*13,H=s*4.4,by=q[1],bx=q[0],col=p.items.c_gold?'#ffcf3a':safeColor(M.mine[0].col),face=M.flip?1:-1;   // drives from right to left
  g.save();g.translate(bx,by);g.scale(M.flip?-1:1,1);
  g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,0,L*.55,s*.4,0,0,7);g.fill();
  g.fillStyle='#e9edf2';rrect(g,-L/2,-H-s*.6,L,H,s*.7);g.fill();
  g.fillStyle=col;g.fillRect(-L/2,-s*2.1,L,s*1.1);                       // stripe in the team colour
  g.fillStyle='#1d2b3a';for(let i=0;i<6;i++)rrect(g,-L/2+s*(1+i*2.0),-H-s*.1,s*1.7,s*1.5,s*.3),g.fill();
  g.fillStyle='#1d2b3a';rrect(g,L/2-s*2.6,-H-s*.1,s*2.3,s*2.5,s*.4);g.fill();   // windscreen
  g.fillStyle='#ffe9a0';g.fillRect(L/2-s*.3,-s*1.4,s*.3,s*.6);
  g.fillStyle='#fff';g.font=`800 ${Math.round(s*1.0)}px Rubik,sans-serif`;g.textAlign='center';g.textBaseline='middle';
  g.save();g.scale(M.flip?-1:1,1);g.fillStyle='#16202b';g.fillText((p.team||'').slice(0,12),0,-s*1.55);g.restore();
  [-L*.3,L*.3].forEach(wx=>{g.fillStyle='#111';g.beginPath();g.arc(wx,-s*.55,s*.8,0,7);g.fill();g.fillStyle='#aaa';g.beginPath();g.arc(wx,-s*.55,s*.35,0,7);g.fill()});
  g.restore();
}
