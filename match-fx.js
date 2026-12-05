"use strict";
/* ============ MATCH FX: commentary, sounds, special events, extra animation ============
   Loaded after app.js. app.js calls these hooks while a match (global M) is running. */
const MFX={voice:localStorage.getItem('el_comm')!=='0'};

/* ---------- commentary: English line spoken, Hebrew shown under it ---------- */
const COMM={
  kickoff:[['And we\'re off!','יצאנו לדרך!'],['The referee blows the whistle!','השופט שורק לפתיחה!']],
  half:[['That\'s half time!','סוף המחצית!']],
  attack:[['They are on the attack!','הם בהתקפה!'],['Danger! Here they come!','סכנה! הם מגיעים!'],['A fast break for the visitors!','מתפרצת של היריבה!']],
  save:[['What a save!','איזו הצלה!'],['Blocked! Great defending!','נחסם! הגנה מצוינת!'],['Over the bar!','מעל המשקוף!']],
  against:[['Oh no! They score.','אוי לא! הם כובשים.'],['The ball is in our net.','הכדור ברשת שלנו.']],
  chance:[['Here is a big chance!','הנה הזדמנות גדולה!'],['Into the box... can we score?','לתוך הרחבה... נכבוש?']],
  goal:[['GOAL! What a strike by {n}!','גול! איזו בעיטה של {n}!'],['GOAL! {n} scores! The fans go wild!','גול! {n} כובש! הקהל משתגע!'],['It\'s in! Brilliant goal by {n}!','נכנס! גול מבריק של {n}!']],
  miss:[['Saved by the keeper!','השוער הציל!'],['What a save by the goalkeeper!','איזו הצלה של השוער!']],
  over:[['Over the bar!','מעל המשקוף!'],['Too high!','גבוה מדי!']],
  wide:[['Just wide!','ממש ליד!'],['So close! It goes past the post!','כמעט! הכדור עובר ליד הקורה!']],
  full:[['That\'s the final whistle!','שריקת הסיום!']],
  win:[['What a victory!','איזה ניצחון!']],
  pen:[['Penalty! The referee points to the spot!','פנדל! השופט מצביע על הנקודה!']],
  varchk:[['Wait... VAR is checking the goal.','רגע... ה-VAR בודק את הגול.']],
  varno:[['No goal! VAR says offside!','אין גול! ה-VAR קבע נבדל!']],
  varyes:[['The goal stands.','הגול בתוקף.']],
  rain:[['Oh, it\'s starting to rain!','הנה, מתחיל לרדת גשם!']],
  dog:[['A dog is running on the pitch!','כלב רץ על המגרש!']],
  wave:[['The fans are doing the wave!','הקהל עושה גל!']],
  golden:[['The golden ball! Score now for a bonus!','כדור הזהב! גול עכשיו שווה בונוס!']],
  goldgoal:[['Golden goal! Fifty bonus points!','גול זהב! 50 נקודות בונוס!']],
};
function comm(kind,name){
  const lines=COMM[kind];if(!lines||!M)return;const L=pick(lines);
  // A Hebrew name inside a spoken English line sounds wrong: say "our striker" there, keep the name in the Hebrew line
  const enName=/^[A-Za-z][A-Za-z0-9 .'-]*$/.test(name||'')?name:'our striker';
  const en=L[0].replace('{n}',enName),he=L[1].replace('{n}',name||'');
  M.comm={en,he};const el=$('#mcommtxt');
  if(el){el.innerHTML=`<span class="en">${esc(en)}</span><span class="he">${esc(he)}</span>`;el.classList.remove('fresh');void el.offsetWidth;el.classList.add('fresh')}
  if(MFX.voice&&canSpeak()){try{const u=new SpeechSynthesisUtterance(en);u.lang='en-GB';u.rate=1.05;u.pitch=1.15;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
}
function commStrip(){const c=M&&M.comm;
  return `<div class="mcomm"><span class="mic" aria-hidden="true">🎙️</span><div class="txt" id="mcommtxt" aria-live="polite">${c?`<span class="en">${esc(c.en)}</span><span class="he">${esc(c.he)}</span>`:''}</div>
    <button class="vbtn" data-act="mfx_voice" aria-pressed="${MFX.voice}">${MFX.voice?'🔊 קריינות':'🔇 בלי קול'}</button></div>`}

/* ---------- sounds, made on the fly (no files) ---------- */
let AC=null;
function ac(){if(!MFX.voice)return null;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
function noise(a,dur){const b=a.createBuffer(1,Math.round(a.sampleRate*dur),a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=b;return s}
function sfx(kind){
  const a=ac();if(!a)return;const t=a.currentTime,out=a.createGain();out.connect(a.destination);
  if(kind==='whistle'||kind==='whistle3'){
    const n=kind==='whistle3'?3:1;
    for(let i=0;i<n;i++){const st=t+i*.45,len=i===n-1&&n>1?.8:.35;const o=a.createOscillator(),l=a.createOscillator(),lg=a.createGain(),g=a.createGain();
      o.frequency.value=2900;l.frequency.value=32;lg.gain.value=140;l.connect(lg);lg.connect(o.frequency);o.connect(g);g.connect(out);
      g.gain.setValueAtTime(0,st);g.gain.linearRampToValueAtTime(.08,st+.02);g.gain.setValueAtTime(.08,st+len-.05);g.gain.linearRampToValueAtTime(0,st+len);
      o.start(st);l.start(st);o.stop(st+len);l.stop(st+len)}
  }else if(kind==='roar'||kind==='cheer'){
    const dur=kind==='roar'?3:1.4,s=noise(a,dur),f=a.createBiquadFilter(),g=a.createGain();f.type='bandpass';f.frequency.value=900;f.Q.value=.6;
    s.connect(f);f.connect(g);g.connect(out);const v=kind==='roar'?.35:.18;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.25);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.start(t);
  }else if(kind==='groan'){
    const s=noise(a,1.3),f=a.createBiquadFilter(),g=a.createGain();f.type='lowpass';f.frequency.setValueAtTime(700,t);f.frequency.linearRampToValueAtTime(250,t+1.2);
    s.connect(f);f.connect(g);g.connect(out);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.25,t+.15);g.gain.exponentialRampToValueAtTime(.001,t+1.3);s.start(t);
  }else if(kind==='kick'){
    const o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(160,t);o.frequency.exponentialRampToValueAtTime(50,t+.12);o.connect(g);g.connect(out);
    g.gain.setValueAtTime(.4,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.start(t);o.stop(t+.16);
  }else if(kind==='beep'){
    [0,.18].forEach((d,i)=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=i?660:880;o.connect(g);g.connect(out);g.gain.setValueAtTime(.08,t+d);g.gain.exponentialRampToValueAtTime(.001,t+d+.15);o.start(t+d);o.stop(t+d+.16)});
  }
}

/* ---------- special events: one or two per match ---------- */
// Called from startMatch after M is built. Visual ones run for a few minutes; game ones change play.
function planSpecials(){
  M.fx={parts:[],trail:[],flash:[],half:false};
  const kinds=shuffle(['pen','var','rain','dog','wave','golden']);
  const n=Math.random()<.35?2:Math.random()<.85?1:0;
  M.specials=[];
  kinds.slice(0,n).forEach((k,i)=>{
    const min=20+Math.round(Math.random()*50);
    if(k==='pen'){M.events.push({side:0,min,pen:true});M.events.sort((a,b)=>a.min-b.min)}
    else if(k==='var')M.varArmed=true;
    else M.specials.push({k,min,done:false});
  });
}
function specialBanner(t){const b=$('#mbanner');if(!b)return;b.innerHTML=`<div class="special">${esc(t)}</div>`;setTimeout(()=>{if(b)b.innerHTML=''},1800)}
// Called every frame from loop()
function tickSpecials(){
  if(!M||!M.fx)return;
  if(!M.fx.half&&M.minute>=45){M.fx.half=true;comm('half');sfx('whistle')}
  (M.specials||[]).forEach(s=>{
    if(s.done||M.minute<s.min||!M.running)return;s.done=true;s.t=performance.now();
    if(s.k==='rain'){M.fx.rain={from:performance.now(),until:M.minute+18};comm('rain');specialBanner('🌧️ גשם!')}
    if(s.k==='dog'){M.fx.dog={t:performance.now(),y:.15+Math.random()*.7};comm('dog');specialBanner('🐕 כלב על המגרש!');sfx('cheer')}
    if(s.k==='wave'){M.fx.wave={t:performance.now()};comm('wave');specialBanner('🙌 גל בקהל!');sfx('cheer')}
    if(s.k==='golden'){M.golden=true;comm('golden');specialBanner('✨ כדור הזהב!');sfx('beep')}
  });
}
// Crowd lift for the Mexican wave, used in draw()
function crowdLift(cr,t){
  const W=M&&M.fx&&M.fx.wave;if(!W)return 0;const age=(t-W.t)/1000;if(age>7){M.fx.wave=null;return 0}
  const pos=(age/3)%1.2-.1;return Math.max(0,1-Math.abs(cr.x-pos)*9)*9;
}
// Our goal: fireworks, net shake, board flash
function goalFx(side){
  if(!M||!M.fx)return;const t=performance.now();M.fx.net={side,t};
  if(side===0&&!reduceMotion){const cols=['#ffcf3a','#ff5e5e','#5ee07a','#4fb6ff','#ffffff','#b96bff'];
    for(let b=0;b<5;b++){const cx=.12+Math.random()*.76,cy=.18+Math.random()*.25,c=pick(cols),d=b*300;
      for(let i=0;i<40;i++){const a=Math.random()*Math.PI*2,v=.06+Math.random()*.16;M.fx.parts.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c,t0:t+d,life:2000})}}}
  const bd=document.querySelector('.board');if(bd&&side===0){bd.classList.remove('flash');void bd.offsetWidth;bd.classList.add('flash')}
}

/* ---------- drawing, called from draw() ---------- */
// Before the ball: ball trail, net ripple, dog, camera flashes in the stands
function drawFxUnder(g,c){
  const F=M&&M.fx;if(!F)return;const {w,h,sh,m,X,Y,u,t,gy,gh}=c;
  // camera flashes while the crowd cheers
  if(M.cel&&t-M.cel.t<2600&&!reduceMotion){
    if(Math.random()<.5)F.flash.push({x:Math.random()*w,y:Math.random()<.5?4+Math.random()*(sh-14):h-sh+10+Math.random()*(sh-14),t});
  }
  F.flash=F.flash.filter(f=>t-f.t<160);F.flash.forEach(f=>{g.fillStyle=`rgba(255,255,255,${1-(t-f.t)/160})`;g.beginPath();g.arc(f.x,f.y,u*.55,0,7);g.fill()});
  // net ripple after a goal
  if(F.net&&t-F.net.t<1600){const k=1-(t-F.net.t)/1600,amp=Math.sin((t-F.net.t)/55)*8*k,gx=F.net.side===0?w-m:m-12,dir=F.net.side===0?1:-1;
    g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1.5;for(let i=0;i<=6;i++){const yy=gy+gh*i/6,b=Math.sin(Math.PI*i/6)*amp;
      g.beginPath();g.moveTo(gx+(dir>0?0:12),yy);g.quadraticCurveTo(gx+6+dir*b,yy,gx+(dir>0?12:0)+dir*Math.abs(b)*.6,yy);g.stroke()}}
  else if(F.net&&t-F.net.t>=1600)F.net=null;
  // ball trail while shooting
  const bx=X(M.ball.x),by=Y(M.ball.y);
  if(M.shooting){F.trail.push({x:bx,y:by,t});}
  F.trail=F.trail.filter(p=>t-p.t<260);
  F.trail.forEach(p=>{const a=1-(t-p.t)/260;g.fillStyle=`rgba(255,240,200,${a*.45})`;g.beginPath();g.arc(p.x,p.y-u*.25,u*.75*a,0,7);g.fill()});
  // dog crossing the pitch
  const D=F.dog;if(D){const age=(t-D.t)/1000;if(age>6)F.dog=null;else{
    const x=X(-.05+age/6*1.1),y=Y(D.y)+Math.abs(Math.sin(age*14))*-u*.6;
    g.save();g.translate(x,y);g.scale(-1,1);g.font=`${Math.round(u*4)}px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif`;g.textAlign='center';g.textBaseline='bottom';g.fillText('🐕',0,0);g.restore()}}
  // golden ball glow
  if(M.golden){g.fillStyle=`rgba(255,215,64,${.25+.15*Math.sin(t/150)})`;g.beginPath();g.arc(bx,by-u*.25,u*2,0,7);g.fill()}
}
// Over everything: rain, fireworks
function drawFxOver(g,c){
  const F=M&&M.fx;if(!F)return;const {w,h,t}=c;
  const R=F.rain;if(R){if(M.minute>R.until)F.rain=null;else{
    g.fillStyle='rgba(20,30,50,.18)';g.fillRect(0,0,w,h);
    if(!F.drops){F.drops=[];for(let i=0;i<140;i++)F.drops.push({x:Math.random(),y:Math.random(),s:.6+Math.random()*.6})}
    g.strokeStyle='rgba(200,220,255,.55)';g.lineWidth=1;g.beginPath();
    F.drops.forEach(d=>{const y=((d.y+(reduceMotion?0:t/900*d.s))%1)*h,x=d.x*w-(y/h)*20;g.moveTo(x,y);g.lineTo(x-3,y+11*d.s)});g.stroke()}}
  F.parts=F.parts.filter(p=>t-p.t0<p.life);
  F.parts.forEach(p=>{const a=(t-p.t0)/1000;if(a<0)return;const x=(p.x+p.vx*a)*w,y=(p.y+p.vy*a+.12*a*a)*h,al=1-(t-p.t0)/p.life;
    g.globalAlpha=Math.max(0,al);g.fillStyle=p.c;g.shadowColor=p.c;g.shadowBlur=8;g.beginPath();g.arc(x,y,3.4,0,7);g.fill();g.shadowBlur=0;g.globalAlpha=1});
}

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="mfx_voice"]');if(!el)return;
  MFX.voice=!MFX.voice;localStorage.setItem('el_comm',MFX.voice?'1':'0');if(!MFX.voice&&canSpeak())speechSynthesis.cancel();
  el.setAttribute('aria-pressed',MFX.voice);el.textContent=MFX.voice?'🔊 קריינות':'🔇 בלי קול';
});
