"use strict";
/* ============ NOTIFICATIONS (Android app 1.2+): scheduled on the phone, shown even when the app is closed ============
   Uses AndroidApp.notify(id,title,text,atMillis) / AndroidApp.cancel(id) from the app's bridge. On the website, or in
   an older app without the bridge, this file does nothing. Only timed things can be scheduled ahead: a gift that arrives
   while the app is closed would need a push server, so gifts and transfer offers show when the app is opened. */
const NT={sig:{}};
const canNotify=()=>!!(window.AndroidApp&&typeof AndroidApp.notify==='function');
function ntAt(h,addDays){const d=new Date();d.setDate(d.getDate()+(addDays||0));d.setHours(h,0,0,0);return d.getTime()}
function ntSet(id,at,title,text){
  const sig=at?at+'|'+title+'|'+text:'';if(NT.sig[id]===sig)return;NT.sig[id]=sig;
  try{if(at)AndroidApp.notify(id,title,text,at);else AndroidApp.cancel(id)}catch(e){}
}
function ntPlan(){
  const p=typeof cur==='function'&&cur();if(!canNotify()||!p)return;
  const b=p.stad&&p.stad.build;   // 1: stadium building finished
  ntSet(1,b&&b.t1>Date.now()?b.t1:0,'🏗️ הבנייה הסתיימה!',b&&typeof SPARTS!=='undefined'&&SPARTS[b.k]?`${SPARTS[b.k].n}, רמה ${b.lv}, מוכן באצטדיון של ${p.team||'הקבוצה'}. בואו לראות!`:'הבנייה באצטדיון הסתיימה.');
  const doneToday=p.daily&&p.daily.d===dayStr(),late=new Date().getHours()>=17;   // 2: the daily challenge, at 17:00
  ntSet(2,doneToday||late?ntAt(17,1):ntAt(17,0),'🌟 האתגר היומי מחכה','5 שאלות, אותן שאלות לכל החברים. מי יהיה הכי מהיר היום?');
  const c=p.club||{},acad=typeof facLv==='function'?facLv(p,'academy'):0,yt=(c.youthT||0)+7*864e5;   // 3: a youth player is ready
  ntSet(3,acad&&yt>Date.now()?yt:0,'⚽ שחקן צעיר מחכה באקדמיה','כישרון חדש מוכן להצטרף לספסל. בואו לפגוש אותו!');
  const e=typeof evNow==='function'&&evNow(),s=e&&p.ev&&p.ev[e.id];   // 4: the event ends tomorrow
  const last=e&&new Date(e.to+'T17:00:00').getTime()-864e5;
  ntSet(4,e&&!(s&&s.done)&&last>Date.now()?last:0,e?`${e.ico} מחר נגמר ${e.cup}!`:'',e?'נשאר יום אחד לזכות בגביע ובכדור המיוחד.':'');
}
// 1.4+: hand the sign-in to the app so it can check for gifts and offers every ~15 minutes while it is closed
let ntPush='';
function ntPushSync(){
  if(!(window.AndroidApp&&typeof AndroidApp.setPush==='function'))return;
  const c=typeof cur==='function'&&cur()&&Backend.pushCreds?Backend.pushCreds():null,sig=c?c.uid+'|'+c.rt:'-';
  if(sig===ntPush)return;ntPush=sig;
  try{if(c)AndroidApp.setPush(c.key,c.project,c.uid,c.rt);else AndroidApp.setPush('','','','')}catch(e){}
}
if(window.IN_APP||canNotify()){
  setInterval(ntPushSync,15000);setTimeout(ntPushSync,5000);
  setInterval(ntPlan,20000);setTimeout(ntPlan,4000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')ntPlan()});
}
