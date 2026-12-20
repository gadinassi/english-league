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
  play:[['A lovely pass in the middle.','מסירה יפה באמצע.'],['Nice control!','שליטה יפה!'],['They keep the ball well.','הם שומרים על הכדור היטב.'],['A long ball forward!','כדור ארוך קדימה!'],['The crowd is singing!','הקהל שר!'],['A quick one-two!','מסירה הלוך-חזור מהירה!'],['Great tackle!','תיקול מצוין!'],['A free kick in the middle.','בעיטה חופשית באמצע.']],
  ask:[['What do you think so far, partner?','מה דעתך עד עכשיו, שותף?'],['Who is playing better today?','מי משחק טוב יותר היום?'],['Tell me, what do you see?','ספר לי, מה אתה רואה?']],
  injury:[['Oh no! {n} is down!','אוי לא! {n} נפל!'],['{n} is hurt. The referee stops the game.','{n} נפצע. השופט עוצר את המשחק.']],
  back:[['He is back on his feet, but he is limping.','הוא קם, אבל הוא צולע.'],['He can play on, but he is not at full power.','הוא ממשיך לשחק, אבל לא בכוח מלא.']],
  snow:[['Look! It is snowing!','תראו! יורד שלג!']],
  fog:[['Thick fog! I can hardly see the players!','ערפל כבד! אני בקושי רואה את השחקנים!']],
  lights:[['The floodlights are out! It is dark!','הזרקורים כבו! חושך!']],
  lightson:[['And the lights are back on!','והאורות חזרו!']],
  beachball:[['A beach ball is bouncing on the pitch!','כדור ים קופץ על המגרש!']],
  wind:[['A strong wind! Shooting will be hard.','רוח חזקה! יהיה קשה לבעוט.']],
  sprinkler:[['The sprinklers are on! Everyone is wet!','הממטרות נדלקו! כולם רטובים!']],
};
/* ---------- the pundit: a second voice who answers the commentator and explains ---------- */
// Each entry is lines, or a function that returns lines from the state of the game; p = chance he talks
const PUND={
  kickoff:{p:1,f:()=>{const m=M.me.MID+M.me.ATT,o=M.opp.r.MID+M.opp.r.ATT;
    return m>o+8?[['I think our team is stronger today.','אני חושב שהקבוצה שלנו חזקה יותר היום.']]:m<o-8?[['This will be hard. They are a strong team.','זה יהיה קשה. הם קבוצה חזקה.']]:[['Two good teams. Anything can happen!','שתי קבוצות טובות. הכל יכול לקרות!']]}},
  goal:{p:.8,f:()=>[['Great finish. Calm and clever.','סיום נהדר. רגוע וחכם.'],['That is what practice does!','זה מה שאימון עושה!'],['Look at the keeper. He had no chance.','תסתכל על השוער. לא היה לו סיכוי.']]},
  against:{p:.8,f:()=>[['The defence was too slow there.','ההגנה הייתה איטית מדי שם.'],['They must wake up now!','הם חייבים להתעורר עכשיו!'],['Not a good moment for the keeper.','לא רגע טוב לשוער.']]},
  save:{p:.6,f:()=>[['Excellent position by the keeper.','מיקום מצוין של השוער.'],['Strong defending. Very brave.','הגנה חזקה. מאוד אמיצה.']]},
  miss:{p:.6,f:()=>[['He must score from there!','מזה הוא חייב לכבוש!'],['The keeper read it well.','השוער קרא את זה טוב.']]},
  over:{p:.6,f:()=>[['He leaned back too much.','הוא נשען אחורה יותר מדי.'],['Keep it low next time!','בפעם הבאה לבעוט נמוך!']]},
  wide:{p:.6,f:()=>[['So close! Just a little bit more.','כל כך קרוב! עוד קצת.'],['Good idea, bad luck.','רעיון טוב, מזל רע.']]},
  half:{p:1,f:()=>{const [a,b]=M.score;return a>b?[['A good first half. Keep going like this!','מחצית ראשונה טובה. להמשיך ככה!']]:a<b?[['They need to change something in the second half.','הם צריכים לשנות משהו במחצית השנייה.']]:[['Equal so far. The second half will decide.','שוויון עד עכשיו. המחצית השנייה תכריע.']]}},
  full:{p:1,f:()=>{const [a,b]=M.score;return a>b?[['A deserved win. Well done!','ניצחון מגיע. כל הכבוד!']]:a<b?[['Not today. Practise and come back stronger.','לא היום. מתאמנים וחוזרים חזקים יותר.']]:[['A fair result. One point each.','תוצאה הוגנת. נקודה לכל קבוצה.']]}},
  win:{p:1,f:()=>[['A deserved win. Well done!','ניצחון מגיע. כל הכבוד!'],['The learning paid off today!','הלימוד השתלם היום!']]},
  injury:{p:1,f:()=>{const H=M.fx&&M.fx.hurt;return H&&H.side===0?[['We will miss his strength now.','יחסר לנו הכוח שלו עכשיו.'],['That is bad news for our team.','אלה חדשות רעות לקבוצה שלנו.']]:[['This is a chance for us. They are weaker now.','זו הזדמנות בשבילנו. הם חלשים יותר עכשיו.'],['That hurts them. Push forward!','זה פוגע בהם. ללחוץ קדימה!']]}},
  ask:{p:1,f:()=>{const [a,b]=M.score;return a>b?[['We are in control. Stay focused!','אנחנו בשליטה. להישאר מרוכזים!'],['They look confident today.','הם נראים בטוחים היום.']]:a<b?[['We need a goal now. Time to attack!','אנחנו צריכים גול עכשיו. זה הזמן לתקוף!'],['Do not give up. There is still time.','לא לוותר. יש עוד זמן.']]:[['It is a very close game.','זה משחק צמוד מאוד.'],['The midfield is the key today.','הקישור הוא המפתח היום.']]}},
  play:{p:.3,f:()=>[['Yes, very nice football.','כן, כדורגל יפה מאוד.'],['I like this team spirit.','אני אוהב את רוח הקבוצה הזאת.']]},
  wind:{p:.7,f:()=>[['Shoot low. The wind will not move a low ball.','לבעוט נמוך. הרוח לא תזיז כדור נמוך.']]},
  fog:{p:.7,f:()=>[['The keepers will have a hard time now.','לשוערים יהיה קשה עכשיו.']]},
  snow:{p:.7,f:()=>[['Careful! The grass is very slippery.','זהירות! הדשא חלקלק מאוד.']]},
};
/* ---------- the voices: a commentary crew per match (commentator + pundit), and the stadium announcer ----------
   Each voice asks the browser for an English voice of its accent (lang) and sex (rx = voice names to prefer),
   and sounds different through rate and pitch even where the device has only one voice (the Android app). */
const MALE=/\bmale|david|george|daniel|guy|ryan|mark|james|thomas|arthur|oliver|eric|christopher|liam|william|rishi|prabhat|ravi/i,FEMALE=/female|zira|hazel|susan|aria|jenny|libby|sonia|natasha|samantha|karen|moira|tessa|kate|catherine|heera|neerja|emma|clara/i;
const CREWS=[
  {c:{n:'ג׳ק',ico:'🎙️',lang:'en-GB',rx:MALE,rate:1.05,pitch:1.15},p:{n:'ג׳ורג׳',ico:'🧑‍💼',lang:'en-GB',rx:MALE,rate:.95,pitch:.8}},
  {c:{n:'מייק',ico:'🎙️',lang:'en-US',rx:MALE,rate:1.12,pitch:1.05},p:{n:'סוזן',ico:'👩‍💼',lang:'en-US',rx:FEMALE,rate:.97,pitch:1.1}},
  {c:{n:'אמה',ico:'🎙️',lang:'en-GB',rx:FEMALE,rate:1.08,pitch:1.2},p:{n:'הקפטן לשעבר',ico:'🧔',lang:'en-US',rx:MALE,rate:.9,pitch:.7}},
  {c:{n:'סטיב',ico:'🎙️',lang:'en-AU',rx:MALE,rate:1.1,pitch:1},p:{n:'קייט',ico:'👩‍💼',lang:'en-AU',rx:FEMALE,rate:.95,pitch:1.05}},
  {c:{n:'ראג׳',ico:'🎙️',lang:'en-IN',rx:MALE,rate:1.06,pitch:1.05},p:{n:'פריה',ico:'👩‍💼',lang:'en-IN',rx:FEMALE,rate:.95,pitch:1.1}}];
const ANNOUNCER={n:'כרוז האצטדיון',ico:'📢',lang:'en-GB',rx:MALE,rate:.82,pitch:.6};
// the crew: chosen in the strip (saved), or a different one every match
const crewSel=()=>{const v=localStorage.getItem('el_crew');return v!==null&&CREWS[+v]?+v:-1};
function crew(){if(!M)return CREWS[0];if(M.crew==null)M.crew=crewSel()>=0?crewSel():rnd(CREWS.length);return CREWS[M.crew]}
const spec=who=>who==='a'?ANNOUNCER:who==='p'?crew().p:crew().c;
const voiceCache={};
function voiceFor(s){
  const key=s.lang+(s.rx===FEMALE?'f':'m');if(voiceCache[key]!==undefined)return voiceCache[key];
  const vs=canSpeak()?speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)):[];if(!vs.length)return null;
  const acc=vs.filter(v=>v.lang.replace('_','-').toLowerCase().startsWith(s.lang.toLowerCase()));
  return voiceCache[key]=acc.find(v=>s.rx.test(v.name))||vs.find(v=>s.rx.test(v.name))||acc[0]||null;
}
function mSay(en,who){
  if(!MFX.voice||!canSpeak())return;
  try{const s=spec(who),u=new SpeechSynthesisUtterance(en);u.lang=s.lang;u.rate=s.rate;u.pitch=s.pitch;const v=voiceFor(s);if(v)u.voice=v;
    if(who!=='p')speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}
}
// The stadium announcer: a few formal lines over the loudspeakers, instead of the pundit
const ANN={
  kickoff:[["Welcome, everyone, to today's match. Please enjoy the game.",'ברוכים הבאים למשחק של היום. תהנו!'],['Ladies and gentlemen, the match is about to begin.','גבירותיי ורבותיי, המשחק מתחיל.']],
  goal:[['Ladies and gentlemen, that is a goal!','גבירותיי ורבותיי, זה גול!'],['Goal for our team!','גול לקבוצה שלנו!']],
  against:[['Goal for the other team.','גול לקבוצה היריבה.']],
  sub:[['A substitution for our team.','חילוף בקבוצה שלנו.']],
  oppsub:[['A substitution for the other team.','חילוף בקבוצה היריבה.']],
  half:[['That is the end of the first half. Fifteen minutes break.','זה סוף המחצית הראשונה. הפסקה של רבע שעה.']],
  full:[['That is full time. Thank you for coming, and get home safely.','המשחק הסתיים. תודה שבאתם, ודרך צלחה הביתה.']],
  varchk:[['The referee is checking the video. Please wait.','השופט בודק את הווידאו. נא להמתין.']],
  injury:[['The medical team is coming onto the pitch.','הצוות הרפואי עולה למגרש.']]};
// Never repeat a line within one match: pick among the lines not said yet (by their English text); when a group is used up,
// start it again, but never with the line just said.
function pickNew(arr,kind){
  if(!arr||!arr.length)return undefined;if(!M)return pick(arr);
  const said=M.said||(M.said=new Set());let c=arr.filter(l=>!said.has(l[0]));
  if(!c.length){arr.forEach(l=>said.delete(l[0]));c=arr.filter(l=>l[0]!==M.lastLine);if(!c.length)c=arr}
  const l=pick(c);said.add(l[0]);M.lastLine=l[0];return l;
}
function announce(kind,id){const L=ANN[kind];if(!L||!M||(id!==undefined&&id!==M.talkId))return;const l=pickNew(L,kind);showTalk(l[0],l[1],'a');mSay(l[0],'a')}
function showTalk(en,he,who,cls){
  M.comm={en,he,who};M.lastTalk=performance.now();const el=$('#mcommtxt');
  if(el){el.innerHTML=talkHtml(M.comm,cls);el.classList.remove('fresh');void el.offsetWidth;el.classList.add('fresh')}
  const mic=document.querySelector('.mcomm .mic');if(mic)mic.textContent=spec(who).ico;
}
function talkHtml(c,cls){const s=spec(c.who),role=c.who==='a'?'':c.who==='p'?'הפרשן ':'הקריין ';
  return `<span class="who ${c.who==='p'?'p':c.who==='a'?'a':''}">${role}${s.n}</span><span class="en ${cls||''}">${esc(c.en)}</span><span class="he">${esc(c.he)}</span>`}
// The pundit answers a moment after the commentator; a newer line from the commentator cancels him
function pundit(kind,id){
  const P=PUND[kind];if(!P||!M)return;const L=pickNew(P.f(),kind);if(!L)return;
  if(id!==undefined&&id!==M.talkId)return;
  showTalk(L[0],L[1],'p');mSay(L[0],'p');
}
function comm(kind,name){
  const lines=COMM[kind];if(!lines||!M)return;const L=pickNew(lines,kind);
  // A Hebrew name inside a spoken English line sounds wrong: say "the player" there, keep the name in the Hebrew line
  const enName=/^[A-Za-z][A-Za-z0-9 .'-]*$/.test(name||'')?name:(kind==='goal'?'our striker':kind==='keepsave'?'our keeper':'the player');
  const en0=L[0].replace('{n}',enName),en=en0.replace(/(^|[.!?]\s+)([a-z])/g,(m,a,b)=>a+b.toUpperCase()),he=L[1].replace('{n}',name||'');
  const id=M.talkId=(M.talkId||0)+1;
  showTalk(en,he,'c');mSay(en,'c');
  const after=en.length*62+900,P=PUND[kind];
  if(ANN[kind]&&Math.random()<(kind==='kickoff'||kind==='full'||kind==='half'?.6:.35))setTimeout(()=>announce(kind,id),after);
  else if(P&&Math.random()<P.p)setTimeout(()=>pundit(kind,id),after);
}
function crewLabel(){const k=crew();return `🎙️ ${k.c.n} ו${k.p.n}${crewSel()<0?' · מתחלפים':''}`}
function commStrip(){const c=M&&M.comm;
  return `<div class="mcomm"><span class="mic" aria-hidden="true">${c?spec(c.who).ico:'🎙️'}</span><div class="txt" id="mcommtxt" aria-live="polite">${c?talkHtml(c):''}</div>
    <div class="vbtns"><button class="vbtn" data-act="mfx_voice" aria-pressed="${MFX.voice}">${MFX.voice?'🔊 קריינות':'🔇 בלי קול'}</button><button class="vbtn crewbtn" data-act="mfx_crew" title="להחליף את צוות השידור">${crewLabel()}</button></div></div>`}

/* ---------- sounds, made on the fly (no files) ---------- */
let AC=null;
function ac(){if(!MFX.voice||(typeof noSound==='function'&&noSound()))return null;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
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
  const weather=pick(['rain','snow','fog','wind',null]);
  const kinds=shuffle(['pen','var','dog','wave','golden','lights','beachball','sprinkler',...(weather?[weather,weather]:[])]).filter((k,i,a)=>a.indexOf(k)===i);
  const r=Math.random(),n=r<.3?3:r<.75?2:r<.95?1:0;
  M.specials=[];
  // an injury in about 6 of 10 matches, to either team
  if(Math.random()<.6)M.specials.push({k:'injury',side:Math.random()<.45?0:1,min:15+Math.round(Math.random()*60),done:false});
  kinds.slice(0,n).forEach((k,i)=>{
    const min=12+Math.round((i+Math.random())*(70/n));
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
  // half time: the teams change sides (waits until no chance or shot is in the air)
  if(M.fx.half&&!M.flip&&!M.chance&&!M.shooting&&!(M.cel&&performance.now()-M.cel.t<M.cel.dur)){
    M.flip=true;specialBanner('🔄 מחצית שנייה: מחליפים צדדים!');pause(2200)}
  const now=performance.now();
  if(M.fx.wind&&M.minute>M.fx.wind.until)M.fx.wind=null;
  // between events the commentator talks about the play, or asks the pundit
  if(M.running&&!M.over&&M.minute-(M.chatMin||0)>=13&&now-(M.lastTalk||0)>5000){M.chatMin=M.minute;comm(Math.random()<.5?'play':'ask')}
  (M.specials||[]).forEach(s=>{
    if(s.done||M.minute<s.min||!M.running||M.cel&&now-M.cel.t<M.cel.dur)return;s.done=true;s.t=now;
    if(s.k==='injury')return injure(s.side);
    if(s.k==='rain'){M.fx.rain={from:performance.now(),until:M.minute+18};comm('rain');specialBanner('🌧️ גשם!')}
    if(s.k==='snow'){M.fx.snow={until:M.minute+20};comm('snow');specialBanner('❄️ שלג!')}
    if(s.k==='fog'){M.fx.fog={t:now,until:M.minute+16};comm('fog');specialBanner('🌫️ ערפל!')}
    if(s.k==='wind'){M.fx.wind={t:now,until:M.minute+20};comm('wind');specialBanner('💨 רוח חזקה: קשה יותר לכבוש')}
    if(s.k==='beachball'){M.fx.bb={t:now,y:.2+Math.random()*.6};comm('beachball');specialBanner('🏐 כדור ים!');sfx('cheer')}
    if(s.k==='lights'){M.fx.lights={t:now};pause(3200,()=>comm('lightson'));comm('lights');specialBanner('💡 הזרקורים כבו!');sfx('groan')}
    if(s.k==='sprinkler'){M.fx.spr={t:now};pause(4200);comm('sprinkler');specialBanner('💦 הממטרות נדלקו!');sfx('cheer')}
    if(s.k==='dog'){M.fx.dog={t:performance.now(),y:.15+Math.random()*.7};comm('dog');specialBanner('🐕 כלב על המגרש!');sfx('cheer')}
    if(s.k==='wave'){M.fx.wave={t:performance.now()};comm('wave');specialBanner('🙌 גל בקהל!');sfx('cheer')}
    if(s.k==='golden'){M.golden=true;comm('golden');specialBanner('✨ כדור הזהב!');sfx('beep')}
  });
}
// Stop the clock for a moment; play goes on afterwards unless something else took over
function pause(ms,then){M.running=false;setTimeout(()=>{if(!M||M.over)return;if(then)then();if(!M.chance&&!M.shooting)M.running=true},ms)}
/* ---------- injuries: a player goes down, the physio comes, he plays on weaker ---------- */
const POS_KEY=['GK','DEF','DEF','MID','ATT'],INJ_HE={GK:'שוער',DEF:'הגנה',MID:'קישור',ATT:'התקפה'};
function injure(side){
  const arr=side?M.theirs:M.mine,i=Math.random()<.1?0:1+rnd(4),pl=arr[i],key=POS_KEY[i];
  const coach=side===0&&((cur().items||{}).fitcoach),loss0=coach?5:9,loss=side===0&&typeof medLoss==='function'?medLoss(loss0):loss0;
  // ratings of this match only: our own copy, the opponent's copy (never the shared table)
  if(M.pen){M.pen[side][i]={key,loss};pl.sta=Math.max(10,(pl.sta||100)-25);updateLive()}else{const R=side?M.opp.r:M.me;R[key]=Math.max(1,R[key]-loss)}
  const now=performance.now();pl.hurt={t:now};M.fx.hurt={side,pl,t:now};
  M.running=false;M.tgt={x:pl.x,y:pl.y};
  comm('injury',pl.name);sfx('whistle');
  specialBanner('🤕 פציעה!');
  setLog(`${Math.floor(M.minute)}' ${pl.name} (${side?M.opp.name:'הקבוצה שלכם'}) נפצע: ‎-${loss} ${INJ_HE[key]} ${side===0&&typeof canSub==='function'&&canSub(i)?'. אפשר להכניס מחליף':' עד סוף המשחק'}${coach?' (מאמן הכושר הקטין את הנזק)':''}`);
  setTimeout(()=>{if(!M||M.over||!pl.hurt)return;pl.hurt.limp=true;comm('back')},3000);
  setTimeout(()=>{if(!M||M.over)return;M.fx.hurt=null;if(!M.chance&&!M.shooting){M.tgt={x:.5,y:.5};M.running=true}},4200);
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
  const F=M&&M.fx;if(!F)return;const {w,sh,P,u,t,bx,by,br,goalPt}=c;
  // camera flashes in the stand while the crowd cheers
  if(M.cel&&t-M.cel.t<2600&&!reduceMotion){
    if(Math.random()<.5)F.flash.push({x:Math.random()*w,y:sh*.2+Math.random()*sh*.75,t});
  }
  F.flash=F.flash.filter(f=>t-f.t<160);F.flash.forEach(f=>{g.fillStyle=`rgba(255,255,255,${1-(t-f.t)/160})`;g.beginPath();g.arc(f.x,f.y,u*.55,0,7);g.fill()});
  // the back of the net bulges and shakes after a goal
  if(F.net&&t-F.net.t<1600){const k=1-(t-F.net.t)/1600,amp=Math.sin((t-F.net.t)/55)*u*1.4*k,sd=F.net.side===0?1:0,dir=sd?1:-1;
    g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.4;
    for(let i=0;i<=8;i++){const a=i/8,b=Math.sin(Math.PI*a)*amp;g.beginPath();
      for(let j=0;j<=8;j++){const z=j/8,p=goalPt(sd,1,a,z),bulge=b*Math.sin(Math.PI*z);j?g.lineTo(p[0]+dir*bulge,p[1]):g.moveTo(p[0]+dir*bulge,p[1])}g.stroke()}}
  else if(F.net&&t-F.net.t>=1600)F.net=null;
  // ball trail while shooting
  if(M.shooting){F.trail.push({x:bx,y:by,t});}
  F.trail=F.trail.filter(p=>t-p.t<260);
  F.trail.forEach(p=>{const a=1-(t-p.t)/260;g.fillStyle=`rgba(255,240,200,${a*.4})`;g.beginPath();g.arc(p.x,p.y,br*1.05*a,0,7);g.fill()});
  // dog crossing the pitch
  const D=F.dog;if(D){const age=(t-D.t)/1000;if(age>6)F.dog=null;else{
    const q=P(-.05+age/6*1.1,D.y),x=q[0],y=q[1]-Math.abs(Math.sin(age*14))*u*.6*q[2];
    g.save();g.translate(x,y);g.scale(-1,1);g.font=`${Math.round(u*4*q[2])}px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif`;g.textAlign='center';g.textBaseline='bottom';g.fillText('🐕',0,0);g.restore()}}
  // physio runs on from the near touchline, kneels, then runs off
  const H=F.hurt;if(H){const a=t-H.t,pl=H.pl;let mx,my,sp=.02;
    if(a<1200){const k=a/1200;mx=pl.x+.035;my=1.06+(pl.y+.02-1.06)*k;sp=.02}else if(a<2900){mx=pl.x+.035;my=pl.y+.02;sp=0}else{const k=Math.min(1,(a-2900)/1300);mx=pl.x+.035;my=pl.y+.02+(1.06-pl.y-.02)*k}
    const q=P(mx,my),med={skin:'#d9a07a',hair:'#1f1a16',style:0,num:'+',side:0,gk:false,face:-1,spd:sp,phase:t/90};
    drawFigure(g,q[0],q[1],u*q[2],med,'#d62f2f',null,t,false,a>1200&&a<2900?'פיזיותרפיסט':'')}
  // beach ball bouncing across
  const BB=F.bb;if(BB){const age=(t-BB.t)/1000;if(age>5)F.bb=null;else{
    const q=P(1.05-age/5*1.1,BB.y+Math.sin(age*2)*.05),r=u*1.5*q[2],x=q[0],y=q[1]-r-Math.abs(Math.sin(age*5))*u*5*q[2];
    g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x,q[1],r,r*.35,0,0,7);g.fill();
    g.save();g.translate(x,y);g.rotate(-age*4);['#ff4d4d','#ffffff','#2f7dff','#ffd23f','#ffffff','#2fcf6a'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,0);g.arc(0,0,r,i*Math.PI/3,(i+1)*Math.PI/3);g.fill()});
    g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=1;g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.restore()}}
  // sprinklers spray water in turning arcs
  const S=F.spr;if(S){const a=t-S.t;if(a>4200)F.spr=null;else{
    [[.25,.3],[.75,.3],[.25,.75],[.75,.75],[.5,.52]].forEach(([sx,sy],j)=>{const q=P(sx,sy),s0=q[2],ang=t/400+j*1.7;
      g.fillStyle='#555';g.fillRect(q[0]-u*.3*s0,q[1]-u*.4*s0,u*.6*s0,u*.4*s0);
      for(let d=0;d<18;d++){const f=d/18,dir=ang+Math.sin(f*6+j)*.1,rad=u*9*s0*f,hgt=Math.sin(Math.PI*f)*u*4*s0;
        g.fillStyle=`rgba(190,225,255,${.75-f*.5})`;g.beginPath();g.arc(q[0]+Math.cos(dir)*rad,q[1]+Math.sin(dir)*rad*.35-hgt,u*.22*s0,0,7);g.fill()}})}}
  // golden ball glow
  if(M.golden){g.fillStyle=`rgba(255,215,64,${.25+.15*Math.sin(t/150)})`;g.beginPath();g.arc(bx,by,br*2.6,0,7);g.fill()}
}
// Over everything: rain, fireworks
function drawFxOver(g,c){
  const F=M&&M.fx;if(!F)return;const {w,h,t}=c;
  const R=F.rain;if(R){if(M.minute>R.until)F.rain=null;else{
    g.fillStyle='rgba(20,30,50,.18)';g.fillRect(0,0,w,h);
    if(!F.drops){F.drops=[];for(let i=0;i<140;i++)F.drops.push({x:Math.random(),y:Math.random(),s:.6+Math.random()*.6})}
    g.strokeStyle='rgba(200,220,255,.55)';g.lineWidth=1;g.beginPath();
    F.drops.forEach(d=>{const y=((d.y+(reduceMotion?0:t/900*d.s))%1)*h,x=d.x*w-(y/h)*20;g.moveTo(x,y);g.lineTo(x-3,y+11*d.s)});g.stroke()}}
  if(F.snow){if(M.minute>F.snow.until){F.snow=null;F.flakes=null}else{
    g.fillStyle='rgba(235,242,255,.12)';g.fillRect(0,0,w,h);
    if(!F.flakes){F.flakes=[];for(let i=0;i<120;i++)F.flakes.push({x:Math.random(),y:Math.random(),s:.4+Math.random()*.8,p:Math.random()*6})}
    g.fillStyle='rgba(255,255,255,.9)';F.flakes.forEach(d=>{const y=((d.y+(reduceMotion?0:t/5200*d.s))%1)*h,x=d.x*w+Math.sin(t/700+d.p)*8;g.beginPath();g.arc(x,y,1.2+d.s*1.6,0,7);g.fill()})}}
  if(F.fog){if(M.minute>F.fog.until)F.fog=null;else{const a=Math.min(1,(t-F.fog.t)/1500);
    for(let i=0;i<5;i++){const cx=((i*.27+t/26000)%1.4-.2)*w,cy=h*(.35+.13*(i%3)),gr=g.createRadialGradient(cx,cy,10,cx,cy,w*.45);
      gr.addColorStop(0,`rgba(225,230,235,${.42*a})`);gr.addColorStop(1,'rgba(225,230,235,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)}
    g.fillStyle=`rgba(210,216,222,${.22*a})`;g.fillRect(0,0,w,h)}}
  if(F.wind){g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1.3;
    for(let i=0;i<14;i++){const ph=(t/700+i*.37)%1,y=h*(.25+((i*.53)%1)*.7),x=w*(1.1-ph*1.3);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+w*.04,y-4,x+w*.09,y);g.stroke()}}
  if(F.lights){const a=t-F.lights.t;if(a>3400)F.lights=null;else{
    const flick=a<350||a>2800?(Math.sin(a/25)>0?.15:.78):.8;g.fillStyle=`rgba(3,6,12,${flick})`;g.fillRect(0,0,w,h);
    if(a>350&&a<2800&&!reduceMotion){g.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<4;i++)if(Math.random()<.4){g.beginPath();g.arc(Math.random()*w,h*.05+Math.random()*h*.15,2,0,7);g.fill()}}}}
  F.parts=F.parts.filter(p=>t-p.t0<p.life);
  F.parts.forEach(p=>{const a=(t-p.t0)/1000;if(a<0)return;const x=(p.x+p.vx*a)*w,y=(p.y+p.vy*a+.12*a*a)*h,al=1-(t-p.t0)/p.life;
    g.globalAlpha=Math.max(0,al);g.fillStyle=p.c;g.shadowColor=p.c;g.shadowBlur=8;g.beginPath();g.arc(x,y,3.4,0,7);g.fill();g.shadowBlur=0;g.globalAlpha=1});
}

document.addEventListener('click',e=>{
  const cb=e.target.closest('[data-act="mfx_crew"]');
  if(cb&&M){// cycle: crew 1, 2 ... 5 (kept for the next matches), then back to "a different crew every match"
    const sel=crewSel();let next;
    if(sel<0){next=(M.crew+1)%CREWS.length;localStorage.setItem('el_crew',String(next))}
    else if(sel+1<CREWS.length){next=sel+1;localStorage.setItem('el_crew',String(next))}
    else{next=0;localStorage.removeItem('el_crew')}
    M.crew=next;cb.textContent=crewLabel();const k=crew();
    showTalk('Hello, everyone! Nice to be here.',`שלום לכולם! כאן ${k.c.n}, ואיתי ${k.p.n}.`,'c');mSay('Hello, everyone! Nice to be here.','c');return}
  const el=e.target.closest('[data-act="mfx_voice"]');if(!el)return;
  MFX.voice=!MFX.voice;localStorage.setItem('el_comm',MFX.voice?'1':'0');if(!MFX.voice&&canSpeak())speechSynthesis.cancel();
  el.setAttribute('aria-pressed',MFX.voice);el.textContent=MFX.voice?'🔊 קריינות':'🔇 בלי קול';
});

/* ---------- goal celebration ---------- */
// The nearest outfield player to the ball is the scorer: he runs to the corner flag and celebrates
function startCel(side){
  if(!M)return;const arr=side?M.theirs:M.mine;let s=1,bd=9;
  for(let i=1;i<5;i++){const d=Math.hypot(arr[i].x-M.ball.x,arr[i].y-M.ball.y);if(d<bd){bd=d;s=i}}
  M.cel={side,t:performance.now(),dur:3800,s,pose:side?pick(['slide','plane','jump','flip','dance']):(typeof myCelebration==='function'?myCelebration():pick(['jump','plane'])),cx:side?.04:.96,cy:Math.random()<.75?.92:.1};
}
/* ---------- the long South-American goal call ---------- */
function goalCall(kind,name){
  if(!M)return;const word='G'+'O'.repeat(11+rnd(4))+'L'.repeat(6+rnd(3))+'!';
  M.talkId=(M.talkId||0)+1;showTalk(word,'גוווווווווווול!','c','gooool');
  if(MFX.voice&&canSpeak())try{speechSynthesis.cancel()}catch(e){}
  const d=shoutGoal();
  setTimeout(()=>{if(M)comm(kind||'goal',name)},(d?d*1000:600)+250);
}
// A shouted "GOOOOL" made from scratch: two buzzing voices shaped by vowel filters for "o", gliding to "l"
function shoutGoal(){
  const a=ac();if(!a)return 0;const t=a.currentTime,D=3.6,out=a.createGain(),env=a.createGain();out.gain.value=1;out.connect(a.destination);env.connect(out);
  env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(.34,t+.12);env.gain.setValueAtTime(.34,t+D-.6);env.gain.linearRampToValueAtTime(.27,t+D-.35);env.gain.linearRampToValueAtTime(0,t+D);
  const src=a.createGain();
  const oscs=[0,9].map(c=>{const o=a.createOscillator();o.type='sawtooth';o.detune.value=c;
    o.frequency.setValueAtTime(180,t);o.frequency.exponentialRampToValueAtTime(320,t+.35);o.frequency.setValueAtTime(320,t+D-.75);
    o.frequency.exponentialRampToValueAtTime(370,t+D-.45);o.frequency.exponentialRampToValueAtTime(230,t+D);o.connect(src);return o});
  const vib=a.createOscillator(),vg=a.createGain();vib.frequency.value=5.5;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(10,t+1.1);vib.connect(vg);oscs.forEach(o=>vg.connect(o.frequency));
  [[520,360,1,8],[880,1200,.55,9],[2550,2650,.22,11]].forEach(([f,fl,gn,q])=>{const bp=a.createBiquadFilter(),g=a.createGain();bp.type='bandpass';bp.Q.value=q;
    bp.frequency.setValueAtTime(f,t);bp.frequency.setValueAtTime(f,t+D-.55);bp.frequency.linearRampToValueAtTime(fl,t+D-.35);g.gain.value=gn*3;src.connect(bp);bp.connect(g);g.connect(env)});
  const ns=noise(a,.09),nf=a.createBiquadFilter(),ng=a.createGain();nf.type='lowpass';nf.frequency.value=1400;
  ng.gain.setValueAtTime(.3,t);ng.gain.exponentialRampToValueAtTime(.001,t+.09);ns.connect(nf);nf.connect(ng);ng.connect(out);ns.start(t);
  oscs.forEach(o=>{o.start(t);o.stop(t+D+.05)});vib.start(t);vib.stop(t+D+.05);
  return D;
}

/* ---------- more lines, so the commentators repeat themselves less ---------- */
[['attack',[['Watch out! They are running at our goal!','זהירות! הם רצים לשער שלנו!'],['Here comes the danger!','הנה מגיעה הסכנה!']]],
 ['goal',[['GOAL! Brilliant! {n} makes no mistake!','גול! מבריק! {n} לא טועה!'],['GOAL! Into the top corner! What a player, {n}!','גול! לחיבורים! איזה שחקן {n}!']]],
 ['against',[['They score. We must answer quickly.','הם כובשים. צריך להגיב מהר.'],['A goal for the other team. Heads up!','גול לקבוצה השנייה. להרים את הראש!']]],
 ['save',[['Off the target! Lucky for us.','לא למסגרת! מזל שלנו.'],['Wide of the goal! Phew!','החוצה! פיו!']]],
 ['chance',[['The ball is with our striker. Now!','הכדור אצל החלוץ שלנו. עכשיו!'],['A great pass! One against the keeper!','מסירה נהדרת! אחד על אחד מול השוער!']]],
 ['miss',[['The keeper guessed right this time.','השוער ניחש נכון הפעם.']]],
 ['kickoff',[['Here we go! Good luck to both teams!','מתחילים! בהצלחה לשתי הקבוצות!']]]
].forEach(([k,lines])=>{if(COMM[k])COMM[k].push(...lines)});
Object.assign(COMM,{
  keepask:[['A shot is coming! You are the goalkeeper!','בעיטה בדרך! אתם השוער!'],['They shoot! Where will our keeper dive?','הם בועטים! לאן השוער שלנו יקפוץ?']],
  keepsave:[['What a save by {n}!','איזו הצלה של {n}!'],['{n} flies and stops it! Amazing!','{n} עף ועוצר! מדהים!'],['Saved! The keeper read it perfectly!','הצלה! השוער קרא את זה מושלם!']]});
Object.assign(PUND,{keepsave:{p:.7,f:()=>[['Great reaction. That is a top goalkeeper.','תגובה נהדרת. זה שוער ברמה גבוהה.'],['He went the right way. Clever!','הוא קפץ לצד הנכון. חכם!']]}});
