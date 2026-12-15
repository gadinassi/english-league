"use strict";
/* ============ MATCH NARRATION LANE: one voice at a time, nothing cut off, nothing out of date ============
   Every line shown/spoken by the commentary (comm, announcer, pundit) goes through one "lane" kept on the match (M.lane).
   - Big moments (goal, kick-off, half time, full time, penalty, VAR result) play at once, but never over the long goal shout.
   - Ordinary lines (chances, saves, subs, injuries ...) wait for the line being spoken, then play. Only the newest waiting line is kept,
     and a line that waited too long is dropped, because the game has moved on.
   - Scenery lines (rain, dog, wave, tired player, ...) and the announcer / pundit extras are dropped when the lane is busy or when a
     chance or shot is waiting for the player. */
const CQ={HIGH:new Set(['goal','against','goldgoal','kickoff','half','full','win','over','pen','varyes','varno']),
  AMBIENT:new Set(['rain','snow','fog','wind','beachball','dog','wave','lights','lightson','sprinkler','golden','tired','back','oppsub']),
  MAXWAIT:3800,
  est:en=>String(en||'').length*58+700};
function cqLane(){if(!M)return null;return M.lane||(M.lane={until:0,prot:0,pend:null,timer:null})}
function cqBusy(L){return performance.now()<L.until}
function cqAction(){return !!(M&&(M.chance||M.shooting))}
(function(){
  const c0=window.comm,a0=window.announce,p0=window.pundit,s0=window.showTalk;
  if(typeof c0!=='function'||typeof s0!=='function')return;
  // every shown line occupies the lane for about as long as it takes to say
  window.showTalk=function(en,he,who,cls){
    const r=s0.apply(this,arguments),L=cqLane();
    if(L){const now=performance.now();
      if(cls==='gooool'){L.until=now+3200;L.prot=now+1800}else L.until=now+CQ.est(en)}
    return r};
  function schedule(L,m){
    clearTimeout(L.timer);
    const at=Math.max(L.until,L.prot,performance.now()),wait=Math.max(60,at-performance.now()+40);
    L.timer=setTimeout(()=>{
      if(M!==m||m.over)return;const p=L.pend;if(!p)return;
      if(performance.now()<Math.max(L.until,L.prot)){schedule(L,m);return}
      L.pend=null;
      if(performance.now()-p.at>CQ.MAXWAIT)return;      // out of date: the game has moved on
      c0(p.kind,p.name)},wait)}
  window.comm=function(kind,name){
    if(!M)return;const L=cqLane(),now=performance.now(),high=CQ.HIGH.has(kind);
    if(CQ.AMBIENT.has(kind)){if(cqBusy(L)||L.pend||cqAction())return;return c0(kind,name)}
    if(high){
      if(now<L.prot){L.pend={kind,name,at:now};schedule(L,M);return}   // let the goal shout finish
      clearTimeout(L.timer);L.pend=null;return c0(kind,name)}
    if(!cqBusy(L)&&!L.pend)return c0(kind,name);
    if(L.pend&&CQ.HIGH.has(L.pend.kind))return;                           // a big line is already waiting: this one is stale
    L.pend={kind,name,at:now};schedule(L,M)};
  // announcer and pundit extras only fill silence
  window.announce=function(kind,id){if(!M)return;const L=cqLane();if(cqBusy(L)||L.pend||cqAction())return;return a0.apply(this,arguments)};
  window.pundit=function(kind,id){if(!M)return;const L=cqLane();if(cqBusy(L)||L.pend||cqAction())return;return p0.apply(this,arguments)};
})();
