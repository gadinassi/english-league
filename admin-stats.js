"use strict";
/* ============ ADMIN: site statistics ============
   Sources (all read with the admin's Google login, see firestore.rules):
   students/*  every profile: sign-up date (created), last activity (updated), grade, points, answers, matches
   stats/d*    anonymous daily counters written by the site: visits, browsers, sign-ups, logins, rounds, matches, duels
   presence/*  last-seen time per student (who is online now)
   leagues/*   all leagues */
const ST={data:null,loading:false,err:'',days:30};
const pad2=n=>String(n).padStart(2,'0');
const ymdOf=d=>d.getFullYear()+pad2(d.getMonth()+1)+pad2(d.getDate());
const dayStart=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x};
const nf=n=>Number(n||0).toLocaleString('he-IL');
const GR={1:'א',2:'ב',3:'ג',4:'ד',5:'ה',6:'ו',7:'ז',8:'ח',9:'ט',10:'י',11:'יא',12:'יב'};
const HE_DAYS=['א','ב','ג','ד','ה','ו','ש'];

async function loadStats(){
  if(!S.fb||!S.user||ST.loading)return;
  ST.loading=true;ST.err='';render();
  const F=S.fb.F,db=S.fb.db;
  try{
    const from=dayStart(Date.now()-89*864e5);
    const [stu,stats,pres,lg]=await Promise.all([
      F.getDocs(F.collection(db,'students')),
      F.getDocs(F.query(F.collection(db,'stats'),F.where(F.documentId(),'>=','d'+ymdOf(from)))).catch(e=>{console.warn('stats',e);return null}),
      F.getDocs(F.collection(db,'presence')).catch(()=>null),
      F.getDocs(F.collection(db,'leagues')).catch(()=>null)]);
    const counters={};if(stats)stats.docs.forEach(d=>counters[d.id.slice(1)]=d.data());
    ST.data=build(stu.docs.map(d=>d.data()),counters,pres?pres.docs.map(d=>d.data().t||0):[],lg?lg.docs.map(d=>d.data()):null,!!stats);
  }catch(e){console.error(e);ST.err='טעינת הנתונים נכשלה: '+fbMsg(e)}
  ST.loading=false;render();
}

// Turns raw documents into everything the page shows. Pure, so it can be tested with made-up data.
function build(students,counters,presence,leagues,hasCounters,now){
  now=now||Date.now();
  const today=dayStart(now).getTime(),wk=today-new Date(now).getDay()*864e5,d30=today-29*864e5;
  const days=[];for(let i=89;i>=0;i--){const d=new Date(today-i*864e5);days.push({key:ymdOf(d),date:d,c:counters[ymdOf(d)]||{},join:0,active:0})}
  const byKey=Object.fromEntries(days.map(d=>[d.key,d]));
  const grade={1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0,10:0,11:0,12:0};let answered=0,correct=0,earned=0,spent=0,matches=0,avatars=0,inLeague=0;
  students.forEach(p=>{
    if(p.created){const k=ymdOf(new Date(p.created));if(byKey[k])byKey[k].join++}
    if(p.updated){const k=ymdOf(new Date(p.updated));if(byKey[k])byKey[k].active++}
    if(grade[p.grade]!=null)grade[p.grade]++;
    answered+=p.answered||0;correct+=p.correct||0;earned+=p.earned||0;spent+=Math.max(0,(p.earned||0)+60-(p.coins||0));
    matches+=(p.wins||0)+(p.draws||0)+(p.losses||0);avatars+=(p.avs||[]).length+(p.gifOk?1:0);if((p.leagues||[]).length)inLeague++;
  });
  const sum=(from,f)=>days.filter(d=>d.date.getTime()>=from).reduce((a,d)=>a+(f(d)||0),0);
  const cnt=f=>({today:sum(today,f),week:sum(wk,f),d30:sum(d30,f)});
  const since=ms=>students.filter(p=>(p.updated||0)>=ms).length;
  const before30=students.filter(p=>p.created&&p.created<d30).length+students.filter(p=>!p.created).length;
  let run=before30;const cum=days.slice(-30).map(d=>(run+=d.join));
  const top=[...students].sort((a,b)=>(b.earned||0)-(a.earned||0)).slice(0,10);
  const recent=[...students].filter(p=>p.created).sort((a,b)=>b.created-a.created).slice(0,8);
  const wd=[0,0,0,0,0,0,0];days.slice(-28).forEach(d=>wd[d.date.getDay()]+=d.c.v||0);
  return {now,days,hasCounters,total:students.length,grade,answered,correct,earned,spent,matches,avatars,inLeague,cum,top,recent,wd,
    online:presence.filter(t=>now-t<150000).length,
    leagues:leagues?{all:leagues.length,open:leagues.filter(l=>l.public).length}:null,
    join:cnt(d=>d.join),visits:cnt(d=>d.c.v),uniq:cnt(d=>d.c.u),logins:cnt(d=>d.c.l),rounds:cnt(d=>d.c.q),games:cnt(d=>d.c.m),duels:cnt(d=>d.c.d),
    active:{today:since(today),week:since(wk),d30:since(d30)}};
}

/* ---------- charts: plain SVG, one accent colour, values on hover ---------- */
function barChart(rows,o){
  // rows: [{label, v, v2?, tip}]  o: {h, color, color2, name, name2}
  const W=780,H=o.h||190,L=34,B=24,T=10,n=rows.length,max=Math.max(1,...rows.map(r=>Math.max(r.v||0,r.v2||0)));
  const step=Math.pow(10,Math.floor(Math.log10(max)));const nice=[1,2,5,10].map(m=>m*step).find(s=>max/s<=5)||step*10;
  const top=Math.ceil(max/nice)*nice,y=v=>T+(H-T-B)*(1-v/top),bw=(W-L)/n;
  let g='';for(let v=0;v<=top;v+=nice)g+=`<line x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}" class="sgrid"/><text x="${L-6}" y="${y(v)+4}" class="saxis" text-anchor="end">${nf(v)}</text>`;
  const bars=rows.map((r,i)=>{const x=L+i*bw+bw*.15,w=bw*.7,h=Math.max(0,y(0)-y(r.v||0));
    return `<g><title>${esc(r.tip||r.label)}: ${nf(r.v)}${o.name2?` · ${o.name2}: ${nf(r.v2)}`:''}</title><rect x="${L+i*bw}" y="${T}" width="${bw}" height="${H-T-B}" fill="transparent"/>
      <rect x="${x}" y="${y(0)-h}" width="${w}" height="${h}" rx="3" fill="${o.color}"/>${r.label?`<text x="${x+w/2}" y="${H-7}" class="saxis" text-anchor="middle">${esc(r.label)}</text>`:''}</g>`}).join('');
  let line='';
  if(o.name2){const pts=rows.map((r,i)=>`${L+i*bw+bw/2},${y(r.v2||0)}`).join(' ');
    line=`<polyline points="${pts}" fill="none" stroke="${o.color2}" stroke-width="2.5" stroke-linejoin="round"/>${rows.map((r,i)=>`<circle cx="${L+i*bw+bw/2}" cy="${y(r.v2||0)}" r="3" fill="${o.color2}"/>`).join('')}`}
  const legend=o.name2?`<div class="slegend"><span><i style="background:${o.color}"></i>${esc(o.name)}</span><span><i class="ln" style="background:${o.color2}"></i>${esc(o.name2)}</span></div>`:'';
  return `${legend}<svg viewBox="0 0 ${W} ${H}" class="schart" role="img" aria-label="${esc(o.name)}">${g}${bars}${line}</svg>`;
}
function hBars(rows,color){
  const max=Math.max(1,...rows.map(r=>r.v));
  return `<div class="shbars">${rows.map(r=>`<div class="shrow"><span class="shl">${esc(r.label)}</span><span class="shtrack"><span style="width:${(r.v/max*100).toFixed(1)}%;background:${color}"></span></span><b class="num">${nf(r.v)}</b></div>`).join('')}</div>`;
}
const dayLabel=(d,i,n)=>(n<=14||i%3===0||i===n-1)?d.date.getDate()+'/'+(d.date.getMonth()+1):'';
const fullDay=d=>'יום '+HE_DAYS[d.date.getDay()]+' '+d.date.getDate()+'/'+(d.date.getMonth()+1);

function statsHtml(){
  if(!S.user)return '';
  const D=ST.data;
  const head=`<div class="arow" style="justify-content:space-between;margin:0"><h2 style="margin:0">סטטיסטיקה</h2>
    <div class="arow" style="margin:0">${[7,30,90].map(n=>`<button class="chip" aria-pressed="${ST.days===n}" data-sdays="${n}">${n} ימים</button>`).join('')}
    <button class="btn small ghost" id="sReload" ${ST.loading?'disabled':''}>${ST.loading?'טוען...':'רענון'}</button></div></div>`;
  if(ST.err)return `<div class="acard">${head}<div class="aerr">${esc(ST.err)}</div></div>`;
  if(!D)return `<div class="acard">${head}<p class="muted">טוען נתונים...</p></div>`;
  const tile=(lbl,v,sub)=>`<div class="stile"><div class="sl">${lbl}</div><div class="sv num">${nf(v)}</div>${sub?`<div class="ss">${sub}</div>`:''}</div>`;
  const tw=c=>`השבוע ${nf(c.week)} · 30 יום ${nf(c.d30)}`;
  const N=ST.days,days=D.days.slice(-N);
  const acc=D.answered?Math.round(D.correct/D.answered*100):0;
  const noC=D.hasCounters?'':'<p class="aerr" style="font-size:13px">מוני הביקורים לא נקראו. צריך לפרסם את firestore.rules המעודכנים.</p>';
  const fresh=D.hasCounters&&!D.days.some(d=>d.c.v)?'<p class="muted" style="font-size:13px">ספירת הביקורים מתחילה מעכשיו (אחרי פרסום הכללים). ההצטרפויות למטה מחושבות מכל ההיסטוריה.</p>':'';
  const C1='#2c5bd6',C2='#f0a823',C3='#23824a';
  const ago=t=>{const m=Math.round((D.now-t)/60000);return m<60?`לפני ${m} דק׳`:m<1440?`לפני ${Math.round(m/60)} שע׳`:`לפני ${Math.round(m/1440)} ימים`};
  return `<div class="acard">${head}
    <p class="muted" style="font-size:13px;margin:6px 0 0">עודכן ${new Date(D.now).toLocaleTimeString('he-IL',{hour:'2-digit',minute:'2-digit'})}. "השבוע" = מיום ראשון.</p>${noC}${fresh}
    <div class="stiles">
      ${tile('תלמידים רשומים',D.total,`+${nf(D.join.d30)} ב-30 יום`)}
      ${tile('הצטרפו היום',D.join.today,tw(D.join))}
      ${tile('ביקורים היום',D.visits.today,tw(D.visits))}
      ${tile('מבקרים שונים היום',D.uniq.today,tw(D.uniq))}
      ${tile('מחוברים עכשיו',D.online,'ב-2.5 הדקות האחרונות')}
      ${tile('תלמידים פעילים היום',D.active.today,`השבוע ${nf(D.active.week)} · 30 יום ${nf(D.active.d30)}`)}
      ${tile('סבבי לימוד היום',D.rounds.today,tw(D.rounds))}
      ${tile('משחקים היום',D.games.today,`דו קרב: ${nf(D.duels.today)} · ${tw(D.games)}`)}
    </div>
    <h3>ביקורים ומבקרים שונים · ${N} ימים</h3>
    ${barChart(days.map((d,i)=>({label:dayLabel(d,i,N),tip:fullDay(d),v:d.c.v||0,v2:d.c.u||0})),{color:C1,color2:C2,name:'ביקורים (טעינות דף)',name2:'מבקרים שונים'})}
    <h3>מצטרפים חדשים · ${N} ימים <span class="muted" style="font-size:13px;font-weight:500">(סה״כ ${nf(days.reduce((a,d)=>a+d.join,0))})</span></h3>
    ${barChart(days.map((d,i)=>({label:dayLabel(d,i,N),tip:fullDay(d),v:d.join})),{color:C3,name:'מצטרפים'})}
    <h3>פעילות: סבבי לימוד ומשחקים · ${N} ימים</h3>
    ${barChart(days.map((d,i)=>({label:dayLabel(d,i,N),tip:fullDay(d),v:d.c.q||0,v2:d.c.m||0})),{color:C1,color2:C3,name:'סבבי לימוד',name2:'משחקים'})}
    <div class="sgrid2">
      <div><h3>תלמידים לפי כיתה</h3>${hBars(Object.entries(D.grade).map(([g,v])=>({label:'כיתה '+GR[g],v})),C1)}</div>
      <div><h3>ביקורים לפי יום בשבוע <span class="muted" style="font-size:12px;font-weight:500">(4 שבועות)</span></h3>${hBars(D.wd.map((v,i)=>({label:'יום '+HE_DAYS[i],v})),C2)}</div>
    </div>
    <h3>מספרים כלליים</h3>
    <table class="atable" style="max-width:none"><tbody>
      <tr><td>תשובות שנענו</td><td class="num">${nf(D.answered)}</td><td>אחוז הצלחה</td><td class="num">${acc}%</td></tr>
      <tr><td>משחקי ליגה שוחקו</td><td class="num">${nf(D.matches)}</td><td>כניסות עם סיסמה (30 יום)</td><td class="num">${nf(D.logins.d30)}</td></tr>
      <tr><td>נקודות שנצברו</td><td class="num">${nf(D.earned)}</td><td>נקודות שהושקעו בחנות</td><td class="num">${nf(D.spent)}</td></tr>
      <tr><td>תלמידים בליגת חברים</td><td class="num">${nf(D.inLeague)}</td><td>ליגות</td><td>${D.leagues?`<b class="num">${nf(D.leagues.all)}</b> · פתוחות: <b class="num">${nf(D.leagues.open)}</b>`:'-'}</td></tr>
      <tr><td>אווטרים מיוחדים שנקנו</td><td class="num">${nf(D.avatars)}</td><td>ממוצע תשובות לתלמיד</td><td class="num">${D.total?nf(Math.round(D.answered/D.total)):0}</td></tr>
    </tbody></table>
    <div class="sgrid2">
      <div><h3>10 המובילים (כל הזמנים)</h3><table class="atable"><thead><tr><th>#</th><th>שם</th><th>כיתה</th><th>נקודות</th><th>דיוק</th></tr></thead><tbody>
        ${D.top.map((p,i)=>`<tr><td class="num">${i+1}</td><td>${esc(p.name)}<div class="muted" style="font-size:12px">${esc(p.team||'')}</div></td><td>${GR[p.grade]||''}</td><td class="num">${nf(p.earned)}</td><td class="num">${p.answered?Math.round((p.correct||0)/p.answered*100)+'%':'-'}</td></tr>`).join('')}</tbody></table></div>
      <div><h3>הצטרפו לאחרונה</h3><table class="atable"><thead><tr><th>שם</th><th>כיתה</th><th>הצטרף</th><th>פעיל</th></tr></thead><tbody>
        ${D.recent.map(p=>`<tr><td>${esc(p.name)}</td><td>${GR[p.grade]||''}</td><td>${new Date(p.created).toLocaleDateString('he-IL')}</td><td style="font-size:12px">${p.updated?ago(p.updated):'-'}</td></tr>`).join('')}</tbody></table></div>
    </div>
  </div>`;
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-sdays],#sReload');if(!b)return;
  if(b.id==='sReload')loadStats();else{ST.days=+b.dataset.sdays;render()}
});
