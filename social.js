"use strict";
/* ============ AVATARS, SETTINGS PAGE, LEADERBOARD ============
   Loaded after app.js. p.av is '' (first letter), 'e:<emoji>' or a small JPEG data URL. */
const AVATARS=['⚽','🦁','🐯','🐼','🦊','🐸','🐵','🦄','🐲','🦅','🐬','🐻','🐨','🐙','🦖','🐧','🚀','⭐','🔥','👑','🤖','👽','🎮','🏆'];
const AV_MAX=24000; // characters of a data URL; a 96x96 JPEG is ~4-8k
// Special animated avatars, bought with points. p.av = 'x:<id>'; owned ids in p.avs.
const AV_PRO=[
  {id:'ball',e:'⚽',fx:'spin',cost:150,name:'כדור מסתובב'},
  {id:'dolphin',e:'🐬',fx:'jump',cost:200,name:'דולפין קופץ'},
  {id:'robot',e:'🤖',fx:'wobble',cost:200,name:'רובוט רוקד'},
  {id:'lion',e:'🦁',fx:'roar',cost:250,name:'אריה שואג'},
  {id:'rocket',e:'🚀',fx:'rocket',cost:250,name:'טיל ממריא'},
  {id:'fire',e:'🔥',fx:'flame',cost:250,name:'להבה'},
  {id:'unicorn',e:'🦄',fx:'rainbow',cost:300,name:'חד קרן בקשת'},
  {id:'dragon',e:'🐲',fx:'flame',cost:300,name:'דרקון לוהט'},
  {id:'crown',e:'👑',fx:'sparkle',cost:350,name:'כתר נוצץ'},
  {id:'cup',e:'🏆',fx:'glow',cost:400,name:'גביע זוהר'},
  {id:'alien',e:'👽',fx:'ufo',cost:400,name:'חייזר מרחף'},
  {id:'gem',e:'💎',fx:'shine',cost:500,name:'יהלום'},
];
const GIF_COST=600, GIF_MAX=24000; // own animated GIF, at most ~17 KB
const AV_PRO_BY=Object.fromEntries(AV_PRO.map(a=>[a.id,a]));
const avOk=v=>typeof v==='string'&&(v.startsWith('e:')&&v.length<=12||v.startsWith('x:')&&!!AV_PRO_BY[v.slice(2)]
  ||/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(v)&&v.length<=AV_MAX);
// Inner HTML for any round/square avatar holder: o = {av, name}
function avatarInner(o){
  const v=o&&o.av;
  if(avOk(v)&&v.startsWith('data:'))return `<img class="avimg" src="${v}" alt="">`;
  if(avOk(v)&&v.startsWith('x:')){const a=AV_PRO_BY[v.slice(2)];return `<span class="avx fx-${a.fx}"><span class="avemo">${a.e}</span></span>`}
  if(avOk(v))return `<span class="avemo">${esc(v.slice(2))}</span>`;
  return esc(initial(o&&o.name));
}
const ownsAv=(p,id)=>(p.avs||[]).includes(id);
const hasPic=o=>avOk(o&&o.av);

/* ---------- settings ---------- */
UI.set=null; // draft while the settings page is open
function openSettings(){const p=cur();UI.set={av:p.av||'',team:p.team,color:p.color,grade:p.grade,err:''};UI.tab='settings';render();window.scrollTo(0,0)}
function renderSettings(){
  const p=cur(),S=UI.set||(UI.set={av:p.av||'',team:p.team,color:p.color,grade:p.grade,err:''});
  const prev={av:S.av,name:p.name};
  const emo=AVATARS.map(e=>`<button type="button" class="avpick" aria-pressed="${S.av==='e:'+e}" data-act="set_av" data-v="e:${e}" aria-label="אווטר ${e}">${e}</button>`).join('');
  return `<div class="settings">
    <div class="section-title"><h2>הגדרות</h2><button class="btn small ghost" data-act="set_close">חזרה</button></div>
    <div class="setgrid">
      <div class="box">
        <h3>התמונה שלי</h3>
        <div class="avbig" style="background:${safeColor(S.color)}">${avatarInner(prev)}</div>
        <p class="muted" style="font-size:13px;margin:6px 0 10px">התמונה מופיעה ליד השם שלכם בליגה, בדירוג ובדו קרב, וחברים אחרים רואים אותה.</p>
        <div class="avgrid">${emo}</div>
        <div class="actions" style="margin-top:10px">
          <label class="btn small" for="setFile">העלאת תמונה</label><input type="file" id="setFile" accept="image/*" hidden>
          <button type="button" class="btn small ghost" data-act="set_av" data-v="">בלי תמונה (האות הראשונה)</button>
        </div>
        <p class="muted" style="font-size:12px;margin:8px 0 0">כדאי להעלות ציור, חיה או סמל של קבוצה, <b>לא תמונה של הפנים</b>. התמונה מוקטנת ונשמרת בחשבון.</p>
      </div>
      ${renderAvShop(p,S)}
      <div class="box">
        <h3>הקבוצה שלי</h3>
        <div class="field"><label for="setTeam">שם הקבוצה</label><input id="setTeam" maxlength="20" value="${esc(S.team)}"></div>
        <div class="field"><label>צבע</label><div class="colors">${COLORS.map(c=>`<button type="button" class="sw" style="background:${c}" aria-pressed="${S.color===c}" data-act="set_color" data-c="${c}" aria-label="צבע"></button>`).join('')}</div></div>
        <div class="field"><label>כיתה</label><div class="gradepick">${[4,5,6,7,8,9].map(g=>`<button type="button" aria-pressed="${S.grade===g}" data-act="set_grade" data-g="${g}">${GRADES[g]}</button>`).join('')}</div>
          <p class="muted" style="font-size:12px;margin:4px 0 0">הכיתה קובעת את רמת השאלות.</p></div>
        <h3 style="margin-top:14px">הקראה</h3>
        <button type="button" class="chip" aria-pressed="${UI.hoverSay}" data-act="hoverSay" ${canSpeak()?'':'disabled'}>${I.speaker}${UI.hoverSay?'הקראה במעבר עכבר: פועלת':'הקראה במעבר עכבר: כבויה'}</button>
        <h3 style="margin-top:14px">החשבון</h3>
        <div class="actions"><button type="button" class="btn small" data-act="ac_pw">שינוי סיסמה</button><button type="button" class="btn small" data-act="ac_rc">קוד שחזור</button><button type="button" class="btn small ghost" data-act="askDeleteAccount">מחיקת החשבון</button></div>
      </div>
    </div>
    <div class="err" role="alert">${esc(S.err)}</div>
    <div class="actions"><button class="btn primary" data-act="set_save">שמירה</button><button class="btn ghost" data-act="set_close">ביטול</button></div>
  </div>`;
}
function renderAvShop(p,S){
  const cards=AV_PRO.map(a=>{const own=ownsAv(p,a.id),sel=S.av==='x:'+a.id,can=p.coins>=a.cost;
    return `<div class="avcard ${sel?'sel':''}"><span class="avbox" style="background:${safeColor(S.color)}">${avatarInner({av:'x:'+a.id})}</span>
      <b>${a.name}</b>
      ${own?`<button type="button" class="btn small ${sel?'':'green'}" data-act="set_av" data-v="x:${a.id}" ${sel?'disabled':''}>${sel?'נבחר':'בחירה'}</button>`
           :`<button type="button" class="btn small" data-act="set_buyav" data-k="${a.id}" ${can?'':'disabled'}><span class="num">${a.cost}</span> נק׳</button>`}</div>`}).join('');
  const gif=p.gifOk
    ?`<label class="btn small green" for="setGif">העלאת GIF</label><input type="file" id="setGif" accept="image/gif" hidden>`
    :`<button type="button" class="btn small" data-act="set_buygif" ${p.coins>=GIF_COST?'':'disabled'}>פתיחה ב-<span class="num">${GIF_COST}</span> נק׳</button>`;
  return `<div class="box avshop">
    <h3>אווטרים מיוחדים <span class="muted" style="font-size:13px;font-weight:500">· יש לכם <b class="num">${fmt(p.coins)}</b> נקודות</span></h3>
    <p class="muted" style="font-size:13px;margin:0 0 10px">אווטרים מונפשים שזזים ליד השם שלכם בליגה, בדירוג ובדו קרב. קונים פעם אחת ובוחרים מתי שרוצים.</p>
    <div class="avshopgrid">${cards}</div>
    <div class="avgif"><div><b>GIF משלכם</b><div class="muted" style="font-size:12px">תמונה מונפשת עד 17KB. בלי תמונות של פנים.</div></div>${gif}</div>
  </div>`;
}
function setDraft(){const S=UI.set;const t=$('#setTeam');if(S&&t)S.team=t.value}
// Shrink any picture to a 96x96 centre crop JPEG
function shrinkImage(file){
  return new Promise((res,rej)=>{
    if(!/^image\//.test(file.type))return rej(new Error('זה לא קובץ תמונה.'));
    if(file.size>15e6)return rej(new Error('התמונה גדולה מדי.'));
    const url=URL.createObjectURL(file),img=new Image();
    img.onload=()=>{const N=96,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');
      const s=Math.min(img.width,img.height);g.fillStyle='#fff';g.fillRect(0,0,N,N);
      g.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,N,N);URL.revokeObjectURL(url);
      let q=.8,out=c.toDataURL('image/jpeg',q);while(out.length>AV_MAX&&q>.3){q-=.15;out=c.toDataURL('image/jpeg',q)}
      out.length>AV_MAX?rej(new Error('לא הצלחתי להקטין את התמונה.')):res(out)};
    img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('לא הצלחתי לפתוח את התמונה.'))};
    img.src=url;
  });
}

/* ---------- prizes for the daily and weekly table ----------
   When a day (or week) ends, the top 10 get points. Claimed once, the next time the student opens the site
   (yesterday / last week only). Prize points go straight to coins and earned, not into the new day's table. */
const PRIZE={day:[150,100,60,25],week:[500,300,200,80]};  // places 1, 2, 3, then 4-10
const prizeOf=(per,rank)=>rank<1||rank>10?0:PRIZE[per][Math.min(rank,4)-1];
const prizeLine=per=>`🥇 <b class="num">${PRIZE[per][0]}</b> · 🥈 <b class="num">${PRIZE[per][1]}</b> · 🥉 <b class="num">${PRIZE[per][2]}</b> · מקומות 4-10: <b class="num">${PRIZE[per][3]}</b> נקודות`;
let prizeBusy=false;
async function checkPrizes(){
  const p=cur();if(!p||prizeBusy||!Backend.rankOf)return;prizeBusy=true;
  try{
    const k=Backend.periodKeys(),pr=p.prize||(p.prize={d:'',w:''}),won=[];
    for(const [per,key,slot] of [['day',k.pday,'d'],['week',k.pweek,'w']]){
      if(pr[slot]===key)continue;
      const r=await Backend.rankOf(key);pr[slot]=key;
      const amt=prizeOf(per,r.rank);
      if(amt){p.coins+=amt;p.earned+=amt;won.push({per,rank:r.rank,pts:r.pts,amt})}
    }
    save(p);
    if(won.length){UI.modal={type:'prize',won};renderModal();confetti();if(UI.view==='hub')render()}
  }catch(e){console.warn('prize check',e&&e.code)}
  prizeBusy=false;
}
function renderPrizeModal(L,m){
  if(m.type!=='prize')return false;
  const rows=m.won.map(w=>`<div class="prizerow"><span class="prizemedal">${w.rank===1?'🥇':w.rank===2?'🥈':w.rank===3?'🥉':'🏅'}</span>
    <div><b>מקום ${w.rank} ב${w.per==='day'?'דירוג היומי של אתמול':'דירוג השבועי שעבר'}</b><div class="muted" style="font-size:13px">${fmt(w.pts)} נקודות</div></div>
    <span class="prizeamt num">+${w.amt} 🪙</span></div>`).join('');
  const tot=m.won.reduce((a,w)=>a+w.amt,0);
  L.innerHTML=`<div class="modal-bg" data-act="closeModalBg"><div class="modal prizemodal"><h2>🏆 זכיתם בפרס!</h2>${rows}
    <p style="margin:12px 0 4px">קיבלתם <b class="num">${tot}</b> נקודות. אפשר לקנות בהן שחקנים, שדרוגים וציוד בחנות.</p>
    <div class="actions"><button class="btn primary" data-act="closeModal">יש!</button></div></div></div>`;
  return true;
}

/* ---------- leaderboard ---------- */
UI.rank={period:'day',data:{},loading:false,err:''};
const PERIOD_HE={day:'היום',week:'השבוע',all:'כל הזמנים',team:''};
async function loadRank(period,force){
  const R=UI.rank;const c=R.data[period];if(!force&&period!=='team'&&c&&Date.now()-c.at<60000)return;
  R.loading=true;R.err='';if(UI.tab==='rank')render();
  try{const d=await Backend.leaderboard(period,25);R.data[period]=Object.assign(d,{at:Date.now()})}
  catch(e){console.error(e);R.err=(e&&e.code==='permission-denied')?'הדירוג עוד לא זמין (כללי האבטחה בשרת לא עודכנו).':'לא הצלחתי לטעון את הדירוג. נסו שוב.'}
  R.loading=false;if(UI.tab==='rank')render();
}
function renderRank(){
  const R=UI.rank,p=cur(),d=R.data[R.period];
  const T=R.period==='team';
  const seg=['day','week','all','team'].map(k=>`<button class="chip" aria-pressed="${R.period===k}" data-act="rank_p" data-p="${k}">${k==='day'?'יומי':k==='week'?'שבועי':k==='all'?'כללי':'🏟️ קבוצות'}</button>`).join('');
  let body='';
  if(R.err)body=`<p class="err">${esc(R.err)}</p>`;
  else if(!d)body=`<p class="muted">טוען את הדירוג...</p>`;
  else if(!d.rows.length)body=T?`<p class="muted">עוד אף קבוצה לא קנתה כלום. קנו שחקן, ציוד או שדרוג בחנות, ואתם בראש הטבלה!</p>`:`<p class="muted">עוד אין נקודות ${R.period==='day'?'היום':R.period==='week'?'השבוע':''}. סבב לימוד אחד ואתם בראש הטבלה!</p>`;
  else{
    const medal=i=>i===0?'🥇':i===1?'🥈':i===2?'🥉':`<span class="num">${i+1}</span>`;
    body=`<ol class="ranklist">${d.rows.map((r,i)=>{const me=r.uid===Backend.uid||(Backend.mode==='local'&&r.name===p.name);
      return `<li class="${me?'me':''}"><span class="rpos">${medal(i)}</span><span class="crest sm ${hasPic(r)?'pic':''}" style="background:${safeColor(r.color)}">${avatarInner(r)}</span>
        <div class="rwho"><b>${T?esc(r.team||r.name):esc(r.name)}${me?' (אתם)':''}</b><div class="muted" style="font-size:12px">${T?esc(r.name):esc(r.team||'')}${r.grade?' · כיתה '+GRADES[r.grade]:''}</div></div>
        <span class="rpts num">${fmt(r.pts)}${T?' 🪙':''}</span>${!T&&R.period!=='all'&&i<10?`<span class="rprize" title="הפרס אם הדירוג יישאר כך">🎁${prizeOf(R.period,i+1)}</span>`:''}${!me&&typeof giftBtn==='function'?giftBtn(r.uid,r.name,r.team):''}</li>`}).join('')}</ol>`;
    const inTop=d.rows.some(r=>r.uid===Backend.uid||(Backend.mode==='local'&&r.name===p.name));
    if(!inTop)body+=T?`<p class="rankme">${d.myPts>0?`הקבוצה שלכם במקום <b class="num">${d.myRank||'?'}</b>, עם קניות בשווי <b class="num">${fmt(d.myPts)}</b> נקודות.`:'עוד לא קניתם כלום בחנות. כל קנייה מקדמת את הקבוצה שלכם בטבלה.'}</p>`:`<p class="rankme">${d.myPts>0?`אתם במקום <b class="num">${d.myRank||'?'}</b> עם <b class="num">${fmt(d.myPts)}</b> נקודות ${PERIOD_HE[R.period]}.`:`עוד אין לכם נקודות ${PERIOD_HE[R.period]}. כל תשובה נכונה מקדמת אתכם בטבלה.`}</p>`;
  }
  return `<div class="section-title"><h2>דירוג</h2><button class="btn small ghost" data-act="rank_refresh" ${R.loading?'disabled':''}>${R.loading?'טוען...':'רענון'}</button></div>
    <div class="recent" style="margin:0 0 10px">${seg}</div>
    <p class="muted" style="font-size:13px;margin:0 0 10px">${T?'שווי הקבוצה: כל הנקודות שהושקעו בחנות (שחקנים, שדרוגים, יכולות, ציוד, מדים, אצטדיון, אווטרים ובוסטרים).':R.period==='day'?'נקודות שצברתם היום (מתאפס בחצות).':R.period==='week'?'נקודות מיום ראשון השבוע.':'כל הנקודות שצברתם מאז שנרשמתם.'} ${Backend.mode==='local'?'במצב מקומי הטבלה כוללת רק משתמשים מהמחשב הזה.':'כל התלמידים באתר.'}</p>
    ${R.period==='day'||R.period==='week'?`<div class="prizebar">🎁 <b>פרסים ${R.period==='day'?'בסוף היום':'בסוף השבוע'}:</b> ${prizeLine(R.period)}</div>`:''}
    ${body}`;
}
// Called from addCoins: count points into today and this week
function rankAdd(p,n){
  if(!n||n<0)return;const k=Backend.periodKeys();const r=p.rank||(p.rank={day:k.day,dp:0,week:k.week,wp:0});
  if(r.day!==k.day){r.pday=r.day;r.pdp=r.dp;r.day=k.day;r.dp=0}if(r.week!==k.week){r.pweek=r.week;r.pwp=r.wp;r.week=k.week;r.wp=0}
  r.dp+=n;r.wp+=n;Object.values(UI.rank.data).forEach(x=>x.at=0);
}

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="set_"],[data-act^="rank_"],[data-act="openSettings"]');if(!el)return;
  const S=UI.set;
  switch(el.dataset.act){
    case 'openSettings':if(LS.lesson&&!LS.lesson.done){toast('סיימו את הסבב או צאו ממנו קודם');break}openSettings();break;
    case 'set_av':setDraft();S.av=el.dataset.v;render();break;
    case 'set_color':setDraft();S.color=el.dataset.c;render();break;
    case 'set_grade':setDraft();S.grade=+el.dataset.g;render();break;
    case 'set_buyav':{setDraft();const p=cur(),a=AV_PRO_BY[el.dataset.k];if(!a||ownsAv(p,a.id)||p.coins<a.cost)break;
      p.coins-=a.cost;(p.avs||(p.avs=[])).push(a.id);save(p);S.av='x:'+a.id;S.err='';render();toast(a.name+' שלכם! לחצו שמירה כדי להשתמש בו');break}
    case 'set_buygif':{setDraft();const p=cur();if(p.gifOk||p.coins<GIF_COST)break;p.coins-=GIF_COST;p.gifOk=true;save(p);render();toast('אפשר להעלות GIF');break}
    case 'set_close':UI.set=null;UI.tab='learn';render();break;
    case 'set_save':{setDraft();const p=cur();const team=S.team.trim().replace(/\s+/g,' ');
      if(team.length<2){S.err='שם הקבוצה צריך לפחות 2 תווים.';render();break}
      if(S.av&&!avOk(S.av)){S.err='התמונה לא תקינה. נסו תמונה אחרת.';render();break}
      if(S.av.startsWith('x:')&&!ownsAv(p,S.av.slice(2))){S.err='צריך לקנות את האווטר קודם.';render();break}
      if(S.av.startsWith('data:image/gif')&&!p.gifOk){S.err='צריך לפתוח קודם את ה-GIF.';render();break}
      p.av=S.av;p.team=team.slice(0,20);p.color=COLORS.includes(S.color)?S.color:p.color;
      if(S.grade!==p.grade){p.grade=S.grade;if(typeof LS!=='undefined'){LS.lesson=null;LS.flash=null}}
      save(p);UI.set=null;UI.tab='learn';render();toast('ההגדרות נשמרו');break}
    case 'rank_p':UI.rank.period=el.dataset.p;render();loadRank(el.dataset.p);break;
    case 'rank_refresh':loadRank(UI.rank.period,true);break;
  }
});
function readGif(file){
  return new Promise((res,rej)=>{
    if(file.type!=='image/gif')return rej(new Error('זה לא קובץ GIF.'));
    const r=new FileReader();r.onload=()=>{const v=String(r.result);v.length>GIF_MAX?rej(new Error('ה-GIF גדול מדי ('+Math.round(file.size/1024)+'KB). עד 17KB. נסו GIF קטן יותר.')):res(v)};
    r.onerror=()=>rej(new Error('לא הצלחתי לקרוא את הקובץ.'));r.readAsDataURL(file);
  });
}
document.addEventListener('change',async e=>{
  if(e.target.id==='setGif'&&e.target.files[0]&&UI.set){setDraft();
    try{if(!cur().gifOk)throw new Error('צריך לפתוח קודם את ה-GIF.');UI.set.av=await readGif(e.target.files[0]);UI.set.err=''}catch(err){UI.set.err=err.message}
    e.target.value='';render();return}
  if(e.target.id!=='setFile'||!e.target.files[0]||!UI.set)return;
  setDraft();
  try{UI.set.av=await shrinkImage(e.target.files[0]);UI.set.err=''}catch(err){UI.set.err=err.message}
  e.target.value='';render();
});
