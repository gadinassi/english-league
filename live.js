"use strict";
/* ============ LIVE MATCH ENGINE ============
   Replaces the scripted open play of app.js's loop() with a real little simulation, in the same M / canvas / UI:
   - the ball is a real object: carried (dribbled), passed (flight time, lofted long balls, inaccuracy, interceptions) or loose;
   - every player has a role (GK, 2 defenders, midfielder, striker): the team with the ball spreads and supports, the other presses, covers and marks;
   - rules: throw-ins, corners, goal kicks, free kicks, fouls (a foul in the box is a penalty) and offside;
   - you steer one player (arrows / drag), and pass, shoot, tackle (a quick English question decides it) or switch player with the pad buttons;
   - shots at goal go through the existing chance flow (question, power meter, goalkeeper), so cups, season, world cup and rewards are unchanged.
   Players' x is the length of the pitch (you attack towards x = 1), y the width; distances use lvDist (the pitch is longer than it is wide).
   Loaded after matchctl.js / polish.js. Turn it off with  localStorage.noLive = '1'. */
const LV={PASS:.66,ZONE:.69,CD:9,MAXSH:4,SPD:1.0,STUB:{done:true,live:1}};
const lvTeam=s=>s?M.theirs:M.mine,lvDir=s=>s?-1:1,lvAdv=(s,x)=>s?1-x:x;
const lvSk=(s,k)=>((s?M.opp.r:M.me)[k]||40)/100;
const lvDist=(ax,ay,bx,by)=>Math.hypot(ax-bx,(ay-by)*.65);
const lvG=()=>(Math.random()+Math.random()+Math.random()-1.5)/.75;
const lvOn=()=>{try{return !localStorage.noLive}catch(e){return true}};

/* ---------- setup ---------- */
function lvInit(){
  const pens=(M.events||[]).filter(e=>e.pen).map(e=>e.min);
  M.live=1;M.events=[];M.ei=0;M.poss=0;M.holder=4;M.stats={pass:[0,0],ok:[0,0],tk:[0,0],out:0,foul:[0,0],off:[0,0],sh:[0,0],ic:[0,0]};
  M.lv={carrier:null,pass:null,rs:null,loose:null,bv:{x:0,y:0},cool:[-99,-99],shots:[0,0],tcd:1,dec:.4,idle:0,lastTouch:0,q:null,ev:null,wasRun:true,ctlLock:0,pens,half2:false,looseT:0,sw:0};
  lvSetRestart('kickoff',0,.5,.5);lvPad();
}
function lvPad(){
  const old=document.getElementById('lvPad');if(old)old.remove();
  const e=document.createElement('div');e.id='lvPad';e.setAttribute('role','group');e.setAttribute('aria-label','כפתורי משחק');
  const B=(a,ic,tx,cls)=>`<button data-act="lv_${a}" aria-label="${tx}" class="${cls||''}">${ic}<small>${tx}</small></button>`;
  e.innerHTML=B('sw','🔄','החלפה')+B('bl','🧱','חסימה','hid')+B('sl','🛷','מגרוף','hid')+B('tk','🦵','חטיפה')+B('sp','💨','ספרינט')+B('lg','🚀','ארוכה','hid')+B('cr','🥅','מרכז','hid')+B('sh','⚽','בעיטה')+B('ps','🎯','מסירה','big');
  lvPadPlace(e);
}
function lvPadPlace(e){const box=document.querySelector('.canvas-box');if(box)box.insertAdjacentElement('afterend',e);else document.body.appendChild(e)}
// only the buttons that make sense for the ball right now: pass / shoot when you have it, tackle when a rival with the ball is close, switch when you do not
function lvPadUpdate(){
  const pd=document.getElementById('lvPad');if(!pd||!M||!M.lv)return;const L=M.lv;
  const mine=L.carrier&&L.carrier.side===0,tk=L.rs&&L.rs.side===0&&L.rs.taker===M.ctlP;
  const me=M.mine[M.ctlP],pl=mine?M.mine[L.carrier.i]:null;
  const opp=L.carrier&&L.carrier.side===1?M.theirs[L.carrier.i]:null;
  const wing=pl&&lvAdv(0,pl.x)>.62&&(pl.y<.28||pl.y>.72),near=opp&&me?lvDist(me.x,me.y,opp.x,opp.y):9;
  const show={ps:!!(mine||tk),lg:!!(mine||tk),sh:!!(mine&&pl&&lvAdv(0,pl.x)>=LV.ZONE-.06),cr:!!(mine&&wing),
    tk:!!(opp&&near<.16),sl:!!(opp&&near<.075),bl:!!(opp&&lvAdv(1,opp.x)>.55&&near<.26),sw:!mine&&!tk,sp:!!(mine||opp||!L.rs)};
  // stable pad: buttons never move or vanish; unavailable ones are dimmed, and an available one stays lit for 1.6s so the pad doesn't flicker
  const now=performance.now(),hold=L.padT||(L.padT={});
  Object.keys(show).forEach(k=>{if(show[k])hold[k]=now+1600;show[k]=show[k]||now<(hold[k]||0)});
  const sig=Object.keys(show).filter(k=>show[k]).join();
  if(pd.dataset.sig!==sig){pd.dataset.sig=sig;Object.keys(show).forEach(k=>{const b=pd.querySelector('[data-act="lv_'+k+'"]');if(b){b.classList.remove('hid');b.classList.toggle('dim',!show[k])}})}
  const sh=pd.querySelector('[data-act="lv_sh"]');if(sh)sh.classList.toggle('wait',!lvCanShoot(0));
  const sp=pd.querySelector('[data-act="lv_sp"]');if(sp)sp.classList.toggle('on',(M.sprint||0)>performance.now());
}
function lvPadHide(on){const e=document.getElementById('lvPad');if(e)e.classList.toggle('off',!!on)}

/* ---------- restarts ---------- */
const LV_TXT={kickoff:'שריקת פתיחה',throw:'זריקת חוץ',corner:'קרן',goalkick:'בעיטת שער',free:'בעיטה חופשית'};
function lvSetRestart(kind,side,x,y){
  const L=M.lv;L.pass=null;L.carrier=null;L.loose=null;L.idle=0;
  x=clamp(x,0,1);y=clamp(y,0,1);
  if(kind==='throw'){y=y<.5?.004:.996;x=clamp(x,.04,.96)}
  if(kind==='corner'){x=x<.5?.006:.994;y=y<.5?.012:.988}
  const T=lvTeam(side);let taker=4;
  if(kind==='goalkick'){taker=0;x=side?.94:.06;y=.5}
  else if(kind==='kickoff'){taker=4;x=.5;y=.5}
  else{let bd=9;taker=1;for(let i=1;i<5;i++){const d=lvDist(T[i].x,T[i].y,x,y);if(d<bd){bd=d;taker=i}}}
  L.rs={kind,side,x,y,taker,t0:performance.now(),wait:kind==='kickoff'?1500:kind==='goalkick'?1000:900};
  M.ball.x=x;M.ball.y=y;M.ball.z=0;M.tgt={x,y};M.poss=side;M.holder=taker;
  if(side===0){M.ctlP=taker||1}
  if(kind!=='kickoff'){setLog(Math.floor(M.minute)+"' "+LV_TXT[kind]+' ל'+(side?M.opp.name:'קבוצה שלכם'));showBanner(LV_TXT[kind],side===1)}
  if(kind==='free'||kind==='corner')fx('sfx','whistle');
}
function lvTakeRestart(){
  const L=M.lv,rs=L.rs;if(!rs)return;L.rs=null;
  const atk=rs.side,adv=lvAdv(atk,rs.x),inZone=adv>.7;
  if(rs.kind==='corner'&&Math.random()<.55)return lvShot(atk,{});
  if(rs.kind==='free'&&inZone&&Math.abs(rs.y-.5)<.3&&lvCanShoot(atk))return lvShot(atk,{});
  L.carrier={side:atk,i:rs.taker};L.dec=rs.kind==='goalkick'?.5:.3;L.idle=0;L.lastTouch=atk;
  M.mine.forEach(p=>{p.kick=p.kick});
}
function lvOut(){
  const L=M.lv,b=M.ball,ls=L.lastTouch;M.stats.out++;
  if(b.y<0||b.y>1)return lvSetRestart('throw',1-ls,b.x,b.y);
  if(b.x>1)return ls===1?lvSetRestart('corner',0,1,Math.random()<.5?0:1):lvSetRestart('goalkick',1,.94,.5);
  if(b.x<0)return ls===0?lvSetRestart('corner',1,0,Math.random()<.5?0:1):lvSetRestart('goalkick',0,.06,.5);
}

/* ---------- chances (the existing flow) ---------- */
function lvCanShoot(side){const L=M.lv;return L.shots[side]<LV.MAXSH&&M.minute-L.cool[side]>=LV.CD&&M.minute<88.5}
function lvShot(side,o){
  const L=M.lv;o=o||{};
  if(!o.pen&&!lvCanShoot(side)&&!o.force){L.dec=.3;return false}
  if(side===1&&L.block&&performance.now()<L.block&&!o.pen&&!o.force&&Math.random()<.55+lvSk(0,'DEF')*.25){
    L.block=0;L.cool[1]=M.minute-3;const c=L.carrier;L.carrier=null;L.pass=null;L.rs=null;M.stats.tk[0]++;
    setLog(Math.floor(M.minute)+"' הבעיטה נחסמה!");showBanner('🧱 נחסם!');fx('sfx','cheer');
    if(Math.random()<.4){lvSetRestart('corner',1,0,Math.random()<.5?0:1)}else{L.loose=true;L.looseT=0;L.bv={x:.12+Math.random()*.1,y:lvG()*.1}}
    return true}
  L.shots[side]++;L.cool[side]=M.minute;M.stats.sh[side]++;
  const c=L.carrier;if(c){const pl=lvTeam(c.side)[c.i];pl.kick=performance.now();pl.kickPow=1.35}
  L.ev={side,score:[M.score[0],M.score[1]]};L.carrier=null;L.pass=null;L.rs=null;L.loose=null;
  if(side===0)M.ball.x=Math.max(M.ball.x,.7);else M.ball.x=Math.min(M.ball.x,.3);
  triggerEvent({side,min:M.minute,pen:!!o.pen});return true;
}
function lvResume(){
  const L=M.lv,ev=L.ev;L.ev=null;if(!ev)return;
  if(M.score[0]>ev.score[0])return lvSetRestart('kickoff',1,.5,.5);
  if(M.score[1]>ev.score[1])return lvSetRestart('kickoff',0,.5,.5);
  if(ev.side===0)return Math.random()<.4?lvSetRestart('corner',0,1,Math.random()<.5?0:1):lvSetRestart('goalkick',1,.94,.5);
  return Math.random()<.35?lvSetRestart('corner',1,0,Math.random()<.5?0:1):lvSetRestart('goalkick',0,.06,.5);
}

/* ---------- passing ---------- */
function lvOffside(side,rec,fromX){
  const opp=lvTeam(1-side),xs=opp.map(o=>lvAdv(side,o.x)).sort((a,b)=>b-a),line=xs[1],q=lvAdv(side,rec.x);
  return q>line+.004&&q>lvAdv(side,fromX)+.01&&q>.5;
}
function lvPress(side,x,y){let m=9;lvTeam(1-side).forEach((o,i)=>{if(i&&!o.hurt)m=Math.min(m,lvDist(o.x,o.y,x,y))});return m}
function lvLaneBlock(side,a,b){
  let n=0;const dx=b.x-a.x,dy=(b.y-a.y)*.65,l2=dx*dx+dy*dy||1e-6;
  lvTeam(1-side).forEach((o,i)=>{if(!i)return;let t=clamp(((o.x-a.x)*dx+(o.y-a.y)*.65*dy)/l2,0,1);const px=a.x+dx*t,py=(a.y+(b.y-a.y)*t);if(lvDist(o.x,o.y,px,py)<.035)n++});
  return n;
}
function lvBestPass(side,ci,hint,minD){
  const T=lvTeam(side),pl=T[ci],dir=lvDir(side);let best=null,bs=-9;
  T.forEach((tm,j)=>{
    if(j===ci||tm.hurt&&!tm.hurt.limp)return;
    const d=lvDist(pl.x,pl.y,tm.x,tm.y);if(d<(minD||.05)||d>.62)return;
    if(j===0&&lvAdv(side,pl.x)>.4)return;
    const offs=lvOffside(side,tm,pl.x);if(!hint&&offs)return;
    const fw=(tm.x-pl.x)*dir,open=Math.min(.25,lvPress(side,tm.x,tm.y)),blk=lvLaneBlock(side,pl,tm);
    let s=fw*1.7+open*1.0-d*.5-blk*.7+Math.random()*.12;
    if(hint){const ax=tm.x-pl.x,ay=(tm.y-pl.y)*.65,n=Math.hypot(ax,ay)||1,hn=Math.hypot(hint.x,hint.y*.65)||1;s=((ax*hint.x+ay*hint.y*.65)/(n*hn))*1.6+open*.5-blk*.5-d*.3-(offs?.9:0)}
    if(s>bs){bs=s;best=j}
  });
  return best;
}
function lvClear(side,ci){
  const L=M.lv,pl=lvTeam(side)[ci],dir=lvDir(side),t=performance.now();
  const tx=pl.x+dir*(.3+Math.random()*.15)+lvG()*.05,ty=pl.y+(Math.random()<.5?-1:1)*(.1+Math.random()*.3)+lvG()*.1;
  L.pass={side,from:ci,to:-1,sx:M.ball.x,sy:M.ball.y,tx,ty,t0:t,dur:Math.max(.4,lvDist(M.ball.x,M.ball.y,tx,ty)/LV.PASS)*1000,loft:.6,tried:{},off:false,d:.35};
  L.carrier=null;L.lastTouch=side;pl.kick=t;pl.kickPow=1.3;pl.face=dir;M.poss=side;fx('sfx','kick');
}
function lvDoPass(side,ci,j){
  const L=M.lv,T=lvTeam(side),pl=T[ci],tm=T[j],t=performance.now(),d=lvDist(pl.x,pl.y,tm.x,tm.y),dir=lvDir(side);
  const press=lvPress(side,pl.x,pl.y),sig=(.008+d*.055)*(d>.3?1.5:1)*(1.4-lvSk(side,'MID'))*(1+(press<.07?.7:0));
  let tx=tm.x+(tm.vx||0)*.35+(d>.25?dir*.02:0)+lvG()*sig,ty=tm.y+(tm.vy||0)*.35+lvG()*sig*.8;
  const off=side===0&&lvOffside(0,tm,pl.x)||lvOffside(side,tm,pl.x);
  L.pass={side,from:ci,to:j,sx:M.ball.x,sy:M.ball.y,tx,ty,t0:t,dur:Math.max(.28,lvDist(M.ball.x,M.ball.y,tx,ty)/LV.PASS)*1000,loft:d>.3?.5:.05,tried:{},off,d};
  L.carrier=null;L.lastTouch=side;M.stats.pass[side]++;pl.kick=t;pl.kickPow=d>.3?1.2:.9;pl.face=tx>pl.x?1:-1;M.poss=side;
  if(side===0&&Date.now()>L.ctlLock){M.ctlP=j||M.ctlP}
  if(side===0||Math.random()<.2)fx('sfx','kick');
}
function lvPassStep(dt,t){
  const L=M.lv,ps=L.pass,B=M.ball,p=(t-ps.t0)/ps.dur,e=clamp(p,0,1);
  B.x=ps.sx+(ps.tx-ps.sx)*e;B.y=ps.sy+(ps.ty-ps.sy)*e;B.z=Math.sin(Math.PI*e)*ps.d*ps.loft*.9;
  M.ballRot=(M.ballRot||0)+dt*30;
  if(p>.1&&p<.95&&B.z<.06){
    lvTeam(1-ps.side).forEach((o,i)=>{if(ps.tried[i]||o.hurt&&!o.hurt.limp)return;
      const r=i===0?.04:.032;if(lvDist(o.x,o.y,B.x,B.y)<r){ps.tried[i]=1;
        if(Math.random()<.34+lvSk(1-ps.side,'DEF')*.36-(i===0?0:0)){M.stats.ic[1-ps.side]++;lvGain(1-ps.side,i,'ic')}}})
    if(!L.pass)return}
  if(p>=1){
    const r=ps.to>=0?lvTeam(ps.side)[ps.to]:null;
    if(B.x<0||B.x>1||B.y<0||B.y>1){L.pass=null;return lvOut()}
    if(!r){L.pass=null;L.loose=true;L.looseT=0;L.bv={x:lvG()*.03,y:lvG()*.03};return}
    if(r&&lvDist(r.x,r.y,B.x,B.y)<.07&&Math.random()<.95-(lvPress(ps.side,r.x,r.y)<.05?.12:0)){
      L.pass=null;M.stats.ok[ps.side]++;
      if(ps.off&&(ps.side===0||lvOffside(ps.side,r,ps.sx))){M.stats.off[ps.side]++;setLog(Math.floor(M.minute)+"' נבדל!");showBanner('🚩 נבדל!',ps.side===0);fx('sfx','whistle');return lvSetRestart('free',1-ps.side,r.x,r.y)}
      L.carrier={side:ps.side,i:ps.to};L.idle=0;L.dec=.25+Math.random()*.2;L.tcd=Math.max(L.tcd,.5);L.lastTouch=ps.side;
    }else{L.pass=null;L.loose=true;L.looseT=0;L.bv={x:(ps.tx-ps.sx)*.25+lvG()*.05,y:(ps.ty-ps.sy)*.25+lvG()*.05}}
  }
}
function lvGain(side,i,why){
  const L=M.lv,pl=lvTeam(side)[i];L.pass=null;L.loose=null;L.rs=null;L.carrier={side,i};L.lastTouch=side;L.idle=0;L.dec=.35+Math.random()*.25;L.tcd=.9;
  pl.kick=performance.now();pl.kickPow=.7;M.poss=side;M.holder=i;
  if(side===0)M.ctlP=i||M.ctlP;
}
function lvLooseStep(dt,t){
  const L=M.lv,B=M.ball;L.looseT+=dt;
  B.x+=L.bv.x*dt;B.y+=L.bv.y*dt;const f=Math.exp(-dt*2.4);L.bv.x*=f;L.bv.y*=f;B.z=0;M.ballRot=(M.ballRot||0)+Math.hypot(L.bv.x,L.bv.y)*dt*60;
  if(B.x<0||B.x>1||B.y<0||B.y>1){L.loose=null;return lvOut()}
  let best=null,bd=.04;[[0,M.mine],[1,M.theirs]].forEach(([s,arr])=>arr.forEach((pl,i)=>{if(pl.hurt&&!pl.hurt.limp)return;const d=lvDist(pl.x,pl.y,B.x,B.y);if(d<bd){bd=d;best={s,i}}}));
  if(!best&&L.looseT>2.6){let b2=9;[[0,M.mine],[1,M.theirs]].forEach(([s,arr])=>arr.forEach((pl,i)=>{const d=lvDist(pl.x,pl.y,B.x,B.y);if(d<b2){b2=d;best={s,i}}}))}
  if(best)lvGain(best.s,best.i,'loose');
}

/* ---------- carrier: dribble, tackles, decisions ---------- */
function lvDribbleTarget(pl,side){
  const dir=lvDir(side);let tx=pl.x+dir*.14,ty=pl.y+(.5-pl.y)*.32,near=null,nd=.16;
  lvTeam(1-side).forEach((o,i)=>{if(!i)return;const ahead=(o.x-pl.x)*dir;if(ahead>-.02&&ahead<.16){const d=lvDist(o.x,o.y,pl.x,pl.y);if(d<nd){nd=d;near=o}}});
  if(near)ty=pl.y+(pl.y>=near.y?1:-1)*.12+(pl.y>=near.y?.02:-.02);
  return [clamp(tx,.02,.98),clamp(ty,.04,.96)];
}
function lvAiTackle(){
  const L=M.lv,c=L.carrier;if(!c)return;L.tcd=.55+Math.random()*.35;
  const pl=lvTeam(c.side)[c.i],ds=1-c.side;let bi=-1,bd=.05;
  lvTeam(ds).forEach((o,i)=>{if(!i||o.hurt&&!o.hurt.limp)return;const d=lvDist(o.x,o.y,pl.x,pl.y);if(d<bd){bd=d;bi=i}});
  if(bi<0)return;
  let p=.25+(lvSk(ds,'DEF')-lvSk(c.side,'MID'))*.5;
  if(c.side===0&&c.i===M.ctlP&&M.ctl)p*=.7;        // a runner you steer is harder to catch
  if(ds===0)p*=.8;                                    // your own tackles come from the 🦵 button (the question)
  if(Math.random()<p){M.stats.tk[ds]++;setLog(Math.floor(M.minute)+"' "+lvTeam(ds)[bi].name+' חטף את הכדור');return lvGain(ds,bi,'tk')}
  if(Math.random()<(ds===0?.04:.08))lvFoul(ds,pl.x,pl.y,lvTeam(ds)[bi]);
}
function lvFoul(fs,x,y,who){
  const L=M.lv,vs=1-fs;M.stats.foul[fs]++;L.carrier=null;L.pass=null;
  setLog(Math.floor(M.minute)+"' עבירה של "+(who?who.name:'')+' ('+(fs?M.opp.name:'הקבוצה שלכם')+')');showBanner('🟨 עבירה!',fs===0);fx('sfx','whistle');
  const adv=lvAdv(vs,x),box=adv>.84&&y>.2&&y<.8;
  if(box){if(vs===0&&lvCanShoot(0)||vs===1&&lvCanShoot(1)||true){L.cool[vs]=-99;return lvShot(vs,{pen:vs===0,force:true})}}
  lvSetRestart('free',vs,x,y);
}
function lvAiDecide(side,ci){
  const L=M.lv,T=lvTeam(side),pl=T[ci],adv=lvAdv(side,pl.x),press=lvPress(side,pl.x,pl.y);
  L.dec=.28+Math.random()*.3;L.idle=0;
  if(adv>LV.ZONE&&lvCanShoot(side)&&(Math.random()<.5||press<.06))return lvShot(side,{});
  const own=adv<.3&&press<.11;                                          // clearance under pressure in the own third
  if(own&&Math.random()<.45)return lvClear(side,ci);
  if(ci===0){if(Math.random()<.5)return lvClear(side,ci);const j=lvBestPass(side,ci);if(j!=null)return lvDoPass(side,ci,j)}
  const want=press<.075?.9:adv>.5?.5:.4;
  if(Math.random()<want){const j=lvBestPass(side,ci);if(j!=null)return lvDoPass(side,ci,j)}
}
function lvCarrierStep(dt,t){
  const L=M.lv,c=L.carrier,T=lvTeam(c.side),pl=T[c.i];
  M.poss=c.side;M.holder=c.i;L.lastTouch=c.side;
  const k=Math.min(1,dt*16),bx=pl.x+(pl.face||1)*.012,by=pl.y+.004;
  M.ball.x+=(bx-M.ball.x)*k;M.ball.y+=(by-M.ball.y)*k;M.ball.z=0;M.ballRot=(M.ballRot||0)+pl.spd*dt*180;
  if(pl.x<0||pl.x>1||pl.y<0||pl.y>1){return lvOut()}
  L.tcd-=dt;if(L.tcd<=0)lvAiTackle();
  if(!L.carrier)return;
  const user=c.side===0&&c.i===M.ctlP&&!LV.auto;
  if(user){L.idle+=dt;if(L.idle>2.4)lvAiDecide(0,c.i)}
  else{L.dec-=dt;if(L.dec<=0)lvAiDecide(c.side,c.i)}
}

/* ---------- user actions ---------- */
// where the pass goes: the way you steer, or straight ahead
const lvAim=()=>M.ctl&&(M.ctl.x||M.ctl.y)?M.ctl:{x:1,y:0};
function lvUser(){const L=M&&M.lv;return L&&M.live&&M.running&&!M.over&&!M.chance&&!M.shooting&&!L.q&&(!M.tackle||M.tackle.live)&&!(M.cel&&performance.now()-M.cel.t<(M.cel.dur||2600))}
function lvUserPass(){
  if(!lvUser())return;const L=M.lv;let ci=null;
  if(L.rs&&L.rs.side===0)ci=L.rs.taker;else if(L.carrier&&L.carrier.side===0)ci=L.carrier.i;
  if(ci==null){showBanner('אין לכם את הכדור');return}
  if(L.rs){const rs=L.rs;if(performance.now()-rs.t0<rs.wait*.5)return;L.rs=null;L.carrier={side:0,i:ci};L.lastTouch=0}
  const j=lvBestPass(0,ci,lvAim());
  if(j==null){showBanner('אין למי למסור');return}
  lvDoPass(0,ci,j);M.ctlLock=0;
}
function lvUserShoot(){
  if(!lvUser())return;const L=M.lv;let ci=null;
  if(L.carrier&&L.carrier.side===0)ci=L.carrier.i;else{showBanner('אין לכם את הכדור');return}
  const pl=M.mine[ci];if(lvAdv(0,pl.x)<LV.ZONE-.06){showBanner('רחוק מדי, התקרבו לשער');return}
  if(!lvCanShoot(0)){showBanner('עוד רגע... חכו להזדמנות');return}
  lvShot(0,{});
}
function lvUserSwitch(){
  if(!lvUser())return;const B=M.ball,L=M.lv;let best=null,bd=9;
  for(let i=1;i<5;i++){if(i===M.ctlP)continue;const pl=M.mine[i],d=lvDist(pl.x,pl.y,B.x,B.y);if(d<bd){bd=d;best=i}}
  if(best){M.ctlP=best;L.ctlLock=Date.now()+2500;showBanner('🔄 '+M.mine[best].name)}
}
function lvUserTackle(){
  if(!lvUser())return;const L=M.lv,c=L.carrier;
  if(!c||c.side!==1){showBanner('אין יריב עם הכדור');return}
  const me=M.mine[M.ctlP],opp=M.theirs[c.i];
  if(!me||lvDist(me.x,me.y,opp.x,opp.y)>.13){showBanner('התקרבו ליריב');return}
  if(Date.now()<(L.tkCd||0)){showBanner('עוד רגע...');return}
  L.tkCd=Date.now()+2800;
  lvAsk('🦵 חטיפה! ענו נכון כדי לקחת את הכדור',ok=>{
    if(!M||M.over)return;const L2=M.lv,c2=L2.carrier;if(!c2||c2.side!==1)return;
    if(Math.random()<(ok?Math.max(.4,.9-(M.wrongN?wrongPen(M.wrongN):0)*.6):.04)){M.stats.tk[0]++;setLog(Math.floor(M.minute)+"' "+me.name+' חטף את הכדור!');showBanner('👟 חטיפה!');fx('sfx','cheer');if(typeof wkAdd==='function'){const p=cur();wkAdd(p,'s');save(p)};lvGain(0,M.ctlP,'tk')}
    else if(!ok&&Math.random()<.35)lvFoul(0,opp.x,opp.y,me);
    else{showBanner(ok?'כמעט!':'הוא חמק',!ok)}
  });
}

function lvUserLong(){
  if(!lvUser())return;const L=M.lv;let ci=null;
  if(L.rs&&L.rs.side===0)ci=L.rs.taker;else if(L.carrier&&L.carrier.side===0)ci=L.carrier.i;
  if(ci==null){showBanner('אין לכם את הכדור');return}
  const j=lvBestPass(0,ci,lvAim(),.28);if(j==null){showBanner('אין מי שיקבל כדור ארוך');return}
  if(L.rs){L.rs=null;L.carrier={side:0,i:ci}}
  lvDoPass(0,ci,j);showBanner('🚀 כדור ארוך');
}
function lvUserCross(){
  if(!lvUser())return;const L=M.lv,c=L.carrier;if(!c||c.side!==0)return;
  if(!lvCanShoot(0)){showBanner('עוד רגע... חכו להזדמנות');return}
  setLog(Math.floor(M.minute)+"' מרכז לרחבה!");showBanner('🥅 מרכז לרחבה!');lvShot(0,{});
}
function lvUserSlide(){
  if(!lvUser())return;const L=M.lv,c=L.carrier;if(!c||c.side!==1)return;
  const me=M.mine[M.ctlP],opp=M.theirs[c.i];if(!me||lvDist(me.x,me.y,opp.x,opp.y)>.08){showBanner('קרוב מדי נדרש');return}
  if(Date.now()<(L.slCd||0)){showBanner('עוד רגע...');return}L.slCd=Date.now()+3500;
  me.kick=performance.now();me.kickPow=1.4;
  const p=.5+(lvSk(0,'DEF')-lvSk(1,'MID'))*.4;
  if(Math.random()<p){M.stats.tk[0]++;setLog(Math.floor(M.minute)+"' "+me.name+' מגרוף מושלם!');showBanner('🛷 מגרוף מושלם!');fx('sfx','cheer');lvGain(0,M.ctlP,'tk')}
  else if(Math.random()<.45)lvFoul(0,opp.x,opp.y,me);else showBanner('המגרוף החטיא',true);
}
function lvUserBlock(){
  if(!lvUser())return;const L=M.lv;if(!L.carrier||L.carrier.side!==1)return;
  if(Date.now()<(L.blCd||0)){showBanner('עוד רגע...');return}L.blCd=Date.now()+5000;
  L.block=performance.now()+2200;showBanner('🧱 חוסמים! רצים אליו');
}
function lvUserSprint(){
  if(!lvUser())return;const on=(M.sprint||0)>performance.now();M.sprint=on?0:performance.now()+3500;
  if(!on)showBanner('💨 ספרינט');
}
/* ---------- the quick question ---------- */
function lvMakeQ(){
  const p=cur(),b=bandOf(p.grade),V=VOCAB[b].filter(w=>w&&w.en&&w.he),G=GRAMMAR[b].filter(g=>g&&g.s&&g.o&&g.o.length>=2&&g.s.includes('___')),d=clamp(UI.diff||1,1,3);
  const shuf=a=>{const c=a.slice();for(let i=c.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[c[i],c[j]]=[c[j],c[i]]}return c};
  if(G.length&&Math.random()<.45){const g0=shuf(G.filter(g=>g.d<=d))[0]||shuf(G)[0],ord=shuf(g0.o.map((o,i)=>i)),opts=ord.map(i=>g0.o[i]);return{kind:'g',prompt:g0.s,opts,a:ord.indexOf(g0.a),hint:'השלימו את המשפט'}}
  const w=shuf(V.filter(x=>x.d<=d))[0]||shuf(V)[0],wr=shuf(V.filter(x=>x.he!==w.he)).slice(0,2).map(x=>x.he),opts=shuf([w.he].concat(wr));
  return{kind:'v',prompt:w.en,opts,a:opts.indexOf(w.he),hint:'מה פירוש המילה?'};
}
function lvAsk(title,cb){
  const L=M.lv;
  // quiet period: at most one quick question every 40 seconds - otherwise the action is decided by chance, with no pop-up
  const nowT=performance.now();
  if(L.qLast&&nowT-L.qLast<40000&&!localStorage.allQ){setTimeout(()=>cb(Math.random()<.5),60);return}
  L.qLast=nowT;
  const q=lvMakeQ();L.q={q,cb,t0:performance.now(),done:false};lvPadHide(true);
  let e=document.getElementById('lvQ');if(e)e.remove();e=document.createElement('div');e.id='lvQ';e.className='plbox';e.setAttribute('role','dialog');
  e.innerHTML=`<div class="plcard"><h3 style="text-align:center;margin:0 0 4px">${esc(title)}</h3><p class="muted" style="text-align:center;margin:2px 0">${q.hint}</p>
    <div class="plq ${q.kind==='v'?'plw':''}" dir="ltr">${esc(q.prompt).replace('___','<span class="blank"></span>')}</div>
    <div class="opts">${q.opts.map((o,i)=>`<button class="opt" data-act="lv_opt" data-i="${i}"><span class="k">${i+1}</span><span ${q.kind==='g'?'dir="ltr"':''}>${esc(o)}</span></button>`).join('')}</div>
    <div class="lvbar"><i id="lvBar"></i></div></div>`;
  document.body.appendChild(e);
  const step=()=>{const Q=M&&M.lv&&M.lv.q;if(!Q||Q.done)return;const f=1-(performance.now()-Q.t0)/7000;const b=document.getElementById('lvBar');if(b)b.style.width=Math.max(0,f*100)+'%';if(f<=0)lvAnswer(-1);else requestAnimationFrame(step)};requestAnimationFrame(step);
}
function lvAnswer(i){
  const L=M&&M.lv,Q=L&&L.q;if(!Q||Q.done)return;Q.done=true;const ok=i===Q.q.a,e=document.getElementById('lvQ');if(!ok)wrongHit();else rightHit();
  if(e){e.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;b.classList.toggle('right',j===Q.q.a);if(j===i&&!ok)b.classList.add('wrong')})}
  setTimeout(()=>{const e2=document.getElementById('lvQ');if(e2)e2.remove();if(!M||!M.lv)return;M.lv.q=null;lvPadHide(false);Q.cb(ok)},ok?450:900);
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="lv_"]');if(!el||!M||!M.live)return;const a=el.dataset.act;
  if(a==='lv_ps')lvUserPass();else if(a==='lv_sh')lvUserShoot();else if(a==='lv_tk')lvUserTackle();else if(a==='lv_sw')lvUserSwitch();else if(a==='lv_lg')lvUserLong();else if(a==='lv_cr')lvUserCross();else if(a==='lv_sl')lvUserSlide();else if(a==='lv_bl')lvUserBlock();else if(a==='lv_sp')lvUserSprint();else if(a==='lv_opt')lvAnswer(+el.dataset.i);
});
document.addEventListener('keydown',e=>{
  if(!M||!M.live||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='INPUT')return;
  const q=M.lv&&M.lv.q;
  if(q){if(/^[1-3]$/.test(e.key)){lvAnswer(+e.key-1)}return}
  if(typeof mcCtx==='function'&&mcCtx()!=='play')return;
  if(e.code==='Space'||e.key==='x'||e.key==='X'){e.preventDefault();if(!e.repeat)lvUserPass()}
  else if(e.key==='z'||e.key==='Z'||e.key==='Enter'){e.preventDefault();if(!e.repeat)lvUserShoot()}
  else if(e.key==='c'||e.key==='C'){if(!e.repeat)lvUserTackle()}
  else if(e.key==='a'||e.key==='A'){if(!e.repeat)lvUserLong()}
  else if(e.key==='q'||e.key==='Q'){if(!e.repeat)lvUserCross()}
  else if(e.key==='e'||e.key==='E'){if(!e.repeat)lvUserSlide()}
  else if(e.key==='b'||e.key==='B'){if(!e.repeat)lvUserBlock()}
  else if(e.key==='Shift'){if(!e.repeat)lvUserSprint()}
  else if(e.key==='v'||e.key==='V'||e.key==='Tab'){e.preventDefault();if(!e.repeat)lvUserSwitch()}
});

/* ---------- where each player wants to be ---------- */
function lvFrame(){
  const L=M.lv,B=M.ball,C={};
  if(L.carrier){C.poss=L.carrier.side;C.cp=lvTeam(C.poss)[L.carrier.i]}
  else if(L.pass)C.poss=L.pass.side;else if(L.rs)C.poss=L.rs.side;else C.poss=null;
  C.f=L.pass?{x:L.pass.tx,y:L.pass.ty}:{x:B.x,y:B.y};
  C.order=[0,1].map(s=>{const T=lvTeam(s),a=[];for(let i=1;i<5;i++)if(!(T[i].hurt&&!T[i].hurt.limp))a.push(i);return a.sort((i,j)=>lvDist(T[i].x,T[i].y,C.f.x,C.f.y)-lvDist(T[j].x,T[j].y,C.f.x,C.f.y))});
  return C;
}
function lvTarget(side,i,C,t){
  const L=M.lv,T=lvTeam(side),pl=T[i],dir=lvDir(side),B=M.ball,w=Math.sin(t/700+i*2.1+side*3)*.018;
  if(pl.gk){return [pl.bx+(side?-1:1)*Math.max(0,lvAdv(side,B.x)<.3?(.3-lvAdv(side,B.x))*.12:0),.5+(B.y-.5)*.32,1.3]}
  if(L.rs){
    const rs=L.rs;
    if(i===rs.taker&&side===rs.side)return [rs.x,rs.y,2.1];
    const att=side===rs.side,sx=(rs.x-.5)*.3;
    if(rs.kind==='corner'||rs.kind==='free'&&lvAdv(rs.side,rs.x)>.7){ // everyone into the box
      if(att)return [side?.16+i*.02:.84-i*.02,.35+(i%2?.3:0)+(i*.07%.2),1.8];
      return [side?.9-i*.02:.1+i*.02,.4+(i%3)*.1,1.6]}
    return [clamp(pl.bx+sx+(att?dir*.05:0),.04,.96),pl.by+(rs.y-.5)*.2+w,1.5];
  }
  if(L.carrier&&L.carrier.side===side&&L.carrier.i===i){const [x,y]=lvDribbleTarget(pl,side);return [x,y,2.0]}
  if(L.pass&&L.pass.side===side&&L.pass.to===i)return [L.pass.tx,L.pass.ty,2.5];
  const att=C.poss===side,loose=C.poss===null,fx0=C.f.x,fy0=C.f.y,shift=(B.x-.5)*.28;
  if(loose){
    if(C.order[side][0]===i)return [B.x,B.y,2.7];
    return [clamp(pl.bx+shift,.04,.96)+w,pl.by+(B.y-.5)*.25+w,1.5];
  }
  if(att){
    const ax=fx0,ay=fy0;
    if(i<=2)return [clamp(ax-dir*.22,.1,.9),pl.by+(ay-.5)*.28+w,1.5];
    if(i===3)return [clamp(ax+dir*.07,.08,.92),clamp(ay+(ay<.5?.22:-.22)+w,.1,.9),1.9];
    return [clamp(ax+dir*.2,.1,.92),clamp(.5+(.5-ay)*.6+w*2,.1,.9),2.1];
  }
  // defending
  const ord=C.order[side],rank=ord.indexOf(i);
  if(rank===0)return [fx0,fy0,2.5];
  if(rank===1)return [clamp(fx0-dir*.11,.05,.95),fy0+(.5-fy0)*.35,2.0];
  const opp=lvTeam(1-side);let tgt=null,td=9;                          // mark the nearest unmarked attacker
  for(let j=1;j<5;j++){const o=opp[j];const d=lvDist(o.x,o.y,pl.bx,pl.by);if(d<td&&!(L.carrier&&L.carrier.side===1-side&&L.carrier.i===j)){td=d;tgt=o}}
  const hx=pl.bx+shift;
  if(tgt)return [clamp(hx+(tgt.x-dir*.05-hx)*.55,.04,.96),pl.by+(tgt.y-pl.by)*.55+w,1.7];
  return [clamp(hx,.04,.96),pl.by+w,1.5];
}

/* ---------- the loop ---------- */
const lvOldLoop=window.loop;   // the scripted loop of app.js, still used when the live engine is off
window.loop=function(t){
  if(!M){const pd=document.getElementById('lvPad');if(pd)pd.remove();return}
  if(!M.live)return lvOldLoop(t);
  const dt=Math.min(.05,(t-M.last)/1000);M.last=t;
  const L=M.lv,CEL=M.cel&&t-M.cel.t<(M.cel.dur||2600)?M.cel:null;
  if(!M.tackle)M.tackle=LV.STUB;                                       // keeps the old steal / "your move" prompts quiet
  M.ctlUntil=performance.now()+1e9;
  {const pd=document.getElementById('lvPad');if(!pd)lvPad();else if(!pd.isConnected||pd.previousElementSibling&&!pd.previousElementSibling.classList.contains('canvas-box')){const bx=document.querySelector('.canvas-box');if(bx)bx.insertAdjacentElement('afterend',pd)}}
  const run=M.running&&!M.over;
  if(run&&!L.wasRun)lvResume();
  L.wasRun=run;
  const script=!run||M.shooting||M.chance||(M.tackle&&!M.tackle.live)||CEL;
  lvPadHide(script||!!L.q);if(!script&&!L.q)lvPadUpdate();
  if(run&&!L.q){
    if(typeof tickSpecials==='function')tickSpecials();
    if(M.minute>=90){M.minute=90;endMatch()}
    else if(!script){
      M.minute+=dt*LV.SPD;
      if(L.pens.length&&M.minute>=L.pens[0]&&L.carrier&&L.carrier.side===0&&!L.rs){L.pens.shift();lvShot(0,{pen:true,force:true})}
      if(M.minute>=45&&!L.half2&&M.flip){L.half2=true;lvSetRestart('kickoff',1,.5,.5)}
      if(L.rs){const rs=L.rs,tk=lvTeam(rs.side)[rs.taker],now=performance.now();
        const near=lvDist(tk.x,tk.y,rs.x,rs.y)<.035;
        if(rs.side===0&&rs.taker===M.ctlP&&rs.kind!=='kickoff'){if(now-rs.t0>3600&&near)lvTakeRestart()}
        else if(now-rs.t0>rs.wait&&near)lvTakeRestart();
        else if(now-rs.t0>rs.wait+2500)lvTakeRestart();
        M.ball.x=rs.x;M.ball.y=rs.y}
      else if(L.pass)lvPassStep(dt,t);
      else if(L.carrier)lvCarrierStep(dt,t);
      else lvLooseStep(dt,t);
      // you always steer the right man: the ball carrier, the receiver, or the one nearest the ball
      if(!L.q&&Date.now()>L.ctlLock&&M.live){
        if(L.carrier&&L.carrier.side===0)M.ctlP=L.carrier.i||M.ctlP;
        else if(L.pass&&L.pass.side===0&&L.pass.to)M.ctlP=L.pass.to;
        else if(!L.rs||L.rs.side!==0){let b=M.ctlP||1,bd=9;for(let i=1;i<5;i++){const pl=M.mine[i];if(pl.hurt&&!pl.hurt.limp)continue;const d=lvDist(pl.x,pl.y,M.ball.x,M.ball.y);if(d<bd){bd=d;b=i}}M.ctlP=b}
      }
    }
  }
  if(typeof tickSquad==='function')tickSquad(dt);
  // ball in the scripted moments (shots, saves, celebrations) eases towards M.tgt, as before
  if(script){const k=Math.min(1,dt*(M.shooting?4.5:3.2));M.ball.x+=(M.tgt.x-M.ball.x)*k;M.ball.y+=(M.tgt.y-M.ball.y)*k;
    M.ballRot=(M.ballRot||0)+Math.hypot(M.tgt.x-M.ball.x,M.tgt.y-M.ball.y)*k*40;
    if(!M.lt||M.lt.x!==M.tgt.x||M.lt.y!==M.tgt.y){const d=Math.hypot(M.tgt.x-M.ball.x,M.tgt.y-M.ball.y);M.lt={x:M.tgt.x,y:M.tgt.y,d,loft:M.shooting?.5:d>.3?.4:.06};
      let kb=null,kd=.07;[...M.mine,...M.theirs].forEach(pl=>{const dk=Math.hypot(pl.x-M.ball.x,pl.y-M.ball.y);if(dk<kd&&!pl.hurt){kd=dk;kb=pl}});
      if(kb&&d>.02){kb.kick=t;kb.kickPow=M.shooting?1.35:.9;kb.face=M.tgt.x>kb.x?1:-1}}
    const rem=Math.hypot(M.tgt.x-M.ball.x,M.tgt.y-M.ball.y),pr=M.lt.d>.01?clamp(1-rem/M.lt.d,0,1):1;M.ball.z=Math.sin(Math.PI*pr)*M.lt.d*M.lt.loft}
  lvMove(t,dt,CEL,script);
  draw();const clk=$('#mclock');if(clk)clk.textContent=Math.floor(M.minute)+"'";
  M.raf=requestAnimationFrame(window.loop);
};
function lvMove(t,dt,CEL,script){
  const L=M.lv,B=M.ball;let C=null;
  if(!script)C=lvFrame();
  const shift=(B.x-.5)*.25,chaser=arr=>{let best=1,bd=9;for(let i=1;i<5;i++){const d=Math.hypot(arr[i].x-B.x,arr[i].y-B.y);if(d<bd){bd=d;best=i}}return best},ch=script?[chaser(M.mine),chaser(M.theirs)]:null;
  [M.mine,M.theirs].forEach((arr,side)=>arr.forEach((pl,i)=>{
    let tx,ty,sp=1.5;
    if(CEL){
      if(side===CEL.side){const sc=arr[CEL.s],back=side?1:-1;
        if(i===CEL.s){tx=CEL.cx;ty=CEL.cy;sp=CEL.pose==='slide'?2.6:2.1}
        else if(i===0){tx=pl.bx;ty=.5+Math.sin(t/300)*.02;sp=1}
        else{tx=clamp(sc.x+back*(.035+.03*(i%2)),.02,.98);ty=clamp(sc.y+((i%3)-1)*.055,.02,.98);sp=1.3+i*.25}}
      else{tx=pl.x+(pl.bx-pl.x)*.25;ty=pl.y+(pl.by-pl.y)*.25;sp=.5}
    }else if(script){
      if(i===0){tx=pl.bx+shift*.1;ty=.5+(B.y-.5)*.35}
      else if(i===ch[side]&&M.running){tx=B.x+(side?.02:-.02);ty=B.y;sp=2.6}
      else{tx=clamp(pl.bx+shift,.03,.97)+Math.sin(t/900+i+side*5)*.02;ty=pl.by+(B.y-.5)*.25+Math.cos(t/1100+i*2)*.02}
    }else{
      [tx,ty,sp]=lvTarget(side,i,C,t);
      if(side===0&&i===M.ctlP&&M.ctl&&(M.ctl.x||M.ctl.y)){tx=clamp(pl.x+M.ctl.x*.14,.01,.99);ty=clamp(pl.y+M.ctl.y*.14,.01,.99);sp=2.9;
        if((M.sprint||0)>performance.now()&&(pl.sta==null||pl.sta>22)){sp*=1.35;if(pl.sta!=null)pl.sta=Math.max(5,pl.sta-dt*7)}}
      else if(side===0&&i===M.ctlP&&L.block&&performance.now()<L.block&&L.carrier&&L.carrier.side===1){const o=M.theirs[L.carrier.i];tx=o.x;ty=o.y;sp=3}
      // players keep their distance
      const T=side?M.theirs:M.mine;
      for(let j=1;j<5;j++){if(j===i)continue;const o=T[j],d=lvDist(pl.x,pl.y,o.x,o.y);if(d<.05&&d>1e-4){tx+=(pl.x-o.x)/d*(.05-d)*.9;ty+=(pl.y-o.y)/d*(.05-d)*.9}}
    }
    if(pl.hurt){if(!pl.hurt.limp){tx=pl.x;ty=pl.y}else sp*=.5}
    const dx=tx-pl.x,dy=ty-pl.y,dd=Math.hypot(dx,dy),vmax=.055*sp,want=Math.min(vmax,dd*sp*1.2),acc=Math.min(1,dt*(pl.gk?7:5));
    pl.vx=(pl.vx||0)+((dd>1e-5?dx/dd*want:0)-(pl.vx||0))*acc;pl.vy=(pl.vy||0)+((dd>1e-5?dy/dd*want:0)-(pl.vy||0))*acc;
    pl.x+=pl.vx*dt;pl.y+=pl.vy*dt;
    if(!script){pl.x=clamp(pl.x,0,1);pl.y=clamp(pl.y,0,1)}
    const v=Math.hypot(pl.vx,pl.vy);pl.spd=v;
    pl.phase+=dt*Math.PI*2*(v>.004?1.2+v*8:0);
    if(Math.abs(pl.vx)>.012)pl.face=pl.vx>0?1:-1;else if(v<.02&&Math.abs(B.x-pl.x)>.03)pl.face=B.x>pl.x?1:-1;
    pl.ready=pl.gk&&!CEL&&Math.abs(B.x-pl.x)<.32;
  }));
}
/* ---------- hook into startMatch ---------- */
const _lvSM=window.startMatch;
window.startMatch=function(){
  const r=_lvSM.apply(this,arguments);
  try{if(M&&lvOn()){lvInit()}}catch(e){console.error('live init',e)}
  return r};

/* ---------- look: who you steer, where the pass will go, a camera that leans in on the ball ---------- */
const _lvOver=window.drawFxOver;
window.drawFxOver=function(g,c){
  _lvOver&&_lvOver(g,c);
  if(!M||!M.live||!M.lv||M.over)return;
  const {P,u,t}=c,L=M.lv,pl=M.mine[M.ctlP];
  if(pl&&!(M.cel&&t-M.cel.t<(M.cel.dur||2600))){
    const q=P(pl.x,pl.y),s=u*q[2],bob=Math.sin(t/180)*s*.25;
    g.fillStyle='#ffcf3a';g.strokeStyle='#1d2b3a';g.lineWidth=Math.max(1,s*.12);g.beginPath();g.moveTo(q[0],q[1]-s*8.2+bob);g.lineTo(q[0]-s*.9,q[1]-s*9.6+bob);g.lineTo(q[0]+s*.9,q[1]-s*9.6+bob);g.closePath();g.fill();g.stroke();
    g.strokeStyle='rgba(255,207,58,.85)';g.lineWidth=Math.max(1.5,s*.2);g.beginPath();g.ellipse(q[0],q[1]+s*.3,s*1.5,s*.55,0,0,7);g.stroke();
    // the pass you would make
    if(L.carrier&&L.carrier.side===0&&L.carrier.i===M.ctlP&&lvUser()){
      const j=lvBestPass(0,L.carrier.i,lvAim());
      if(j!=null){const r=M.mine[j],w=P(r.x,r.y);g.setLineDash([s*.7,s*.6]);g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=Math.max(1.5,s*.18);g.beginPath();g.moveTo(q[0],q[1]-s*.6);g.lineTo(w[0],w[1]-s*.6);g.stroke();g.setLineDash([]);
        const rs=u*w[2];g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(w[0],w[1]-rs*8,rs*.55,0,7);g.fill();g.fillStyle='#23824a';g.beginPath();g.arc(w[0],w[1]-rs*8,rs*.3,0,7);g.fill()}
    }
  }
};
let LV_ZOOM=1;
const _lvDraw=window.draw;
window.draw=function(){
  _lvDraw.apply(this,arguments);
  try{
    const cv=document.getElementById('pitch');if(!cv||!M||!M.live||!M.view||typeof reduceMotion!=='undefined'&&reduceMotion)return;
    const L=M.lv,script=!M.running||M.shooting||M.chance||(M.cel&&performance.now()-M.cel.t<(M.cel.dur||2600));
    const want=script||L.rs&&L.rs.kind==='kickoff'?1:L.pass&&L.pass.d>.3?1.06:1.2;
    LV_ZOOM+=(want-LV_ZOOM)*.06;
    const q=M.view.P(M.ball.x,M.ball.y),ox=clamp(q[0]/M.view.w,.12,.88)*100,oy=clamp(q[1]/M.view.h,.25,.9)*100;
    LV.ox=(LV.ox==null?ox:LV.ox+(ox-LV.ox)*.08);LV.oy=(LV.oy==null?oy:LV.oy+(oy-LV.oy)*.08);
    cv.style.transformOrigin=LV.ox+'% '+LV.oy+'%';cv.style.transform='scale('+LV_ZOOM.toFixed(3)+')';
    if(cv.parentElement)cv.parentElement.style.overflow='hidden';
  }catch(e){}
};
