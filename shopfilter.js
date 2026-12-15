"use strict";
/* ============ SHOP FILTER BY POINTS ============
   A row of chips above the shop items: all / can buy now / almost (up to 50% more points needed) / need more points / owned.
   Works on the rendered cards (.shop-grid > *): the price comes from the price badge or the buy button, "owned" from the green badge.
   Cards that show how many points are missing get a small "חסרות N" label. Loaded after shoptabs.js. */
(function(){
  const F=[['all','הכול'],['can','💰 אפשר לקנות עכשיו'],['near','🎯 כמעט (עד 50% יותר)'],['far','🔒 צריך עוד נקודות'],['own','✅ נרכש']];
  const num=el=>{if(!el)return null;const m=String(el.textContent).replace(/[,\s]/g,'').match(/\d+/);return m?+m[0]:null};
  const rs=window.renderShop;if(typeof rs!=='function')return;
  window.renderShop=function(){
    const h=rs.apply(this,arguments);if(!/class="seg shoptabs"/.test(h))return h;
    if(!F.some(f=>f[0]===UI.shopFilter))UI.shopFilter='all';
    const bar=`<div class="seg shopfilter" role="group" aria-label="סינון לפי מצב הנקודות">${F.map(f=>`<button class="chip" aria-pressed="${UI.shopFilter===f[0]}" data-act="shopFilter" data-f="${f[0]}">${f[1]} <span class="cnt" data-cnt="${f[0]}"></span></button>`).join('')}</div><p class="muted shopnone" hidden>אין כאן פריטים שמתאימים לסינון.</p>`;
    return h.replace(/(<div class="seg shoptabs"[\s\S]*?<\/div>)/,'$1'+bar)};
  function classify(card,coins){
    if(card.querySelector('[data-act^="wear"],[data-act="equip"],[data-act="useKit"]')&&!card.querySelector('.price .num'))return {st:'own',cost:null};
    const ownB=card.querySelector('.badge.on');const btn=[...card.querySelectorAll('button[data-act]')].find(b=>!/^(wear|equip|sel|set|mas(Swap)?$)/.test(b.dataset.act));
    const cost=num(card.querySelector('.price .num'))??(btn?num(btn.querySelector('.num')):null);
    if(ownB&&!btn)return {st:'own',cost};
    if(cost==null)return {st:'other',cost:null};
    if(cost<=coins)return {st:'can',cost};
    return {st:cost<=coins*1.5?'near':'far',cost};
  }
  function apply(){
    const root=document.getElementById('app'),bar=root&&root.querySelector('.shopfilter');if(!bar)return;
    const p=cur();if(!p)return;const coins=p.coins||0,cards=[...root.querySelectorAll('.shop-grid > *')],cnt={all:cards.length,can:0,near:0,far:0,own:0};
    cards.forEach(c=>{const k=classify(c,coins);c.dataset.shopSt=k.st;
      if(k.st in cnt)cnt[k.st]++;
      let need=c.querySelector('.shopneed');
      if(k.cost!=null&&k.cost>coins&&k.st!=='own'){if(!need){need=document.createElement('div');need.className='shopneed muted';need.style.fontSize='12px';const pr=c.querySelector('.price');(pr?pr.parentNode:c).appendChild(need)}const t='חסרות '+(k.cost-coins)+' נקודות';if(need.textContent!==t)need.textContent=t}
      else if(need)need.remove();
      const f=UI.shopFilter||'all';c.hidden=!(f==='all'||k.st===f)});
    // a section with nothing left under the filter disappears with its heading
    let any=false;root.querySelectorAll('.shop-grid').forEach(g=>{const vis=[...g.children].some(c=>!c.hidden);g.hidden=!vis;any=any||vis;
      const h=g.previousElementSibling;if(h&&h.classList.contains('shop-group'))h.hidden=!vis});
    root.querySelectorAll('.shop-group').forEach(h=>{const g=h.nextElementSibling;if(g&&g.classList.contains('shop-grid'))h.hidden=g.hidden});
    const none=root.querySelector('.shopnone');if(none)none.hidden=any;
    bar.querySelectorAll('[data-cnt]').forEach(s=>{const t=String(cnt[s.dataset.cnt]);if(s.textContent!==t)s.textContent=t})}
  document.addEventListener('click',e=>{const el=e.target.closest('[data-act="shopFilter"]');if(!el)return;UI.shopFilter=el.dataset.f;render()});
  const host=document.getElementById('app');
  if(host){const mo=new MutationObserver(()=>{if(host.querySelector('.shopfilter')){apply();mo.takeRecords()}});mo.observe(host,{childList:true,subtree:true})}
})();
