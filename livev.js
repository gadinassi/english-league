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
function lvvGeo(w,h,narrow){
  let PW=w*(narrow?.8:.9),PL=PW*105/68;const maxL=h*(narrow?.78:.84);if(PL>maxL){PL=maxL;PW=PL*68/105}
  const k=PW/68,left=(w-PW)/2,top=(h-PL)/2+h*.015;
  return{w,h,PW,PL,k,left,top,u:Math.max(3.2,k*.95)};
}
const lvvP=(G,x,y)=>[G.left+y*G.PW,G.top+(1-x)*G.PL];
function lvvBg(G,dpr){
  const S=typeof venueStad==='function'?venueStad():null;
  const c=document.createElement('canvas');c.width=Math.round(G.w*dpr);c.height=Math.round(G.h*dpr);const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
  const {w,h,PW,PL,k,left,top}=G;M.vdyn=[];
  const bw=k*1.5;let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const sg=g.createLinearGradient(0,0,0,h);sg.addColorStop(0,'#101a2c');sg.addColorStop(.5,'#16233a');sg.addColorStop(1,'#101a2c');g.fillStyle=sg;g.fillRect(0,0,w,h);
  if(S)lvvStands(g,G,S,rnd,bw);
  else{const cols=['#d4413f','#2c5bd6','#f0a823','#ffffff','#1c9a52','#7b3fc4','#e07b16','#f2c9a0'];
    for(let i=0;i<900;i++){const x=rnd()*w,y=rnd()*h;if(x>left-k*3&&x<left+PW+k*3&&y>top-k*5&&y<top+PL+k*5)continue;g.fillStyle=cols[i%cols.length];g.globalAlpha=.55+rnd()*.35;g.beginPath();g.arc(x,y,Math.max(1.2,k*.32),0,7);g.fill()}g.globalAlpha=1}
  // ad boards round the pitch
  g.fillStyle='#0f1d15';g.fillRect(left-bw,top-bw,PW+bw*2,PL+bw*2);
  const bc=S?S.col:null;['LEAGUE','ENGLISH'].forEach((t,i)=>{g.fillStyle=bc&&!i?bc:i?'#2c5bd6':'#1c9a52';g.fillRect(left-bw,top-bw+(PL+bw*2)*i/2,bw*.7,(PL+bw*2)/2);g.fillRect(left+PW+bw*.3,top-bw+(PL+bw*2)*i/2,bw*.7,(PL+bw*2)/2)});
  // grass: the mowing pattern of the stadium
  const mow=(M.venue==='home'&&typeof stadOf==='function'?stadOf(cur()).mow:'')||'stripes',A='#2f8f45',B='#359c4c',n=14;
  g.fillStyle=A;g.fillRect(left,top,PW,PL);g.save();g.beginPath();g.rect(left,top,PW,PL);g.clip();g.fillStyle=B;
  if(mow==='checks'){const cw=PW/6,ch=PL/12;for(let i=0;i<6;i++)for(let j=0;j<12;j++)if((i+j)%2)g.fillRect(left+i*cw,top+j*ch,cw+1,ch+1)}
  else if(mow==='diag'){for(let i=-14;i<20;i+=2){g.beginPath();g.moveTo(left+i*PW/8,top);g.lineTo(left+(i+1)*PW/8,top);g.lineTo(left+(i+1)*PW/8+PL*.5,top+PL);g.lineTo(left+i*PW/8+PL*.5,top+PL);g.fill()}}
  else if(mow==='circles'){const cx=left+PW/2,cy=top+PL/2,m=Math.hypot(PW,PL)/2;for(let r=m;r>0;r-=PL/14){g.fillStyle=Math.round(r/(PL/14))%2?A:B;g.beginPath();g.arc(cx,cy,r,0,7);g.fill()}}
  else{for(let i=0;i<n;i+=2)g.fillRect(left,top+PL*i/n,PW,PL/n+1)}
  g.restore();
  // lines
  g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=Math.max(2,k*.22);g.lineJoin='round';g.fillStyle='#fff';
  g.strokeRect(left,top,PW,PL);g.beginPath();g.moveTo(left,top+PL/2);g.lineTo(left+PW,top+PL/2);g.stroke();
  g.beginPath();g.arc(left+PW/2,top+PL/2,9.15*k,0,7);g.stroke();g.beginPath();g.arc(left+PW/2,top+PL/2,k*.5,0,7);g.fill();
  [0,1].forEach(e=>{const y0=e?top:top+PL,d=e?1:-1;
    g.strokeRect(left+(PW-40.3*k)/2,e?top:top+PL-16.5*k,40.3*k,16.5*k);
    g.strokeRect(left+(PW-18.3*k)/2,e?top:top+PL-5.5*k,18.3*k,5.5*k);
    g.beginPath();g.arc(left+PW/2,y0+d*11*k,k*.5,0,7);g.fill();
    g.beginPath();g.arc(left+PW/2,y0+d*11*k,9.15*k,e?.65:Math.PI+.65,e?Math.PI-.65:Math.PI*2-.65);g.stroke();
    const gw=7.32*k,gd=2.6*k,gx=left+(PW-gw)/2,gy=e?top-gd:top+PL;
    g.fillStyle='rgba(255,255,255,.14)';g.fillRect(gx,gy,gw,gd);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1;
    for(let i=1;i<8;i++){g.beginPath();g.moveTo(gx+gw*i/8,gy);g.lineTo(gx+gw*i/8,gy+gd);g.stroke()}for(let j=1;j<3;j++){g.beginPath();g.moveTo(gx,gy+gd*j/3);g.lineTo(gx+gw,gy+gd*j/3);g.stroke()}
    g.strokeStyle='#fff';g.lineWidth=Math.max(2,k*.3);g.strokeRect(gx,gy,gw,gd);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=Math.max(2,k*.22);g.fillStyle='#fff'});
  [[left,top,0],[left+PW,top,1],[left,top+PL,3],[left+PW,top+PL,2]].forEach(([x,y,q])=>{g.beginPath();g.arc(x,y,k*1.1,q*Math.PI/2,(q+1)*Math.PI/2);g.stroke()});
  if(S)lvvStadiumTop(g,G,S,bw);
  const vg=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.4)');g.fillStyle=vg;g.fillRect(0,0,w,h);
  return c;
}
/* the stadium round the pitch, from its levels: left = main stand, right = opposite stand, bottom = your goal end, top = the far goal end */
function lvvStands(g,G,S,rnd,bw){
  const {w,h,PW,PL,k,left,top}=G,L=S.L,col=S.col,rh=Math.max(3,k*1),cs=Math.max(3.2,k*.95),fill=Math.min(1,(M.att||0)/Math.max(1,S.cap||1));
  const pat=(M.venue==='home'&&typeof stadOf==='function'?stadOf(cur()).seat:'')||'blocks',rowsOf=lv=>[0,3,5,7,7,7][Math.min(5,lv||0)];
  const seatCol=(i,r)=>pat==='stripes'?(i%2?col:'#ffffff'):pat==='solid'?col:pat==='checker'?((i+r)%2?col:'#ffffff'):((Math.floor(i/6)+r)%2?col:'rgba(255,255,255,.75)');
  const fans=['#d4413f','#2c5bd6','#f0a823','#1c9a52','#f2c9a0'];
  // one stand: rect with the rows running away from the pitch. dir: which edge faces the pitch
  const stand=(x0,y0,x1,y1,side,rows,key)=>{
    if(rows<=0){g.fillStyle='#232c38';g.fillRect(x0,y0,x1-x0,y1-y0);return}
    const horiz=side==='l'||side==='r',len=horiz?y1-y0:x1-x0;g.fillStyle='#232c38';g.fillRect(x0,y0,x1-x0,y1-y0);
    for(let r=0;r<rows;r++){
      const d=r*rh,rr=side==='l'?[x1-d-rh,y0,rh,len]:side==='r'?[x0+d,y0,rh,len]:side==='t'?[x0,y1-d-rh,len,rh]:[x0,y0+d,len,rh];
      g.fillStyle=r%2?'#29343f':'#303d4a';g.fillRect(rr[0],rr[1],rr[2]+(horiz?0:0),rr[3]);
      const m=Math.floor(len/cs);
      for(let i=0;i<m;i++){
        const px=horiz?rr[0]+rh/2:rr[0]+i*cs+cs/2,py=horiz?rr[1]+i*cs+cs/2:rr[1]+rh/2;
        g.fillStyle=seatCol(i,r);g.globalAlpha=.6;g.fillRect(px-cs*.38,py-cs*.38,cs*.76,cs*.76);g.globalAlpha=1;
        if(rnd()<fill){const f=(i+r)%10<6?col:(i+r)%10<8?'#ffffff':fans[(i*7+r)%fans.length],sp={x:px,y:py,c:f,r:Math.max(1.3,cs*.36)};
          if(rnd()<.28)M.vdyn.push(sp);else{g.fillStyle=f;g.beginPath();g.arc(px,py-sp.r*.4,sp.r,0,7);g.fill()}}
      }
    }
  };
  const mL=left-bw,mR=left+PW+bw,mT=top-bw,mB=top+PL+bw,dm=rowsOf(L.main)*rh,de=rowsOf(L.east)*rh,dn=rowsOf(L.north)*rh,ds=rowsOf(L.south)*rh;
  const cr=L.corner?rowsOf(Math.min(5,L.corner+2))*rh:0;
  stand(mL-dm,mT,mL,mB,'l',rowsOf(L.main));stand(mR,mT,mR+de,mB,'r',rowsOf(L.east));
  stand(mL,mB,mR,mB+dn,'b',rowsOf(L.north));stand(mL,mT-ds,mR,mT,'t',rowsOf(L.south));
  if(L.corner){const q=cr;[[mL-q,mT-q,'l'],[mR,mT-q,'r'],[mL-q,mB,'l'],[mR,mB,'r']].forEach(([x,y,s])=>stand(x,y,x+q,y+q,s,rowsOf(Math.min(5,L.corner+2))))}
  M.vst={mL,mR,mT,mB,dm,de,dn,ds,cr,rh};
}
/* roofs, lights, screens, VIP and the name board go over the stands and the pitch edge */
function lvvStadiumTop(g,G,S,bw){
  const {w,h,PW,PL,k,left,top}=G,L=S.L,col=S.col,V=M.vst;if(!V)return;
  const {mL,mR,mT,mB,dm,de,dn,ds}=V,roof=L.roof||0;
  const roofRect=(x0,y0,x1,y1)=>{g.fillStyle='rgba(14,20,28,.62)';g.fillRect(x0,y0,x1-x0,y1-y0);g.strokeStyle=col;g.lineWidth=Math.max(1.5,k*.25);g.strokeRect(x0,y0,x1-x0,y1-y0);if(roof>=3){g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1;g.strokeRect(x0+2,y0+2,x1-x0-4,y1-y0-4)}};
  if(roof>=1&&dm>0)roofRect(mL-dm,mT,mL,mB);
  if(roof>=2){if(de>0)roofRect(mR,mT,mR+de,mB);if(dn>0)roofRect(mL,mB,mR,mB+dn);if(ds>0)roofRect(mL,mT-ds,mR,mT)}
  // VIP boxes on the main stand
  if(L.vip){g.fillStyle='rgba(120,180,230,.8)';g.fillRect(mL-dm-k*1.2,mT+(mB-mT)*.3,k*1.2,(mB-mT)*.4);g.fillStyle='rgba(255,236,170,.9)';for(let y=mT+(mB-mT)*.3+3;y<mT+(mB-mT)*.7-3;y+=7)g.fillRect(mL-dm-k*.9,y,k*.6,3);
    if(L.vip>2){g.fillStyle='rgba(120,180,230,.8)';g.fillRect(mR+de,mT+(mB-mT)*.3,k*1.2,(mB-mT)*.4)}}
  // big screens above the goal-end stands
  const scr=L.screen||0,screen=(cx,cy,flip)=>{const sw=Math.min(w*.5,k*(14+4*scr)),sh=k*5,x=cx-sw/2,y=cy-(flip?0:sh);g.fillStyle='#0a0d12';g.fillRect(x-2,y-2,sw+4,sh+4);const gr=g.createLinearGradient(0,y,0,y+sh);gr.addColorStop(0,'#1d2a44');gr.addColorStop(1,'#0e1626');g.fillStyle=gr;g.fillRect(x,y,sw,sh);
    g.fillStyle='#fff';g.font=`800 ${Math.round(sh*.42)}px Rubik,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(S.team||'',cx,y+sh*.4,sw-6);g.fillStyle=col;g.fillRect(x+sw*.2,y+sh*.72,sw*.6,sh*.12)};
  if(scr){screen(w/2,mT-ds-3,false);if(scr>2)screen(w/2,mB+dn+3,true)}
  // stadium name on the board in front of the far stand
  g.fillStyle=col;const nb=k*2.2;g.fillRect(left+PW*.2,mT-nb*.55,PW*.6,nb*.55);g.fillStyle='#fff';g.font=`800 ${Math.round(nb*.42)}px Rubik,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillText(S.name||'',w/2,mT-nb*.27,PW*.58);g.direction='ltr';
  // floodlights
  const lamps=[0,2,4,6,8][Math.min(4,L.lights||0)],pts=[[mL-dm,mT-ds],[mR+de,mT-ds],[mL-dm,mB+dn],[mR+de,mB+dn],[mL-dm,(mT+mB)/2],[mR+de,(mT+mB)/2],[w/2,mT-ds],[w/2,mB+dn]];
  const order=[0,3,1,2,4,5,6,7];for(let i=0;i<lamps;i++){const [x,y]=pts[order[i]],r=k*(L.lights>3?7:5.5),gr=g.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,'rgba(255,250,225,.95)');gr.addColorStop(.18,'rgba(255,245,200,.5)');gr.addColorStop(1,'rgba(255,245,200,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);g.fillStyle='#fffbe8';g.fillRect(x-k*.5,y-k*.5,k,k)}
  g.globalAlpha=1;
}

function lvvDraw(){
  const c=document.getElementById('pitch');if(!c||!M)return;
  const w=innerWidth,h=innerHeight,dpr=Math.min(2,window.devicePixelRatio||1);
  if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);M.vbg=null}
  c.style.transform='none';
  if(!M.vbg||!M.vgeo||M.vgeo.w!==w||M.vgeo.h!==h){M.vgeo=lvvGeo(w,h,!!(typeof venueStad==='function'&&venueStad()));M.vgeo.w=w;M.vgeo.h=h;M.vbg=lvvBg(M.vgeo,dpr)}
  const G=M.vgeo,g=c.getContext('2d'),t=performance.now(),L=M.lv;g.setTransform(dpr,0,0,dpr,0,0);g.drawImage(M.vbg,0,0,w,h);
  const flip=M.flip;M.flip=false;                      // this view always attacks upwards
  try{
    const CEL=M.cel&&t-M.cel.t<(M.cel.dur||2600)?M.cel:null,u=G.u;
    // spectators that jump when the home crowd roars
    if(M.vdyn&&M.vdyn.length){const cheer=!!CEL;g.save();M.vdyn.forEach((sp,i)=>{const j=cheer?Math.abs(Math.sin(t/110+i))*sp.r*1.8:Math.sin(t/900+i)*.4;g.fillStyle=sp.c;g.beginPath();g.arc(sp.x,sp.y-sp.r*.4-j,sp.r,0,7);g.fill()});g.restore()}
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
