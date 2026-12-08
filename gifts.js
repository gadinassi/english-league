"use strict";
/* ============ GIFTS: send points or a booster to another student; receive gifts ============
   Loaded after app.js and social.js. Delivery goes through Backend.sendGift / Backend.claimGifts.
   Messages are chosen from a fixed list (no free text between children). */
const GIFT_MSGS=['כל הכבוד! 👏','בהצלחה במשחק! ⚽','תודה! 🙏','אתם אלופים! 🏆','חבר אמיתי 🤝','סתם כי בא לי 😄'];
const GIFTS=[
 {id:'c50',kind:'coins',amt:50,cost:50,ico:'🪙',name:'50 נקודות'},
 {id:'c100',kind:'coins',amt:100,cost:100,ico:'💰',name:'100 נקודות'},
 {id:'c200',kind:'coins',amt:200,cost:200,ico:'💎',name:'200 נקודות'},
 {id:'ticket',kind:'ticket',amt:1,cost:180,ico:'🎟️',name:'כרטיס למשחק'},
 {id:'energy',kind:'energy',amt:1,cost:120,ico:'🥤',name:'משקה אנרגיה'},
 {id:'double',kind:'double',amt:1,cost:150,ico:'⚡',name:'בוסטר x2'},
 {id:'lucky',kind:'lucky',amt:1,cost:200,ico:'🍀',name:'תלתן מזל'}];
const giftBtn=(uid,name,team)=>uid?`<button class="btn small giftbtn" data-act="gift_open" data-u="${esc(uid)}" data-n="${esc(name)}" data-t="${esc(team||'')}" title="שליחת מתנה" aria-label="שליחת מתנה ל${esc(name)}">🎁 מתנה</button>`:'';

function renderGiftModal(L,m){
  if(m.type==='giftGot'){
    const rows=m.list.map(g=>`<div class="prizerow"><span class="prizemedal">${g.ico}</span>
      <div><b>${esc(g.name)}</b><div class="muted" style="font-size:13px">מ${esc(g.fn)}${g.ft?' · '+esc(g.ft):''}</div>${g.msg?`<div class="giftsays">"${esc(g.msg)}"</div>`:''}${g.note?`<div class="muted" style="font-size:12px">${esc(g.note)}</div>`:''}</div></div>`).join('');
    L.innerHTML=`<div class="modal-bg" data-act="closeModalBg"><div class="modal prizemodal"><h2>🎁 קיבלתם ${m.list.length>1?'מתנות':'מתנה'}!</h2>${rows}
      <p style="margin:12px 0 4px">רוצים להחזיר טובה? לוחצים על 🎁 ליד שם בטבלת הליגה או בדירוג.</p>
      <div class="actions"><button class="btn primary" data-act="closeModal">תודה!</button></div></div></div>`;
    return true;
  }
  if(m.type!=='gift')return false;
  const p=cur(),G=GIFTS.find(x=>x.id===m.g)||GIFTS[1],can=p.coins>=G.cost;
  L.innerHTML=`<div class="modal-bg" data-act="closeModalBg"><div class="modal giftmodal"><h2>🎁 מתנה ל${esc(m.name)}</h2>
    ${m.team?`<p class="muted" style="margin:-4px 0 10px">${esc(m.team)}</p>`:''}
    <div class="giftgrid">${GIFTS.map(x=>`<button type="button" class="giftopt" aria-pressed="${x.id===G.id}" data-act="gift_pick" data-g="${x.id}"><span class="gico">${x.ico}</span><b>${x.name}</b><span class="muted"><span class="num">${x.cost}</span> 🪙</span></button>`).join('')}</div>
    <div class="field"><label>הודעה</label><div class="giftmsgs">${GIFT_MSGS.map((t,i)=>`<button type="button" class="chip" aria-pressed="${i===m.msg}" data-act="gift_msg" data-i="${i}">${t}</button>`).join('')}</div></div>
    <p style="margin:8px 0">המתנה עולה <b class="num">${G.cost}</b> נקודות, ויש לכם <b class="num">${fmt(p.coins)}</b>. אפשר לשלוח עד 5 מתנות ביום.</p>
    <div class="err" role="alert">${esc(m.err||'')}</div>
    <div class="actions"><button class="btn primary" data-act="gift_send" ${!can||m.busy?'disabled':''}>${m.busy?'שולח...':can?'שליחת המתנה':'אין מספיק נקודות'}</button><button class="btn ghost" data-act="closeModal">ביטול</button></div></div></div>`;
  return true;
}

async function sendGiftNow(){
  const m=UI.modal;if(!m||m.type!=='gift'||m.busy)return;
  const p=cur(),G=GIFTS.find(x=>x.id===m.g);if(!G||p.coins<G.cost)return;
  m.busy=true;m.err='';renderModal();
  try{
    await Backend.sendGift(m.to,{kind:G.kind,amt:G.amt,msg:m.msg});
    p.coins-=G.cost;p.giftsSent=(p.giftsSent||0)+1;save(p);
    UI.modal=null;renderModal();render();toast('🎁 המתנה נשלחה ל'+m.name+'!');
  }catch(e){m.busy=false;m.err=(e&&e.message)||'השליחה נכשלה. נסו שוב.';renderModal()}
}

// A received gift goes straight into the profile. A full stock turns the gift into its price in points.
function applyGift(g){
  const p=cur(),amt=Math.max(1,Math.min(200,g.amt|0)),G=GIFTS.find(x=>x.kind===g.kind)||{ico:'🎁',name:'מתנה',cost:0};
  const pts=n=>{p.coins+=n;p.earned+=n};let note='';
  const stock=(have,max,add)=>{if(have<max)add();else{pts(G.cost);note=`המלאי היה מלא, אז קיבלתם ${G.cost} נקודות במקום.`}};
  if(g.kind==='coins')pts(amt);
  else if(g.kind==='ticket')stock(p.tickets,MAX_TICKETS,()=>p.tickets++);
  else if(g.kind==='energy')stock(p.energy||0,3,()=>p.energy=(p.energy||0)+1);
  else if(g.kind==='double')stock(p.boosts||0,MAX_BOOSTS,()=>p.boosts=(p.boosts||0)+1);
  else if(g.kind==='lucky')stock(p.lucky||0,MAX_LUCKY,()=>p.lucky=(p.lucky||0)+1);
  p.giftsGot=(p.giftsGot||0)+1;
  return {fn:g.fn||'חבר',ft:g.ft||'',ico:g.kind==='coins'?(amt>=200?'💎':amt>=100?'💰':'🪙'):G.ico,name:g.kind==='coins'?amt+' נקודות':G.name,msg:GIFT_MSGS[g.msg]||'',note};
}
let giftBusy=false,giftUnsub=null,giftUid=null,giftWait=null;
// Listen live for new gifts (Firestore snapshot), re-subscribing when another student signs in on this browser.
function giftListen(){
  if(!Backend.watchGifts||!cur())return;const id=Backend.uid||('local-'+cur().name);
  if(giftUnsub&&giftUid===id)return;if(giftUnsub)giftUnsub();
  giftUid=id;giftUnsub=Backend.watchGifts(n=>{if(n>0)checkGifts()});
}
async function checkGifts(){
  const p=cur();if(!p||giftBusy||!Backend.claimGifts||UI.view!=='hub')return;
  giftListen();
  // Not over an open window or a running match: show it as soon as that ends.
  if(UI.modal||M){clearTimeout(giftWait);giftWait=setTimeout(checkGifts,5000);return}
  giftBusy=true;
  try{
    const got=await Backend.claimGifts();
    if(got.length&&cur()){const list=got.map(applyGift);save(cur());UI.modal={type:'giftGot',list};renderModal();confetti();render()}
  }catch(e){console.warn('gifts',e&&e.code)}
  giftBusy=false;
}
setInterval(checkGifts,120000);

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="gift_"]');if(!el)return;
  const m=UI.modal;
  switch(el.dataset.act){
    case 'gift_open':UI.modal={type:'gift',to:el.dataset.u,name:el.dataset.n,team:el.dataset.t,g:'c100',msg:0,err:'',busy:false};renderModal();break;
    case 'gift_pick':if(m&&m.type==='gift'&&!m.busy){m.g=el.dataset.g;m.err='';renderModal()}break;
    case 'gift_msg':if(m&&m.type==='gift'&&!m.busy){m.msg=+el.dataset.i;renderModal()}break;
    case 'gift_send':sendGiftNow();break;
  }
});
