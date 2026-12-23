"use strict";
/* leaguealert.js v1: a small notice when someone from one of MY leagues comes online ("🟢 דני התחבר").
   Listens to every league the signed-in player belongs to (not only while the league screen is open).
   The first snapshot of a league is only a baseline, so nothing pops up on login. */
(function(){
  const GAP=10*60*1000;                       // the same person never triggers a notice more than once in 10 minutes
  let unsub=[],sig='',prev={},told={},ready={};
  const online=m=>!!m&&m.act!=='off'&&m.lastSeen>0&&Date.now()-m.lastSeen<ONLINE_MS;
  function stop(){unsub.forEach(f=>{try{f()}catch(e){}});unsub=[];prev={};ready={}}
  function busy(){return (typeof M!=='undefined'&&M&&(M.lv||M.chance))}
  function onMembers(code,members){
    const me=Backend.uid,first=!ready[code];ready[code]=1;const now=Date.now();
    members.forEach(m=>{
      if(!m||!m.uid||m.uid===me)return;
      const k=code+':'+m.uid,was=prev[k];prev[k]=m;
      if(first||!was)return;
      if(online(m)&&!online(was)&&!(told[m.uid]&&now-told[m.uid]<GAP)&&!busy()&&document.visibilityState==='visible'){
        told[m.uid]=now;toast('🟢 '+(m.name||'חבר')+' מהליגה התחבר עכשיו');
        try{if(typeof haptic==='function')haptic('tap')}catch(e){}}})}
  function sync(){
    const p=typeof cur==='function'&&cur();
    const codes=p&&Backend.uid&&Array.isArray(p.leagues)?p.leagues.filter(c=>c&&c!=='LOCAL'):[];
    const s=(p?Backend.uid:'')+'|'+codes.join(',');
    if(s===sig)return;sig=s;stop();
    codes.forEach(c=>{try{unsub.push(Backend.watchLeague(c,ms=>onMembers(c,ms),()=>{}))}catch(e){}})}
  setInterval(sync,5000);
  window.leagueAlertSync=sync;
})();
