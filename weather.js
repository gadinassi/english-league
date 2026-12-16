"use strict";
/* ============ WEATHER THAT CHANGES THE MATCH ============
   rain: shots slip (-4% both sides), snow: -6% both sides and tired legs (squad.js), fog: -5% for the team that attacks,
   wind: already -5% (app.js). Studs (campus item c_studs) cancel the rain/snow penalty for your team.
   A pill under the scoreboard tells what is going on; rain bounces off the pitch. Loaded after campus.js and matchctl.js. */
function wxNow(){const F=M&&M.fx;if(!F)return null;
  if(F.snow)return {k:'snow',ico:'❄️',t:'שלג: בעיטות פחות מדויקות ושחקנים מתעייפים מהר',pen:.06};
  if(F.rain)return {k:'rain',ico:'🌧️',t:'גשם: הכדור חלק, בעיטות פחות מדויקות',pen:.04};
  if(F.fog)return {k:'fog',ico:'🌫️',t:'ערפל: קשה לכוון לשער',pen:.05};
  if(F.wind)return {k:'wind',ico:'💨',t:'רוח: קשה יותר לכבוש',pen:0};
  return null}
const _wxShot=window.shotP;
window.shotP=function(side){let v=_wxShot.apply(this,arguments);const w=wxNow();
  if(w&&w.pen){const studs=side===0&&((cur()||{}).items||{}).c_studs&&(w.k==='rain'||w.k==='snow');if(!studs)v-=w.pen}
  return clamp(v,.03,.95)};
// the pill
setInterval(()=>{
  const box=document.querySelector('.canvas-box');if(!box||!M){document.querySelectorAll('.wxpill').forEach(e=>e.remove());return}
  let el=box.querySelector('.wxpill');const w=wxNow();
  if(!w){if(el)el.remove();return}
  const studs=((cur()||{}).items||{}).c_studs&&(w.k==='rain'||w.k==='snow');
  const txt=w.ico+' '+w.t+(studs?' · הפקקים שלכם עוזרים 👟':'');
  if(!el){el=document.createElement('div');el.className='wxpill';el.setAttribute('role','status');box.appendChild(el)}
  if(el.textContent!==txt)el.textContent=txt;
},400);
// puddle splashes while it rains
const _wxOver=window.drawFxOver;
window.drawFxOver=function(g,c){_wxOver.apply(this,arguments);
  const F=M&&M.fx;if(!F||!F.rain||reduceMotion)return;const {w,h,t}=c;
  g.strokeStyle='rgba(210,230,255,.5)';g.lineWidth=1;
  for(let i=0;i<14;i++){const ph=((t/700+i*.37)%1),x=((i*0.6180339)%1)*w,y=h*(.2+((i*0.41)%1)*.75);
    g.globalAlpha=1-ph;g.beginPath();g.ellipse(x,y,2+ph*7,1+ph*2.5,0,0,6.3);g.stroke()}
  g.globalAlpha=1};
