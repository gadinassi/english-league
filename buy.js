"use strict";
/* ============ BUY: a clear "are you sure" window before every purchase, with what you get ============
   Loaded last. Catches clicks on purchase buttons in the capture phase, shows the details, and on "buy"
   replays the click with data-ok="1" so the original handler (shop/squad/club/stadium/coach) does the work. */
const BUY_ACTS=['buyItem','buyBoost','buyBall','buyCel','buyPlayer','buyFac','stBuild','hireCoach','masBuy','masAdd','masSwap'];
const arrow=(a,b)=>`<span class="num">${a}</span> ← <b class="num">${b}</b>`;

function buyInfo(p,act,k){
  switch(act){
    case 'buyItem':{const it=Object.values(SHOP_ONCE).flatMap(s=>s.items).find(x=>x.k===k);if(!it)return null;
      return {ico:shopIcon(it.icon),name:it.name,cost:it.cost,what:it.desc,rows:[['לכמה זמן','לתמיד. קונים פעם אחת והוא נשאר בקבוצה']]}}
    case 'buyBoost':{const b=BOOSTS.find(x=>x.k===k);if(!b)return null;
      const have=k==='double'?(p.boosts||0):k==='lucky'?(p.lucky||0):p.tickets,max=k==='double'?MAX_BOOSTS:k==='lucky'?MAX_LUCKY:MAX_TICKETS;
      return {ico:shopIcon(b.icon),name:b.name,cost:b.cost,what:b.desc,rows:[['במלאי',arrow(have,have+1)+` <span class="muted">(מתוך ${max})</span>`],['לכמה זמן','חד־פעמי: נגמר כשמשתמשים בו']]}}
    case 'buyBall':{const b=BALLS[k];if(!b)return null;
      return {ico:`<span class="ballsw bigball" style="background:${b.sw}"></span>`,name:b.name,cost:b.cost,what:'כדור חדש למשחקים שלכם. רק מראה, בלי השפעה על התוצאה.',rows:[['מתי','נכנס למשחק מיד אחרי הקנייה. אפשר לחזור לכדור אחר בכל זמן']]}}
    case 'buyCel':{const c=CELS[k];if(!c)return null;
      return {ico:c.ico,name:'חגיגת גול: '+c.name,cost:c.cost,what:'מה החלוץ שלכם עושה אחרי שהוא כובש. רק מראה, בלי השפעה על התוצאה.',rows:[['מתי','נבחרת מיד, ותראו אותה בגול הבא']]}}
    case 'buyPlayer':{const t=TRANSFERS.find(x=>x.pos+x.tier===k);if(!t)return null;const st=benchStats(t.pos,t.tier),n=(p.bench||[]).length;
      return {ico:t.tier?'⭐':'🌱',name:`${POS_HE[t.pos]} ${TIER_HE[t.tier]}`,cost:t.cost,
        what:`שחקן ספסל חדש לעמדת ${POS_HE[t.pos]}. במשחק מכניסים אותו כמחליף רענן כשהכוח של שחקן יורד, ובעמוד המועדון אפשר להעלות אותו להרכב הקבוע.`,
        rows:[[SQ_STAT[t.pos],`<b class="num">${mainStat({pos:t.pos,st})}</b>`],['מהירות',`<b class="num">${st.spd}</b>`],['שחקנים על הספסל',arrow(n,n+1)+` <span class="muted">(מתוך ${MAX_BENCH})</span>`],['שם ומספר','נבחרים לבד. את השם אפשר לשנות אחרי הקנייה'],['מכירה','אפשר למכור אחר כך בחצי מחיר']]}}
    case 'buyFac':{const f=FAC[k];if(!f)return null;const lv=facLv(p,k);
      return {ico:f.ico,name:f.n,cost:FAC_COST[lv],what:lv?`שדרוג לרמה ${lv+1}.`:'בנייה של המתקן, רמה 1.',
        rows:[['רמה',arrow(lv,lv+1)+` <span class="muted">(מתוך ${FAC_MAX})</span>`],['עכשיו',lv?f.d(lv):'עדיין לא נבנה'],['אחרי הקנייה',`<b>${f.d(lv+1)}</b>`]]}}
    case 'stBuild':{const sp=SPARTS[k];if(!sp)return null;const lv=stLv(p,k);
      // the same numbers as the stadium page, for the stadium as it is now and as it will be after this build
      const q=JSON.parse(JSON.stringify(p));stadOf(q).parts[k]=lv+1;stadOf(q).build=null;
      const val=x=>{const has=hasStad(x),att=stAtt(x);return {cap:stCap(x),att,inc:has?stIncomeFor(x,att):0,adv:has?Math.round(stHomeBonus(x,att)*1000)/10:0}};
      const a=val(p),b=val(q),rows=[['רמה',arrow(lv,lv+1)+` <span class="muted">(מתוך ${sp.max})</span>`],['זמן בנייה',`<b class="num">${stMinutes(p,sp.min[lv])}</b> דקות של זמן אמיתי`]];
      if(a.cap!==b.cap)rows.push(['מקומות ישיבה',arrow(fmt(a.cap),fmt(b.cap))]);
      if(a.att!==b.att)rows.push(['קהל צפוי במשחק בית',arrow(fmt(a.att),fmt(b.att))]);
      if(a.inc!==b.inc)rows.push(['הכנסה מכל משחק בית',arrow(a.inc,b.inc)+` <span class="muted">(‎+${b.inc-a.inc} נקודות)</span>`]);
      if(a.adv!==b.adv)rows.push(['יתרון ביתיות',arrow('‎+'+a.adv+'%','‎+'+b.adv+'%')]);
      if(rows.length===2)rows.push(['מה זה נותן','שינוי במראה של האצטדיון']);
      return {ico:sp.ico,name:sp.n,cost:sp.cost[lv],what:sp.d,rows,note:'הנקודות יורדות עכשיו, והשינוי נכנס לתוקף כשהבנייה מסתיימת. בונים פרויקט אחד בכל פעם, ואפשר לסיים מוקדם תמורת נקודות.'}}
    case 'masBuy':{const s=MAS_SP[k];if(!s||p.mascot)return null;
      return {ico:s.ico,name:'קמע: '+s.n,cost:s.cost,what:`קמע לקבוצה, ${s.n} בשם "${s.nm}" (אפשר לשנות שם). מעודד על הקו בכל משחק בית. רק מראה, בלי השפעה על התוצאה.`,
        rows:[['מתי','מיד. יופיע במשחק הבית הבא'],['שדרוגים','אפשר להוסיף לו כובעים, משקפיים, תנועות ועוד בנקודות']]}}
    case 'masSwap':{const s=MAS_SP[k],m=masOf(p);if(!s||!m)return null;
      return {ico:s.ico,name:'להחליף את הקמע ל'+s.n,cost:250,what:'הקמע עובר לחיה אחרת. כל הפריטים ששילמתם עליהם נשארים.',rows:[['עכשיו',MAS_SP[m.sp].n],['אחרי הקנייה','<b>'+s.n+'</b>']]}}
    case 'masAdd':{const x=MAS_ITEMS[k],m=masOf(p);if(!x||!m||m.own.includes(k))return null;
      return {ico:x.ico,name:'לקמע: '+x.n,cost:x.cost,what:x.d+'. רק מראה, בלי השפעה על התוצאה.',rows:[['מתי','מולבש מיד ויופיע במשחקי הבית'],['לכמה זמן','לתמיד. אפשר להסיר ולהלביש שוב בלי לשלם']]}}
    case 'hireCoach':{const c=COACHES[k];if(!c)return null;const old=coachOf(p);
      const rows=[['תוספת לדירוגים',bonusText(c.b)],['יכולת מיוחדת',c.sp]];
      if(old)rows.push(['המאמן הנוכחי',`${old.n} "${old.nick}" ${old.g==='f'?'עוזבת':'עוזב'}, והנקודות ששילמתם לא חוזרות`]);
      return {ico:c.ico,name:`${c.n} "${c.nick}"`,cost:c.cost,what:c.st+'. לקבוצה יש צוות אימון ראשי אחד בכל פעם, עד שמחליפים.',rows}}
  }
  return null;
}

(window.MODALS=window.MODALS||{}).buy=m=>{
  const p=cur(),i=buyInfo(p,m.act,m.k);if(!i)return '';const left=p.coins-i.cost;
  return `<div class="modal-bg" data-act="closeModalBg"><div class="modal buymodal" role="dialog" aria-labelledby="buy-t">
    <div class="buyhead"><div class="iicon celico">${i.ico}</div><div><small class="muted">אישור קנייה</small><h2 id="buy-t">${i.name}</h2></div><div class="price">${I.coin}<span class="num">${i.cost}</span></div></div>
    <p class="buywhat">${i.what}</p>
    <dl class="buyrows">${i.rows.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>
    <div class="buybal"><span>הנקודות שלכם</span><span>${arrow(fmt(p.coins),fmt(left))}</span></div>
    ${i.note?`<p class="muted" style="font-size:13px;margin:8px 0 0">${i.note}</p>`:''}
    <div class="actions"><button class="btn primary" data-act="buyConfirm" ${left<0?'disabled':''}>✅ קנייה ב־<span class="num">${i.cost}</span> נקודות</button><button class="btn ghost" data-act="closeModal">ביטול</button></div></div></div>`};

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');if(!el)return;const act=el.dataset.act;
  if(act==='buyConfirm'){const m=UI.modal;if(!m||m.type!=='buy')return;e.stopImmediatePropagation();
    UI.modal=null;renderModal();
    const b=document.createElement('button');b.hidden=true;b.dataset.act=m.act;b.dataset.k=m.k;b.dataset.ok='1';document.body.appendChild(b);b.click();b.remove();return}
  if(!BUY_ACTS.includes(act)||el.dataset.ok||el.disabled)return;
  const p=cur();if(!p||!buyInfo(p,act,el.dataset.k))return;
  e.stopImmediatePropagation();e.preventDefault();UI.modal={type:'buy',act,k:el.dataset.k};renderModal();
},true);
