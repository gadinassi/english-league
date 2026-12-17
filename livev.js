"use strict";
/* ============ VERTICAL (PORTRAIT) MATCH VIEW ============
   On a phone or tablet held upright the pitch is drawn top-down, filling the whole screen: you attack towards the top, the score sits
   on top and the buttons at the bottom. Every game rule is the same as in the landscape view (live.js); only the drawing and the way a drag
   or the arrows are turned into a direction change. A small 🔁 button switches views; the choice is kept (localStorage.lvv = 'on' | 'off').
   Subs and the commentary strip are in the landscape view. Loaded after live.js. */
const LVV={on:false};
const lvvPref=()=>{try{return localStorage.lvv||''}catch(e){return ''}};
const lvvWant=()=>{const p=lvvPref();if(p==='on')return true;if(p==='off')return false;return innerHeight>innerWidth*1.1};

/* steering: screen up = attack (+x), screen right = +y */
const _lvvMS=window.mcSteer;
window.mcSteer=function(v){
  if(!(M&&M.live&&LVV.on))return _lvvMS.apply(this,arguments);
  let x=0,y=0;
  if(v){x=v.x;y=v.y}else{const K=MC.keys;x=(K.ArrowRight?1:0)-(K.ArrowLeft?1:0);y=(K.ArrowDown?1:0)-(K.ArrowUp?1:0)}
  const n=Math.hypot(x,y);if(n>1){x/=n;y/=n}
  const ex=-y,ey=x;
  return _lvvMS.call(this,{x:M.flip?-ex:ex,y:ey});     // matchctl negates x after half time, so undo it here
};

/* geometry of the top-down pitch for a canvas of w x h */
function lvvGeo(w,h){
  let PW=w*.9,PL=PW*105/68;const maxL=h*.84;if(PL>maxL){PL=maxL;PW=PL*68/105}
  const k=PW/68,left=(w-PW)/2,top=(h-PL)/2+h*.015;
  return{w,h,PW,PL,k,left,top,u:Math.max(3.2,k*.95)};
}
const lvvP=(G,x,y)=>[G.left+y*G.PW,G.top+(1-x)*G.PL];
function lvvBg(G,dpr){
  const c=document.createElement('canvas');c.width=Math.round(G.w*dpr);c.height=Math.round(G.h*dpr);const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
  const {w,h,PW,PL,k,left,top}=G;
  // stands all round
  const sg=g.createLinearGradient(0,0,0,h);sg.addColorStop(0,'#101a2c');sg.addColorStop(.5,'#16233a');sg.addColorStop(1,'#101a2c');g.fillStyle=sg;g.fillRect(0,0,w,h);
  const cols=['#d4413f','#2c5bd6','#f0a823','#ffffff','#1c9a52','#7b3fc4','#e07b16','#f2c9a0'];let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<900;i++){const x=rnd()*w,y=rnd()*h;if(x>left-k*3&&x<left+PW+k*3&&y>top-k*5&&y<top+PL+k*5)continue;g.fillStyle=cols[i%cols.length];g.globalAlpha=.55+rnd()*.35;g.beginPath();g.arc(x,y,Math.max(1.2,k*.32),0,7);g.fill()}
  g.globalAlpha=1;
  // ad boards round the pitch
  const bw=k*1.5;g.fillStyle='#0f1d15';g.fillRect(left-bw,top-bw,PW+bw*2,PL+bw*2);
  ['LEAGUE','ENGLISH'].forEach((t,i)=>{g.fillStyle=i?'#2c5bd6':'#1c9a52';g.fillRect(left-bw,top-bw+(PL+bw*2)*i/2,bw*.7,(PL+bw*2)/2);g.fillRect(left+PW+bw*.3,top-bw+(PL+bw*2)*i/2,bw*.7,(PL+bw*2)/2)});
  // grass in stripes along the length
  const n=14;for(let i=0;i<n;i++){g.fillStyle=i%2?'#2f8f45':'#359c4c';g.fillRect(left,top+PL*i/n,PW,PL/n+1)}
  // lines
  g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=Math.max(2,k*.22);g.lineJoin='round';
  g.strokeRect(left,top,PW,PL);g.beginPath();g.moveTo(left,top+PL/2);g.lineTo(left+PW,top+PL/2);g.stroke();
  g.beginPath();g.arc(left+PW/2,top+PL/2,9.15*k,0,7);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(left+PW/2,top+PL/2,k*.5,0,7);g.fill();
  [0,1].forEach(e=>{const y0=e?top:top+PL,d=e?1:-1;
    g.strokeRect(left+(PW-40.3*k)/2,e?top:top+PL-16.5*k,40.3*k,16.5*k);
    g.strokeRect(left+(PW-18.3*k)/2,e?top:top+PL-5.5*k,18.3*k,5.5*k);
    g.beginPath();g.arc(left+PW/2,y0+d*11*k,k*.5,0,7);g.fill();
    g.beginPath();g.arc(left+PW/2,y0+d*11*k,9.15*k,e?.65:Math.PI+.65,e?Math.PI-.65:Math.PI*2-.65,!!e?false:false);g.stroke();
    // the goal: posts and a net
    const gw=7.32*k,gd=2.6*k,gx=left+(PW-gw)/2,gy=e?top-gd:top+PL;
    g.fillStyle='rgba(255,255,255,.14)';g.fillRect(gx,gy,gw,gd);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1;
    for(let i=1;i<8;i++){g.beginPath();g.moveTo(gx+gw*i/8,gy);g.lineTo(gx+gw*i/8,gy+gd);g.stroke()}for(let j=1;j<3;j++){g.beginPath();g.moveTo(gx,gy+gd*j/3);g.lineTo(gx+gw,gy+gd*j/3);g.stroke()}
    g.strokeStyle='#fff';g.lineWidth=Math.max(2,k*.3);g.strokeRect(gx,gy,gw,gd);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=Math.max(2,k*.22)});
  [[left,top,0],[left+PW,top,1],[left,top+PL,3],[left+PW,top+PL,2]].forEach(([x,y,q])=>{g.beginPath();g.arc(x,y,k*1.1,q*Math.PI/2,(q+1)*Math.PI/2);g.stroke()});
  // floodlight vignette
  const vg=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.4)');g.fillStyle=vg;g.fillRect(0,0,w,h);
  return c;
}
function lvvDraw(){
  const c=document.getElementById('pitch');if(!c||!M)return;
  const w=innerWidth,h=innerHeight,dpr=Math.min(2,window.devicePixelRatio||1);
  if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);M.vbg=null}
  c.style.transform='none';
  if(!M.vbg||!M.vgeo||M.vgeo.w!==w||M.vgeo.h!==h){M.vgeo=lvvGeo(w,h);M.vbg=lvvBg(M.vgeo,dpr)}
  const G=M.vgeo,g=c.getContext('2d'),t=performance.now(),L=M.lv;g.setTransform(dpr,0,0,dpr,0,0);g.drawImage(M.vbg,0,0,w,h);
  const flip=M.flip;M.flip=false;                      // this view always attacks upwards
  try{
    const CEL=M.cel&&t-M.cel.t<(M.cel.dur||2600)?M.cel:null,u=G.u;
    // ball trail
    L.trail=L.trail||[];const B=M.ball,bp=lvvP(G,B.x,B.y);
    const sp=Math.hypot(B.x-(L.lbx==null?B.x:L.lbx),B.y-(L.lby==null?B.y:L.lby));L.lbx=B.x;L.lby=B.y;
    if(sp>.004)L.trail.push({x:bp[0],y:bp[1],t});L.trail=L.trail.filter(p=>t-p.t<260);
    L.trail.forEach(p=>{const a=1-(t-p.t)/260;g.fillStyle=`rgba(255,255,255,${.35*a})`;g.beginPath();g.arc(p.x,p.y,G.k*.55*a,0,7);g.fill()});
    // who is who
    const hold=M.poss?M.theirs[M.holder]:M.mine[M.holder],scorer=CEL&&CEL.s!=null?(CEL.side?M.theirs:M.mine)[CEL.s]:null;
    const poseOf=pl=>{if(pl.hurt&&!pl.hurt.limp)return 'down';if(!CEL)return false;if(!scorer)return CEL.side===pl.side;
      if(pl.side!==CEL.side)return pl.gk?false:'sad';
      if(pl===scorer){const d=Math.hypot(pl.x-CEL.cx,pl.y-CEL.cy);return d<.1?CEL.pose:CEL.pose==='plane'?'plane':false}
      return pl.gk||Math.hypot(pl.x-scorer.x,pl.y-scorer.y)<.11?'jump':false};
    const all=[...M.mine.map(pl=>[pl,M.mine[0].col,M.kit]),...M.theirs.map(pl=>[pl,M.theirs[0].col,M.opp.kit||null])];
    const face=pl=>{const o=pl.face;pl.face=Math.abs(pl.vy||0)>.01?((pl.vy||0)>0?1:-1):(pl._vf||1);pl._vf=pl.face;return o};
    all.sort((a,b)=>lvvP(G,a[0].x,a[0].y)[1]-lvvP(G,b[0].x,b[0].y)[1]);
    const ballDrawn=()=>{const lift=(B.z||0)*G.PL*.7,r=G.k*.85,k2=Math.min(1,lift/(u*8));
      g.fillStyle=`rgba(0,0,0,${.35*(1-k2*.6)})`;g.beginPath();g.ellipse(bp[0]+r*.25,bp[1]+r*.1,r*(1-k2*.3),r*.5*(1-k2*.3),0,0,7);g.fill();drawBall(g,bp[0],bp[1]-r-lift,r,M.ballRot||0,M.ballKind)};
    let bd=false;
    all.forEach(([pl,col,kit])=>{
      const q=lvvP(G,pl.x,pl.y);if(!bd&&q[1]>bp[1]){ballDrawn();bd=true}
      const of=face(pl);
      drawFigure(g,q[0],q[1],u,pl,col,kit,t,poseOf(pl),pl===scorer?pl.name:M.running&&pl===hold&&!pl.gk?pl.name:'');
      if(typeof drawStam==='function')drawStam(g,q[0],q[1],u,pl);
      pl.face=of;
      if(pl.hurt&&pl.hurt.limp){const cx=q[0],cy=q[1]-u*6.8;g.fillStyle='#fff';g.beginPath();g.arc(cx,cy,u*.75,0,7);g.fill();g.fillStyle='#d62f2f';g.fillRect(cx-u*.45,cy-u*.15,u*.9,u*.3);g.fillRect(cx-u*.15,cy-u*.45,u*.3,u*.9)}
    });
    if(!bd)ballDrawn();
    // dust under sprinting players
    L.dust=(L.dust||[]).filter(d=>t-d.t<420);
    all.forEach(([pl])=>{if(pl.spd>.04&&Math.random()<.35&&L.dust.length<80){const q=lvvP(G,pl.x,pl.y);L.dust.push({x:q[0]+(Math.random()-.5)*u,y:q[1],t})}});
    L.dust.forEach(d=>{const a=1-(t-d.t)/420;g.fillStyle=`rgba(230,220,190,${.4*a})`;g.beginPath();g.arc(d.x,d.y-(1-a)*u*1.2,u*(.3+(1-a)*.5),0,7);g.fill()});
    // you: marker, ring, pass line
    const me=M.mine[M.ctlP];
    if(me&&!CEL){
      const q=lvvP(G,me.x,me.y),bob=Math.sin(t/180)*u*.25;
      g.fillStyle='#ffcf3a';g.strokeStyle='#1d2b3a';g.lineWidth=Math.max(1,u*.12);g.beginPath();g.moveTo(q[0],q[1]-u*8.2+bob);g.lineTo(q[0]-u*.9,q[1]-u*9.6+bob);g.lineTo(q[0]+u*.9,q[1]-u*9.6+bob);g.closePath();g.fill();g.stroke();
      g.strokeStyle='rgba(255,207,58,.85)';g.lineWidth=Math.max(1.5,u*.2);g.beginPath();g.ellipse(q[0],q[1]+u*.3,u*1.5,u*.55,0,0,7);g.stroke();
      if(L.carrier&&L.carrier.side===0&&L.carrier.i===M.ctlP&&lvUser()){
        const j=lvBestPass(0,L.carrier.i,lvAim());
        if(j!=null){const r=M.mine[j],w2=lvvP(G,r.x,r.y);g.setLineDash([u*.7,u*.6]);g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=Math.max(1.5,u*.18);g.beginPath();g.moveTo(q[0],q[1]-u*.6);g.lineTo(w2[0],w2[1]-u*.6);g.stroke();g.setLineDash([]);
          g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.arc(w2[0],w2[1]-u*8,u*.55,0,7);g.fill();g.fillStyle='#23824a';g.beginPath();g.arc(w2[0],w2[1]-u*8,u*.3,0,7);g.fill()}}
    }
    // pitch name tag of the venue
    g.fillStyle='rgba(255,255,255,.12)';g.font=`bold ${Math.round(G.k*3)}px sans-serif`;g.textAlign='center';g.fillText(M.stadName||'',w/2,G.top+G.PL/2+G.k*1.1);
  }finally{M.flip=flip}
}

/* ---------- switching and chrome ---------- */
const _lvvDraw=window.draw;
window.draw=function(){
  if(M&&M.live&&LVV.on){try{return lvvDraw()}catch(e){console.warn('lvv draw',e)}}
  return _lvvDraw.apply(this,arguments);
};
function lvvApply(){
  const want=!!(M&&M.live&&lvvWant());
  if(want!==LVV.on){
    LVV.on=want;document.body.classList.toggle('lvv',want);
    const c=document.getElementById('pitch');if(c){c.style.removeProperty('height');c.style.removeProperty('transform');c.width=c.width;if(M)M.view=null}   // resize on the next frame
    if(M){M.vbg=null}
  }
  let hud=document.getElementById('lvHud');
  if(M&&M.live){
    if(!hud){hud=document.createElement('div');hud.id='lvHud';
      hud.innerHTML='<button data-act="lvv_toggle" aria-label="החלפת תצוגה">🔁</button><span id="lvHudLog"></span><button data-act="endEarly" aria-label="סיום מוקדם">🏁</button>';document.body.appendChild(hud)}
    const lg=document.getElementById('lvHudLog');if(lg&&lg.textContent!==M.log)lg.textContent=M.log;
  }else if(hud)hud.remove();
  if(!M){document.body.classList.remove('lvv');LVV.on=false}
}
setInterval(()=>{try{lvvApply()}catch(e){}},300);
addEventListener('resize',()=>{try{lvvApply()}catch(e){}});
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="lvv_toggle"]');if(!el)return;
  try{localStorage.lvv=LVV.on?'off':'on'}catch(x){}lvvApply();
});
