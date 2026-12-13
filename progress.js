"use strict";
/* ============ PROGRESS: how much of all the exercises the student has already answered correctly ============
   Counted live from the question banks, so the number (and the total) updates by itself whenever questions are added.
   An item counts as done when its key is in p.doneQ (see markDone in app.js); a mistake removes it until answered right. */
function exProgress(p){
  const b=bandOf(p.grade),done=new Set(Array.isArray(p.doneQ)?p.doneQ:[]);
  const rows=[
    ['מילים',VOCAB[b].map(w=>'v:'+w.en)],
    ['דקדוק',GRAMMAR[b].map((g,i)=>'g:'+b+':'+i)],
    ['הבנת הנקרא',READING[b].flatMap((r,i)=>r.q.map((q,j)=>'r:'+b+':'+i+':'+j))],
    ['בניית משפטים',SENTENCES[b].map((s,i)=>'s:'+b+':'+i)],
    ['הפכים',OPPOSITES[b].map((o,i)=>'o:'+b+':'+i)],
    ['מה לא שייך?',CATEGORIES[b].map((c,i)=>'c:'+b+':'+i)]
  ].map(([name,keys])=>({name,total:keys.length,done:keys.filter(k=>done.has(k)).length}));
  const total=rows.reduce((n,r)=>n+r.total,0),dn=rows.reduce((n,r)=>n+r.done,0);
  return {total,done:dn,pct:total?Math.min(100,Math.floor(dn/total*100)):0,rows};
}
window.exProgress=exProgress;
function progressBox(p){
  const x=exProgress(p);
  return `<div class="box progbox"><h3>📈 התקדמות בתרגילים</h3>
    <div class="progtop"><b class="num progpct">${x.pct}%</b><span class="muted">${fmt(x.done)} מתוך ${fmt(x.total)} תרגילים נענו נכון</span></div>
    <div class="bar" role="progressbar" aria-valuenow="${x.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${x.pct}%"></i></div>
    <div class="progrows">${x.rows.map(r=>`<div class="progrow"><span>${r.name}</span><div class="bar"><i style="width:${r.total?Math.round(r.done/r.total*100):0}%"></i></div><span class="num muted">${r.done}/${r.total}</span></div>`).join('')}</div>
    <p class="muted" style="font-size:13px;margin:8px 0 0">${x.pct>=100?'סיימתם את כל התרגילים של הרמה! עכשיו הם יתחילו לחזור.':'תרגיל שנענה נכון לא חוזר, ותרגיל שטעיתם בו יחזור עד שתענו נכון. כשמוסיפים שאלות חדשות המספרים מתעדכנים לבד.'}</p></div>`;
}
window.progressBox=progressBox;
(function(){
  const rl=window.renderLearnHome;if(typeof rl!=='function')return;
  window.renderLearnHome=function(){
    const h=rl.apply(this,arguments);const p=cur();if(!p)return h;
    try{const box=progressBox(p),mark='<div class="box"><h3>יעד יומי</h3>';
      return h.includes(mark)?h.replace(mark,box+mark):h.replace('<aside class="side">','<aside class="side">'+box)}catch(e){return h}
  };
})();
