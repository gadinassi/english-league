"use strict";
/* ============ ATMOSPHERE: a crowd that breathes with the game, chants, and a goal song of your own ============
   All sound is made on the fly with Web Audio (no files), and follows the match sound switch (ac() returns null when off).
   The crowd bed grows with the attendance; it swells on a chance. The chant and the goal song are chosen in the shop.
   Loaded after match-fx.js and stadium.js. Wraps sfx: our goal ('roar') plays the goal song after the "GOOOL" call. */
const SONGS={
  fanfare:{n:'תרועה',ico:'🎺',cost:0,bpm:150,w:'square',notes:'C5 E5 G5 C6 - G5 C6'},
  march:{n:'מצעד הניצחון',ico:'🥁',cost:150,bpm:132,w:'square',notes:'G4 G4 G4 C5 - E5 D5 C5 E5 G5 - G5'},
  party:{n:'מסיבה',ico:'🎉',cost:200,bpm:168,w:'sawtooth',notes:'E5 E5 - E5 - C5 E5 - G5 - - G4'},
  rock:{n:'ריף רוק',ico:'🎸',cost:250,bpm:140,w:'sawtooth',notes:'E3 E3 G3 A3 - E3 E3 G3 B3 A3 - E3'},
  samba:{n:'סמבה',ico:'💃',cost:250,bpm:180,w:'triangle',notes:'C5 D5 E5 C5 D5 E5 G5 - E5 D5 C5 - C5'},
  champ:{n:'שיר האלופים',ico:'🏆',cost:400,bpm:110,w:'triangle',notes:'G4 C5 E5 G5 - E5 G5 C6 - - B5 A5 G5 -'}};
const CHANTS={
  clap:{n:'מחיאות כפיים',ico:'👏',cost:0,txt:'👏👏👏 ... 👏👏👏',pat:'clap'},
  ole:{n:'אולה אולה',ico:'🎶',cost:150,txt:'🎶 Olé, olé, olé, olé!',pat:'ole'},
  drums:{n:'תופים',ico:'🥁',cost:200,txt:'🥁 בום! בום! בום-בום-בום!',pat:'drums'},
  horns:{n:'חצוצרות',ico:'📯',cost:250,txt:'📯 טו-טו-טוווו!',pat:'horns'},
  name:{n:'שם הקבוצה',ico:'📣',cost:300,txt:'',pat:'name'}};
const NOTE_I={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const noteHz=n=>{const m=/^([A-G])(#?)(\d)$/.exec(n);if(!m)return 0;return 440*Math.pow(2,(NOTE_I[m[1]]+(m[2]?1:0)+12*(+m[3]+1)-69)/12)};
function playTune(S,vol){
  const a=ac();if(!a)return;const t0=a.currentTime+.05,step=60/S.bpm/2,out=a.createGain();out.gain.value=vol||.09;out.connect(a.destination);
  S.notes.split(' ').forEach((n,i)=>{const f=noteHz(n);if(!f)return;const t=t0+i*step,o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain();
    o.type=S.w;o2.type='triangle';o.frequency.value=f;o2.frequency.value=f*2;o.connect(g);o2.connect(g);g.connect(out);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5,t+.015);g.gain.exponentialRampToValueAtTime(.01,t+step*1.8);
    o.start(t);o2.start(t);o.stop(t+step*2);o2.stop(t+step*2)});
}
// many hands clapping = a burst of filtered noise
function clap(a,t,out,v){const s=noise(a,.09),f=a.createBiquadFilter(),g=a.createGain();f.type='bandpass';f.frequency.value=1600;f.Q.value=.8;
  s.connect(f);f.connect(g);g.connect(out);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);s.start(t)}
function drum(a,t,out,v){const o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(45,t+.2);
  o.connect(g);g.connect(out);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.start(t);o.stop(t+.26)}
// a crowd "singing" a vowel: several detuned saws through an "o" formant
function sing(a,t,out,f,dur,v){
  const src=a.createGain(),bp=a.createBiquadFilter(),bp2=a.createBiquadFilter(),g=a.createGain();bp.type='bandpass';bp.frequency.value=600;bp.Q.value=4;bp2.type='bandpass';bp2.frequency.value=1000;bp2.Q.value=5;
  [-14,-5,0,6,13].forEach(d=>{const o=a.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=d;o.connect(src);o.start(t);o.stop(t+dur+.05)});
  src.connect(bp);src.connect(bp2);bp.connect(g);bp2.connect(g);g.connect(out);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.06);g.gain.setValueAtTime(v,t+dur-.08);g.gain.linearRampToValueAtTime(0,t+dur);
}
function playChant(k){
  const a=ac();if(!a||!M)return;const C=CHANTS[k]||CHANTS.clap,t=a.currentTime+.05,out=a.createGain(),v=crowdVol();out.gain.value=1;out.connect(a.destination);
  if(C.pat==='clap')[0,.28,.56,1.2,1.48,1.76,2.4,2.68,2.96].forEach(d=>clap(a,t+d,out,.5*v*3));
  if(C.pat==='drums')[0,.4,.8,1.0,1.2,1.8,2.2,2.6,2.8,3.0].forEach(d=>drum(a,t+d,out,.6*v*3));
  if(C.pat==='ole'){[[392,.5],[523,.5],[494,.35],[440,.35],[392,.9]].reduce((d,[f,l])=>{sing(a,t+d,out,f/2,l,.35*v*3);return d+l},0);[0,.5,1,1.35,1.7].forEach(d=>clap(a,t+d,out,.3*v*3))}
  if(C.pat==='horns')[[0,349,.25],[.3,349,.25],[.6,523,.9]].forEach(([d,f,l])=>{const o=a.createOscillator(),g=a.createGain();o.type='sawtooth';o.frequency.value=f;o.connect(g);g.connect(out);g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.12*v*3,t+d+.03);g.gain.linearRampToValueAtTime(0,t+d+l);o.start(t+d);o.stop(t+d+l+.02)});
  if(C.pat==='name'){[0,.45,.9].forEach((d,i)=>sing(a,t+d,out,i===2?262:220,.38,.35*v*3));[1.5,1.8,2.1].forEach(d=>clap(a,t+d,out,.45*v*3))}
  if(typeof specialBanner==='function')specialBanner('🎵 '+(C.pat==='name'?`${cur().team}! ${cur().team}!`:C.txt));
}
// crowd size -> loudness (a neutral ground still has a few fans)
const crowdVol=()=>{const att=M&&M.att?M.att:1500;return .03+.09*Math.min(1,att/40000)};
let CROWD=null;
function crowdOn(){
  const a=ac();if(!a||CROWD)return;
  const s=noise(a,4);s.loop=true;const f=a.createBiquadFilter(),f2=a.createBiquadFilter(),g=a.createGain(),lfo=a.createOscillator(),lg=a.createGain();
  f.type='bandpass';f.frequency.value=550;f.Q.value=.5;f2.type='lowpass';f2.frequency.value=2200;
  lfo.frequency.value=.13;lg.gain.value=.25;lfo.connect(lg);
  const base=a.createGain();base.gain.value=1;lg.connect(base.gain);
  s.connect(f);f.connect(f2);f2.connect(base);base.connect(g);g.connect(a.destination);
  g.gain.setValueAtTime(0,a.currentTime);g.gain.linearRampToValueAtTime(crowdVol(),a.currentTime+2);
  s.start();lfo.start();CROWD={s,g,lfo,a};
}
function crowdOff(){if(!CROWD)return;const {s,g,lfo,a}=CROWD;CROWD=null;try{g.gain.cancelScheduledValues(a.currentTime);g.gain.linearRampToValueAtTime(0,a.currentTime+1.2);s.stop(a.currentTime+1.3);lfo.stop(a.currentTime+1.3)}catch(e){}}
// every half second: start/stop the crowd, swell on a chance, chant now and then
let chantAt=0,lastChance=false;
setInterval(()=>{
  if(!M||M.over||!MFX.voice){crowdOff();return}
  if(!CROWD&&M.running)crowdOn();if(!CROWD)return;
  const a=CROWD.a,now=a.currentTime,ch=!!M.chance,target=crowdVol()*(ch?1.9:1);
  if(ch!==lastChance){CROWD.g.gain.cancelScheduledValues(now);CROWD.g.gain.setValueAtTime(CROWD.g.gain.value,now);CROWD.g.gain.linearRampToValueAtTime(target,now+(ch?.6:1.5));lastChance=ch}
  if(!chantAt)chantAt=Date.now()+12000+Math.random()*8000;
  if(M.running&&!M.chance&&Date.now()>chantAt){chantAt=Date.now()+22000+Math.random()*16000;
    const p=cur();playChant(M.venue==='away'?'clap':(p.chant||'clap'))}
},500);
// our goal: the goal song after the "GOOOL" call
if(typeof sfx==='function'){const _sfx=sfx;sfx=function(kind){_sfx(kind);
  if(kind==='roar'&&M){const p=cur();const S=SONGS[p.song||'fanfare'];setTimeout(()=>{if(M&&!M.over)playTune(S,.08)},3900)}
  if(kind==='whistle3'){chantAt=0;setTimeout(crowdOff,2500)}}}

/* ---------- the shop: goal songs and chants ---------- */
function atmosShop(p){
  const songs=p.songs||['fanfare'],chants=p.chants||['clap'];
  const card=(kind,k,X,own,on)=>`<div class="item"><div class="ihead"><div class="iicon">${X.ico}</div><div><b>${X.n}</b><div class="price">${X.cost?I.coin+`<span class="num">${X.cost}</span>`:'חינם'}</div></div></div>
    <div class="buyrow"><button class="btn small ghost" data-act="atm_try" data-t="${kind}" data-k="${k}">▶ להקשיב</button>${on?'<span class="badge on">נבחר</span>':own?`<button class="btn small" data-act="atm_pick" data-t="${kind}" data-k="${k}">לבחור</button>`:`<button class="btn small ${p.coins>=X.cost?'green':''}" data-act="atm_buy" data-t="${kind}" data-k="${k}" ${p.coins>=X.cost?'':'disabled'}>קנייה</button>`}</div></div>`;
  return `<h3 class="shop-group">🎵 שיר גול</h3><p class="muted" style="margin:-4px 0 8px;font-size:13px">מתנגן באצטדיון אחרי כל גול שלכם.</p><div class="shop-grid">${Object.entries(SONGS).map(([k,X])=>card('song',k,X,songs.includes(k),(p.song||'fanfare')===k)).join('')}</div>
    <h3 class="shop-group">📣 שירת הקהל</h3><p class="muted" style="margin:-4px 0 8px;font-size:13px">האוהדים שלכם שרים במשחקי בית. ככל שהאצטדיון גדול יותר, הקהל רועש יותר.</p><div class="shop-grid">${Object.entries(CHANTS).map(([k,X])=>card('chant',k,X,chants.includes(k),(p.chant||'clap')===k)).join('')}</div>`;
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="atm_"]');if(!el)return;const p=cur();if(!p)return;
  const kind=el.dataset.t,k=el.dataset.k,L=kind==='song'?SONGS:CHANTS,X=L[k];if(!X)return;
  const ownKey=kind==='song'?'songs':'chants',def=kind==='song'?'fanfare':'clap';
  switch(el.dataset.act){
    case 'atm_try':{if(!MFX.voice){toast('הקול כבוי. מדליקים אותו במשחק בכפתור "קריינות"');return}
      if(kind==='song')playTune(X,.08);else{const keep=M;if(!M){M={att:20000,venue:'home'};try{playChant(k)}finally{M=keep}}else playChant(k)}break}
    case 'atm_buy':if(p.coins<X.cost)return;p[ownKey]=(p[ownKey]||[def]).concat(k);p.coins-=X.cost;p[kind]=k;save(p);render();toast(X.ico+' '+X.n+' שלכם!');break;
    case 'atm_pick':if(!(p[ownKey]||[def]).includes(k))return;p[kind]=k;save(p);render();break;
  }
});
