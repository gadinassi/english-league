"use strict";
/* ============ THE WORLD CUP: a 4-week tournament with a group stage and knockouts ============
   Every 4 weeks a new World Cup opens (the same window for everyone). You are one of 8 teams in 2 groups of 4.
   Group stage: 3 matches, the top 2 of each group go to the semi-finals (1st plays the other group's 2nd), then the final.
   One World Cup match a day, each costs a ticket. A knockout draw goes to penalties. The winner gets a world trophy.
   Hooks: renderLeague (segment 'wc') -> renderWC(), endMatch (kind 'wc') -> wcResult(). p.wc = the current tournament. */
const WC_TEAMS=[
 {name:'Brazil',c:'#e8c200',f:'🇧🇷'},{name:'Argentina',c:'#6cace4',f:'🇦🇷'},{name:'France',c:'#1f3c88',f:'🇫🇷'},{name:'England',c:'#c9ced8',f:'🏴'},
 {name:'Spain',c:'#c8102e',f:'🇪🇸'},{name:'Germany',c:'#2b2b2b',f:'🇩🇪'},{name:'Italy',c:'#1d5fbf',f:'🇮🇹'},{name:'Portugal',c:'#9b1b30',f:'🇵🇹'},
 {name:'Netherlands',c:'#f36c21',f:'🇳🇱'},{name:'Japan',c:'#0b2a6f',f:'🇯🇵'},{name:'Mexico',c:'#006847',f:'🇲🇽'},{name:'Morocco',c:'#c1272d',f:'🇲🇦'},
 {name:'Croatia',c:'#d7141a',f:'🇭🇷'},{name:'USA',c:'#3c3b6e',f:'🇺🇸'},{name:'Korea',c:'#cd2e3a',f:'🇰🇷'},{name:'Uruguay',c:'#5eb6e4',f:'🇺🇾'}];
const WC_DAYS=28,WC_EPOCH=new Date(2026,0,4).getTime();   // a Sunday: every World Cup starts on a Sunday
const WC_PRIZE={w:50,d:20,l:10,semi:100,final:400,ko:25};
// matchdays inside a group of 4 (positions 0..3): who plays whom
const WC_MD=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
const wcSid=t=>Math.floor((dayStart(t||Date.now())-WC_EPOCH)/(WC_DAYS*DAY_MS));
const wcEnd=sid=>WC_EPOCH+(sid+1)*WC_DAYS*DAY_MS;
const wcLeft=sid=>Math.max(0,Math.ceil((wcEnd(sid)-Date.now())/DAY_MS));
const wcLevel=p=>{const r=ratings(p);return Math.round((r.ATT+r.MID+r.DEF+r.GK)/4)};

function wcOf(p){const w=p.wc;if(!w)return null;if(w.sid!==wcSid()&&!w.over){w.over=true;w.expired=true}return w}
function wcNew(p){
  const lv=wcLevel(p),pool=shuffle(WC_TEAMS.slice()).slice(0,7);
  const teams=[{me:1,name:p.team,c:safeColor(p.color),f:'⭐',str:lv}].concat(pool.map((t,i)=>({name:t.name,c:t.c,f:t.f,str:clamp(lv-6+Math.round(Math.random()*14)+(i<2?3:0),35,97)})));
  const rest=shuffle([1,2,3,4,5,6,7]);
  p.wc={sid:wcSid(),teams,ga:[0].concat(rest.slice(0,3)),gb:rest.slice(3),md:0,res:[],stage:'group',ko:[],over:false,won:false,day:''};
  save(p);
}
const wcStr=(w,k)=>clamp(w.teams[k].str+(w.stage==='semi'?3:w.stage==='final'?6:0),35,97);
// a quick simulated score, the stronger side scores more on average
function wcSim(w,i,j){const si=wcStr(w,i),sj=wcStr(w,j),g=s=>{let n=0;for(let t=0;t<5;t++)if(Math.random()<.18+(s-50)/250)n++;return n};
  return [g(si+(si-sj)*.6),g(sj+(sj-si)*.6)]}
function wcTable(w,grp){
  const rows=grp.map(k=>({k,p:0,w:0,d:0,l:0,gf:0,ga:0}));const by=k=>rows.find(r=>r.k===k);
  w.res.forEach(m=>{const A=by(m.h),B=by(m.a);if(!A||!B)return;A.gf+=m.gh;A.ga+=m.ga;B.gf+=m.ga;B.ga+=m.gh;
    if(m.gh>m.ga){A.p+=3;A.w++;B.l++}else if(m.gh<m.ga){B.p+=3;B.w++;A.l++}else{A.p++;B.p++;A.d++;B.d++}});
  return rows.sort((x,y)=>y.p-x.p||(y.gf-y.ga)-(x.gf-x.ga)||y.gf-x.gf||wcStr(w,y.k)-wcStr(w,x.k));
}
function wcRival(w){
  if(w.stage==='group'){const pr=WC_MD[w.md].find(x=>x[0]===0||x[1]===0);const pos=pr[0]===0?pr[1]:pr[0];return w.ga[pos]}
  if(w.stage==='semi'||w.stage==='final'){const t=w.ko.find(x=>x.s===w.stage&&(x.h===0||x.a===0));return t?(t.h===0?t.a:t.h):null}
  return null;
}
const wcPlayedToday=w=>w.day===dayStr();
function wcPlay(){
  const p=cur(),w=wcOf(p);if(!w||w.over)return;
  if(wcPlayedToday(w)){toast('במונדיאל משחקים משחק אחד ביום. המשחק הבא מחר!');return}
  const k=wcRival(w);if(k==null)return;const t=w.teams[k],s=wcStr(w,k);
  const st=typeof cupStad==='function'?cupStad({name:'World Cup',str:96}):null;if(st)st.n='אצטדיון המונדיאל';
  startMatch({kind:'wc',code:'WC',name:t.name,c:t.c,r:{ATT:s,MID:s,DEF:s,GK:s},st,venue:'neutral'});
}
function wcPens(p,w,k){const me=ratings(p),pr=clamp(.5+(me.GK-wcStr(w,k))/160,.25,.75),through=Math.random()<pr;
  let x=3+Math.floor(Math.random()*2),y=x;if(through)y=x-1;else x=y-1;return {through,pens:[x,y]}}
// Called by endMatch. Returns the reward, the line under the score, and a title.
function wcResult(res,a,b){
  const p=cur(),w=wcOf(p);if(!w||w.over)return {reward:0,tip:''};
  const k=wcRival(w);w.day=dayStr();let reward=0,tip='',title=null;
  if(w.stage==='group'){
    w.res.push({h:0,a:k,gh:a,ga:b,md:w.md});
    WC_MD[w.md].forEach(([x,y])=>{if(x===0||y===0)return;const s=wcSim(w,w.ga[x],w.ga[y]);w.res.push({h:w.ga[x],a:w.ga[y],gh:s[0],ga:s[1],md:w.md})});
    WC_MD[w.md].forEach(([x,y])=>{const s=wcSim(w,w.gb[x],w.gb[y]);w.res.push({h:w.gb[x],a:w.gb[y],gh:s[0],ga:s[1],md:w.md})});
    reward=res==='win'?WC_PRIZE.w:res==='draw'?WC_PRIZE.d:WC_PRIZE.l;
    w.md++;
    if(w.md<3)tip=`משחק ${w.md} מתוך 3 בבית. המשחק הבא: נגד ${esc(w.teams[wcRival(w)].name)} (מחר).`;
    else{
      const A=wcTable(w,w.ga),B=wcTable(w,w.gb),myPos=A.findIndex(r=>r.k===0);
      if(myPos<2){w.stage='semi';w.ko=[{s:'semi',h:A[0].k,a:B[1].k},{s:'semi',h:B[0].k,a:A[1].k}];
        tip=`עליתם מהבית במקום ${myPos+1}! בחצי הגמר: נגד ${esc(w.teams[wcRival(w)].name)}.`;title='עולים לחצי הגמר!'}
      else{w.over=true;w.stage='out';tip=`סיימתם במקום ${myPos+1} בבית. נתראה במונדיאל הבא!`}
    }
  }else{
    let through=res==='win',pens=null;if(res==='draw'){const r=wcPens(p,w,k);through=r.through;pens=r.pens}
    const mine=w.ko.find(x=>x.s===w.stage&&(x.h===0||x.a===0));Object.assign(mine,{gh:a,ga:b,pens,win:through?0:k});
    if(w.stage==='semi'){
      const other=w.ko.find(x=>x.s==='semi'&&x!==mine),s=wcSim(w,other.h,other.a);other.gh=s[0];other.ga=s[1];
      other.win=s[0]>s[1]?other.h:s[0]<s[1]?other.a:(Math.random()<wcStr(w,other.h)/(wcStr(w,other.h)+wcStr(w,other.a))?other.h:other.a);
      if(through){w.stage='final';w.ko.push({s:'final',h:0,a:other.win});reward=WC_PRIZE.semi;title='לגמר המונדיאל!';
        tip=`${pens?`ניצחון בפנדלים ${pens[0]}:${pens[1]}. `:''}אתם בגמר! היריבה: ${esc(w.teams[other.win].name)}.`}
      else{w.over=true;w.stage='out';reward=WC_PRIZE.ko;tip=`הודחתם בחצי הגמר${pens?` בפנדלים ${pens[0]}:${pens[1]}`:''}. נתראה במונדיאל הבא!`}
    }else{
      w.over=true;
      if(through){w.won=true;w.stage='won';p.wcs=(p.wcs||0)+1;reward=WC_PRIZE.final;title='אלופי העולם!';tip=`${pens?`ניצחון בפנדלים ${pens[0]}:${pens[1]}! `:''}🌍🏆 זכיתם במונדיאל! הגביע העולמי נכנס לארון.`}
      else{w.stage='out';reward=WC_PRIZE.ko;tip=`הפסד בגמר${pens?` בפנדלים ${pens[0]}:${pens[1]}`:''}. מקום שני בעולם, כל הכבוד!`;title='סגני אלופי העולם'}
    }
  }
  save(p);return {reward,tip,title};
}

/* ---------- render ---------- */
const wcName=(w,k)=>`<i class="wcdot" style="background:${safeColor(w.teams[k].c)}"></i><span dir="auto">${esc(w.teams[k].name)}</span>`;
function wcGroupBox(w,grp,label){
  const t=wcTable(w,grp);
  return `<div class="wcgroup"><h4>בית ${label}</h4><table class="wctab"><tr><th></th><th>קבוצה</th><th>מ׳</th><th>הפרש</th><th>נק׳</th></tr>
    ${t.map((r,i)=>`<tr class="${w.teams[r.k].me?'me':''} ${i<2?'q':''}"><td class="num">${i+1}</td><td>${wcName(w,r.k)}</td><td class="num">${r.w+r.d+r.l}</td><td class="num" dir="ltr">${r.gf-r.ga>0?'+':''}${r.gf-r.ga}</td><td class="num"><b>${r.p}</b></td></tr>`).join('')}</table></div>`;
}
function wcKoBox(w){
  if(!w.ko.length)return '';
  const tie=x=>`<div class="wctie ${x.s}"><small>${x.s==='final'?'🏆 גמר':'חצי גמר'}</small><div>${wcName(w,x.h)} ${x.gh!=null?`<b class="num">${x.gh}:${x.ga}</b>`:'<span class="muted">נגד</span>'} ${wcName(w,x.a)}</div>${x.pens?`<small class="muted">פנדלים ${x.pens[0]}:${x.pens[1]}</small>`:''}</div>`;
  return `<div class="wcko">${w.ko.map(tie).join('')}</div>`;
}
function renderWC(){
  const p=cur(),w=wcOf(p),sid=wcSid(),left=wcLeft(sid),wcs=p.wcs||0;
  const cabinet=`<div class="box"><h3>🌍 גביעי עולם</h3><div class="cabinet">${wcs?Array.from({length:Math.min(wcs,12)},()=>'<span>🏆</span>').join(''):'<span class="muted" style="font-size:14px">עוד אין. אולי במונדיאל הזה?</span>'}</div></div>`;
  const rules=`<div class="box"><h3>איך זה עובד</h3><table class="ptable">
    <tr><td>שלב הבתים: ניצחון / תיקו / הפסד</td><td class="num">${WC_PRIZE.w}/${WC_PRIZE.d}/${WC_PRIZE.l}</td></tr>
    <tr><td>ניצחון בחצי הגמר</td><td class="num">‎+${WC_PRIZE.semi}</td></tr><tr><td>זכייה במונדיאל</td><td class="num">‎+${WC_PRIZE.final}</td></tr></table>
    <p class="muted" style="font-size:13px;margin:8px 0 0">מונדיאל חדש נפתח כל 4 שבועות. משחק אחד ביום, כל משחק עולה כרטיס. שתי הראשונות בכל בית עולות לחצי הגמר. תיקו בנוקאאוט מוכרע בפנדלים.</p></div>`;
  let main;
  if(!w||(w.over&&w.sid!==sid)){
    main=`<div class="box cupintro"><div class="cupbig">🌍</div><h2>מונדיאל האנגלית</h2><p>8 נבחרות, 2 בתים, חצי גמר וגמר. נשארו <b class="num">${left}</b> ימים למונדיאל הנוכחי.</p>
      <button class="btn primary" data-act="wcNew">הצטרפות למונדיאל</button></div>`;
  }else{
    const k=w.over?null:wcRival(w),today=wcPlayedToday(w);
    const stageHe=w.stage==='group'?`שלב הבתים · משחק ${w.md+1} מתוך 3`:w.stage==='semi'?'חצי גמר':'גמר';
    const head=w.over?`<div class="cupmsg ${w.won?'won':''}">${w.won?'🌍🏆 אלופי העולם!':w.expired?'המונדיאל נגמר לפני שסיימתם.':'המונדיאל נגמר בשבילכם.'} המונדיאל הבא נפתח בעוד <b class="num">${left}</b> ימים.</div>`
      :`<div class="cupnext"><div><small class="muted">${stageHe} · ⚪ מגרש ניטרלי</small>
          <b>${esc(p.team)} <span class="muted">נגד</span> ${wcName(w,k)}</b>
          <small class="muted">חוזק היריבה: <span class="num">${wcStr(w,k)}</span> · אתם: <span class="num">${wcLevel(p)}</span> · נשארו ${left} ימים</small></div>
        ${today?'<span class="badge">המשחק הבא מחר</span>':`<button class="btn primary" data-act="wcPlay" ${p.tickets<1?'disabled':''}>${I.ticket}למשחק</button>`}</div>`;
    main=`<div class="box"><div class="section-title" style="margin-bottom:8px"><h2 style="font-size:22px">🌍 מונדיאל האנגלית</h2></div>${head}
      <div class="wcgroups">${wcGroupBox(w,w.ga,'א')}${wcGroupBox(w,w.gb,'ב')}</div>${wcKoBox(w)}</div>`;
  }
  return `<div class="learn-grid"><div>${main}</div><aside class="side">${ticketsBox(p)}${cabinet}${rules}</aside></div>`;
}
if(typeof BADGES!=='undefined')BADGES.push({id:'wc',name:'אלופי העולם',ok:p=>(p.wcs||0)>=1});

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="wcNew"],[data-act="wcPlay"]');if(!el)return;const p=cur();if(!p)return;
  if(el.dataset.act==='wcNew'){const w=wcOf(p);if(w&&!w.over)return;if(w&&w.sid===wcSid()){toast('כבר שיחקתם במונדיאל הזה. המונדיאל הבא בעוד '+wcLeft(wcSid())+' ימים');return}
    wcNew(p);render();toast('הגרלת הבתים בוצעה! בהצלחה במונדיאל')}
  else wcPlay();
});
