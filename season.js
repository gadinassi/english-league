"use strict";
/* ============ LONG SEASON: 7 teams, 12 rounds, promotion and relegation ============
   Five divisions. You play every rival twice (6 at home, 6 away). Each match costs a ticket. The other teams play each other
   while you play. After round 12 the top two go up, the bottom two go down, and the champion of the top division lifts a trophy.
   Hooks like cup.js: renderLeague segment 'season' -> renderSeason(), endMatch kind 'season' -> seasonResult(res,a,b). Flat arrays only (Firestore). */
const SDIV=[['ליגת הפיתוח','🥉'],['ליגת הכסף','🥈'],['ליגת הזהב','🥇'],['ליגת העל','💎'],['ליגת העילית','👑']];
const SNAMES=['Noun Knights','Verb Vikings','Adverb Eagles','Prefix Pirates','Suffix Sharks','Tense Tigers','Grammar Giants','Quote Foxes','Spelling Bees','Idiom Owls','Poem Panthers','Vowel Wolves','Syntax Stars','Letter Lions','Phrase Falcons','Story Bears'];
const SCOL=['#2f9e6b','#c24b3a','#3b3f8f','#c98a1e','#5a8f29','#7b6a58','#b03a8c','#2b8ec4','#8a5a2b','#4d6b8a','#a8322d','#1f7f86'];
const SPRIZE={win:55,draw:22,loss:10,place:[300,180,100],up:200};
const sl=p=>p.sl||(p.sl={div:0,titles:0,ups:0});
function seasonDraw(p){
  const L=sl(p),lv=myLevel(p),names=shuffle(SNAMES.slice()).slice(0,6);
  const teams=[{me:1,name:p.team,c:safeColor(p.color),str:lv}].concat(names.map((n,i)=>({name:n,c:SCOL[(i*5+L.div*2)%SCOL.length],str:clamp(lv-12+L.div*5+Math.round(Math.random()*14),35,97)})));
  p.seasonL={id:Date.now(),div:L.div,round:0,teams,pts:[0,0,0,0,0,0,0],gf:[0,0,0,0,0,0,0],ga:[0,0,0,0,0,0,0],pl:[0,0,0,0,0,0,0],hist:[],over:false,end:null};
  save(p);
}
const sRival=s=>1+(s.round%6);
const sVenue=s=>s.round<6?'home':'away';
function sTable(s){return s.teams.map((t,i)=>i).sort((a,b)=>s.pts[b]-s.pts[a]||(s.gf[b]-s.ga[b])-(s.gf[a]-s.ga[a])||s.gf[b]-s.gf[a]||a-b)}
function sBook(s,i,j,gi,gj){s.pl[i]++;s.pl[j]++;s.gf[i]+=gi;s.ga[i]+=gj;s.gf[j]+=gj;s.ga[j]+=gi;
  if(gi>gj)s.pts[i]+=3;else if(gj>gi)s.pts[j]+=3;else{s.pts[i]++;s.pts[j]++}}
function sGoals(a,b){const x=a/(a+b),g=k=>{let n=0;for(let i=0;i<5;i++)if(Math.random()<k*.32)n++;return n};return [g(x*2),g((1-x)*2)]}
function seasonPlay(){
  const p=cur(),s=p.seasonL;if(!s||s.over)return;const k=sRival(s),t=s.teams[k],str=clamp(t.str+Math.round(s.round/3),35,97);
  startMatch({kind:'season',code:'SEASON',name:t.name,c:t.c,r:{ATT:str,MID:str,DEF:str,GK:str},st:typeof cupStad==='function'?cupStad(t):undefined,venue:sVenue(s),sRound:s.round});
}
function seasonResult(res,a,b){
  const p=cur(),s=p.seasonL;if(!s||s.over)return {reward:0,tip:''};
  const k=sRival(s),L=sl(p);
  sBook(s,0,k,a,b);
  // the five others: two pairs play, one rests
  const rest=shuffle([1,2,3,4,5,6].filter(x=>x!==k));
  for(let i=0;i<4;i+=2){const [x,y]=[rest[i],rest[i+1]],[gx,gy]=sGoals(s.teams[x].str,s.teams[y].str);sBook(s,x,y,gx,gy)}
  s.hist.push({r:s.round,opp:k,a,b});
  s.round++;
  let reward=res==='win'?SPRIZE.win:res==='draw'?SPRIZE.draw:SPRIZE.loss,tip='',title=null;
  if(s.round>=12){
    const tb=sTable(s),pos=tb.indexOf(0)+1;s.over=true;
    const up=pos<=2&&L.div<4,down=pos>=6&&L.div>0;
    reward+=pos<=3?SPRIZE.place[pos-1]:0;
    let msg=`סיימתם במקום ה-${pos} ב${SDIV[L.div][0]}. `;
    if(pos===1&&L.div===4){L.titles++;p.cups=(p.cups||0)+1;title='אלופי העילית!';msg+='🏆 אלופי ליגת העילית! גביע נכנס לארון.'}
    else if(pos===1)msg+='🏅 אלופי הליגה! ';
    if(up){L.div++;L.ups++;reward+=SPRIZE.up;title=title||'עולים ליגה!';msg+=`⬆️ עליתם ל${SDIV[L.div][0]}! ‎+${SPRIZE.up}.`}
    else if(down){L.div--;title=title||'יורדים ליגה';msg+=`⬇️ ירדתם ל${SDIV[L.div][0]}. בעונה הבאה מנסים שוב.`}
    else msg+='נשארים באותה ליגה.';
    s.end={pos,div:L.div,up,down};tip=msg;
  }else tip=`מחזור ${s.round} מתוך 12 הסתיים. המחזור הבא: ${esc(s.teams[sRival(s)].name)} (${sVenue(s)==='home'?'בבית':'בחוץ'}).`;
  save(p);return {reward,tip,title};
}
function renderSeason(){
  const p=cur(),s=p.seasonL,L=sl(p);
  const ladder=`<div class="box"><h3>סולם הליגות</h3><div class="sdivs">${SDIV.map((d,i)=>`<div class="sdiv ${i===L.div?'on':''}"><span>${d[1]}</span> ${d[0]}${i===L.div?' ← אתם':''}</div>`).reverse().join('')}</div>
    <p class="muted" style="font-size:13px;margin:8px 0 0">שני הראשונים עולים, שני האחרונים יורדים. אליפות בליגת העילית = גביע. <b class="num">${L.titles}</b> אליפויות · <b class="num">${L.ups}</b> עליות.</p></div>`;
  const rules=`<div class="box"><h3>איך זה עובד</h3><table class="ptable"><tr><td>ניצחון / תיקו / הפסד</td><td class="num">${SPRIZE.win} / ${SPRIZE.draw} / ${SPRIZE.loss}</td></tr>
    <tr><td>מקום 1 / 2 / 3 בסוף העונה</td><td class="num">${SPRIZE.place.join(' / ')}</td></tr><tr><td>עלייה ליגה</td><td class="num">‎+${SPRIZE.up}</td></tr></table>
    <p class="muted" style="font-size:13px;margin:8px 0 0">12 מחזורים: כל יריבה פעמיים, 6 בבית ו-6 בחוץ. כל משחק עולה כרטיס.</p></div>`;
  let main;
  if(!s)main=`<div class="box cupintro"><div class="cupbig">${SDIV[L.div][1]}</div><h2>עונה ארוכה</h2><p>${SDIV[L.div][0]}: 7 קבוצות, 12 מחזורים. מי יעלה ליגה?</p><button class="btn primary" data-act="seasonDraw">פתיחת עונה</button></div>`;
  else{
    const tb=sTable(s),rows=tb.map((i,n)=>{const t=s.teams[i],zone=n<2&&L.div<4?'up':n>=5&&L.div>0?'down':'';
      return `<tr class="${t.me?'me':''} ${zone}"><td class="num">${n+1}</td><td dir="auto"><i class="sdot" style="background:${safeColor(t.c)}"></i>${esc(t.name)}</td><td class="num">${s.pl[i]}</td><td class="num">${s.gf[i]-s.ga[i]>0?'+':''}${s.gf[i]-s.ga[i]}</td><td class="num"><b>${s.pts[i]}</b></td></tr>`}).join('');
    const k=s.over?null:sRival(s);
    const head=s.over?`<div class="cupmsg ${s.end.up?'won':''}">${s.end.up?'⬆️ עליתם ליגה!':s.end.down?'⬇️ ירדתם ליגה':'העונה הסתיימה'} · מקום ${s.end.pos} <button class="btn small primary" data-act="seasonDraw">עונה חדשה</button></div>`
      :`<div class="cupnext"><div><small class="muted">מחזור ${s.round+1} מתוך 12 · ${sVenue(s)==='home'?'🏠 בבית':'✈️ בחוץ'}</small><b>${esc(p.team)} <span class="muted">נגד</span> <span dir="auto">${esc(s.teams[k].name)}</span></b>
        <small class="muted">חוזק היריבה: <span class="num">${s.teams[k].str}</span> · אתם: <span class="num">${myLevel(p)}</span></small></div><button class="btn primary" data-act="seasonPlay" ${p.tickets<1?'disabled':''}>${I.ticket}למשחק</button></div>`;
    const bar=`<div class="albbar"><i style="width:${Math.min(12,s.round)/12*100}%"></i></div>`;
    const last=s.hist.slice(-5).reverse().map(h=>`<div class="shist"><span>מחזור ${h.r+1}</span><span dir="auto">${esc(s.teams[h.opp].name)}</span><b class="num ${h.a>h.b?'w':h.a<h.b?'l':'d'}">${h.a}:${h.b}</b></div>`).join('');
    main=`<div class="box"><div class="section-title" style="margin-bottom:8px"><h2 style="font-size:22px">${SDIV[s.div][1]} ${SDIV[s.div][0]}</h2></div>${head}${bar}
      <table class="ptable stable"><thead><tr><th>#</th><th>קבוצה</th><th>מש'</th><th>הפרש</th><th>נק'</th></tr></thead><tbody>${rows}</tbody></table>${last?`<h4 style="margin:12px 0 4px">התוצאות שלכם</h4>${last}`:''}</div>`;
  }
  return `<div class="learn-grid"><div>${main}</div><aside class="side">${typeof ticketsBox==='function'?ticketsBox(p):''}${ladder}${rules}</aside></div>`;
}
if(typeof BADGES!=='undefined')BADGES.push({id:'promo',name:'עולים ליגה',ok:p=>((p.sl||{}).ups||0)>=1});
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="seasonDraw"],[data-act="seasonPlay"]');if(!el)return;const p=cur();if(!p)return;
  if(el.dataset.act==='seasonDraw'){const s=p.seasonL;if(s&&!s.over)return;seasonDraw(p);render();toast('העונה נפתחה! 12 מחזורים')}
  else seasonPlay();
});
