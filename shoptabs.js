"use strict";
/* ============ SHOP TABS: the shop is one long page built by many modules; this sorts its sections into tabs ============
   Wraps renderShop: splits its HTML at every "shop-group" heading and files each section under a tab by its title.
   A section with an unknown title goes to the first tab, so nothing can disappear. Loaded after mascot.js. */
(function(){
  const TABS=[
    {k:'team',ico:'⚽',n:'שחקנים וקבוצה',m:['יכולות','לכל הקבוצה','שוק השחקנים','הספסל','הצעות','בוסטרים']},
    {k:'look',ico:'👕',n:'מראה',m:['מדים','תלבושת','חגיגות','כדורים']},
    {k:'stad',ico:'🏟️',n:'אצטדיון ואווירה',m:['אצטדיון','שיר גול','שירת','קמע']},
    {k:'staff',ico:'🧑‍🏫',n:'צוות',m:['עוזרי','צוות']}];
  const tabOf=title=>{for(const t of TABS)if(t.m.some(w=>title.includes(w)))return t.k;return TABS[0].k};
  const rs=window.renderShop;if(typeof rs!=='function')return;
  window.renderShop=function(){
    const html=rs.apply(this,arguments),p=cur();
    try{
      const parts=html.split(/(?=<h3 class="shop-group">)/);
      const head=parts[0].startsWith('<h3 class="shop-group">')?'':parts.shift();
      const by={};TABS.forEach(t=>by[t.k]=[]);
      parts.forEach(s=>{const m=/^<h3 class="shop-group">([^<]*)/.exec(s);by[tabOf(m?m[1]:'')].push(s)});
      if(!TABS.some(t=>t.k===UI.shopTab))UI.shopTab=TABS[0].k;
      const bar=`<div class="seg shoptabs" role="tablist">${TABS.map(t=>`<button class="chip" role="tab" aria-pressed="${UI.shopTab===t.k}" data-act="shopTab" data-k="${t.k}">${t.ico} ${t.n}</button>`).join('')}</div>`;
      return head+bar+by[UI.shopTab].join('');
    }catch(e){return html}
  };
  document.addEventListener('click',e=>{const el=e.target.closest('[data-act="shopTab"]');if(!el)return;
    if(!TABS.some(t=>t.k===el.dataset.k))return;UI.shopTab=el.dataset.k;render()});
})();
