"use strict";
/* ============ MASCOT: a costumed team mascot you buy in the club page, dress up with paid extras,
   and who cheers on the touchline at HOME matches. Cosmetic only: no effect on the result.
   State lives in p.mascot = {sp,name,own:[itemIds],eq:{hat,neck,eyes,prop,move,size},on}.
   Loaded after matchplay.js so its drawFxOver wrapper is the outermost one. */
(function(){
const SP={
  lion:{n:'אריה',ico:'🦁',cost:400,nm:'שאגי',fur:'#e0a13a',dark:'#a8561c',belly:'#f6dca0'},
  eagle:{n:'נשר',ico:'🦅',cost:450,nm:'דרור',fur:'#7a5230',dark:'#4a2f18',belly:'#f3f0e6'},
  bear:{n:'דוב',ico:'🐻',cost:450,nm:'דובי',fur:'#8b5a35',dark:'#5a3720',belly:'#e8c79a'},
  fox:{n:'שועל',ico:'🦊',cost:500,nm:'חכמולי',fur:'#e2692a',dark:'#a53d12',belly:'#fff1de'},
  camel:{n:'גמל',ico:'🐪',cost:450,nm:'גמלי',fur:'#c8995a',dark:'#8a5f2e',belly:'#efdab0'},
  dragon:{n:'דרקון',ico:'🐲',cost:800,nm:'להבי',fur:'#3f9a52',dark:'#256b36',belly:'#d7e98a'}};
const SWAP=250;
const SLOTS={hat:'כובע',neck:'צוואר',eyes:'משקפיים',prop:'ביד',move:'תנועת שמחה',size:'גודל'};
const IT={
  cap:{slot:'hat',n:'כובע קבוצה',ico:'🧢',cost:100,d:'כובע בצבעי הקבוצה'},
  party:{slot:'hat',n:'כובע מסיבה',ico:'🎉',cost:150,d:'כובע חרוט צבעוני עם פונפון'},
  crown:{slot:'hat',n:'כתר זהב',ico:'👑',cost:450,d:'לקמע של אלופים'},
  scarf:{slot:'neck',n:'צעיף אוהדים',ico:'🧣',cost:120,d:'צעיף פסים בצבעי הקבוצה'},
  bow:{slot:'neck',n:'עניבת פרפר',ico:'🎀',cost:100,d:'לקמע אלגנטי'},
  medal:{slot:'neck',n:'מדליית זהב',ico:'🏅',cost:300,d:'מדליה גדולה על הצוואר'},
  shades:{slot:'eyes',n:'משקפי שמש',ico:'🕶️',cost:150,d:'קמע קולי במיוחד'},
  flag:{slot:'prop',n:'דגל הקבוצה',ico:'🚩',cost:150,d:'מניף דגל בצבעי הקבוצה'},
  drum:{slot:'prop',n:'תוף',ico:'🥁',cost:250,d:'מתופף בבטן ומרים את הקהל'},
  mega:{slot:'prop',n:'מגפון',ico:'📣',cost:200,d:'מעודד את האוהדים'},
  foam:{slot:'prop',n:'אצבע קצף',ico:'☝️',cost:150,d:'אצבע ענקית: "אנחנו מספר 1"'},
  balloons:{slot:'prop',n:'בלונים',ico:'🎈',cost:200,d:'צרור בלונים בצבעי הקבוצה'},
  jump:{slot:'move',n:'קפיצות',ico:'⬆️',cost:0,d:'קופץ משמחה (ברירת מחדל)'},
  flip:{slot:'move',n:'סלטה',ico:'🤸',cost:250,d:'סלטה באוויר אחרי כל גול'},
  robot:{slot:'move',n:'רובוט',ico:'🤖',cost:300,d:'ריקוד רובוט מקפיץ'},
  spin:{slot:'move',n:'סביבון',ico:'🌀',cost:200,d:'מסתובב סביב עצמו'},
  giant:{slot:'size',n:'קמע ענק',ico:'🔝',cost:350,d:'גדול ב־35 אחוז, רואים אותו מכל היציע'}};
window.MAS_SP=SP;window.MAS_ITEMS=IT;

const sc=c=>typeof safeColor==='function'?safeColor(c):(/^#[0-9a-f]{6}$/i.test(c||'')?c:'#2c5bd6');
function masOf(p){
  const m=p&&p.mascot;if(!m||!SP[m.sp])return null;
  const own=(Array.isArray(m.own)?m.own:[]).filter(k=>IT[k]&&IT[k].cost>0);
  const eq={};const e=m.eq||{};
  for(const s in SLOTS){const k=e[s];if(k&&IT[k]&&IT[k].slot===s&&(own.includes(k)||IT[k].cost===0))eq[s]=k}
  if(!eq.move)eq.move='jump';
  return {sp:m.sp,name:String(m.name||SP[m.sp].nm).slice(0,14),own,eq,on:m.on!==false};
}
window.masOf=masOf;
const masHas=(p,k)=>{const m=masOf(p);return !!m&&(IT[k].cost===0||m.own.includes(k))};

/* ---------- drawing (local units, feet at (0,0), about 10 units tall) ---------- */
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function circ(g,x,y,r,f,s,lw){g.beginPath();g.arc(x,y,r,0,Math.PI*2);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw||.25;g.stroke()}}
function ell(g,x,y,rx,ry,f,rot){g.beginPath();g.ellipse(x,y,rx,ry,rot||0,0,Math.PI*2);g.fillStyle=f;g.fill()}
function tri(g,a,b,c,f){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.closePath();g.fillStyle=f;g.fill()}

function head(g,S,mood,blink,o){
  const hy=-8.5;
  // back parts first
  if(o.sp==='lion'){circ(g,0,hy,3.9,S.dark);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;circ(g,Math.cos(a)*3.5,hy+Math.sin(a)*3.5,1.05,i%2?S.dark:'#c06a22')}}
  if(o.sp==='camel'){[-1,1].forEach(s=>{ell(g,s*1.65,hy-2.9,.62,1.0,S.fur,s*.45);ell(g,s*1.65,hy-2.8,.3,.6,S.dark,s*.45)})}
  if(o.sp==='bear'){circ(g,-2.3,hy-2.3,1.2,S.fur);circ(g,2.3,hy-2.3,1.2,S.fur);circ(g,-2.3,hy-2.3,.65,S.belly);circ(g,2.3,hy-2.3,.65,S.belly)}
  if(o.sp==='lion'){circ(g,-2.3,hy-2.8,.85,S.fur);circ(g,2.3,hy-2.8,.85,S.fur)}
  if(o.sp==='fox'){tri(g,[-2.9,hy-1.2],[-1.9,hy-4.7],[-.5,hy-2.5],S.fur);tri(g,[2.9,hy-1.2],[1.9,hy-4.7],[.5,hy-2.5],S.fur);
    tri(g,[-2.3,hy-1.8],[-1.9,hy-3.8],[-1.1,hy-2.5],'#2b1a12');tri(g,[2.3,hy-1.8],[1.9,hy-3.8],[1.1,hy-2.5],'#2b1a12')}
  if(o.sp==='dragon'){tri(g,[-2.2,hy-2],[-3.1,hy-4.4],[-1,hy-2.8],'#f3e3b0');tri(g,[2.2,hy-2],[3.1,hy-4.4],[1,hy-2.8],'#f3e3b0');
    for(let i=-1;i<=1;i++)tri(g,[i*1.1-.5,hy-2.7],[i*1.1,hy-3.7],[i*1.1+.5,hy-2.7],S.dark)}
  if(o.sp==='eagle'){tri(g,[-2.4,hy-1.8],[-3.3,hy-3.4],[-1.2,hy-2.6],S.dark);tri(g,[2.4,hy-1.8],[3.3,hy-3.4],[1.2,hy-2.6],S.dark)}
  // face
  const faceC=o.sp==='eagle'?'#f7f4ec':o.sp==='lion'?'#f0bd62':S.fur;
  if(o.sp==='camel')ell(g,0,hy-.2,2.35,3.2,S.fur);else ell(g,0,hy,3,2.75,faceC);
  if(o.sp==='fox'){g.beginPath();g.moveTo(-3,hy+.3);g.quadraticCurveTo(-1.6,hy+.4,0,hy+2.7);g.quadraticCurveTo(1.6,hy+.4,3,hy+.3);g.quadraticCurveTo(0,hy+3.4,-3,hy+.3);g.fillStyle='#fff6ea';g.fill()}
  if(o.sp==='eagle'){g.beginPath();g.arc(0,hy-.6,3,Math.PI*1.05,Math.PI*1.95);g.lineTo(2.4,hy-.8);g.quadraticCurveTo(0,hy-1.6,-2.4,hy-.8);g.closePath();g.fillStyle='#f7f4ec';g.fill()}
  // muzzle / beak
  if(o.sp==='camel'){tri(g,[-.9,hy-2.5],[0,hy-3.6],[.2,hy-2.5],S.dark);tri(g,[-.1,hy-2.5],[.9,hy-3.4],[1,hy-2.5],S.dark);
    ell(g,0,hy+1.9,1.85,1.45,S.belly);ell(g,-.6,hy+1.25,.22,.32,'#5a3a1c');ell(g,.6,hy+1.25,.22,.32,'#5a3a1c');
    [-1,1].forEach(s=>{g.beginPath();g.moveTo(s*1.9,hy-1.2);g.lineTo(s*.55,hy-1.35);g.strokeStyle='#2b1a12';g.lineWidth=.3;g.stroke()})}
  if(o.sp==='bear'||o.sp==='lion'){ell(g,0,hy+1,1.5,1.1,S.belly);ell(g,0,hy+.35,.55,.4,'#2b1a12')}
  if(o.sp==='fox'){tri(g,[-.7,hy+.5],[.7,hy+.5],[0,hy+1.4],'#2b1a12')}
  if(o.sp==='dragon'){ell(g,0,hy+1.1,1.7,1.1,'#5bb36c');circ(g,-.6,hy+.8,.22,'#1c4a28');circ(g,.6,hy+.8,.22,'#1c4a28')}
  if(o.sp==='eagle'){g.beginPath();g.moveTo(-1,hy+.2);g.quadraticCurveTo(0,hy-.5,1,hy+.2);g.lineTo(0,hy+2.2);g.closePath();g.fillStyle='#f2b81f';g.fill();
    g.beginPath();g.moveTo(-.9,hy+.9);g.lineTo(.9,hy+.9);g.strokeStyle='#b6830a';g.lineWidth=.12;g.stroke()}
  // eyes
  const ey=hy-.55,ex=1.15;
  if(!(o.eq&&o.eq.eyes==='shades')){
    [-1,1].forEach(s=>{
      if(blink||mood==='sad'&&0){g.beginPath();g.moveTo(s*ex-.55,ey);g.lineTo(s*ex+.55,ey);g.strokeStyle='#2b1a12';g.lineWidth=.22;g.stroke();return}
      if(mood==='cheer'){g.beginPath();g.arc(s*ex,ey+.25,.55,Math.PI*1.1,Math.PI*1.9);g.strokeStyle='#2b1a12';g.lineWidth=.28;g.stroke();return}
      ell(g,s*ex,ey,.62,.72,'#fff');circ(g,s*ex+(mood==='sad'?0:s*.06),ey+(mood==='sad'?.18:.04),.32,'#1b1b1b');circ(g,s*ex+.1,ey-.12,.1,'#fff')});
    if(mood==='sad'){[-1,1].forEach(s=>{g.beginPath();g.moveTo(s*ex-s*.7,ey-.95+(s>0?-.05:.0));g.lineTo(s*ex+s*.5,ey-.6);g.strokeStyle='#2b1a12';g.lineWidth=.2;g.stroke()})}
  }
  // mouth
  const my=hy+(o.sp==='camel'?2.45:1.75);g.strokeStyle='#2b1a12';g.lineWidth=.2;
  if(o.sp==='eagle'){/* beak only */}
  else if(mood==='cheer'){g.beginPath();g.ellipse(0,my-.15,.85,.65,0,0,Math.PI);g.fillStyle='#7a1f2b';g.fill();ell(g,0,my+.2,.4,.2,'#e66');}
  else if(mood==='sad'){g.beginPath();g.arc(0,my+.55,.65,Math.PI*1.15,Math.PI*1.85);g.stroke()}
  else{g.beginPath();g.arc(0,my-.4,.75,Math.PI*.15,Math.PI*.85);g.stroke()}
  if(o.sp==='dragon'&&mood==='cheer'){tri(g,[-.5,my-.2],[-.2,my+.4],[.1,my-.2],'#fff')}
  // cheeks
  if(o.sp!=='eagle'){circ(g,-2.1,hy+.9,.45,'rgba(255,120,120,.32)');circ(g,2.1,hy+.9,.45,'rgba(255,120,120,.32)')}
  if(mood==='sad'){ell(g,2.1,hy+.5+((o.t*1.2)%1)*1.4,.2,.34,'rgba(120,190,255,.9)')}
}

/* o: {sp,col,eq:{},t:seconds,mood:'idle'|'cheer'|'sad',k:pixels per unit,ph:phase,rest:true to skip shadow} */
function drawMascot(g,x,y,k,o){
  const S=SP[o.sp];if(!S)return;const eq=o.eq||{},t=o.t||0,mood=o.mood||'idle',col=sc(o.col);
  const big=eq.size==='giant'?1.35:1;k*=big;
  let bob=Math.sin(t*3.2)*.18,tilt=Math.sin(t*1.7)*.03,sx=1,rotAll=0,lift=0;
  let aL=.35,aR=-.35; // arm angles (0 = hanging, + swings outward for the left arm... see below)
  const cheerT=o.cheerT!=null?o.cheerT:t;
  if(mood==='cheer'){
    const m=eq.move||'jump',w=cheerT;
    if(m==='jump'){lift=Math.abs(Math.sin(w*7))*2.2;aL=2.5+Math.sin(w*14)*.4;aR=-2.5-Math.sin(w*14+1)*.4}
    else if(m==='flip'){const f=(w*1.1)%1;lift=Math.sin(f*Math.PI)*3.2;rotAll=f*Math.PI*2;aL=2.2;aR=-2.2}
    else if(m==='robot'){const s=Math.floor(w*4)%2;lift=0;aL=s?1.57:2.4;aR=s?-2.4:-1.57;tilt=(Math.floor(w*4)%2?.12:-.12)}
    else if(m==='spin'){lift=Math.abs(Math.sin(w*5))*1.2;sx=Math.cos(w*9);aL=1.9;aR=-1.9}
  }else if(mood==='sad'){aL=.12;aR=-.12;bob=Math.sin(t*2)*.08;tilt=.06}
  else{aL=.45+Math.sin(t*2.4)*.12;aR=-.45-Math.sin(t*2.4+1)*.12}
  if(eq.prop==='flag'&&mood!=='sad'){aR=-2.6+Math.sin(t*5)*.25}
  if(eq.prop==='mega'&&mood!=='sad'){aR=-2.2}
  if(eq.prop==='foam'&&mood!=='sad'){aR=-2.7+Math.sin(t*6)*.2}
  if(eq.prop==='balloons'){aR=-1.1+Math.sin(t*2)*.06}
  if(eq.prop==='drum'&&mood!=='sad'){const b=Math.sin(t*(mood==='cheer'?14:6));aL=.9+b*.35;aR=-.9+Math.sin(t*(mood==='cheer'?14:6)+Math.PI)*.35}
  g.save();g.translate(x,y);
  // shadow
  g.save();g.scale(1,.28);circ(g,0,0,3.2*k*(1-lift*.05),'rgba(0,0,0,.28)');g.restore();
  g.translate(0,-lift*k);
  g.scale(k*sx,k);
  g.translate(0,0);
  if(rotAll){g.translate(0,-5);g.rotate(rotAll);g.translate(0,5)}
  g.rotate(tilt);
  g.translate(0,bob*.3);
  // legs
  const step=mood==='idle'?Math.sin(t*2.4)*.12:0;
  [-1,1].forEach(s=>{rr(g,s*1.15-.55,-2.6,1.1,2.1+(s>0?step:-step),.4);g.fillStyle=S.dark;g.fill();ell(g,s*1.2+s*.15,-.15,.95,.5,'#f4f4f4')});
  // tail behind
  if(o.sp==='dragon'||o.sp==='fox'||o.sp==='lion'||o.sp==='camel'){g.beginPath();g.moveTo(1.6,-2.8);g.quadraticCurveTo(4+Math.sin(t*5)*.5,-2.2,3.9,-4.8+Math.sin(t*5)*.4);g.lineWidth=.9;g.lineCap='round';g.strokeStyle=o.sp==='fox'?S.fur:S.dark;g.stroke();
    if(o.sp==='fox')circ(g,3.9,-4.8+Math.sin(t*5)*.4,.7,'#fff');if(o.sp==='camel')circ(g,3.9,-4.8+Math.sin(t*5)*.4,.55,S.dark)}
  if(o.sp==='camel'){ell(g,2.45,-6.5,1.35,1.9,S.fur,.3);ell(g,2.45,-6.3,.8,1.2,S.dark+'33',.3)}
  // body (team jersey)
  rr(g,-2.35,-6.2,4.7,4.1,1.1);g.fillStyle=col;g.fill();
  g.save();rr(g,-2.35,-6.2,4.7,4.1,1.1);g.clip();g.fillStyle='rgba(255,255,255,.2)';g.fillRect(-2.4,-4.9,4.8,.55);
  if(o.sp!=='eagle'){ell(g,0,-3.1,1.2,1.5,S.belly+'55')}g.restore();
  g.fillStyle='#fff';g.font='bold 1.6px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('1',0,-4.1);
  // neck items
  const nk=eq.neck;
  if(nk==='scarf'){rr(g,-2.2,-6.55,4.4,1.05,.5);g.fillStyle=col;g.fill();for(let i=0;i<5;i++){g.fillStyle='#fff';g.fillRect(-1.9+i*.9,-6.5,.38,.95)}
    g.save();g.translate(1.5,-5.6);g.rotate(Math.sin(t*3)*.08);rr(g,0,0,.95,2.4,.3);g.fillStyle=col;g.fill();g.fillStyle='#fff';g.fillRect(0,.7,.95,.35);g.fillRect(0,1.5,.95,.35);g.restore()}
  // arms
  const armCol=col;
  const A=(sgn,ang)=>{g.save();g.translate(sgn*2.3,-5.5);g.rotate(sgn>0?-ang:ang);
    g.beginPath();g.moveTo(0,0);g.lineTo(0,2.7);g.lineCap='round';g.lineWidth=1.3;g.strokeStyle=armCol;g.stroke();
    g.beginPath();g.moveTo(0,1.6);g.lineTo(0,2.9);g.lineWidth=1.1;g.strokeStyle=S.fur;g.stroke();circ(g,0,3.05,.72,S.fur);
    drawProp(g,sgn,o,eq,col,t,mood,sgn>0?-ang:ang);
    g.restore()};
  A(-1,aL);A(1,-aR);
  // belly drum (drawn over the body, under the head)
  if(eq.prop==='drum'){g.save();g.translate(0,-3.2);rr(g,-1.8,-.6,3.6,2,.5);g.fillStyle='#d4413f';g.fill();ell(g,0,-.55,1.8,.5,'#f3e7cf');g.strokeStyle='#fff';g.lineWidth=.18;
    for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*1.1,-.2);g.lineTo(i*.6,1.4);g.stroke()}g.restore();
    [-1,1].forEach(s=>{const ang=Math.sin(t*(mood==='cheer'?14:6)+(s>0?Math.PI:0));g.save();g.translate(s*1.4,-3.4+ang*.25);g.rotate(s*.5);g.fillStyle='#e8d5a8';g.fillRect(-.12,-.2,.24,1.6);circ(g,0,-.2,.28,'#fff');g.restore()})}
  if(nk==='bow'){tri(g,[0,-6.1],[-1.3,-6.8],[-1.3,-5.4],'#d4413f');tri(g,[0,-6.1],[1.3,-6.8],[1.3,-5.4],'#d4413f');circ(g,0,-6.1,.38,'#8f1f1f')}
  if(nk==='medal'){g.beginPath();g.moveTo(-1.1,-6.5);g.lineTo(0,-4.7);g.lineTo(1.1,-6.5);g.strokeStyle='#d4413f';g.lineWidth=.32;g.stroke();circ(g,0,-4.4,.95,'#f2c230','#b8860b',.2);g.fillStyle='#b8860b';g.font='bold 1.1px sans-serif';g.fillText('1',0,-4.38)}
  // head
  g.save();g.translate(0,Math.sin(t*3.2+.6)*.12);
  head(g,S,mood,(t%3.7)>3.58,{sp:o.sp,eq,t});
  const hy=-8.5;
  // eyes accessory
  if(eq.eyes==='shades'){rr(g,-2.3,hy-1.3,2,1.1,.45);g.fillStyle='#14161c';g.fill();rr(g,.3,hy-1.3,2,1.1,.45);g.fill();g.fillRect(-.4,hy-1.1,.8,.2);
    g.fillStyle='rgba(255,255,255,.35)';g.fillRect(-1.9,hy-1.15,.7,.14);g.fillRect(.7,hy-1.15,.7,.14)}
  // hats
  const ht=eq.hat,top=o.sp==='camel'?hy-3.3:o.sp==='fox'||o.sp==='dragon'||o.sp==='eagle'?hy-2.5:hy-2.6;
  if(ht==='cap'){g.beginPath();g.arc(0,hy-1.9,2.75,Math.PI,0);g.closePath();g.fillStyle=col;g.fill();rr(g,1,hy-1.95,2.8,.55,.27);g.fillStyle='#fff';g.fill();circ(g,0,hy-4.65,.3,'#fff')}
  if(ht==='party'){g.save();g.translate(0,top+.2);g.rotate(-.12);tri(g,[-1.7,0],[1.7,0],[0,-3.8],col);
    g.fillStyle='#fff';g.beginPath();g.moveTo(-1.2,-1);g.lineTo(1.2,-1);g.lineTo(.9,-1.7);g.lineTo(-.9,-1.7);g.fill();circ(g,0,-3.9,.6,'#f2c230');
    for(let i=0;i<5;i++)circ(g,Math.sin(t*3+i)*.0+(-1.1+i*.55),-.2-(i%2)*.6,.17,['#f2c230','#fff','#d4413f'][i%3]);g.restore()}
  if(ht==='crown'){g.save();g.translate(0,top+.3);g.beginPath();g.moveTo(-1.9,0);g.lineTo(-2.1,-2.1);g.lineTo(-1,-1.1);g.lineTo(0,-2.5);g.lineTo(1,-1.1);g.lineTo(2.1,-2.1);g.lineTo(1.9,0);g.closePath();
    g.fillStyle='#f2c230';g.fill();g.strokeStyle='#b8860b';g.lineWidth=.18;g.stroke();circ(g,0,-1.15,.3,'#d4413f');circ(g,-1.2,-.7,.2,'#2c5bd6');circ(g,1.2,-.7,.2,'#23824a');g.restore()}
  g.restore();
  g.restore();
}
// props are drawn inside the arm's own rotated frame (hand at (0,3.05))
function drawProp(g,sgn,o,eq,col,t,mood,armRot){
  if(sgn<0)return; // props live in the right (screen-right) hand
  const pr=eq.prop;if(!pr||pr==='drum')return;
  g.save();g.translate(0,3.05);g.rotate(-armRot+(pr==='mega'?.5:0));
  if(pr==='flag'){g.beginPath();g.moveTo(0,.4);g.lineTo(0,-5.2);g.strokeStyle='#d9d2c0';g.lineWidth=.22;g.stroke();
    g.beginPath();g.moveTo(0,-5.1);for(let i=0;i<=8;i++)g.lineTo(i*.45,-5.1+Math.sin(t*6+i*.8)*.25);for(let i=8;i>=0;i--)g.lineTo(i*.45,-3.4+Math.sin(t*6+i*.8)*.25);g.closePath();g.fillStyle=col;g.fill();
    g.fillStyle='#fff';g.beginPath();g.moveTo(1.3,-4.7+Math.sin(t*6+2)*.2);g.lineTo(2.4,-4.3);g.lineTo(1.3,-3.7);g.fill()}
  if(pr==='mega'){g.beginPath();g.moveTo(-.3,-.2);g.lineTo(.3,-.2);g.lineTo(1,-2.3);g.lineTo(-1,-2.3);g.closePath();g.fillStyle='#e8503a';g.fill();rr(g,-1.1,-2.7,2.2,.5,.2);g.fillStyle='#f4f4f4';g.fill();
    if(mood==='cheer'){g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=.14;for(let i=0;i<3;i++){g.beginPath();g.arc(0,-3.1,.7+i*.5+((t*3)%1)*.3,Math.PI*1.2,Math.PI*1.8);g.stroke()}}}
  if(pr==='foam'){g.rotate(.05);rr(g,-.55,-3.4,1.1,3.2,.5);g.fillStyle='#ffd23a';g.fill();rr(g,-1.3,-.9,1.1,1,.4);g.fillStyle='#ffd23a';g.fill();rr(g,.2,-.9,1.1,1,.4);g.fill();
    g.fillStyle='#d98a00';g.font='bold .95px sans-serif';g.fillText('#1',0,-1.1)}
  if(pr==='balloons'){const cs=[col,'#f2c230','#ffffff','#d4413f'];cs.forEach((c,i)=>{const a=-.55+i*.38,bx=Math.sin(a+Math.sin(t*1.6+i)*.1)*4.2,by=-5.2-Math.cos(a)*1.4-(i%2)*.8;
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(bx*.4,by*.5,bx,by+1);g.strokeStyle='rgba(60,60,60,.7)';g.lineWidth=.07;g.stroke();
    ell(g,bx,by,.95,1.15,c);ell(g,bx-.3,by-.35,.2,.3,'rgba(255,255,255,.5)')})}
  g.restore();
}
window.drawMascot=drawMascot;

/* ---------- home matches: the mascot on the touchline ---------- */
(function(){
  const prev=window.drawFxOver;
  window.drawFxOver=function(g,c){
    if(typeof prev==='function')prev.apply(this,arguments);
    try{
      if(!M||M.venue!=='home')return;const p=cur(),m=masOf(p);if(!m||!m.on)return;
      if(!M.mas)M.mas={t0:c.t};
      const e=(c.t-M.mas.t0)/1000,walk=reduceMotion?1:Math.min(1,e/2.4);
      const cel=M.cel&&c.t-M.cel.t<(M.cel.dur||2600)?M.cel:null;
      const mood=cel?(cel.side===0?'cheer':'sad'):'idle';
      const px=.02+.09*walk+(walk>=1&&mood==='idle'&&!reduceMotion?Math.sin(e*.5)*.012:0);
      const q=c.P(px,.99);
      // walking in: hop along; the cheer time starts when the goal celebration starts
      const o={sp:m.sp,col:p.color,eq:m.eq,t:e,mood:walk<1?'idle':mood,cheerT:cel?(c.t-cel.t)/1000:0};
      const k=c.u*q[2]*.78;
      drawMascot(g,q[0],q[1],k,o);
      if(e<5&&walk>=1||e<2.4){ // name tag while arriving
        g.save();g.font=`bold ${Math.max(10,c.u*q[2]*.9)}px sans-serif`;g.textAlign='center';g.fillStyle='rgba(0,0,0,.55)';
        const w=g.measureText(m.name).width+10,yy=q[1]+c.u*q[2]*.95;g.fillRect(q[0]-w/2,yy-c.u*q[2]*.75,w,c.u*q[2]*1.05);
        g.fillStyle='#fff';g.textBaseline='alphabetic';g.fillText(m.name,q[0],yy);g.restore()}
    }catch(err){}
  };
})();

/* ---------- club page UI ---------- */
function priceOf(c){return c?`<div class="price">${I.coin}<span class="num">${c}</span></div>`:`<div class="price">חינם</div>`}
function mascotBox(p){
  const m=masOf(p);
  if(!m){
    return `<div class="box mascotbox"><h3>🎭 קמע הקבוצה</h3>
      <p class="muted" style="margin:0 0 10px">קמע מעודד את האוהדים על הקווים בכל משחק בית, קופץ כשמבקיעים ועצוב כשסופגים. אפשר להלביש אותו בפריטים מיוחדים. רק מראה, בלי השפעה על התוצאה.</p>
      <div class="masgrid">${Object.entries(SP).map(([k,s])=>`<div class="item masspec"><canvas class="mascv" data-sp="${k}" width="240" height="300" aria-label="${s.n}"></canvas>
        <div class="ihead"><div class="iicon">${s.ico}</div><div><b>${s.n}</b>${priceOf(s.cost)}</div></div>
        <div class="buyrow">${buyBtn(p,'masBuy',k,s.cost,'להביא את ה'+s.n)}</div></div>`).join('')}</div></div>`;
  }
  const S=SP[m.sp],mp=UI.mp||{};
  const slotRow=slot=>{
    const items=Object.entries(IT).filter(([k,x])=>x.slot===slot);
    return `<h4 class="masslot">${SLOTS[slot]}</h4><div class="shop-grid">${items.map(([k,x])=>{
      const own=x.cost===0||m.own.includes(k),on=m.eq[slot]===k,tr=mp[slot]===k;
      const act=on?(slot==='move'?'<span class="badge on">נבחר</span>':`<button class="btn small ghost" data-act="mas_off" data-k="${slot}">להסיר</button>`)
        :own?`<button class="btn small" data-act="mas_equip" data-k="${k}">להלביש</button>`:buyBtn(p,'masAdd',k,x.cost);
      return `<div class="item ${on?'masOn':''}"><div class="ihead"><div class="iicon">${x.ico}</div><div><b>${x.n}</b>${own?'<div class="price muted">'+(x.cost?'שלכם':'חינם')+'</div>':priceOf(x.cost)}</div></div>
        <p>${x.d}</p><div class="buyrow">${act}${on||own?'':`<button class="btn small ghost ${tr?'on':''}" data-act="${tr?'mas_untry':'mas_try'}" data-k="${k}">${tr?'ביטול ניסיון':'👀 לנסות'}</button>`}</div></div>`}).join('')}</div>`};
  const others=Object.entries(SP).filter(([k])=>k!==m.sp);
  return `<div class="box mascotbox"><h3>🎭 קמע הקבוצה</h3>
    <div class="masprev"><canvas id="mascvBig" class="mascv" data-big="1" width="320" height="400" aria-label="הקמע שלכם"></canvas>
      <div class="masside"><label class="muted" for="masname" style="font-size:12px">שם הקמע</label><br><input id="masname" class="namein" value="${esc(m.name)}" maxlength="14">
        <label class="mastoggle"><input type="checkbox" id="mason" ${m.on?'checked':''}> מופיע במשחקי בית</label>
        <div class="buyrow" style="margin-top:8px"><button class="btn small" data-act="mas_party">🎉 חגיגה!</button>${mp&&Object.keys(mp).length?'<button class="btn small ghost" data-act="mas_untry" data-k="*">לנקות ניסיונות</button>':''}</div>
        <p class="muted" style="font-size:13px;margin:8px 0 0">${m.on?'הקמע מחכה לכם על הקו במשחק הבית הבא.':'הקמע כבוי. הוא לא יופיע במשחקים.'}</p>
        <details style="margin-top:8px"><summary class="muted" style="cursor:pointer;font-size:13px">להחליף חיה (${SWAP} נקודות, הפריטים נשארים)</summary>
          <div class="buyrow" style="flex-wrap:wrap;margin-top:6px">${others.map(([k,s])=>`${buyBtn(p,'masSwap',k,SWAP,s.ico+' '+s.n)}`).join('')}</div></details>
      </div></div>
    ${Object.keys(SLOTS).map(slotRow).join('')}</div>`;
}
window.mascotBox=mascotBox;

/* animate every mascot canvas on the page */
const t0=performance.now();
setInterval(()=>{
  const cs=document.querySelectorAll('canvas.mascv');if(!cs.length||document.hidden)return;
  const p=cur();const t=(performance.now()-t0)/1000;
  cs.forEach(cv=>{
    const g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);
    const w=cv.width,h=cv.height;
    if(cv.dataset.big){
      const m=masOf(p);if(!m)return;
      const eq=Object.assign({},m.eq,UI.mp||{});
      const ch=UI.mascheer&&performance.now()-UI.mascheer<3200;
      const big=eq.size==='giant'?1.35:1,k=Math.min(w/(11*big),h/(13.5*big));
      drawMascot(g,w/2,h*.93,k/ big,{sp:m.sp,col:p.color,eq,t,mood:ch?'cheer':'idle',cheerT:ch?(performance.now()-UI.mascheer)/1000:0});
    }else{
      const k=Math.min(w/11,h/13.5);
      drawMascot(g,w/2,h*.93,k,{sp:cv.dataset.sp,col:p&&p.color,eq:{},t,mood:'idle'});
    }
  });
},50);

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="mas"]');if(!el)return;const act=el.dataset.act,k=el.dataset.k;
  if(!/^mas(Buy|Add|Swap|_equip|_off|_try|_untry|_party)$/.test(act))return;
  const p=cur();if(!p)return;
  const needOk=['masBuy','masAdd','masSwap'].includes(act);if(needOk&&el.dataset.ok!=='1')return;
  switch(act){
    case 'masBuy':{const s=SP[k];if(!s||p.mascot||p.coins<s.cost)return;p.coins-=s.cost;
      p.mascot={sp:k,name:s.nm,own:[],eq:{move:'jump'},on:true};save(p);render();toast(s.ico+' '+s.nm+' הצטרף לקבוצה! הוא יופיע במשחקי הבית');break}
    case 'masSwap':{const m=p.mascot,s=SP[k];if(!m||!s||m.sp===k||p.coins<SWAP)return;p.coins-=SWAP;
      if(!m.name||m.name===SP[m.sp].nm)m.name=s.nm;m.sp=k;save(p);render();toast(s.ico+' הקמע עכשיו '+s.n);break}
    case 'masAdd':{const m=masOf(p),x=IT[k];if(!m||!x||!x.cost||m.own.includes(k)||p.coins<x.cost)return;
      p.coins-=x.cost;p.mascot.own=m.own.concat(k);p.mascot.eq=Object.assign({},m.eq,{[x.slot]:k});
      if(UI.mp)delete UI.mp[x.slot];save(p);render();toast(x.ico+' '+x.n+' נרכש והולבש!');break}
    case 'mas_equip':{const m=masOf(p),x=IT[k];if(!m||!x||!(x.cost===0||m.own.includes(k)))return;
      p.mascot.own=m.own;p.mascot.eq=Object.assign({},m.eq,{[x.slot]:k});if(UI.mp)delete UI.mp[x.slot];save(p);render();break}
    case 'mas_off':{const m=masOf(p);if(!m||!SLOTS[k]||k==='move')return;const eq=Object.assign({},m.eq);delete eq[k];p.mascot.own=m.own;p.mascot.eq=eq;save(p);render();break}
    case 'mas_try':{const x=IT[k];if(!x)return;UI.mp=Object.assign({},UI.mp,{[x.slot]:k});UI.mascheer=performance.now();render();break}
    case 'mas_untry':{if(k==='*')UI.mp={};else if(IT[k]&&UI.mp)delete UI.mp[IT[k].slot];render();break}
    case 'mas_party':UI.mascheer=performance.now();break;
  }
});
document.addEventListener('change',e=>{
  const p=cur();if(!p||!p.mascot)return;
  if(e.target.id==='masname'){const v=e.target.value.trim().slice(0,14);if(v){p.mascot.name=v;save(p);toast('שם הקמע עודכן')}else e.target.value=masOf(p).name}
  if(e.target.id==='mason'){p.mascot.on=!!e.target.checked;save(p);render()}
});

/* a small pointer in the shop */
if(typeof shopExtra==='function'){const se=shopExtra;window.shopExtra=function(p){
  const m=masOf(p);
  return se.apply(this,arguments)+`<h3 class="shop-group">🎭 קמע</h3><p class="muted shop-note">${m?`${SP[m.sp].ico} ${esc(m.name)} מחכה בדף המועדון, שם מלבישים אותו ורוכשים לו פריטים.`:'קמע לקבוצה: מעודד במשחקי בית ואפשר להלביש אותו.'}</p>
    <div class="buyrow"><button class="btn small" data-act="mas_go">${m?'לקמע שלי':'לראות קמעות'}</button></div>`}}
document.addEventListener('click',e=>{const el=e.target.closest('[data-act="mas_go"]');if(!el)return;UI.tab='team';UI.teamSeg='club';render()});
})();
