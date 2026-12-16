"use strict";
/* ============ PLAYER CARDS ALBUM: collect the players of the teams you play against ============
   A win always drops a card (a draw sometimes): usually a player of the team you beat, sometimes a rare one, and
   rarely a legend. Duplicates can be sold or swapped with friends (through the transfer offers, pos 'CARD').
   Loaded after events.js and coachtalk.js. Team tab -> renderAlbum(); clubAfterMatch is wrapped to drop the card. */
const CARD_POS=['GK','DEF','DEF','MID','FWD'],CARD_NUM=[1,4,5,8,10];
const LEGENDS=[['L1','Captain Comet','FWD',96],['L2','The Wall','DEF',94],['L3','Magic Mila','MID',95],['L4','Iron Gloves','GK',94],['L5','Rocket Ron','FWD',93],['L6','Professor Pass','MID',93]];
const RAR={c:{n:'רגיל',sell:25},r:{n:'נדיר',sell:60},e:{n:'אירוע',sell:80},l:{n:'אגדה',sell:250},g:{n:'זהב',sell:400}};
const GOLD_BONUS=600,MERGE_N=4;   // 4 copies of a card (3 extra) merge into one card of the next level
const TEAM_BONUS=200,LEGEND_BONUS=1000;
function mascot(team){const w=team.split(' ').pop();return w.replace(/ies$/,'y').replace(/s$/,'')}
function buildCards(){
  const C={};
  OPP.forEach((o,t)=>CARD_POS.forEach((pos,k)=>{const id=t+'-'+k;
    C[id]={id,set:'t'+t,team:o.name,c:o.c,pos,num:CARD_NUM[k],name:OPP_NAMES[(k*3+t)%OPP_NAMES.length]+' '+mascot(o.name),r:k===4||k===0&&t>=5?'r':'c',ovr:Math.min(92,o.str+[2,0,1,3,6][k])}}));
  if(typeof EV_FAM!=='undefined')Object.entries(EV_FAM).forEach(([f,F])=>F.teams.forEach(([n,c],i)=>{const id='E:'+f+':'+i;
    C[id]={id,set:'ev',team:n,c,pos:['FWD','MID','GK'][i],num:[9,7,1][i],name:['Star','Ace','Hero'][i]+' '+mascot(n),r:'e',ovr:72+i*5,ev:F.ico+' '+F.name}}));
  OPP.forEach((o,t)=>{const id='G:'+t;C[id]={id,set:'gold',team:o.name,c:'#b88a00',pos:'FWD',num:9,name:'Golden '+OPP_NAMES[(t*5+2)%OPP_NAMES.length]+' '+mascot(o.name),r:'g',ovr:Math.min(97,o.str+12)}});
  LEGENDS.forEach(([id,name,pos,ovr])=>C[id]={id,set:'leg',team:'אגדות',c:'#5b2a86',pos,num:[7,4,10,1,11,8][+id[1]-1],name,r:'l',ovr});
  return C;
}
let CARDS=null;const cardsDb=()=>CARDS||(CARDS=buildCards());
const CARD=id=>cardsDb()[id];
const cardsOf=p=>p.cards||(p.cards={});
const cardN=(p,id)=>cardsOf(p)[id]||0;
function cardAdd(p,id){if(!CARD(id))return;const c=cardsOf(p);c[id]=(c[id]||0)+1}
function cardTake(p,id){const c=cardsOf(p);if(!c[id])return false;c[id]--;if(!c[id])delete c[id];return true}
function cardHtml(id,opts={}){
  const k=CARD(id);if(!k)return '';
  if(opts.hidden)return `<div class="pcard missing"><span class="pq">?</span><small>${POS_HE[k.pos]}</small></div>`;
  return `<div class="pcard r-${k.r} ${opts.big?'big':''}" style="--cc:${safeColor(k.c)}"><div class="ptop"><b class="num">${k.ovr}</b><span>${POS_HE[k.pos]}</span></div>
    <div class="pface">${k.r==='g'?'👑':k.r==='l'?'🌟':k.r==='e'?(k.ev||'').split(' ')[0]:'⚽'}<span class="num">${k.num}</span></div>
    <div class="pname" dir="ltr">${esc(k.name)}</div><div class="pteam" dir="auto">${esc(k.team)}</div>${opts.n>1?`<span class="pdup num">x${opts.n}</span>`:''}</div>`;
}
// Which card does this match give?
function dropCard(res){
  const o=M&&M.opp;if(!o)return null;
  const r=Math.random();
  if(res==='draw'&&r>.3)return null;
  if(res==='loss')return null;
  if(Math.random()<.03)return pick(LEGENDS)[0];
  if(Math.random()<.04&&o.kind!=='event'){const t0=OPP.findIndex(x=>x.name===o.name);return 'G:'+(t0>=0?t0:rnd(OPP.length))}
  if(o.kind==='event'&&o.evId){const e=typeof EVENTS!=='undefined'&&EVENTS.find(x=>x.id===o.evId);if(e)return 'E:'+e.fam+':'+(o.evI|0)}
  const t=OPP.findIndex(x=>x.name===o.name);
  const team=t>=0?t:rnd(OPP.length);
  const k=Math.random()<.18?4:pick([0,1,2,3]);   // the striker is the rare one
  return team+'-'+k;
}
// what a card turns into when 4 copies are merged: common -> the team's rare striker, rare -> the team's golden card
function mergeTo(k){if(k.set[0]!=='t'||!/^\d+-\d+$/.test(k.id))return null;const t=k.id.split('-')[0];if(k.r==='c')return t+'-4';if(k.r==='r')return 'G:'+t;return null}
function setDone(p,set){const ids=Object.values(cardsDb()).filter(k=>k.set===set).map(k=>k.id);return ids.every(id=>cardN(p,id)>0)}
function checkSets(p,id){
  const k=CARD(id);if(!k||k.set==='ev')return null;p.sets=p.sets||{};if(p.sets[k.set]||!setDone(p,k.set))return null;
  p.sets[k.set]=1;const b=k.set==='leg'?LEGEND_BONUS:k.set==='gold'?GOLD_BONUS:TEAM_BONUS;addCoins(p,b);return {team:k.team,b};
}
if(typeof clubAfterMatch==='function'){const _ca2=clubAfterMatch;clubAfterMatch=function(res,...rest){_ca2(res,...rest);
  const p=cur();if(!p)return;const id=dropCard(res);if(!id)return;const isNew=!cardN(p,id);cardAdd(p,id);const set=checkSets(p,id);
  p.cardNew={id,isNew,set};p.cardsGot=(p.cardsGot||0)+1;save(p)}}
// show the new card once the match screen is closed
setInterval(()=>{const p=typeof cur==='function'&&cur();if(!p||!p.cardNew||M||UI.modal||UI.view!=='hub'||(typeof LS!=='undefined'&&LS.lesson))return;
  const c=p.cardNew;p.cardNew=null;save(p);UI.modal={type:'cardGot',...c};renderModal();if(CARD(c.id).r!=='c'&&typeof confetti==='function')confetti()},1200);
(window.MODALS=window.MODALS||{}).cardGot=m=>{const k=CARD(m.id);
  return `<div class="modal-bg" data-act="closeModalBg"><div class="modal cardgot"><h2>🃏 ${m.isNew?'כרטיס חדש לאלבום!':'עוד עותק של כרטיס'}</h2>
    <div class="cardflip">${cardHtml(m.id,{big:true})}</div>
    <p style="margin:8px 0">${k.r==='g'?'👑 כרטיס זהב נוצץ! הנדיר ביותר בקבוצה.':k.r==='l'?'🌟 כרטיס אגדה! רק מעטים מוצאים אותו.':k.r!=='c'?'✨ כרטיס '+RAR[k.r].n+'!':''} ${m.isNew?'':'אפשר למכור את הכפול או להחליף עם חבר.'}</p>
    ${m.set?`<p class="talkend">🏆 השלמתם את ${esc(m.set.team)} באלבום! ‎+${m.set.b} נקודות</p>`:''}
    <div class="actions"><button class="btn primary" data-act="albumOpen">לאלבום</button><button class="btn ghost" data-act="closeModal">סגירה</button></div></div></div>`};

UI.albumSet=UI.albumSet||'t0';
function renderAlbum(){
  const p=cur(),all=Object.values(cardsDb()),owned=all.filter(k=>cardN(p,k.id)).length;
  const sets=[...OPP.map((o,t)=>['t'+t,o.name,o.c]),['ev','🎉 אירועים','#f0a823'],['gold','👑 זהב','#b88a00'],['leg','🌟 אגדות','#5b2a86']];
  const chip=([id,n,c])=>{const ids=all.filter(k=>k.set===id),have=ids.filter(k=>cardN(p,k.id)).length;
    return `<button class="chip albchip ${(p.sets||{})[id]?'done':''}" aria-pressed="${UI.albumSet===id}" data-act="albumSet" data-s="${id}"><i style="background:${c}"></i>${esc(n)} <span class="num">${have}/${ids.length}</span></button>`};
  const list=all.filter(k=>k.set===UI.albumSet);
  const grid=list.map(k=>{const n=cardN(p,k.id);
    return `<div class="pslot">${cardHtml(k.id,{hidden:!n,n})}${n>1?`<button class="btn small ghost" data-act="cardSell" data-k="${k.id}">מכירה ‎+${RAR[k.r].sell}</button>`:''}${n>=MERGE_N&&mergeTo(k)?`<button class="btn small primary" data-act="cardMerge" data-k="${k.id}">⬆️ שדרוג ל${RAR[CARD(mergeTo(k)).r].n}</button>`:''}</div>`}).join('');
  const setInfo=UI.albumSet==='gold'?`כרטיסי זהב נופלים לפעמים אחרי ניצחון, או אפשר לשדרג נדיר. השלמת כל הזהב: ‎+${GOLD_BONUS} נקודות.`:UI.albumSet==='leg'?`השלמת כל האגדות: ‎+${LEGEND_BONUS} נקודות.`:UI.albumSet==='ev'?'כרטיסי אירוע מתקבלים מניצחונות באירועי החגים.':`השלמת הקבוצה: ‎+${TEAM_BONUS} נקודות.`;
  return `<div class="section-title"><h2>🃏 אלבום השחקנים</h2><span class="muted"><span class="num">${owned}/${all.length}</span> כרטיסים</span></div>
    <div class="albbar"><i style="width:${owned/all.length*100}%"></i></div>
    <p class="muted" style="font-size:14px">כל ניצחון נותן כרטיס של שחקן מהקבוצה שניצחתם (ובתיקו לפעמים). כרטיס נדיר ככה מגיע פחות, ואגדות רק במזל גדול. כפולים אפשר למכור, או לאסוף ${MERGE_N} עותקים ולשדרג: רגיל לנדיר, ונדיר לזהב. אפשר גם להציע לחבר עם הכפתור 🤝 בטבלת הליגה.</p>
    <div class="albsets">${sets.map(chip).join('')}</div>
    <div class="box"><p class="muted" style="margin:0 0 10px;font-size:13px">${setInfo}${(p.sets||{})[UI.albumSet]?' ✅ הושלם!':''}</p><div class="albgrid">${grid}</div></div>`;
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="albumSet"],[data-act="cardSell"],[data-act="albumOpen"],[data-act="cardMerge"]');if(!el)return;const p=cur();if(!p)return;
  if(el.dataset.act==='albumSet'){UI.albumSet=el.dataset.s;render();return}
  if(el.dataset.act==='albumOpen'){const mm=UI.modal;if(mm&&mm.id&&CARD(mm.id))UI.albumSet=CARD(mm.id).set;UI.modal=null;renderModal();UI.tab='team';UI.teamSeg='album';render();return}
  if(el.dataset.act==='cardMerge'){const id=el.dataset.k,k=CARD(id),to=k&&mergeTo(k);if(!to||cardN(p,id)<MERGE_N)return;
    for(let i=0;i<MERGE_N-1;i++)cardTake(p,id);const isNew=!cardN(p,to);cardAdd(p,to);const set=checkSets(p,to);save(p);UI.albumSet=CARD(to).set;render();
    UI.modal={type:'cardGot',id:to,isNew,set};renderModal();if(typeof confetti==='function')confetti();return}
  const id=el.dataset.k,k=CARD(id);if(!k||cardN(p,id)<2)return;cardTake(p,id);addCoins(p,RAR[k.r].sell);save(p);render();toast(`מכרתם עותק של ${k.name}: ‎+${RAR[k.r].sell}`);
});
