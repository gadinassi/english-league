/* home.js v1: tidier learning home. One big "continue" button first, then a single "today" block
   (word of the day, tasks as a collapsible row, three quick games in one row) before the lesson list. */
(function(){
  window.HOME_MERGE=1;
  const rl=window.renderLearnHome;if(typeof rl!=='function')return;
  window.renderLearnHome=function(){
    const h=rl.apply(this,arguments),p=cur();if(!p)return h;
    try{
      const mark='<div class="section-title"><h2>מה לומדים היום?';if(!h.includes(mark))return h;
      const st=typeof srsStats==='function'?srsStats(p):{due:0};
      const today=p.lastDay===dayStr()?p.todayCount:0,pct=Math.min(100,Math.round(today/DAILY_GOAL*100));
      const cta=`<button class="bigcta" data-act="start" data-mode="${st.due?'review':'mixed'}"><span class="ic">▶</span><span><b>${st.due?'חזרה על טעויות':'המשך ללמוד'}</b><small>${st.due?st.due+' פריטים מחכים':'סבב מעורב מותאם אליכם'} · יעד יומי ${pct}%</small></span></button>`;
      const games=`<div class="gamesrow"><button class="btn" data-act="x_story"><span>📖</span>סיפור</button><button class="btn" data-act="x_mem"><span>🃏</span>זיכרון</button><button class="btn" data-act="nm_start"><span>🎯</span>ללא טעויות${p.nmBest?` <small>(${p.nmBest})</small>`:''}</button></div>`;
      const fs=window.laFsHtml?`<div style="text-align:center;margin:-6px 0 12px">${window.laFsHtml()}</div>`:'';
      const block=(window.ttHtml?window.ttHtml(p):'')+cta+(window.wdHtml?window.wdHtml(p):'')+(window.dtHtml?window.dtHtml(p):'')+(window.evHtml?window.evHtml():'')+games+fs;
      return h.replace(mark,block+mark)
    }catch(e){console.warn('home',e);return h}};
})();
