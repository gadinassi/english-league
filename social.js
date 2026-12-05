"use strict";
/* ============ AVATARS, SETTINGS PAGE, LEADERBOARD ============
   Loaded after app.js. p.av is '' (first letter), 'e:<emoji>' or a small JPEG data URL. */
const AVATARS=['⚽','🦁','🐯','🐼','🦊','🐸','🐵','🦄','🐲','🦅','🐬','🐻','🐨','🐙','🦖','🐧','🚀','⭐','🔥','👑','🤖','👽','🎮','🏆'];
const AV_MAX=24000; // characters of a data URL; a 96x96 JPEG is ~4-8k
const avOk=v=>typeof v==='string'&&(v.startsWith('e:')&&v.length<=12||/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v)&&v.length<=AV_MAX);
// Inner HTML for any round/square avatar holder: o = {av, name}
function avatarInner(o){
  const v=o&&o.av;
  if(avOk(v)&&v.startsWith('data:'))return `<img class="avimg" src="${v}" alt="">`;
  if(avOk(v))return `<span class="avemo">${esc(v.slice(2))}</span>`;
  return esc(initial(o&&o.name));
}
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

/* ---------- leaderboard ---------- */
UI.rank={period:'day',data:{},loading:false,err:''};
const PERIOD_HE={day:'היום',week:'השבוע',all:'כל הזמנים'};
async function loadRank(period,force){
  const R=UI.rank;const c=R.data[period];if(!force&&c&&Date.now()-c.at<60000)return;
  R.loading=true;R.err='';if(UI.tab==='rank')render();
  try{const d=await Backend.leaderboard(period,25);R.data[period]=Object.assign(d,{at:Date.now()})}
  catch(e){console.error(e);R.err=(e&&e.code==='permission-denied')?'הדירוג עוד לא זמין (כללי האבטחה בשרת לא עודכנו).':'לא הצלחתי לטעון את הדירוג. נסו שוב.'}
  R.loading=false;if(UI.tab==='rank')render();
}
function renderRank(){
  const R=UI.rank,p=cur(),d=R.data[R.period];
  const seg=['day','week','all'].map(k=>`<button class="chip" aria-pressed="${R.period===k}" data-act="rank_p" data-p="${k}">${k==='day'?'יומי':k==='week'?'שבועי':'כללי'}</button>`).join('');
  let body='';
  if(R.err)body=`<p class="err">${esc(R.err)}</p>`;
  else if(!d)body=`<p class="muted">טוען את הדירוג...</p>`;
  else if(!d.rows.length)body=`<p class="muted">עוד אין נקודות ${R.period==='day'?'היום':R.period==='week'?'השבוע':''}. סבב לימוד אחד ואתם בראש הטבלה!</p>`;
  else{
    const medal=i=>i===0?'🥇':i===1?'🥈':i===2?'🥉':`<span class="num">${i+1}</span>`;
    body=`<ol class="ranklist">${d.rows.map((r,i)=>{const me=r.uid===Backend.uid||(Backend.mode==='local'&&r.name===p.name);
      return `<li class="${me?'me':''}"><span class="rpos">${medal(i)}</span><span class="crest sm ${hasPic(r)?'pic':''}" style="background:${safeColor(r.color)}">${avatarInner(r)}</span>
        <div class="rwho"><b>${esc(r.name)}${me?' (אתם)':''}</b><div class="muted" style="font-size:12px">${esc(r.team||'')}${r.grade?' · כיתה '+GRADES[r.grade]:''}</div></div>
        <span class="rpts num">${fmt(r.pts)}</span></li>`}).join('')}</ol>`;
    const inTop=d.rows.some(r=>r.uid===Backend.uid||(Backend.mode==='local'&&r.name===p.name));
    if(!inTop)body+=`<p class="rankme">${d.myPts>0?`אתם במקום <b class="num">${d.myRank||'?'}</b> עם <b class="num">${fmt(d.myPts)}</b> נקודות ${PERIOD_HE[R.period]}.`:`עוד אין לכם נקודות ${PERIOD_HE[R.period]}. כל תשובה נכונה מקדמת אתכם בטבלה.`}</p>`;
  }
  return `<div class="section-title"><h2>דירוג</h2><button class="btn small ghost" data-act="rank_refresh" ${R.loading?'disabled':''}>${R.loading?'טוען...':'רענון'}</button></div>
    <div class="recent" style="margin:0 0 10px">${seg}</div>
    <p class="muted" style="font-size:13px;margin:0 0 10px">${R.period==='day'?'נקודות שצברתם היום (מתאפס בחצות).':R.period==='week'?'נקודות מיום ראשון השבוע.':'כל הנקודות שצברתם מאז שנרשמתם.'} ${Backend.mode==='local'?'במצב מקומי הטבלה כוללת רק משתמשים מהמחשב הזה.':'כל התלמידים באתר.'}</p>
    ${body}`;
}
// Called from addCoins: count points into today and this week
function rankAdd(p,n){
  if(!n||n<0)return;const k=Backend.periodKeys();const r=p.rank||(p.rank={day:k.day,dp:0,week:k.week,wp:0});
  if(r.day!==k.day){r.day=k.day;r.dp=0}if(r.week!==k.week){r.week=k.week;r.wp=0}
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
    case 'set_close':UI.set=null;UI.tab='learn';render();break;
    case 'set_save':{setDraft();const p=cur();const team=S.team.trim().replace(/\s+/g,' ');
      if(team.length<2){S.err='שם הקבוצה צריך לפחות 2 תווים.';render();break}
      if(S.av&&!avOk(S.av)){S.err='התמונה לא תקינה. נסו תמונה אחרת.';render();break}
      p.av=S.av;p.team=team.slice(0,20);p.color=COLORS.includes(S.color)?S.color:p.color;
      if(S.grade!==p.grade){p.grade=S.grade;if(typeof LS!=='undefined'){LS.lesson=null;LS.flash=null}}
      save(p);UI.set=null;UI.tab='learn';render();toast('ההגדרות נשמרו');break}
    case 'rank_p':UI.rank.period=el.dataset.p;render();loadRank(el.dataset.p);break;
    case 'rank_refresh':loadRank(UI.rank.period,true);break;
  }
});
document.addEventListener('change',async e=>{
  if(e.target.id!=='setFile'||!e.target.files[0]||!UI.set)return;
  setDraft();
  try{UI.set.av=await shrinkImage(e.target.files[0]);UI.set.err=''}catch(err){UI.set.err=err.message}
  e.target.value='';render();
});
