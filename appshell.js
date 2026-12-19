/* appshell.js v1: small app-level polish.
   - "?go=learn|team|league|shop" (home-screen shortcuts) opens that tab after login.
   - a thin offline banner when the connection drops ("playing in local mode"), gone when it returns.
   - keeps the screen awake during a match (Wake Lock, where supported). */
(function(){
  try{const g=new URLSearchParams(location.search).get('go');
    if(g&&['learn','team','league','shop','rank'].includes(g)){let n=0;const t=setInterval(()=>{if(++n>40)return clearInterval(t);if(typeof cur==='function'&&cur()){clearInterval(t);UI.tab=g;render()}},250)}}catch(e){}
  function bar(){
    let b=document.getElementById('offBar');
    if(navigator.onLine){if(b)b.remove();return}
    if(!b){b=document.createElement('div');b.id='offBar';b.setAttribute('role','status');b.textContent='📡 אין חיבור לאינטרנט. אפשר להמשיך לשחק, והנתונים יישמרו במכשיר.';document.body.appendChild(b)}
  }
  addEventListener('online',bar);addEventListener('offline',bar);bar();
  let wl=null;
  async function keep(){
    try{
      const on=document.body.classList.contains('in-match');
      if(on&&!wl&&navigator.wakeLock&&document.visibilityState==='visible'){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}
      else if(!on&&wl){wl.release();wl=null}
    }catch(e){wl=null}
  }
  setInterval(keep,2000);document.addEventListener('visibilitychange',keep);
})();
