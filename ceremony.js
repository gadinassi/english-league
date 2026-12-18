/* ceremony.js v1: trophy presentation ceremony. When the player wins a cup / tournament / title,
   a full-screen canvas scene plays: the team lines up, an official brings the trophy, the CAPTAIN
   steps forward, receives it and lifts it while the team jumps, with fireworks and confetti.
   Works in portrait and landscape, can be skipped, respects reduced motion (static final frame). */
(function(){
  const TITLES=[
    [/^זוכי הגביע/,'גביע האנגלית','🏆'],
    [/^אלופי העולם/,'גביע העולם','🌍'],
    [/^אלופי העילית/,'גביע ליגת העילית','🏆'],
    [/^אלופי הליגה/,'גביע האלופים','🏆'],
    [/^זכיתם ב/,null,'🏆']
  ];
  let CE=null;
  const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};

  function trophyName(title,def){
    if(def)return def;
    return (title||'').replace(/^זכיתם ב/,'').replace(/!+$/,'')||'הגביע';
  }

  function ceCheck(){
    const h=document.querySelector('#mextra h3');if(!h||typeof M==='undefined'||!M)return;
    if(M.ceDone)return;
    const title=h.textContent.trim();
    const hit=TITLES.find(t=>t[0].test(title));if(!hit)return;
    M.ceDone=true;
    setTimeout(()=>{try{ceStart(title,trophyName(title,hit[1]))}catch(e){console.warn('ceremony',e)}},1700);
  }

  function ceStart(title,tname){
    if(CE)return;
    const p=cur();if(!p||!M||!M.mine)return;
    const cid=(typeof capOf==='function'&&capOf(p))||'m1';
    let ci=(p.players||[]).findIndex(x=>x.id===cid);if(ci<0)ci=Math.min(3,M.mine.length-1);
    const ov=document.createElement('div');ov.id='ceBox';
    ov.innerHTML='<canvas id="ceCv"></canvas><button class="btn ghost" id="ceSkip" type="button">דלג ⏭</button><div id="ceCap"></div><button class="btn primary" id="ceDone" type="button" style="display:none">המשך 🎉</button>';
    document.body.appendChild(ov);
    const cv=ov.querySelector('#ceCv'),g=cv.getContext('2d');
    let w=0,h=0,dpr=Math.min(2,window.devicePixelRatio||1);
    const size=()=>{w=innerWidth;h=innerHeight;cv.width=w*dpr;cv.height=h*dpr;cv.style.width=w+'px';cv.style.height=h+'px'};
    size();
    const onRes=()=>size();addEventListener('resize',onRes);
    // team figures: copies of the match players (same look), outfield colours for everyone
    const col=M.mine[0].col||p.color||'#23824a';
    const team=M.mine.map((pl,k)=>({...pl,gk:false,side:0,spd:0,kick:0,hurt:null,face:(M.flip?-1:1),
      name:(p.players[k]&&p.players[k].name)||pl.name,num:(p.players[k]&&p.players[k].num)||pl.num,k}));
    const capName=team[ci]?team[ci].name:'הקפטן';
    const official={...team[0],name:'',num:'',phase:0,spd:0,face:(M.flip?1:-1),look:team[0].look};
    const cap=document.getElementById('ceCap'),btn=document.getElementById('ceDone'),skip=document.getElementById('ceSkip');
    const parts=[],conf=[];
    const t0=performance.now();let last=t0,raf=0,finished=false,boomT=0;
    const reduce=RM();
    const DUR=reduce?0:12500;
    const rnd=(a,b)=>a+Math.random()*(b-a);
    function boom(x,y,c){const n=34;for(let i=0;i<n;i++){const a=i/n*6.283+rnd(-.1,.1),s=rnd(1.2,4.2);parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c})}}
    function confetti(){for(let i=0;i<2;i++)conf.push({x:rnd(0,w),y:-10,vx:rnd(-.6,.6),vy:rnd(1.5,3.5),r:rnd(0,6),vr:rnd(-.2,.2),c:['#f0a823','#23824a','#2c5bd6','#d4413f','#fff'][(Math.random()*5)|0]})}

    function trophy(x,y,s,glow){
      g.save();g.translate(x,y);
      if(glow){const gr=g.createRadialGradient(0,-s*.9,0,0,-s*.9,s*2.4);gr.addColorStop(0,'rgba(255,225,120,.55)');gr.addColorStop(1,'rgba(255,225,120,0)');g.fillStyle=gr;g.fillRect(-s*3,-s*3.4,s*6,s*5)}
      const gd=g.createLinearGradient(-s*.6,0,s*.6,0);gd.addColorStop(0,'#b8860b');gd.addColorStop(.35,'#ffe27a');gd.addColorStop(.65,'#f0b323');gd.addColorStop(1,'#a8740a');
      g.fillStyle=gd;g.strokeStyle='#7a5200';g.lineWidth=Math.max(1,s*.04);
      // base
      g.fillRect(-s*.45,-s*.22,s*.9,s*.22);g.strokeRect(-s*.45,-s*.22,s*.9,s*.22);
      g.fillRect(-s*.3,-s*.42,s*.6,s*.2);
      // stem
      g.fillRect(-s*.1,-s*.85,s*.2,s*.45);
      // bowl
      g.beginPath();g.moveTo(-s*.62,-s*1.95);g.lineTo(s*.62,-s*1.95);g.quadraticCurveTo(s*.6,-s*.95,0,-s*.85);g.quadraticCurveTo(-s*.6,-s*.95,-s*.62,-s*1.95);g.closePath();g.fill();g.stroke();
      // handles
      g.lineWidth=Math.max(2,s*.11);g.strokeStyle='#e0a418';
      [-1,1].forEach(d=>{g.beginPath();g.moveTo(d*s*.6,-s*1.8);g.bezierCurveTo(d*s*1.1,-s*1.8,d*s*1.1,-s*1.15,d*s*.4,-s*1.1);g.stroke()});
      // shine + plate
      g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(-s*.3,-s*1.5,s*.07,s*.32,.15,0,7);g.fill();
      g.fillStyle='#5a3a00';g.fillRect(-s*.22,-s*.36,s*.44,s*.1);
      g.restore();
    }
    function fig(pl,x,y,u,pose,label){drawFigure(g,x,y,u,pl,pl.col||col,(pl===official?null:M.kit),performance.now(),pose,label||'')}

    function scene(now){
      const T=reduce?DUR+9999:now-t0,dt=Math.min(50,now-last);last=now;
      const u=Math.max(5,Math.min(w/28,h/17));const gy=h*.72,cx=w*.5;
      // sky / stadium
      let gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#070d1d');gr.addColorStop(.55,'#12254a');gr.addColorStop(1,'#0c1a14');
      g.fillStyle=gr;g.fillRect(0,0,w,h);
      // crowd band
      const cy=h*.3,ch=h*.26;g.fillStyle='#0d1530';g.fillRect(0,cy,w,ch);
      const cols=['#d4413f','#f0a823','#2c5bd6','#fff','#23824a','#c9d3e8'];
      const jump=T>6500;
      for(let r=0;r<7;r++){for(let i=0;i<w/(u*.8)+1;i++){const x=i*u*.8+(r%2)*u*.4,s=Math.sin(now/260+i*1.7+r)*(jump?u*.18:u*.04);g.fillStyle=cols[(i*7+r*3)%cols.length];g.globalAlpha=.75;g.beginPath();g.arc(x,cy+ch*.12+r*ch/7.4+s,u*.2,0,7);g.fill()}}
      g.globalAlpha=1;
      // flashes of cameras
      if(T>5500){for(let i=0;i<6;i++){if(Math.sin(now/90+i*9.3)>.985){g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(rnd(0,w),rnd(cy,cy+ch),u*.35,0,7);g.fill()}}}
      // floodlights
      [.12,.88].forEach(f=>{const lg=g.createRadialGradient(w*f,h*.08,2,w*f,h*.08,u*9);lg.addColorStop(0,'rgba(255,250,220,.9)');lg.addColorStop(.25,'rgba(255,250,220,.25)');lg.addColorStop(1,'rgba(255,250,220,0)');g.fillStyle=lg;g.fillRect(0,0,w,h*.6)});
      // pitch
      g.fillStyle='#1d6b3a';g.fillRect(0,gy-u*1.2,w,h);
      for(let i=0;i<14;i++){g.fillStyle=i%2?'rgba(255,255,255,.04)':'rgba(0,0,0,.05)';g.fillRect(i*w/14,gy-u*1.2,w/14,h)}
      // podium + red carpet
      g.fillStyle='#8c1d1d';g.beginPath();g.moveTo(cx-u*7,gy+u*3.4);g.lineTo(cx-u*4.6,gy-u*.6);g.lineTo(cx+u*4.6,gy-u*.6);g.lineTo(cx+u*7,gy+u*3.4);g.closePath();g.fill();
      g.fillStyle='#d4af37';g.fillRect(cx-u*4.6,gy-u*.7,u*9.2,u*.22);
      // banner
      g.save();g.font=`800 ${Math.round(u*1.15)}px system-ui,Arial`;g.textAlign='center';g.fillStyle='rgba(255,255,255,.9)';
      g.fillText(tname,cx,h*.12);g.restore();

      // timeline positions
      const lineX=i=>cx+(i-(team.length-1)/2)*u*3.2;
      const capHome=lineX(ci),capStop=cx-u*2.2;
      const offStart=w+u*4,offStop=cx+u*2.4;
      const walk=(a,b,t,t1,t2)=>a+(b-a)*Math.min(1,Math.max(0,(t-t1)/(t2-t1)));
      const offX=walk(offStart,offStop,T,1500,4200);
      const offMoving=T>1500&&T<4200;
      const capX=walk(capHome,capStop,T,4300,5800);
      const capMoving=T>4300&&T<5800;
      const lift=T>6500;
      // team (behind) then actors
      const order=team.map((pl,i)=>i).sort((a,b)=>a-b);
      order.forEach(i=>{const pl=team[i];
        if(i===ci)return;
        pl.spd=0;pl.phase+=0;
        const pose=lift?'jump':(T>600&&T<1500?'dance':false);
        fig(pl,lineX(i),gy+u*(i%2)*.2,u,pose,'');
      });
      // captain
      const c=team[ci];c.spd=capMoving?.02:0;if(capMoving)c.phase+=dt*.014;
      c.face=(capStop<capHome?-1:1)*(M.flip?-1:1)*(capMoving?1:1);
      const cpose=lift?'jump':false;
      const cyy=gy+(capMoving||T>5800?-u*.25:0);
      fig(c,capX,cyy,u,cpose,capName);
      // gold C ring
      g.save();g.strokeStyle='#ffd23f';g.lineWidth=Math.max(2,u*.14);g.beginPath();g.ellipse(capX,cyy+u*.2,u*1.7,u*.5,0,0,7);g.stroke();g.restore();
      // official
      official.spd=offMoving?.02:0;if(offMoving)official.phase+=dt*.014;
      official.face=(M.flip?1:-1);official.col='#1b1f2a';
      fig(official,offX,gy-u*.25,u,false,'');
      // trophy: carried by official, then by captain, lifted
      const ts=u*1.15;
      if(T<5900){trophy(offX-u*.9,gy-u*1.5,ts,false)}
      else{
        const hy=lift?walk(gy-u*1.5,gy-u*6.5,T,6500,7400):gy-u*1.5;
        trophy(capX+u*.2,hy,ts*(lift?1.25:1),lift);
      }
      // handover flash
      if(T>5800&&T<6200){g.fillStyle=`rgba(255,240,170,${1-(T-5800)/400})`;g.fillRect(0,0,w,h)}
      // fireworks
      if(T>6500&&now-boomT>420){boomT=now;boom(rnd(w*.15,w*.85),rnd(h*.08,h*.3),['#ffd23f','#ff6b6b','#7ee081','#6cc3ff','#fff'][(Math.random()*5)|0])}
      for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.x+=q.vx*dt/16;q.y+=q.vy*dt/16;q.vy+=.05*dt/16;q.l-=.012*dt/16;if(q.l<=0){parts.splice(i,1);continue}g.globalAlpha=q.l;g.fillStyle=q.c;g.beginPath();g.arc(q.x,q.y,Math.max(1,u*.12*q.l),0,7);g.fill()}
      g.globalAlpha=1;
      if(T>6500)confetti();
      for(let i=conf.length-1;i>=0;i--){const q=conf[i];q.x+=q.vx*dt/16;q.y+=q.vy*dt/16;q.r+=q.vr;if(q.y>h+10){conf.splice(i,1);continue}g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-3,-2,6,4);g.restore()}
      // caption
      const txt=T<1500?'🎺 טקס הענקת הגביע':T<4300?'נציג ההתאחדות מביא את הגביע...':T<6200?`הקפטן ${capName} ניגש לקבל את ${tname}`:`🏆 ${capName} מרים את ${tname}!`;
      cap.textContent=txt;
      if(T>9000&&!finished){finished=true;btn.style.display='block'}
      if(T>6500&&!ov._cheer){ov._cheer=1;try{fx('comm','win')}catch(e){}}
    }
    function frame(now){scene(now);raf=requestAnimationFrame(frame)}
    if(reduce){finished=true;btn.style.display='block';scene(performance.now()+1)}
    else raf=requestAnimationFrame(frame);
    const close=()=>{cancelAnimationFrame(raf);removeEventListener('resize',onRes);ov.remove();CE=null;try{confetti&&0}catch(e){}};
    skip.onclick=close;btn.onclick=close;
    CE={close};
  }

  const _em=window.endMatch;
  if(typeof _em==='function'){
    window.endMatch=function(){const r=_em.apply(this,arguments);try{ceCheck()}catch(e){console.warn(e)}return r};
  }
  window.ceStart=ceStart;window.ceCheck=ceCheck;
})();
