"use strict";
/* ============ LESSON LEVELS THAT FOLLOW THE STUDENT ============
   Many lessons come in a chain of levels (e.g. ps0 > ps1 > ps2: present simple for grades 4-5, 6-7, 8-9).
   After a practice round:
   - 7 or 8 right out of 8: next time that topic opens at the next level (a harder lesson)
   - 3 or fewer right: next time it opens at the previous level (an easier lesson)
   - otherwise it stays.
   p.tnext[chain] holds the lesson id that opens next. Opening any lesson of the chain goes to that id, with a short
   note on top. The lesson list shows what is waiting ("מומלץ בשבילך"), and the end screen says what changed. */
const LV_CHAINS={
  ps:['ps0','ps1','ps2'],plural:['plural','plural1'],time:['time0','time1'],past:['past1','pastprog2'],
  ques:['ques0','ques1','ques2'],neg:['neg0','neg1','neg2'],ph:['ph0','ph1','ph2'],sup:['sup0','sup1','sup2'],
  modal:['can0','must1','modals2']};
const lvChainOf=id=>Object.keys(LV_CHAINS).find(k=>LV_CHAINS[k].includes(id));
const LV_UP=7,LV_DOWN=3;      // out of 8 questions

const _ft=window.finishTopic;
window.finishTopic=function(T){
  try{
    const p=cur(),ch=lvChainOf(T.id),n=T.qs.length;
    if(ch){const list=LV_CHAINS[ch].filter(id=>topicById(id)),i=list.indexOf(T.id);let to=T.id,dir='same';
      const up=T.right>=Math.ceil(n*LV_UP/8),down=T.right<=Math.floor(n*LV_DOWN/8);
      if(up&&list[i+1]){to=list[i+1];dir='up'}else if(down&&list[i-1]){to=list[i-1];dir='down'}
      else if(up)dir='top';
      p.tnext=p.tnext||{};p.tnext[ch]=to;T.lv={ch,to,dir}}
  }catch(e){}
  return _ft.apply(this,arguments)};

const _rd=window.renderTopicDone;
window.renderTopicDone=function(T){
  let html=_rd.apply(this,arguments);const L=T.lv;if(!L)return html;const t=topicById(L.to);
  let box='';
  if(L.dir==='up')box=`<div class="box lvbox up"><b>🚀 ציון מצוין! עולים רמה</b><p>בפעם הבאה הנושא הזה ייפתח ברמה הגבוהה יותר: <b dir="ltr">${esc(t.en)}</b> (${esc(t.he)}).</p><button class="btn small primary" data-act="tp_open" data-id="${t.id}">לנסות עכשיו</button></div>`;
  else if(L.dir==='down')box=`<div class="box lvbox down"><b>💪 מתחילים קצת יותר קל</b><p>כדי להתקדם בביטחון, בפעם הבאה הנושא הזה ייפתח ברמה הקלה יותר: <b dir="ltr">${esc(t.en)}</b> (${esc(t.he)}).</p><button class="btn small primary" data-act="tp_open" data-id="${t.id}">לנסות עכשיו</button></div>`;
  else if(L.dir==='top')box='<div class="box lvbox up"><b>👑 הגעתם לרמה הגבוהה ביותר בנושא הזה</b><p>אין עוד רמה מעל. אפשר לעבור לנושא אחר.</p></div>';
  return html.replace(/(<div class="box tpdone">[\s\S]*?)(<div class="actions")/,`$1${box}$2`)};

// the list: what is waiting for this student
const _rl=window.renderTopicList;
window.renderTopicList=function(T){
  let html=_rl.apply(this,arguments);const p=cur(),nx=p.tnext||{};
  const cards=Object.keys(nx).map(ch=>{const id=nx[ch],t=topicById(id),cur0=(LV_CHAINS[ch]||[]).find(x=>p.topics&&p.topics[x]);
    if(!t||!cur0||cur0===id)return '';const up=LV_CHAINS[ch].indexOf(id)>LV_CHAINS[ch].indexOf(cur0);
    const d=p.topics[id];return `<button class="tpcard ${d?'done':''}" data-act="tp_open" data-id="${id}"><span class="tpicon">${t.icon}</span><span class="tptxt"><b dir="ltr">${esc(t.en)}</b><span>${esc(t.he)}</span></span><span class="tpstat">${up?'⬆️ רמה חדשה':'⬇️ רמה קלה'}</span></button>`}).join('');
  if(!cards)return html;
  return html.replace('<div class="recent"',`<h3 class="lvh">⭐ מומלץ בשבילך לפי הציונים</h3><div class="tplist">${cards}</div><div class="recent"`)};

// opening a lesson of a chain goes to the level that was earned
const _rlearn=window.renderTopicLearn;
window.renderTopicLearn=function(T){
  const html=_rlearn.apply(this,arguments),n=LS.tpNote;
  if(n&&n.to===T.id&&T.s===0)return html.replace('<div class="tpdots">',`<div class="box lvbox ${n.dir}"><b>${n.dir==='up'?'⬆️ עליתם רמה':'⬇️ רמה מותאמת'}</b> לפי הציון שלכם בפעם הקודמת, פתחנו את הרמה הזו.</div><div class="tpdots">`);
  return html};
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="tp_open"]');if(!el||el.dataset.force)return;
  const p=cur(),id=el.dataset.id,ch=lvChainOf(id);LS.tpNote=null;if(!ch||!p.tnext)return;
  const to=p.tnext[ch];if(!to||to===id||!topicById(to))return;
  const list=LV_CHAINS[ch];el.dataset.id=to;LS.tpNote={to,dir:list.indexOf(to)>list.indexOf(id)?'up':'down'};
},true);
