"use strict";
/* ============ STADIUM: build your own stadium (3D view, real-time construction), home and away matches ============
   Loaded after club.js. Hooks: renderTeam -> renderStadium() (team tab segment), clubMatchStart -> stadMatchStart(),
   tacticMod -> venueMod(side), clubIncome -> stadIncome(), pitchBg -> stadBg(g,V), draw -> stadCrowd(crowd),
   renderMatch -> venueStrip(), renderAiLeague -> venueTag(i). */
const SPARTS={
 main:{n:'יציע מרכזי',ico:'🏟️',max:5,cost:[400,900,1600,2600,4000],min:[2,5,10,15,22],seats:[3000,8000,15000,22000,30000],d:'היציע הארוך לאורך המגרש, מול מצלמת השידור. בונים אותו ראשון. ברמות 4–5 הוא מקבל קומה שנייה.'},
 east:{n:'יציע ממול',ico:'🪑',max:5,cost:[350,800,1400,2300,3600],min:[2,5,10,15,22],seats:[2000,6000,12000,18000,25000],d:'היציע הארוך בצד של המצלמה. ברמות 4–5 הוא מקבל קומה שנייה.'},
 north:{n:'יציע שער שמאלי',ico:'🥅',max:5,cost:[300,700,1200,2000,3200],min:[2,4,8,12,18],seats:[1500,4000,8000,12000,16000],d:'יציע מאחורי השער השמאלי.'},
 south:{n:'יציע שער ימני',ico:'🥅',max:5,cost:[300,700,1200,2000,3200],min:[2,4,8,12,18],seats:[1500,4000,8000,12000,16000],d:'יציע מאחורי השער הימני.'},
 roof:{n:'גג',ico:'⛱️',max:3,cost:[700,1400,2400],min:[5,10,16],d:'רמה 1 מכסה את היציע המרכזי, רמה 2 את כל היציעים, ורמה 3 מוסיפה פס תאורה בצבע הקבוצה לאורך שולי הגג. הרעש נשאר בפנים: ‎+0.5% ליתרון הביתיות לכל רמה.'},
 lights:{n:'עמודי תאורה',ico:'💡',max:4,cost:[300,600,1000,1600],min:[1,3,6,10],d:'למשחקי ערב. ברמה 4: עמודים גבוהים במיוחד ופסי תאורה מתחת לגג. כל רמה מוסיפה ‎+5 להכנסות ממשחק בית.'},
 screen:{n:'מסך ענק',ico:'📺',max:3,cost:[350,800,1500],min:[2,5,9],d:'מסך תוצאות מעל יציע שער. ברמה 3 יש מסך שני מעל יציע השער השני. כל רמה: ‎+1% ליתרון הביתיות ו־‎+5 להכנסות.'},
 vip:{n:'תאי VIP',ico:'🥂',max:3,cost:[600,1200,2200],min:[4,8,14],d:'תאי זכוכית על גג היציע המרכזי, וברמה 3 גם ביציע ממול. ‎+15 להכנסות (ברמה 2: ‎+35, ברמה 3: ‎+60).'},
 shop:{n:'חנות אוהדים',ico:'🛍️',max:3,cost:[250,600,1200],min:[1,3,6],d:'חולצות, צעיפים ודגלים. ‎+10 להכנסות (ברמה 2: ‎+25, וברמה 3 מגה־סטור: ‎+45).'}};
Object.assign(SPARTS,{
 corner:{n:'פינות היציע',ico:'📐',max:3,cost:[900,1800,3000],min:[6,12,18],seats:[2000,5000,9000],d:'סוגרים את הפינות בין היציעים, והאצטדיון הופך לקערה אחת. המקומות מתחלקים בין הפינות שאפשר לבנות. רמה 3 עולה גבוה רק ליד יציעים ברמה 4 ומעלה.'},
 fire:{n:'מערכת זיקוקים',ico:'🎆',max:2,cost:[450,900],min:[2,5],d:'זיקוקים מעל היציעים אחרי כל גול שלכם במשחק בית. ברמה 2 המופע כפול. ‎+5 להכנסות לכל רמה.'},
 dress:{n:'מנהרה וחדרי הלבשה',ico:'🚪',max:3,cost:[400,900,1600],min:[3,6,10],d:'השחקנים מתכוננים כמו מקצוענים: במשחקי בית הם מתעייפים לאט יותר (‎-8% לכל רמה). ברמה 3 נוספים ספסלי מחליפים מקורים.'},
 park:{n:'חניון',ico:'🅿️',max:3,cost:[300,700,1300],min:[2,4,8],d:'קל יותר להגיע: ‎+10% קהל לכל רמה (עד מספר המקומות). ברמה 3 נבנה גם חניון קומות.'},
 food:{n:'דוכני אוכל',ico:'🌭',max:3,cost:[250,550,1000],min:[1,3,6],d:'פלאפל, נקניקיות ושתייה ברחבה. ‎+8 להכנסות (ברמה 2: ‎+18, ברמה 3: ‎+30).'},
 museum:{n:'מוזיאון המועדון',ico:'🏛️',max:3,cost:[600,1200,2000],min:[4,8,12],d:'גביעים, חולצות ותמונות מההיסטוריה. ‎+10 להכנסות (ברמה 2: ‎+20, וברמה 3 אגף חדש עם מגדל גביעים: ‎+35).'},
 statue:{n:'פסל אגדת המועדון',ico:'🗿',max:2,cost:[800,1500],min:[4,8],d:'פסלי זהב ברחבה הראשית. האוהדים מתמלאים גאווה: ‎+1% ליתרון הביתיות לכל פסל.'},
 train:{n:'מגרש אימונים צמוד',ico:'⚽',max:3,cost:[500,1000,1800],min:[3,6,10],d:'מגרש קטן ליד האצטדיון: האימון היומי שווה ‎+2 יותר לכל רמה. ברמה 3 נבנה לידו בניין אקדמיה.'},
 crew:{n:'צוות בנייה',ico:'👷',max:3,cost:[500,1000,1800],min:[2,4,7],d:'עוד פועלים: כל בנייה מהירה יותר (‎-20%, ברמה 2: ‎-35%, ברמה 3: ‎-45%).'},
 grass:{n:'דשא היברידי וממטרות',ico:'🌱',max:3,cost:[400,800,1400],min:[2,4,7],d:'דשא מקצועי עם ממטרות אוטומטיות. במשחקי בית פציעה מורידה לשחקן פחות כוח: ‎1 פחות לכל רמה.'},
 solar:{n:'פאנלים סולאריים',ico:'☀️',max:2,cost:[500,1000],min:[3,6],d:'פאנלים על גג האצטדיון: רמה 1 על הגג של היציע המרכזי, רמה 2 על כל הגגות. חשמל ירוק וזול: ‎+8 להכנסות לכל רמה.'},
 rail:{n:'תחנת רכבת קלה',ico:'🚋',max:2,cost:[900,1700],min:[5,10],d:'קו רכבת קלה עם תחנה ליד האצטדיון: ‎+15% קהל לכל רמה (עד מספר המקומות). ברמה 2 הרכבת ארוכה יותר.'},
 gate:{n:'שער כניסה מפואר',ico:'🎟️',max:2,cost:[400,900],min:[2,5],d:'קשת כניסה עם שם האצטדיון ומחסומי כרטיסים: ‎+5% קהל לכל רמה.'},
 hotel:{n:'מלון המועדון',ico:'🏨',max:3,cost:[800,1500,2500],min:[5,9,14],d:'מגדל מלון ליד האצטדיון, עם חדרים שמשקיפים על המגרש. כל רמה מוסיפה קומות: ‎+12 להכנסות (ברמה 2: ‎+28, ברמה 3: ‎+45).'},
 blimp:{n:'ספינת אוויר',ico:'🎈',max:1,cost:[1200],min:[6],d:'ספינת אוויר עם שם הקבוצה מרחפת מעל האצטדיון. נותני החסות משלמים: ‎+15 להכנסות.'}});
const SP_GROUPS=[['stand','יציעים',['main','east','north','south','corner']],['in','בתוך האצטדיון',['roof','lights','screen','vip','fire','dress','grass','solar']],
  ['out','מסביב לאצטדיון',['shop','food','park','rail','gate','museum','statue','train','hotel','blimp']],['team','צוות',['crew']]];
const ST_MOW={stripes:'פסים',checks:'משבצות',diag:'אלכסון',circles:'עיגולים'};
const ST_SEATS={blocks:'משבצות',stripes:'פסים',solid:'צבע אחד',checker:'שחמט',letter:'ראשי תיבות על היציע'};
const ST_STANDS=['main','east','north','south'];
function stadOf(p){
  if(!p.stad){const c=p.club||{},lv=(c.fac||{}).stadium||0;p.stad={name:String(c.st||('אצטדיון '+p.team)).slice(0,24),parts:lv?{main:Math.min(3,lv)}:{},build:null}}
  return p.stad;
}
const stLv=(p,k)=>stadOf(p).parts[k]||0;
const hasStad=p=>stLv(p,'main')>0;
const stCornersL=L=>[[-1,1],[1,1],[-1,-1],[1,-1]].filter(([sx,sy])=>(L[sy>0?'main':'east']||0)&&(L[sx<0?'north':'south']||0));
const stCorners=p=>stCornersL(stadOf(p).parts);
const stCapL=L=>ST_STANDS.reduce((n,k)=>n+(L[k]?SPARTS[k].seats[Math.min(SPARTS[k].max,L[k])-1]:0),0)+(L.corner?Math.round(SPARTS.corner.seats[Math.min(3,L.corner)-1]*stCornersL(L).length/4):0);
const stCap=p=>stCapL(stadOf(p).parts);
const stAtt=p=>Math.min(stCap(p),Math.round(stCap(p)*stFill(p)*(1+.1*stLv(p,'park')+.15*stLv(p,'rail')+.05*stLv(p,'gate'))));
function stFill(p){const h=((p.club||{}).hist||[]).slice(-5);const f=h.length?h.reduce((n,x)=>n+(x.r==='w'?1:x.r==='d'?.5:0),0)/h.length:.6;return .5+.45*f}
const stIncomeFor=(p,att)=>Math.round(att/500)+5*stLv(p,'lights')+5*stLv(p,'screen')+[0,15,35,60][stLv(p,'vip')]+[0,10,25,45][stLv(p,'shop')]+[0,8,18,30][stLv(p,'food')]+[0,10,20,35][stLv(p,'museum')]+5*stLv(p,'fire')
  +[0,12,28,45][stLv(p,'hotel')]+8*stLv(p,'solar')+15*stLv(p,'blimp');
const stBonusL=(L,att)=>.02+.03*Math.min(1,att/30000)+.005*(L.roof||0)+.01*(L.screen||0)+.01*(L.statue||0);
const stHomeBonus=(p,att)=>stBonusL(stadOf(p).parts,att);
function stNeed(p,k){const m=stLv(p,'main');if(k==='main'||k==='crew')return '';if(!m)return 'קודם בונים יציע מרכזי';
  if((k==='roof'||k==='vip')&&m<2)return 'צריך יציע מרכזי ברמה 2';
  if(k==='screen'&&!stLv(p,'north')&&!stLv(p,'south'))return 'צריך קודם יציע שער';
  if(k==='corner'&&(m<2||!stCorners(p).length))return 'צריך יציע מרכזי ברמה 2 ויציע שער';
  if(k==='solar'&&!stLv(p,'roof'))return 'צריך קודם גג';if(k==='solar'&&stLv(p,'solar')===1&&stLv(p,'roof')<2)return 'לרמה 2 צריך גג ברמה 2';
  if(k==='vip'&&stLv(p,'vip')===2&&stLv(p,'east')<2)return 'לרמה 3 צריך יציע ממול ברמה 2';return ''}
const stProg=b=>b?Math.max(0,Math.min(1,(Date.now()-b.t0)/(b.t1-b.t0))):0;
const stRushCost=b=>Math.max(10,Math.ceil((b.t1-Date.now())/6000));
const mmss=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

/* ---------- home and away ----------
   Both stadiums count. At home you play in yours (your crowd, your bonus); away you play in the opponent's:
   a friend's real stadium (shared on their league row as `stad`), or an AI team's stadium that grows with
   its strength. The bigger and louder the home stadium, the bigger its home advantage. */
const ST_SUM=Object.keys(SPARTS);
// What the league table shares about your stadium (published with the league row)
function stadSummary(p){
  if(!p||!hasStad(p))return null;const L={};ST_SUM.forEach(k=>{if(stLv(p,k))L[k]=stLv(p,k)});
  const s=stadOf(p);return {n:s.name,L,cap:stCap(p),att:stAtt(p),seat:s.seat||'blocks',mow:s.mow||'stripes'};
}
window.stadSummary=stadSummary;
// AI teams: the stronger the team, the bigger the stadium
function aiStad(i){
  const n=typeof OPP!=='undefined'?OPP.length:8,m=Math.min(5,1+Math.floor(i*5/n)),L={main:m,lights:Math.min(4,m)};
  if(m>1){L.east=m-1;L.screen=Math.min(3,m-1)}if(m>2){L.north=L.south=m-2;L.roof=Math.min(3,m-2)}if(m>3){L.vip=m-3;L.corner=m-3}if(m>4)L.statue=1;
  const cap=stCapL(L);return {n:'אצטדיון '+(OPP[i]?OPP[i].name:''),L,cap,att:Math.round(cap*(.7+.04*i))};
}
// The opponent's stadium for the current match (null = they have none)
function oppStad(o){
  if(!o)return null;if(o.kind==='ai')return aiStad(o.i);
  const s=o.st;if(!s||!s.L||!s.L.main)return null;const cap=stCapL(s.L);
  return {n:String(s.n||('אצטדיון '+o.name)).slice(0,24),L:s.L,cap,att:Math.min(cap,Math.max(0,+s.att||0))};
}
function venueFor(p,o){
  const mine=hasStad(p),theirs=!!oppStad(o);if(!mine&&!theirs)return 'neutral';
  if(o.venue)return o.venue==='home'&&mine?'home':o.venue==='away'&&theirs?'away':'neutral';   // cup ties have a set venue
  let turn;if(o.kind==='ai')turn=(o.i+p.season)%2===0;else{const ls=(p.lstats||{})[o.code]||{w:0,d:0,l:0};turn=(ls.w+ls.d+ls.l)%2===0}
  if(turn)return mine?'home':'neutral';   // your home game, but you have no stadium yet
  return theirs?'away':'neutral';
}
function venueTag(i){const p=cur();if(!p)return '';const v=venueFor(p,{kind:'ai',i});
  return v==='home'?'🏠 בית · ':v==='away'?`✈️ חוץ (${fmt(aiStad(i).cap)} מקומות) · `:''}
// The stadium being played in: levels, colour, name, crowd
function venueStad(){
  if(!M||!M.venue||M.venue==='neutral')return null;const p=cur();
  if(M.venue==='home')return {L:stadOf(p).parts,col:safeColor(p.color),name:M.stadName,team:p.team,cap:stCap(p)};
  const o=M.ost;return o?{L:o.L,col:safeColor(M.opp.c),name:o.n,team:M.opp.name,cap:o.cap}:null;
}
function stadMatchStart(){
  const p=cur();M.ost=oppStad(M.opp);M.venue=venueFor(p,M.opp);M.att=0;
  if(M.venue==='home'){const cap=stCap(p);M.att=Math.min(cap,Math.round(stAtt(p)*(.95+Math.random()*.1)));M.stadName=stadOf(p).name}
  if(M.venue==='away'){M.att=Math.min(M.ost.cap,Math.round(M.ost.att*(.95+Math.random()*.1)));M.stadName=M.ost.n}
  if(M.venue!=='neutral')setTimeout(()=>{if(M&&!M.over&&!M.chance)comm(M.venue,M.venue==='home'?M.stadName:M.opp.name)},6500);
}
// The away side is hurt more by a big, loud stadium; the home side gets that stadium's own bonus
const awayPenalty=att=>.01+.02*Math.min(1,att/30000);
function venueMod(side){
  if(!M||!M.venue||M.venue==='neutral')return 0;
  if(M.venue==='home')return side?-awayPenalty(M.att):stHomeBonus(cur(),M.att);
  return side?stBonusL(M.ost.L,M.att):-((cur().items&&cur().items.bus)?0:awayPenalty(M.att));   // the team bus: you arrive fresh, no away penalty
}
function stadIncome(){return M&&M.venue==='home'?stIncomeFor(cur(),M.att):0}
function venueStrip(){
  if(!M)return '';const v=M.venue,p=cur(),pc=x=>Math.round(x*100);
  if(v==='home'){const o=M.ost;return `<div class="venue home">🏠 משחק בית · <b>${esc(M.stadName)}</b> · <span class="num">${fmt(M.att)}</span> צופים · לכם ‎+${pc(stHomeBonus(p,M.att))}%, ליריבה ‎-${pc(awayPenalty(M.att))}%${o?` <small>(האצטדיון שלהם: ${fmt(o.cap)} מקומות)</small>`:''}</div>`}
  if(v==='away')return `<div class="venue away">✈️ משחק חוץ ב<b dir="auto">${esc(M.stadName)}</b> · <span class="num">${fmt(M.att)}</span> צופים נגדכם · להם ‎+${pc(stBonusL(M.ost.L,M.att))}%, לכם ‎-${pc(awayPenalty(M.att))}%${hasStad(p)?` <small>(שלכם: ${fmt(stCap(p))} מקומות)</small>`:''}</div>`;
  if(M.opp.kind==='cup'&&M.opp.venue==='neutral')return `<div class="venue">🏆 גמר הגביע במגרש ניטרלי: לאף קבוצה אין יתרון ביתיות.</div>`;
  if(hasStad(p)||M.ost)return `<div class="venue">⚪ מגרש ניטרלי: ${hasStad(p)?'ליריבה אין אצטדיון, אז אין משחק חוץ.':'אין לכם עדיין אצטדיון, אז משחק הבית שלכם נערך במגרש ניטרלי.'}</div>`;
  return `<div class="venue">⚪ מגרש ניטרלי. בונים אצטדיון בלשונית הקבוצה, ואז יש משחקי בית וחוץ.</div>`;
}
// The far stand in the broadcast view: your stadium at home, a full stadium in the opponent's colours away
function stadBg(g,V){
  const S=venueStad();if(!S)return;
  const {w,st}=V,L=S.L,col=S.col,lv=Math.min(5,L.main||0),rows=[0,3,5,7,7,7][lv],ry0=st*.16,rh=(st-ry0)/7,top=ry0+(7-rows)*rh;
  const roof=L.roof||0,lamps=[0,2,4,6,8][Math.min(4,L.lights||0)];
  let gr=g.createLinearGradient(0,0,0,st);gr.addColorStop(0,'#081428');gr.addColorStop(1,'#1d3a5c');g.fillStyle=gr;g.fillRect(0,0,w,st);
  for(let i=0;i<40;i++){g.fillStyle='rgba(255,255,255,'+(.3+(i*37%10)/20)+')';g.fillRect((i*97%100)/100*w,(i*53%100)/100*top*.9,1.2,1.2)}
  if(rows<7){g.fillStyle='#3b4652';g.fillRect(0,top-rh*.5,w,rh*.5)}
  for(let r=7-rows;r<7;r++){const y=ry0+r*rh;g.fillStyle=r%2?'#25303c':'#2b3846';g.fillRect(0,y,w,rh+1);
    const n=Math.round(w/7);for(let i=0;i<n;i++){g.fillStyle=(Math.floor(i/6)+r)%2?col:'rgba(255,255,255,.55)';g.globalAlpha=.55;g.fillRect(i*w/n+1,y+rh*.55,w/n-2,rh*.35);g.globalAlpha=1}}
  if(roof){g.fillStyle='rgba(18,24,32,.96)';g.fillRect(0,0,w,Math.max(ry0*.9,top-rh*1.6));g.strokeStyle='rgba(160,175,190,.35)';g.lineWidth=1;
    for(let x=0;x<w;x+=w/24){g.beginPath();g.moveTo(x,0);g.lineTo(x+w/48,Math.max(ry0*.9,top-rh*1.6));g.stroke()}
    g.fillStyle=col;g.fillRect(0,Math.max(ry0*.9,top-rh*1.6)-2,w,2)}
  const ly=roof?Math.max(ry0*.5,top-rh*2.2):Math.max(4,top-rh*1.6);
  for(let i=0;i<lamps;i++){const lx=w*(i+.5)/lamps;gr=g.createRadialGradient(lx,ly,1,lx,ly,w*.06);gr.addColorStop(0,'rgba(255,250,225,.95)');gr.addColorStop(.12,'rgba(255,245,200,.5)');gr.addColorStop(1,'rgba(255,245,200,0)');
    g.fillStyle=gr;g.fillRect(lx-w*.06,ly-w*.06,w*.12,w*.12);g.fillStyle='#fffbe8';g.fillRect(lx-w*.012,ly-2,w*.024,4)}
  const scr=L.screen||0;
  if(scr){const sw=w*(.13+.04*scr),sh=st*.34,sx=w*.5-sw/2,sy=Math.max(2,Math.min(top-sh-2,st*.08));
    g.fillStyle='#0a0d12';g.fillRect(sx-2,sy-2,sw+4,sh+4);gr=g.createLinearGradient(0,sy,0,sy+sh);gr.addColorStop(0,'#1d2a44');gr.addColorStop(1,'#0e1626');g.fillStyle=gr;g.fillRect(sx,sy,sw,sh);
    g.fillStyle='#fff';g.font=`800 ${Math.round(sh*.34)}px Rubik,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
    g.fillText(S.team,w/2,sy+sh*.36);g.fillStyle=col;g.fillRect(sx+sw*.2,sy+sh*.68,sw*.6,sh*.1)}
  if(L.vip){const vy=top+rh*.15,vw=w*(L.vip>1?.5:.32);g.fillStyle='rgba(120,180,230,.75)';g.fillRect(w/2-vw/2,vy,vw,rh*.7);
    g.fillStyle='rgba(255,236,170,.9)';for(let x=w/2-vw/2+3;x<w/2+vw/2-3;x+=8)g.fillRect(x,vy+rh*.2,4,rh*.3)}
  // the stadium name on a board at the front of the stand
  const bh=Math.max(7,Math.round((V.top-st)*.5)),bw=w*.32;g.fillStyle=col;g.fillRect(w/2-bw/2,st,bw,bh);
  g.fillStyle='#fff';g.font=`800 ${Math.max(6,Math.round(bh*.62))}px Rubik,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
  g.fillText(S.name,w/2,st+bh/2+.5,bw-6);g.direction='ltr';
}
function stadCrowd(crowd){
  const S=venueStad();if(!S)return crowd;
  const rows=[0,3,5,7,7,7][Math.min(5,S.L.main||0)],fill=Math.min(1,M.att/Math.max(1,S.cap));
  // home fans wear the home colour; in away games a small block of your travelling fans sits on the right
  const away=M.venue==='away',mine=safeColor(cur().color);
  return crowd.filter(cr=>cr.r>=7-rows&&Math.random()<fill).map((cr,i)=>({...cr,c:away&&cr.x>.84?(i%3?mine:'#ffffff'):i%10<6?S.col:i%10<8?'#ffffff':cr.c}));
}

/* ---------- 3D model of the stadium ---------- */
const SV={yaw:-.55,el:.42,R:230,auto:true,night:false,drag:null,key:'',scene:null,last:0,raf:0,lamps:[]};
const ST_X0=57,ST_Y0=39,ST_RD=1.9,ST_RH=1.15,ST_ROWS=[0,8,13,19,24,28];
const ST_LEN={main:[0,72,94,112,112,112],east:[0,72,94,112,112,112],north:[0,42,58,74,74,74],south:[0,42,58,74,74,74]};
const LIGHT=(()=>{const v=[-.45,-.55,.7],l=Math.hypot(...v);return v.map(x=>x/l)})();
const hexRgb=h=>{h=safeColor(h).slice(1);if(h.length<6)h=h.split('').map(c=>c+c).join('');const n=parseInt(h.slice(0,6),16);return[n>>16&255,n>>8&255,n&255]};
const cmul=(c,k)=>c.map(x=>Math.max(0,Math.min(255,Math.round(x*k))));
const rgbs=(c,a)=>a!=null&&a<1?`rgba(${c[0]},${c[1]},${c[2]},${a})`:`rgb(${c[0]},${c[1]},${c[2]})`;
const sub3=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm3=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};
// A face is shaded once (sun from the upper left); the night colour is darker unless it glows
function face(out,v,c,o={}){
  const n=norm3(cross3(sub3(v[1],v[0]),sub3(v[2],v[0]))),k=.62+.38*Math.abs(dot3(n,LIGHT));
  out.push({t:'f',v,d:rgbs(cmul(c,o.flat?1:k),o.a),n:rgbs(cmul(c,o.glow?1:(o.flat?1:k)*(o.nk||.38)),o.a),nrm:o.nrm});
}
function box(out,x0,y0,z0,x1,y1,z1,c,o){o=o||{};
  face(out,[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],c,{...o,nrm:[0,0,1]});
  face(out,[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],c,{...o,nrm:[0,-1,0]});face(out,[[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],c,{...o,nrm:[0,1,0]});
  face(out,[[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],[x0,y0,z1]],c,{...o,nrm:[-1,0,0]});face(out,[[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],c,{...o,nrm:[1,0,0]});
}
const line=(out,a,b,c,w)=>out.push({t:'l',a,b,c,w:w||1});
const sprite=(out,p,draw)=>out.push({t:'s',p,draw});
// stand frame: u along the touchline, v away from the pitch, z up
function standMap(k){
  return k==='main'?(u,v,z)=>[u,ST_Y0+v,z]:k==='east'?(u,v,z)=>[-u,-(ST_Y0+v),z]:k==='north'?(u,v,z)=>[-(ST_X0+v),-u,z]:(u,v,z)=>[ST_X0+v,u,z];
}
const CONC=[176,176,170],CONC2=[146,146,140],RISER=[112,118,128],FAC1=[208,210,214];
function seatMask(text,S,R){const c=document.createElement('canvas');c.width=S;c.height=R;const g=c.getContext('2d');g.fillStyle='#fff';
  g.font=`900 ${Math.round(R*1.05)}px Rubik,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillText(text,S/2,R*.55,S*.92);
  const d=g.getImageData(0,0,S,R).data;return (s,r)=>d[((R-1-r)*S+s)*4+3]>110}
function seatColor(pat,s,r,col,mask){
  if(pat==='stripes')return r%2?col:[236,236,232];if(pat==='solid')return cmul(col,r%2?1:.94);if(pat==='checker')return (s+r)%2?col:cmul(col,.55);
  if(mask)return mask(s,r)?[245,245,240]:col;return cmul((s+(r>>2))%2?col:cmul(col,.78),r%2?1:.92)}
function addStand(out,k,lv,rows,uf,col){
  if(!lv||!rows)return;const pat=SV.seat||'blocks',L=ST_LEN[k][lv],m=standMap(k),h=L/2,lt=pat==='letter'&&k==='main'&&uf>=rows;
  const S=lt?Math.round(L/3):Math.max(4,Math.round(L/9)),mask=lt?seatMask(SV.initials||'',S,rows):null;
  for(let r=0;r<rows;r++){const v0=r*ST_RD,v1=v0+ST_RD,z0=r*ST_RH,z1=z0+ST_RH,raw=r>=uf;
    for(let s=0;s<S;s++){const u0=-h+L*s/S,u1=-h+L*(s+1)/S;
      const seat=raw?CONC:seatColor(pat,s,r,col,mask);
      face(out,[m(u0,v0,z1),m(u1,v0,z1),m(u1,v1,z1),m(u0,v1,z1)],seat);
      face(out,[m(u0,v0,z0),m(u1,v0,z0),m(u1,v0,z1),m(u0,v0,z1)],raw?CONC2:(r===19&&rows>19?col:RISER))}}
  const D=rows*ST_RD,Z=rows*ST_RH;
  for(let s=0;s<S;s++){const u0=-h+L*s/S,u1=-h+L*(s+1)/S;
    face(out,[m(u0,D,0),m(u1,D,0),m(u1,D,Z-1),m(u0,D,Z-1)],uf<rows?CONC2:FAC1);
    face(out,[m(u0,D,Z-1),m(u1,D,Z-1),m(u1,D,Z+.6),m(u0,D,Z+.6)],uf<rows?CONC2:col)}
  [-h,h].forEach(u=>{const pts=[m(u,0,0)];for(let r=0;r<rows;r++)pts.push(m(u,r*ST_RD,(r+1)*ST_RH),m(u,(r+1)*ST_RD,(r+1)*ST_RH));pts.push(m(u,D,Z+.6),m(u,D,0));face(out,pts,FAC1)});
  // the stadium name on the outside wall, readable from outside only
  if(uf>=rows&&SV.name){const A=m(-h*.7,D+.05,Z*.55),B=m(h*.7,D+.05,Z*.55),N=m(0,D+1,0),O=m(0,D,0),mid=m(0,D+.05,Z*.55),hz=Z,dep=m(0,D+6,Z*.55);
    sprite(out,dep,(g,P,t,cam)=>{if(!cam||(N[0]-O[0])*(cam[0]-O[0])+(N[1]-O[1])*(cam[1]-O[1])<=0)return;let a=P(A),b=P(B);const top=P([mid[0],mid[1],mid[2]+hz*.22]),mq=P(mid);if(!a||!b||!top||!mq)return;
      if(a[0]>b[0]){const x=a;a=b;b=x}const len=Math.hypot(b[0]-a[0],b[1]-a[1]),fs=Math.abs(mq[1]-top[1])*1.5;if(fs<5||len<20)return;
      g.save();g.translate(mq[0],mq[1]);g.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));g.font=`900 ${fs}px Rubik,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
      g.fillStyle=SV.night?'#ffe9a8':'#24323f';g.fillText(SV.name,0,0,len);g.restore()})}
}
// A corner of the bowl: tiers on a quarter ellipse joining a long stand to a goal stand
function addCorner(out,p,sx,sy,rowsT,rowsB,uf,col){
  const kx=sy>0?'main':'east',ky=sx<0?'north':'south',lx=stLv(p,kx),ly=stLv(p,ky);if(!lx||!ly)return null;
  const Ox=sx*ST_LEN[kx][lx]/2,Oy=sy*ST_LEN[ky][ly]/2,a0=ST_X0-Math.abs(Ox),b0=ST_Y0-Math.abs(Oy),rows=Math.min(rowsB,ST_ROWS[lx],ST_ROWS[ly]),N=6;
  const pt=(ra,rb,t,z)=>[Ox+sx*ra*Math.cos(t),Oy+sy*rb*Math.sin(t),z];
  for(let r=0;r<rows;r++){const ra0=a0+r*ST_RD,rb0=b0+r*ST_RD,ra1=ra0+ST_RD,rb1=rb0+ST_RD,z0=r*ST_RH,z1=z0+ST_RH,raw=r>=uf;
    for(let i=0;i<N;i++){const t0=i/N*Math.PI/2,t1=(i+1)/N*Math.PI/2;
      face(out,[pt(ra0,rb0,t0,z1),pt(ra0,rb0,t1,z1),pt(ra1,rb1,t1,z1),pt(ra1,rb1,t0,z1)],raw?CONC:seatColor(SV.seat==='letter'?'blocks':SV.seat||'blocks',i,r,col));
      face(out,[pt(ra0,rb0,t0,z0),pt(ra0,rb0,t1,z0),pt(ra0,rb0,t1,z1),pt(ra0,rb0,t0,z1)],raw?CONC2:RISER)}}
  const ra=a0+rows*ST_RD,rb=b0+rows*ST_RD,Z=rows*ST_RH;
  if(rows)for(let i=0;i<N;i++){const t0=i/N*Math.PI/2,t1=(i+1)/N*Math.PI/2;face(out,[pt(ra,rb,t0,0),pt(ra,rb,t1,0),pt(ra,rb,t1,Z-1),pt(ra,rb,t0,Z-1)],uf<rows?CONC2:FAC1);face(out,[pt(ra,rb,t0,Z-1),pt(ra,rb,t1,Z-1),pt(ra,rb,t1,Z+.6),pt(ra,rb,t0,Z+.6)],uf<rows?CONC2:col)}
  const top=Math.min(rowsT,ST_ROWS[lx],ST_ROWS[ly]);
  for(let r=rows;r<top;r++)for(let i=0;i<N;i++){const t0=i/N*Math.PI/2,t1=(i+1)/N*Math.PI/2;line(out,pt(a0+(r+1)*ST_RD,b0+(r+1)*ST_RD,t0,(r+1)*ST_RH),pt(a0+(r+1)*ST_RD,b0+(r+1)*ST_RD,t1,(r+1)*ST_RH),'rgba(255,255,255,.7)',1)}
  const ex=a0+Math.max(rows,top)*ST_RD+6,ey=b0+Math.max(rows,top)*ST_RD+6;return [Ox+sx*ex*.72,Oy+sy*ey*.72];
}
function addScaffold(out,k,lv,rows,rowsT){
  const L=ST_LEN[k][lv],m=standMap(k),h=L/2,D=rows*ST_RD+.9,ZT=rowsT*ST_RH+1.5,nb=Math.max(4,Math.round(L/4.5));
  for(let i=0;i<=nb;i++){const u=-h+L*i/nb;line(out,m(u,D,0),m(u,D,ZT),'#a9b2bc',1.2);line(out,m(u,D+1.2,0),m(u,D+1.2,ZT),'#a9b2bc',1.2);
    for(let z=2;z<=ZT;z+=2.2){if(i<nb){const u1=-h+L*(i+1)/nb;line(out,m(u,D+1.2,z),m(u1,D+1.2,z),z%4.4<2.2?'#e8892a':'#a9b2bc',1.4);if((i+Math.round(z))%3===0)line(out,m(u,D+1.2,z-2.2),m(u1,D+1.2,z),'#8d96a0',.8)}}}
  // the outline of what is being built
  [-h,h].forEach(u=>{for(let r=rows;r<rowsT;r++){line(out,m(u,r*ST_RD,(r+1)*ST_RH),m(u,(r+1)*ST_RD,(r+1)*ST_RH),'rgba(255,255,255,.75)',1);line(out,m(u,(r+1)*ST_RD,(r+1)*ST_RH),m(u,(r+1)*ST_RD,(r+2)*ST_RH),'rgba(255,255,255,.75)',1)}});
  for(let i=0;i<10;i++){const u=-h+L*(i+.5)/10;box(out,...(()=>{const a=m(u-1.2,-1.2,0),b=m(u+1.2,-.6,0);return[Math.min(a[0],b[0]),Math.min(a[1],b[1]),0,Math.max(a[0],b[0]),Math.max(a[1],b[1]),.9]})(),i%2?[240,120,30]:[245,245,245])}
}
function addRoof(out,k,lv,frac,col,glow){
  if(!lv)return;const L=ST_LEN[k][lv],m=standMap(k),rows=ST_ROWS[lv],D=rows*ST_RD,Z=rows*ST_RH+4.5,h=L/2,S=Math.max(4,Math.round(L/9)),end=-h+L*frac;
  for(let s=0;s<S;s++){const u0=-h+L*s/S,u1=Math.min(end,-h+L*(s+1)/S);if(u1<=u0)break;
    face(out,[m(u0,-3,Z),m(u1,-3,Z),m(u1,D+.6,Z+1.4),m(u0,D+.6,Z+1.4)],[226,230,236],{a:.93});
    face(out,[m(u0,-3,Z-.9),m(u1,-3,Z-.9),m(u1,-3,Z),m(u0,-3,Z)],col,glow?{glow:1,flat:1}:{})}
  if(frac>=1&&SV.lightLv>=4)for(let u=-h+8;u<h-4;u+=16)SV.strips.push(m(u,-1,Z-1.6));
  for(let u=-h;u<=end;u+=12){line(out,m(u,D,Z-4.5),m(u,D+.6,Z+1.4),'#59626e',2.4);line(out,m(u,D+.6,Z+1.4),m(u,-3,Z),'#7a8491',1.2);line(out,m(u,D,Z-4.5),m(u,-3,Z-.9),'#7a8491',.9)}
}
const ST_TOWERS=[[-(ST_X0+9),ST_Y0+9],[ST_X0+9,ST_Y0+9],[-(ST_X0+9),-(ST_Y0+9)],[ST_X0+9,-(ST_Y0+9)]];
function addTower(out,x,y,H){
  box(out,x-.7,y-.7,0,x+.7,y+.7,H,[150,156,164]);
  for(let z=4;z<H-2;z+=4)line(out,[x-.7,y-.7,z],[x+.7,y+.7,z+4],'#7d8590',.7);
  const dx=-Math.sign(x),dy=-Math.sign(y);box(out,x-3.5,y-.6,H,x+3.5,y+.6,H+4,[90,96,104]);
  face(out,[[x-3.3,y+dy*.65,H+.3],[x+3.3,y+dy*.65,H+.3],[x+3.3,y+dy*.65,H+3.7],[x-3.3,y+dy*.65,H+3.7]],[255,248,214],{glow:1,flat:1});
  SV.lamps.push([x+dx*2,y+dy*2,H+2]);
}
function addScreen(out,k,lv,lvS,team,col){
  const m=standMap(k),rows=ST_ROWS[lv],D=rows*ST_RD,Z=rows*ST_RH+.6,hw=lvS>1?12:8,hh=lvS>1?10:7.5;
  const a=m(-hw,D-1.4,Z),b=m(hw,D,Z+hh);box(out,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Z,Math.max(a[0],b[0]),Math.max(a[1],b[1]),Z+hh,[40,44,52]);
  const q=[m(-hw+.6,D-1.5,Z+.6),m(hw-.6,D-1.5,Z+.6),m(hw-.6,D-1.5,Z+hh-.6),m(-hw+.6,D-1.5,Z+hh-.6)];
  sprite(out,[(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2,(q[0][2]+q[2][2])/2],(g,P)=>{const pp=q.map(P);if(pp.some(x=>!x))return;
    g.beginPath();pp.forEach((x,i)=>i?g.lineTo(x[0],x[1]):g.moveTo(x[0],x[1]));g.closePath();const gr=g.createLinearGradient(0,pp[3][1],0,pp[0][1]);gr.addColorStop(0,'#20335a');gr.addColorStop(1,'#0b1424');g.fillStyle=gr;g.fill();
    const cx=(pp[0][0]+pp[2][0])/2,cy=(pp[0][1]+pp[2][1])/2,hgt=Math.abs(pp[3][1]-pp[0][1]),wid=Math.abs(pp[1][0]-pp[0][0]);if(hgt<6||wid<12)return;
    g.fillStyle='#fff';g.font=`800 ${Math.max(6,hgt*.3)}px Rubik,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillText(team,cx,cy-hgt*.12,wid*.9);
    g.fillStyle=col;g.fillRect(cx-wid*.25,cy+hgt*.18,wid*.5,Math.max(2,hgt*.08));g.direction='ltr'});
}
function addVip(out,lvV,col,mainLv,sg=1){
  const mainRows=ST_ROWS[Math.max(2,mainLv)],D=mainRows*ST_RD,Z=mainRows*ST_RH+.6,hw=lvV>1?34:20,Y=v=>sg*(ST_Y0+v);
  box(out,-hw,Math.min(Y(D-3.2),Y(D)),Z,hw,Math.max(Y(D-3.2),Y(D)),Z+3.6,[198,202,208]);
  for(let x=-hw+1;x<hw-1;x+=4)face(out,[[x,Y(D-3.25),Z+.6],[x+3.4,Y(D-3.25),Z+.6],[x+3.4,Y(D-3.25),Z+3.1],[x,Y(D-3.25),Z+3.1]],[96,150,198],{nk:1,glow:0});
  face(out,[[-hw,Y(D-3.3),Z+3.3],[hw,Y(D-3.3),Z+3.3],[hw,Y(D-3.3),Z+3.6],[-hw,Y(D-3.3),Z+3.6]],col);
}
function addShop(out,lvS,col,frac){
  const x=100,y=-80,big=lvS>2,H=(big?12:lvS>1?8:4.5)*frac,W2=big?10:7;if(H<.3)return;
  box(out,x-W2,y-5,0,x+W2,y+5,H,[236,232,224]);
  if(big&&frac>=1){for(let z=4.5;z<H-1;z+=3.5)face(out,[[x-W2+1,y+5.05,z],[x+W2-1,y+5.05,z],[x+W2-1,y+5.05,z+2],[x-W2+1,y+5.05,z+2]],[120,170,210],{nk:1.4,glow:0});
    sprite(out,[x,y+5.2,H-1.4],(g,P)=>{const q=P([x,y+5.2,H-1.4]);if(!q)return;const f=Math.max(6,q[2]*3);g.font=`900 ${f}px Rubik,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.direction='ltr';g.fillStyle=SV.night?'#ffe9a8':'#fff';g.fillText('MEGASTORE',q[0],q[1])})}
  face(out,[[x-6,y-5.05,.3],[x-1,y-5.05,.3],[x-1,y-5.05,Math.min(H-.5,3)],[x-6,y-5.05,Math.min(H-.5,3)]],[120,170,210],{nk:1.4});
  if(frac>=1){box(out,x-W2-1,y-6,H,x+W2+1,y+6,H+.6,col);box(out,x+1,y-5.4,1.4,x+6,y-5.05,3.2,col)}
}
function buildScene(p,s,prog){
  const items=[],ground=[],pl=[],col=hexRgb(p.color),b=s.build,has=hasStad(p)||!!b;SV.lamps=[];SV.strips=[];
  // surroundings: grass, a concrete plaza (or a dirt building lot), the pitch and its stripes
  const gface=(v,c,nk)=>{ground.push({v,d:rgbs(c),n:rgbs(cmul(c,nk||.32))})};
  gface([[-900,-900,0],[900,-900,0],[900,900,0],[-900,900,0]],[86,140,72]);
  if(has)gface([[-(ST_X0+60),-(ST_Y0+60),0],[ST_X0+60,-(ST_Y0+60),0],[ST_X0+60,ST_Y0+60,0],[-(ST_X0+60),ST_Y0+60,0]],hasStad(p)?[196,190,178]:[156,128,92]);
  const lit=stLv(p,'lights')?.82:.36;
  gface([[-ST_X0,-ST_Y0+2,0],[ST_X0,-ST_Y0+2,0],[ST_X0,ST_Y0-2,0],[-ST_X0,ST_Y0-2,0]],[54,128,66],lit);
  const gl=stLv(p,'grass'),gA=[[62,146,74],[60,156,72],[58,164,70],[56,172,68]][gl],gB=[[52,128,64],[46,132,58],[42,138,54],[38,142,50]][gl],mow=s.mow||'stripes';
  if(mow==='stripes')for(let i=0;i<14;i++){const x0=-52.5+105*i/14,x1=x0+105/14;gface([[x0,-34,0],[x1,-34,0],[x1,34,0],[x0,34,0]],i%2?gA:gB,lit)}
  else{const NX=mow==='checks'?14:21,NY=mow==='checks'?8:14;for(let i=0;i<NX;i++)for(let j=0;j<NY;j++){const x0=-52.5+105*i/NX,x1=x0+105/NX,y0=-34+68*j/NY,y1=y0+68/NY;
    const cx=(x0+x1)/2,cy=(y0+y1)/2,on=mow==='checks'?(i+j)%2:mow==='diag'?Math.floor((i+j)/2)%2:Math.floor(Math.hypot(cx,cy*1.25)/7)%2;gface([[x0,y0,0],[x1,y0,0],[x1,y1,0],[x0,y1,0]],on?gA:gB,lit)}}
  const L=(pts)=>pl.push(pts.map(q=>[q[0],q[1],.05])),seg=(a,b,n=12)=>Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);
  L([...seg([-52.5,-34],[52.5,-34]),...seg([52.5,-34],[52.5,34]),...seg([52.5,34],[-52.5,34]),...seg([-52.5,34],[-52.5,-34])]);L(seg([0,-34],[0,34]));
  L(Array.from({length:41},(_,i)=>[9.15*Math.cos(i/40*Math.PI*2),9.15*Math.sin(i/40*Math.PI*2)]));
  [-1,1].forEach(sd=>{const X=x=>sd*(52.5-x);L([[X(0),-20.15],[X(16.5),-20.15],[X(16.5),20.15],[X(0),20.15]]);L([[X(0),-9.15],[X(5.5),-9.15],[X(5.5),9.15],[X(0),9.15]]);
    const gx=sd*52.5;line(items,[gx,-3.66,0],[gx,-3.66,2.44],'#fff',2);line(items,[gx,3.66,0],[gx,3.66,2.44],'#fff',2);line(items,[gx,-3.66,2.44],[gx,3.66,2.44],'#fff',2);
    face(items,[[gx,-3.66,2.44],[gx,3.66,2.44],[gx+sd*2,3.66,1],[gx+sd*2,-3.66,1]],[235,240,240],{a:.35,flat:1})});
  // trees outside
  for(let i=0;i<46;i++){const a=i*2.39996,r=128+(i*37%60);const x=Math.cos(a)*r*1.25,y=Math.sin(a)*r;const sz=5+(i%4);
    const has_=k=>stLv(p,k)||(b&&b.k===k),pk=Math.max(stLv(p,'park'),b&&b.k==='park'?b.lv:0),tr=Math.max(stLv(p,'train'),b&&b.k==='train'?b.lv:0);
    if(pk&&x<-100&&Math.abs(y)<(pk>2?132:95))continue;if(tr&&Math.abs(x)<(tr>2?66:48)&&y>88&&y<145)continue;
    const RC=[];if(has_('museum'))RC.push([-128,-128,-82,-98]);if(has_('statue')||has_('gate'))RC.push([-36,-130,16,-98]);if(has_('food'))RC.push([-90,-114,90,-98],[-90,96,90,112]);
    if(has_('shop'))RC.push([86,-90,114,-70]);if(has_('hotel'))RC.push([112,-130,146,-94]);if(has_('crew'))RC.push([118,84,150,110]);if(has_('rail'))RC.push([-400,-156,400,-130]);if(pk>2)RC.push([-172,86,-124,128]);
    if(RC.some(([a1,b1,a2,b2])=>x>a1&&x<a2&&y>b1&&y<b2))continue;
    sprite(items,[x,y,sz*.6],(g,P)=>{const q=P([x,y,0]),t=P([x,y,sz*1.6]);if(!q||!t)return;const rr=Math.max(1.5,(q[1]-t[1])*.42);
      g.fillStyle=SV.night?'#2a1d12':'#6b4a2b';g.fillRect(q[0]-rr*.15,t[1]+rr*.6,rr*.3,q[1]-t[1]-rr*.6);g.fillStyle=SV.night?'#173022':(i%3?'#2f7a3a':'#3d8c3f');g.beginPath();g.arc(q[0],t[1]+rr*.4,rr,0,7);g.fill()})}
  // ad boards around the pitch once there is a stadium
  if(hasStad(p))for(let i=0;i<12;i++){const x0=-50+i*100/12,c=i%2?[30,80,190]:[24,138,73];box(items,x0,35.6,0,x0+100/12-.4,36,1,c,{nk:.7});box(items,x0,-36,0,x0+100/12-.4,-35.6,1,c,{nk:.7})}
  // stands (with the one under construction growing row by row)
  ST_STANDS.forEach(k=>{const lv=stLv(p,k),bk=b&&b.k===k;
    if(bk){const R1=ST_ROWS[lv],R2=ST_ROWS[b.lv],rows=Math.max(1,R1+Math.floor((R2-R1)*prog));addStand(items,k,b.lv,rows,R1,col);addScaffold(items,k,b.lv,rows,R2)}
    else addStand(items,k,lv,ST_ROWS[lv],99,col)});
  // corners of the bowl (the floodlight towers move out behind them)
  const cl=stLv(p,'corner'),cb=b&&b.k==='corner',CR=[0,13,19,24],towerAt={};
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([sx,sy])=>{let at=null;
    if(cb){const R1=CR[cl],R2=CR[b.lv];at=addCorner(items,p,sx,sy,R2,Math.max(1,R1+Math.floor((R2-R1)*prog)),R1,col)}else if(cl)at=addCorner(items,p,sx,sy,0,CR[cl],99,col);
    if(at)towerAt[sx+','+sy]=at});
  // roof
  const roofLv=stLv(p,'roof'),rb=b&&b.k==='roof';SV.lightLv=stLv(p,'lights');
  ST_STANDS.forEach(k=>{const covered=k==='main'?roofLv>=1:roofLv>=2,lv=stLv(p,k);if(!lv)return;
    if(covered)addRoof(items,k,lv,1,col,roofLv>=3);else if(rb&&(k==='main'?b.lv===1:b.lv===2))addRoof(items,k,lv,prog,col)});
  // floodlights
  const tl=stLv(p,'lights'),tb=b&&b.k==='lights',tH=[0,34,40,48,58];
  ST_TOWERS.forEach((t0,i)=>{const need=i<2?1:2,t=towerAt[Math.sign(t0[0])+','+Math.sign(t0[1])]||t0;if(tl>=need)addTower(items,t[0],t[1],tH[tl]);
    else if(tb&&b.lv>=need)addTower(items,t[0],t[1],Math.max(3,tH[b.lv]*prog))});
  // big screen, VIP boxes, fan shop
  const scrK=stLv(p,'north')?'north':'south',sl=stLv(p,'screen');
  if(sl&&stLv(p,scrK))addScreen(items,scrK,stLv(p,scrK),Math.min(2,sl),p.team,safeColor(p.color));
  const scr2=scrK==='north'?'south':'north';if((sl>=3||(b&&b.k==='screen'&&b.lv===3&&prog>.5))&&stLv(p,scr2))addScreen(items,scr2,stLv(p,scr2),2,p.team,safeColor(p.color));
  else if(b&&b.k==='screen'&&prog>.5&&stLv(p,scrK))addScreen(items,scrK,stLv(p,scrK),Math.min(2,b.lv),p.team,safeColor(p.color));
  const vl=stLv(p,'vip');if(vl||(b&&b.k==='vip'&&prog>.4))addVip(items,Math.min(2,vl||b.lv),col,stLv(p,'main'));
  if((vl>=3||(b&&b.k==='vip'&&b.lv===3&&prog>.4))&&stLv(p,'east'))addVip(items,2,col,stLv(p,'east'),-1);
  const shl=stLv(p,'shop');if(shl)addShop(items,shl,col,1);else if(b&&b.k==='shop')addShop(items,b.lv,col,prog);
  const lvB=k=>{const lv=stLv(p,k);return b&&b.k===k?{lv:b.lv,f:prog}:lv?{lv,f:1}:null};
  let q;SV.fireZ=0;
  if(q=lvB('park'))addParking(items,ground,pl,q.lv,q.f);
  if(q=lvB('rail'))addRail(items,ground,q.lv,q.f,col);
  if(q=lvB('gate'))addGate(items,q.lv,q.f,col);
  if(q=lvB('hotel'))addHotel(items,q.lv,q.f,col);
  if(q=lvB('solar'))ST_STANDS.forEach(k=>{const lv=stLv(p,k);if(lv&&(k==='main'?roofLv>=1:roofLv>=2&&q.lv>=2))addSolar(items,k,lv,k==='main'?q.f:(b&&b.k==='solar'?q.f:1))});
  if(q=lvB('food'))addFood(items,q.lv,q.f,col);
  if(q=lvB('museum'))addMuseum(items,q.lv,q.f,col);
  if(q=lvB('statue')){addStatue(items,q.lv>1?1:q.f,0);if(q.lv>1)addStatue(items,q.f,-26)}
  if(q=lvB('train'))addTrainPitch(items,ground,pl,q.lv,q.f);
  if(q=lvB('dress'))addTunnel(items,q.lv,q.f,col);
  if(stLv(p,'fire'))addRacks(items,p);
  if(stLv(p,'crew'))addOffice(items,stLv(p,'crew'));
  // flags on the back corners of every finished stand
  ST_STANDS.forEach(k=>{const lv=stLv(p,k);if(!lv||(b&&b.k===k))return;const m=standMap(k),L=ST_LEN[k][lv],R=ST_ROWS[lv];
    [-L/2+1,L/2-1].forEach((u,j)=>{const a=m(u,R*ST_RD,R*ST_RH+.6),top=[a[0],a[1],a[2]+7];line(items,a,top,'#d9dde2',1.2);
      sprite(items,top,(g,P,t)=>{const q=P(top);if(!q)return;const f=q[2]*3.2,w=Math.sin(t/260+j+k.length)*f*.18;g.fillStyle=safeColor(p.color);g.beginPath();g.moveTo(q[0],q[1]);g.quadraticCurveTo(q[0]+f*.5,q[1]+w,q[0]+f,q[1]+f*.15+w*.5);g.lineTo(q[0],q[1]+f*.55);g.fill()})})});
  return {items,ground,pl};
}
// Where the crane, the workers and the dust go while something is being built
function siteOf(p,b){
  const st=k=>{const m=standMap(k),lv=Math.max(stLv(p,k),b.lv,1),R=ST_ROWS[lv]||8;return{c:m(ST_LEN[k][lv]*.22,R*ST_RD+9,0),w:m(-6,-4,0),top:R*ST_RH}};
  if(ST_STANDS.includes(b.k))return st(b.k);
  if(b.k==='roof'||b.k==='vip'||b.k==='solar'||b.k==='blimp')return st('main');
  if(b.k==='screen')return st(stLv(p,'north')?'north':'south');
  const SITES={corner:{c:[ST_X0+40,ST_Y0+40,0],w:[ST_X0+20,ST_Y0+22,0],top:28},park:{c:[-120,-66,0],w:[-136,0,0],top:8},food:{c:[-14,-120,0],w:[-30,-104,0],top:5},
    museum:{c:[-130,-96,0],w:[-104,-100,0],top:18},statue:{c:[20,-118,0],w:[4,-104,0],top:6},train:{c:[44,128,0],w:[0,104,0],top:8},dress:{c:[14,ST_Y0+6,0],w:[0,34,0],top:4},crew:{c:[146,110,0],w:[124,92,0],top:8},
    grass:{c:[64,0,0],w:[20,6,0],top:2},rail:{c:[60,-156,0],w:[30,-136,0],top:6},gate:{c:[26,-128,0],w:[0,-114,0],top:12},hotel:{c:[152,-96,0],w:[120,-98,0],top:36},shop:{c:[86,-104,0],w:[100,-74,0],top:12}};
  if(SITES[b.k])return SITES[b.k];
  if(b.k==='fire')return st('main');
  if(b.k==='lights'){const t=ST_TOWERS[b.lv>=2?2:0];return{c:[t[0]+(t[0]>0?-10:10),t[1]+(t[1]>0?6:-6),0],w:[t[0]*.92,t[1]*.85,0],top:30}}
  return{c:[ST_X0+12,-(ST_Y0+38),0],w:[ST_X0+24,-(ST_Y0+16),0],top:6};
}
function dynItems(p,b,t){
  const out=[];if(!b)return out;const S=siteOf(p,b),[cx,cy]=S.c,H=Math.max(34,S.top+22);
  // tower crane: lattice mast, cab, rotating jib with a trolley, a cable and a swinging load
  const w=1.3;[[-w,-w],[w,-w],[w,w],[-w,w]].forEach(o=>line(out,[cx+o[0],cy+o[1],0],[cx+o[0],cy+o[1],H],'#f2b705',1.6));
  for(let z=0;z<H;z+=3){line(out,[cx-w,cy-w,z],[cx+w,cy-w,z+3],'#d99e00',.8);line(out,[cx+w,cy+w,z],[cx-w,cy+w,z+3],'#d99e00',.8);line(out,[cx-w,cy+w,z],[cx-w,cy-w,z+3],'#d99e00',.8);line(out,[cx+w,cy-w,z],[cx+w,cy+w,z+3],'#d99e00',.8)}
  box(out,cx-1.6,cy-1.6,H,cx+1.6,cy+1.6,H+2.6,[245,190,20]);face(out,[[cx-1.65,cy-1.65,H+1],[cx+1.65,cy-1.65,H+1],[cx+1.65,cy-1.65,H+2.3],[cx-1.65,cy-1.65,H+2.3]],[150,200,235],{nk:1.2});
  const toSite=Math.atan2(-cy,-cx),a=toSite+.55*Math.sin(t/5200),ca=Math.cos(a),sa=Math.sin(a),J=40,zj=H+2.6;
  const jp=d=>[cx+ca*d,cy+sa*d,zj],jt=d=>[cx+ca*d,cy+sa*d,zj+2.2];
  line(out,jp(-13),jp(J),'#f2b705',1.8);line(out,jt(-13),jt(J*.9),'#f2b705',1.2);line(out,[cx,cy,zj+6],jt(J*.9),'#c48a00',.9);line(out,[cx,cy,zj+6],jt(-13),'#c48a00',.9);line(out,[cx,cy,zj],[cx,cy,zj+6],'#f2b705',1.6);
  for(let d=-12;d<J;d+=4)line(out,jp(d),jt(d+2),'#d99e00',.7);
  const cw=jp(-11);box(out,cw[0]-1.8,cw[1]-1.8,zj-2.2,cw[0]+1.8,cw[1]+1.8,zj,[110,114,120]);
  const td=14+20*(.5+.5*Math.sin(t/3100)),tr=jp(td),hz=Math.max(3,zj-4-(zj-10)*(.5+.5*Math.sin(t/2700+1))),sw=Math.sin(t/700)*.8,hook=[tr[0]+sw,tr[1],hz];
  line(out,tr,hook,'#333',1);box(out,hook[0]-2.5,hook[1]-.5,hz-1.2,hook[0]+2.5,hook[1]+.5,hz-.2,[230,110,30]);
  // workers in hi-vis vests and helmets
  for(let i=0;i<5+3*stLv(p,'crew');i++){const wx=S.w[0]+7*Math.sin(t/1900+i*1.7),wy=S.w[1]+(i-4)*2.2+1.5*Math.cos(t/2300+i);
    sprite(out,[wx,wy,1],(g,P,tt)=>{const q=P([wx,wy,0]),h=P([wx,wy,1.8]);if(!q||!h)return;const H2=q[1]-h[1],step=Math.sin(tt/150+i)*H2*.08;if(H2<3)return;
      g.fillStyle='#2b3440';g.fillRect(q[0]-H2*.12+step,q[1]-H2*.45,H2*.1,H2*.45);g.fillRect(q[0]+H2*.03-step,q[1]-H2*.45,H2*.1,H2*.45);
      g.fillStyle='#ff7a00';g.fillRect(q[0]-H2*.16,q[1]-H2*.82,H2*.32,H2*.4);g.fillStyle='#e8ff6a';g.fillRect(q[0]-H2*.16,q[1]-H2*.64,H2*.32,H2*.06);
      g.fillStyle='#f0c9a0';g.beginPath();g.arc(q[0],q[1]-H2*.9,H2*.1,0,7);g.fill();g.fillStyle='#ffd400';g.beginPath();g.arc(q[0],q[1]-H2*.94,H2*.11,Math.PI,0);g.fill()})}
  // dust from the site
  for(let i=0;i<7;i++){const age=((t/1000+i*.63)%4)/4,dx=S.w[0]+((i*13)%9-4)*1.6,dy=S.w[1]+((i*7)%7-3)*1.6,z=1+age*9;
    sprite(out,[dx,dy,z],(g,P)=>{const q=P([dx,dy,z]);if(!q)return;g.fillStyle=`rgba(190,170,140,${.32*(1-age)})`;g.beginPath();g.arc(q[0],q[1],(2+age*6)*q[2],0,7);g.fill()})}
  // a cement mixer driving to the site and back
  const k=(.5+.5*Math.sin(t/7000)),tx=ST_X0+70-46*k,ty=-(ST_Y0+44);
  box(out,tx-3,ty-1.3,.6,tx+3,ty+1.3,1.4,[70,74,80]);box(out,tx-4.6,ty-1.3,.6,tx-3,ty+1.3,3.2,[220,40,40]);
  box(out,tx-2.6,ty-1.1,1.4,tx+2.8,ty+1.1,3.6,[235,235,235]);line(out,[tx-2.6,ty,2.5+Math.sin(t/300)],[tx+2.8,ty,2.5-Math.sin(t/300)],'#e8892a',1.5);
  return out;
}
// Clip a polygon in camera space to the near plane, then project
function clipNear(cs,zn){const out=[];for(let i=0;i<cs.length;i++){const a=cs[i],b=cs[(i+1)%cs.length],ia=a[2]>=zn,ib=b[2]>=zn;
  if(ia)out.push(a);if(ia!==ib){const k=(zn-a[2])/(b[2]-a[2]);out.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,zn])}}return out}
function stadFrame(cv,t){
  const p=cv.id==='visitcv'?SV.vp:cur();if(!p)return;const s=stadOf(p),b=s.build,prog=stProg(b);
  const W=cv.parentElement.clientWidth,H=Math.round(Math.min(560,W<520?W*.8:W*.62)),dpr=Math.min(2,window.devicePixelRatio||1);
  if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.height=H+'px'}
  const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
  SV.seat=s.seat||'blocks';SV.name=s.name;SV.initials=String(p.team||'').trim().split(/\s+/).map(w=>w[0]).join('').slice(0,3);
  const key=JSON.stringify(s.parts)+p.color+p.team+s.name+SV.seat+(s.mow||'')+(b?b.k+b.lv+Math.floor(prog*60):'');
  if(key!==SV.key){SV.key=key;SV.scene=buildScene(p,s,prog)}
  const ce=Math.cos(SV.el),cam=[SV.R*ce*Math.sin(SV.yaw),-SV.R*ce*Math.cos(SV.yaw),SV.R*Math.sin(SV.el)+4];
  const f=norm3([-cam[0],-cam[1],4-cam[2]]),r=norm3(cross3(f,[0,0,1])),u=cross3(r,f),F=W*.95,cx=W/2,cy=H*.54,night=SV.night;
  const C=q=>{const v=[q[0]-cam[0],q[1]-cam[1],q[2]-cam[2]];return[dot3(v,r),dot3(v,u),dot3(v,f)]};
  const Pc=c=>[cx+c[0]*F/c[2],cy-c[1]*F/c[2],F/c[2]];
  const P=q=>{const c=C(q);return c[2]<1.5?null:Pc(c)};
  // sky
  let gr=g.createLinearGradient(0,0,0,H);
  if(night){gr.addColorStop(0,'#040a18');gr.addColorStop(.6,'#13254a');gr.addColorStop(1,'#1d2f4a')}else{gr.addColorStop(0,'#5fa8e8');gr.addColorStop(.55,'#bfe0f7');gr.addColorStop(1,'#e6f2e0')}
  g.fillStyle=gr;g.fillRect(0,0,W,H);
  if(night){for(let i=0;i<70;i++){g.fillStyle=`rgba(255,255,255,${.25+(i%5)/8})`;g.fillRect((i*137%997)/997*W,(i*71%613)/613*H*.5,1.3,1.3)}}
  else{g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<5;i++){const x=((i*211+t*.006)%(W+200))-100,y=H*(.06+i*.05);g.beginPath();g.ellipse(x,y,46,11,0,0,7);g.ellipse(x+28,y-6,30,10,0,0,7);g.ellipse(x-26,y-3,26,8,0,0,7);g.fill()}}
  const drawPoly=(v,fill)=>{const cs=clipNear(v.map(C),1.5);if(cs.length<3)return;g.beginPath();cs.forEach((c,i)=>{const q=Pc(c);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();g.fillStyle=fill;g.fill();g.strokeStyle=fill;g.lineWidth=.6;g.stroke()};
  const S=SV.scene;
  S.ground.forEach(o=>drawPoly(o.v,night?o.n:o.d));
  g.strokeStyle=night?(stLv(p,'lights')?'rgba(255,255,255,.75)':'rgba(255,255,255,.3)'):'rgba(255,255,255,.88)';g.lineWidth=Math.max(1,W/700);
  S.pl.forEach(pts=>{g.beginPath();let on=false;pts.forEach(q=>{const pp=P(q);if(!pp){on=false;return}on?g.lineTo(pp[0],pp[1]):g.moveTo(pp[0],pp[1]);on=true});g.stroke()});
  // everything standing up, back to front
  const list=[];
  for(const o of S.items.concat(dynItems(p,b,t),stadLife(p,t))){
    if(o.t==='f'){if(o.nrm){const v=o.v[0];if(o.nrm[0]*(cam[0]-v[0])+o.nrm[1]*(cam[1]-v[1])+o.nrm[2]*(cam[2]-v[2])<=0)continue}const cs=o.v.map(C);let z=0;for(const c of cs)z+=c[2];list.push({o,cs,z:z/cs.length})}
    else if(o.t==='l'){const a=C(o.a),bb=C(o.b);if(a[2]<1.5||bb[2]<1.5)continue;list.push({o,a,b:bb,z:(a[2]+bb[2])/2})}
    else{const c=C(o.p);if(c[2]<1.5)continue;list.push({o,z:c[2]})}}
  list.sort((x,y)=>y.z-x.z);
  for(const e of list){const o=e.o;
    if(o.t==='f'){const cs=clipNear(e.cs,1.5);if(cs.length<3)continue;g.beginPath();cs.forEach((c,i)=>{const q=Pc(c);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();
      const fl=night?o.n:o.d;g.fillStyle=fl;g.fill();g.strokeStyle=fl;g.lineWidth=.5;g.stroke()}
    else if(o.t==='l'){const a=Pc(e.a),bb=Pc(e.b);g.strokeStyle=o.c;g.lineWidth=Math.max(.5,o.w*Math.min(2.2,a[2]*.9));g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(bb[0],bb[1]);g.stroke()}
    else o.draw(g,P,t,cam)}
  // floodlights glow at night
  if(night&&SV.lamps.length){g.save();g.globalCompositeOperation='lighter';
    SV.lamps.forEach(l=>{const q=P(l);if(!q)return;const R=Math.max(14,q[2]*26);const rg=g.createRadialGradient(q[0],q[1],1,q[0],q[1],R);rg.addColorStop(0,'rgba(255,250,220,.95)');rg.addColorStop(.2,'rgba(255,240,190,.35)');rg.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=rg;g.fillRect(q[0]-R,q[1]-R,R*2,R*2)});
    (SV.strips||[]).forEach(l=>{const q=P(l);if(!q)return;const R=Math.max(5,q[2]*8);const rg=g.createRadialGradient(q[0],q[1],1,q[0],q[1],R);rg.addColorStop(0,'rgba(255,250,220,.7)');rg.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=rg;g.fillRect(q[0]-R,q[1]-R,R*2,R*2)});
    const c0=P([0,0,0]);if(c0){const R=W*.32;const rg=g.createRadialGradient(c0[0],c0[1],1,c0[0],c0[1],R);rg.addColorStop(0,`rgba(255,250,225,${Math.min(.2,.05*SV.lamps.length/2)})`);rg.addColorStop(1,'rgba(255,250,225,0)');g.fillStyle=rg;g.fillRect(c0[0]-R,c0[1]-R,R*2,R*2)}
    g.restore()}
  // a floating sign over the building site
  if(b){const st=siteOf(p,b),q=P([st.c[0],st.c[1],Math.max(34,st.top+22)+9]);if(q){const txt=`${Math.round(prog*100)}%`;g.direction="ltr";g.font=`800 ${Math.max(12,Math.min(18,W/40))}px Rubik,sans-serif`;
    const tw=g.measureText(txt).width+16;g.fillStyle='rgba(0,0,0,.65)';g.fillRect(q[0]-tw/2,q[1]-14,tw,26);g.fillStyle='#ffd400';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,q[0],q[1]-1)}}
}
function stadLoop(t){
  const cv=document.getElementById('visitcv')||document.getElementById('stadcv');if(!cv){SV.raf=0;return}SV.raf=requestAnimationFrame(stadLoop);
  if(t-SV.last<33)return;SV.last=t;
  if(SV.auto&&!SV.drag)SV.yaw+=.0022;
  stadFrame(cv,t);
  const b=cur()&&cur().stad&&cur().stad.build;
  if(b&&t-(SV.ui||0)>500){SV.ui=t;const pr=stProg(b),bar=document.getElementById('stbar'),tm=document.getElementById('sttime'),rc=document.getElementById('strush');
    if(bar)bar.style.width=(pr*100).toFixed(1)+'%';if(tm)tm.textContent=mmss(b.t1-Date.now());if(rc)rc.textContent=stRushCost(b)}
}
function stadStart(){
  const cv=document.getElementById('visitcv')||document.getElementById('stadcv');if(!cv)return;
  if(!cv._bound){cv._bound=1;
    cv.addEventListener('pointerdown',e=>{SV.drag={x:e.clientX,y:e.clientY};SV.auto=false;cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);const a=document.querySelector('[data-act="stView"][data-k="auto"]');if(a)a.setAttribute('aria-pressed','false')});
    cv.addEventListener('pointermove',e=>{if(!SV.drag)return;SV.yaw-=(e.clientX-SV.drag.x)*.008;SV.el=Math.max(.3,Math.min(1.25,SV.el+(e.clientY-SV.drag.y)*.004));SV.drag={x:e.clientX,y:e.clientY}});
    const up=()=>{SV.drag=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',up)}
  SV.key='';if(!SV.raf)SV.raf=requestAnimationFrame(stadLoop);
}

/* ---------- the stadium page ---------- */
function renderStadium(){
  const p=cur(),s=stadOf(p),has=hasStad(p),b=s.build,prog=stProg(b);
  const cap=stCap(p),att=stAtt(p),inc=has?stIncomeFor(p,att):0,adv=has?stHomeBonus(p,att):0;
  const card=k=>{const sp=SPARTS[k];const lv=stLv(p,k),max=lv>=sp.max,need=stNeed(p,k),cost=sp.cost[lv],mine=b&&b.k===k;
    const seats=sp.seats&&!max?`<br><span class="muted">מקומות: <span class="num">${fmt(lv?sp.seats[lv-1]:0)}</span> ← <span class="num">${fmt(sp.seats[lv])}</span></span>`:'';
    let btn;if(max)btn='<span class="badge on">רמה מקסימלית</span>';else if(mine)btn=`<span class="badge">🏗️ בבנייה, רמה ${b.lv}</span>`;else if(need)btn=`<span class="badge">${need}</span>`;
    else if(b)btn='<span class="badge">פרויקט אחר בבנייה</span>';else btn=buyBtn(p,'stBuild',k,cost,`${lv?'הרחבה':'בנייה'} · <span class="num">${cost}</span>`);
    return `<div class="item ${mine?'building':''}"><div class="ihead"><div class="iicon celico">${sp.ico}</div><div><b>${sp.n}</b><div class="lvl">${Array.from({length:sp.max},(_,i)=>`<i class="${i<lv?'on':''}"></i>`).join('')}<span class="muted">רמה <span class="num">${lv}</span>/${sp.max}</span></div></div></div>
     <p>${sp.d}${seats}${max?'':`<br><span class="muted">⏱️ זמן בנייה: <span class="num">${stMinutes(p,sp.min[lv])}</span> דקות</span>`}</p><div class="buyrow">${btn}</div></div>`};
  const cards=SP_GROUPS.map(([g,title,keys])=>`<h3 class="shop-group">${title}</h3><div class="shop-grid">${keys.map(card).join('')}</div>`).join('');
  const seatBox=has?`<div class="box"><h3>🎨 עיצוב המושבים</h3><p class="muted" style="margin:0 0 8px">בצבע של הקבוצה. חינם, ואפשר להחליף מתי שרוצים (גם את דוגמת הדשא).</p><div class="seatrow">${Object.entries(ST_SEATS).map(([k,n])=>`<button class="chip small" data-act="stSeat" data-k="${k}" aria-pressed="${(s.seat||'blocks')===k}">${n}</button>`).join('')}</div>
     <h3 style="margin-top:14px">🌿 דוגמת כיסוח הדשא</h3><div class="seatrow">${Object.entries(ST_MOW).map(([k,n])=>`<button class="chip small" data-act="stMow" data-k="${k}" aria-pressed="${(s.mow||'stripes')===k}">${n}</button>`).join('')}</div></div>`:'';
  const buildBox=b?`<div class="box stbuild"><div class="stbhead"><b>🏗️ בונים עכשיו: ${SPARTS[b.k].n}, רמה ${b.lv}</b><span>נשאר <b class="num" id="sttime">${mmss(b.t1-Date.now())}</b></span></div>
     <div class="stprog"><i id="stbar" style="width:${(prog*100).toFixed(1)}%"></i></div>
     <div class="buyrow" style="margin-top:8px"><span class="muted">הפועלים עובדים גם כשאתם לומדים או סוגרים את האתר.</span><button class="btn small ${p.coins>=stRushCost(b)?'primary':''}" data-act="stRush" ${p.coins>=stRushCost(b)?'':'disabled'}>⚡ לסיים עכשיו · <span class="num" id="strush">${stRushCost(b)}</span></button></div></div>`:'';
  const intro=!has&&!b?`<div class="box stintro"><h3>🏗️ עדיין אין לכם אצטדיון</h3><p style="margin:0">כרגע אתם משחקים במגרש ניטרלי. בונים יציע מרכזי, ומאותו רגע חצי מהמשחקים בליגה הם משחקי בית אצלכם (עם הקהל שלכם, יתרון ביתיות והכנסות מכרטיסים) וחצי משחקי חוץ אצל היריבה.</p></div>`:'';
  setTimeout(stadStart,0);
  return `<div class="club stadium">
   <div class="box clubhead"><div class="crest big" style="background:${safeColor(p.color)}">🏟️</div>
     <div><label class="muted" for="stadname" style="font-size:12px">שם האצטדיון</label><br><input id="stadname" class="namein" maxlength="24" value="${esc(s.name)}"></div>
     <div class="clubstats"><div><small>מקומות ישיבה</small><b class="num">${fmt(cap)}</b></div><div><small>קהל צפוי</small><b class="num">${fmt(att)}</b></div>
     <div><small>הכנסה למשחק בית</small><b class="num">${inc}</b></div><div><small>יתרון ביתיות</small><b class="num">${has?'‎+'+(adv*100).toFixed(1)+'%':'-'}</b></div></div></div>
   ${intro}
   <div class="stview"><canvas id="stadcv" aria-label="תצוגה תלת־ממדית של האצטדיון"></canvas>
     <div class="stctl"><button class="chip small" data-act="stView" data-k="night" aria-pressed="${SV.night}">${SV.night?'☀️ יום':'🌙 לילה'}</button><button class="chip small" data-act="stView" data-k="auto" aria-pressed="${SV.auto}">🔄 סיבוב</button><button class="chip small" data-act="stView" data-k="in" aria-label="זום פנימה">➕</button><button class="chip small" data-act="stView" data-k="out" aria-label="זום החוצה">➖</button></div>
     <div class="sthint">גררו כדי לסובב ולהטות</div></div>
   ${buildBox}
   ${seatBox}
   <p class="muted shop-note" style="margin-top:14px">בונים פרויקט אחד בכל פעם. הבנייה לוקחת זמן אמיתי: המנוף, הפיגומים והפועלים עובדים עד שהחלק מוכן.</p>
   ${cards}
   <div class="box"><h3>🏠 משחקי בית ✈️ משחקי חוץ</h3><p class="muted" style="margin:0">עם אצטדיון, כל יריבה בליגה היא משחק בית או משחק חוץ (רואים את זה ליד כל יריבה). <b>בבית</b>: הקהל שלכם ביציעים, ‎+2% עד ‎+7% לסיכוי לגול, ‎-2% ליריבה, והכנסות מכרטיסים. <b>בחוץ</b>: הקהל של היריבה, ‎-2% לכם ו־‎+2% לה. כמה קהל מגיע תלוי בכושר האחרון של הקבוצה.</p><p class="muted" style="margin:8px 0 0">🏟️ רוצים לראות את האצטדיון של חבר? בלשונית הליגה, בטבלת החברים, לוחצים על <b>ביקור</b>.</p></div>
  </div>`;
}
function stadCheck(){
  const p=cur();if(!p||!p.stad||!p.stad.build)return;const b=p.stad.build;if(Date.now()<b.t1)return;
  p.stad.parts={...p.stad.parts,[b.k]:b.lv};p.stad.build=null;save(p);
  toast(`🎉 ${SPARTS[b.k].n} רמה ${b.lv} מוכן!`);if(typeof confetti==='function')confetti();
  if(UI.view==='hub'&&UI.tab==='team'&&UI.teamSeg==='stadium'&&!M)render();
}
setInterval(stadCheck,1500);

Object.assign(COMM,{
  home:[['Welcome to our home stadium! The fans are loud today.','ברוכים הבאים ל{n}! הקהל הביתי מרעיש.'],['What an atmosphere at home!','איזו אווירה במשחק הבית!']],
  away:[['We play away today. The home fans are against us.','משחקים בחוץ אצל {n}. הקהל המקומי נגדנו.'],['A difficult away game.','משחק חוץ קשה.']]});
Object.assign(PUND,{
  home:{p:.9,f:()=>[['The home crowd is like an extra player.','הקהל הביתי הוא כמו שחקן נוסף.']]},
  away:{p:.9,f:()=>[['We must stay calm in a hostile stadium.','צריך להישאר רגועים באצטדיון עוין.']]}});

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="stBuild"],[data-act="stRush"],[data-act="stView"],[data-act="stSeat"],[data-act="stMow"],[data-act="visit"],[data-act="vsView"]');if(!el)return;
  const p=cur();if(!p)return;const s=stadOf(p),k=el.dataset.k;
  switch(el.dataset.act){
    case 'visit':{const m=UI.ldata&&UI.ldata.members.find(x=>x.uid===el.dataset.u);const v=m&&visitOf(m);if(!v)return;
      SV.vp=v.p;SV.key='';SV.auto=true;SV.R=230;UI.modal={type:'visit',v};renderModal();break}
    case 'vsView':{if(k==='night'){SV.night=!SV.night;SV.key='';el.setAttribute('aria-pressed',SV.night);el.textContent=SV.night?'☀️ יום':'🌙 לילה'}
      else if(k==='auto'){SV.auto=!SV.auto;el.setAttribute('aria-pressed',SV.auto)}
      else if(k==='in')SV.R=Math.max(110,SV.R-25);else if(k==='out')SV.R=Math.min(330,SV.R+25);break}
    case 'stBuild':{const sp=SPARTS[k],lv=stLv(p,k);if(!sp||s.build||lv>=sp.max||stNeed(p,k)||p.coins<sp.cost[lv])return;
      p.coins-=sp.cost[lv];const now=Date.now();s.build={k,lv:lv+1,t0:now,t1:now+stMinutes(p,sp.min[lv])*60000};save(p);SV.auto=true;render();
      toast(`🏗️ הבנייה התחילה: ${sp.n}. מוכן בעוד ${stMinutes(p,sp.min[lv])} דקות`);break}
    case 'stSeat':if(!ST_SEATS[k])return;s.seat=k;save(p);render();toast('עיצוב המושבים: '+ST_SEATS[k]);break;
    case 'stMow':if(!ST_MOW[k])return;s.mow=k;save(p);render();toast('דוגמת הדשא: '+ST_MOW[k]);break;
    case 'stRush':{const b=s.build;if(!b)return;const c=stRushCost(b);if(p.coins<c)return;p.coins-=c;b.t1=Date.now();stadCheck();break}
    case 'stView':if(k==='night'){SV.night=!SV.night;SV.key='';render()}else if(k==='auto'){SV.auto=!SV.auto;el.setAttribute('aria-pressed',SV.auto)}
      else if(k==='in')SV.R=Math.max(110,SV.R-25);else if(k==='out')SV.R=Math.min(330,SV.R+25);break;
  }
});
document.addEventListener('change',e=>{
  if(e.target.id==='stadname'){const p=cur(),v=e.target.value.trim().slice(0,24);if(p&&v){stadOf(p).name=v;if(p.club)p.club.st=v.slice(0,20);save(p);toast('שם האצטדיון נשמר')}}
});

/* ---------- visiting a friend's stadium ----------
   The league row of every member carries `stad` (name, part levels, seats, mowing pattern). It comes from another
   student's browser, so it is checked part by part before it is drawn: only known parts, whole levels, within the maximum. */
function visitOf(m){
  const s=m&&m.stad;if(!s||!s.L||!(s.L.main>0))return null;
  const parts={};ST_SUM.forEach(k=>{const n=Math.floor(+s.L[k]);if(n>0)parts[k]=Math.min(SPARTS[k].max,n)});if(!parts.main)return null;
  const name=String(s.n||('אצטדיון '+m.team)).slice(0,24),team=String(m.team||'').slice(0,22);
  const p={name:String(m.name||'').slice(0,12),team,color:safeColor(m.color),club:{hist:[]},
    stad:{name,parts,build:null,seat:ST_SEATS[s.seat]?s.seat:'blocks',mow:ST_MOW[s.mow]?s.mow:'stripes'}};
  return {p,owner:p.name,team,sn:name,cap:stCap(p),att:Math.min(stCap(p),Math.max(0,+s.att||0))};
}
(window.MODALS=window.MODALS||{}).visit=m=>{const v=m.v,L=v.p.stad.parts;
  const parts=SP_GROUPS.flatMap(g=>g[2]).filter(k=>L[k]).map(k=>`<span class="vpart" title="${esc(SPARTS[k].n)}">${SPARTS[k].ico} ${esc(SPARTS[k].n)} <b class="num">${L[k]}/${SPARTS[k].max}</b></span>`).join('');
  setTimeout(stadStart,0);
  return `<div class="modal-bg" data-act="closeModalBg"><div class="modal visitmodal" role="dialog" aria-label="ביקור באצטדיון">
    <h2>🏟️ ${esc(v.sn)}</h2><p class="muted" style="margin:0 0 10px">האצטדיון של ${esc(v.team)} (${esc(v.owner)})</p>
    <div class="stview"><canvas id="visitcv" data-visit="1" aria-label="תצוגה תלת־ממדית של האצטדיון של ${esc(v.team)}"></canvas>
      <div class="stctl"><button class="chip small" data-act="vsView" data-k="night" aria-pressed="${SV.night}">${SV.night?'☀️ יום':'🌙 לילה'}</button><button class="chip small" data-act="vsView" data-k="auto" aria-pressed="${SV.auto}">🔄 סיבוב</button><button class="chip small" data-act="vsView" data-k="in" aria-label="זום פנימה">➕</button><button class="chip small" data-act="vsView" data-k="out" aria-label="זום החוצה">➖</button></div>
      <div class="sthint">גררו כדי לסובב ולהטות</div></div>
    <div class="vstats"><div><small>מקומות ישיבה</small><b class="num">${fmt(v.cap)}</b></div><div><small>קהל צפוי</small><b class="num">${fmt(v.att)}</b></div></div>
    <div class="vparts">${parts}</div>
    <div class="actions"><button class="btn primary" data-act="closeModal">סגירה</button></div></div></div>`};

/* ---------- more buildings around the stadium ---------- */
const stMinutes=(p,m)=>Math.max(1,Math.round(m*(1-[0,.2,.35,.45][stLv(p,'crew')])*10)/10);
const CAR_COLS=[[200,40,40],[40,80,190],[235,235,235],[30,30,34],[240,190,30],[90,150,90],[160,160,168],[120,60,160]];
function addParking(out,ground,pl,lv,f){
  const y1=lv>1?82:56,x0=-168,x1=-112,c=[64,68,74];
  ground.push({v:[[x0,-y1,0],[x1,-y1,0],[x1,y1,0],[x0,y1,0]],d:rgbs(c),n:rgbs(cmul(c,.35))});
  const rows=[-160,-146,-132,-118],slot=4.4,ny=Math.floor(2*y1/slot);
  rows.forEach((x,ri)=>{for(let j=0;j<=ny*f;j++){const y=-y1+j*slot;pl.push([[x-5,y,.05],[x+5,y,.05]])}
    if(f>=1)for(let j=0;j<ny;j++){if((j*7+ri*3)%5===0)continue;const y=-y1+j*slot+2.2,cc=CAR_COLS[(j*3+ri*5)%CAR_COLS.length],dx=ri%2?1.6:-1.6;
      box(out,x+dx-2.1,y-.9,.3,x+dx+2.1,y+.9,1.4,cc,{nk:.5})}});
  if(lv>2){const H=10.5*Math.min(1,f*1.1),gx0=-168,gx1=-128,gy0=90,gy1=124;
    for(let z=0;z<H-.4;z+=3.5){box(out,gx0,gy0,z,gx1,gy1,z+.7,[150,150,146]);if(z+3.5<=H)for(let x=gx0+1;x<gx1;x+=6.5)box(out,x,gy0,z+.7,x+.8,gy0+.8,z+3.5,[170,170,166])}
    if(f>=1){for(let z=.7;z<10;z+=3.5)for(let j=0;j<6;j++){const x=gx0+3+j*6.4,cc=CAR_COLS[(j*5+Math.round(z))%CAR_COLS.length];if((j+Math.round(z))%3)box(out,x-2,gy0+2.4,z,x+2,gy0+4.2,z+1.1,cc,{nk:.5})}
      sprite(out,[(gx0+gx1)/2,gy0-.2,12],(g,P)=>{const q=P([(gx0+gx1)/2,gy0-.2,12]);if(!q)return;const r=Math.max(4,q[2]*2.4);g.fillStyle='#1d5fd1';g.fillRect(q[0]-r,q[1]-r,r*2,r*2);g.fillStyle='#fff';g.font=`900 ${r*1.5}px Arial`;g.textAlign='center';g.textBaseline='middle';g.fillText('P',q[0],q[1]+1)})}}
  if(f>=1){box(out,-110,-4,0,-106,4,3,[230,230,225]);face(out,[[-110.05,-3,1.2],[-110.05,3,1.2],[-110.05,3,2.6],[-110.05,-3,2.6]],[40,90,200]);
    line(out,[-108,-9,0],[-108,-9,6],'#ccc',1.4);sprite(out,[-108,-9,6.5],(g,P)=>{const q=P([-108,-9,6.5]);if(!q)return;const r=Math.max(4,q[2]*2.4);g.fillStyle='#1d5fd1';g.fillRect(q[0]-r,q[1]-r,r*2,r*2);g.fillStyle='#fff';g.font=`900 ${r*1.5}px Arial`;g.textAlign='center';g.textBaseline='middle';g.fillText('P',q[0],q[1]+1)})}
}
function addFood(out,lv,f,col){
  const spots=[[-62,-106],[-44,-106],[44,-106],[62,-106],[-46,104],[46,104],[-64,104],[64,104],[-80,-106],[80,-106],[-82,104],[82,104]].slice(0,[0,4,8,12][lv]),n=Math.ceil(spots.length*f);
  spots.slice(0,n).forEach(([x,y],i)=>{const s=y>0?-1:1;box(out,x-1.8,y-1.4,0,x+1.8,y+1.4,2.4,[245,242,232]);
    face(out,[[x-2,y-1.45*s,2.4],[x+2,y-1.45*s,2.4],[x+2,y-2.8*s,1.8],[x-2,y-2.8*s,1.8]],i%2?col:[240,240,240]);
    face(out,[[x-1.6,y-1.45*s,.9],[x+1.6,y-1.45*s,.9],[x+1.6,y-1.45*s,1.9],[x-1.6,y-1.45*s,1.9]],[60,46,36]);
    box(out,x-1.9,y-1.6,2.4,x+1.9,y+1.6,2.7,[i%2?220:250,90,40])});
}
function addMuseum(out,lv,f,col){
  const x=-104,y=-114,w=lv>1?13:10,d=7,H=(lv>1?10:7)*Math.min(1,f*1.2);if(H<.4)return;
  if(lv>2){const th=18*f;box(out,x-w-7,y-5,0,x-w-1,y+5,th,[226,218,198]);if(f>=1){box(out,x-w-7.6,y-5.6,th,x-w-.4,y+5.6,th+.8,[200,192,175]);
    face(out,[[x-w-6,y+5.05,th-6],[x-w-2,y+5.05,th-6],[x-w-2,y+5.05,th-1.5],[x-w-6,y+5.05,th-1.5]],[212,170,40],{glow:1});box(out,x-w-5,y-1,th+.8,x-w-3,y+1,th+3,[226,177,60]);
    sprite(out,[x-w-4,y,th+4.5],(g,P)=>{const q=P([x-w-4,y,th+4.5]);if(!q)return;const r=Math.max(2,q[2]*2.2);g.fillStyle=SV.night?'#d8a636':'#f2c14e';g.beginPath();g.moveTo(q[0]-r,q[1]-r);g.lineTo(q[0]+r,q[1]-r);g.quadraticCurveTo(q[0]+r,q[1]+r*.6,q[0],q[1]+r*.7);g.quadraticCurveTo(q[0]-r,q[1]+r*.6,q[0]-r,q[1]-r);g.fill()})}}
  box(out,x-w,y-d,0,x+w,y+d,H,[232,226,210]);
  if(f>=1){box(out,x-w-1,y-d-1,H,x+w+1,y+d+1,H+.8,[200,192,175]);face(out,[[x-w*.6,y+d+.05,H-2.2],[x+w*.6,y+d+.05,H-2.2],[x+w*.6,y+d+.05,H-.6],[x-w*.6,y+d+.05,H-.6]],[212,170,40],{glow:1});
    for(let i=0;i<7;i++){const cx=x-w+1.5+i*(2*w-3)/6;box(out,cx-.45,y+d,0,cx+.45,y+d+2.4,H-2.6,[250,248,240])}
    box(out,x-w,y+d,H-2.6,x+w,y+d+2.6,H-2,[236,230,215]);face(out,[[x-1.6,y+d+.06,0],[x+1.6,y+d+.06,0],[x+1.6,y+d+.06,3.2],[x-1.6,y+d+.06,3.2]],cmul(col,.7))}
  else for(let z=2;z<H+2;z+=2.2)line(out,[x-w-1,y+d+1,z],[x+w+1,y+d+1,z],'#a9b2bc',1);
}
function addStatue(out,f,x=0){
  const y=-106;box(out,x-2,y-2,0,x+2,y+2,3*Math.min(1,f*1.6),[110,112,118]);
  if(f<.6){for(let z=1;z<9;z+=2)line(out,[x-3,y-3,z],[x+3,y-3,z],'#a9b2bc',1);[[-3,-3],[3,-3],[3,3],[-3,3]].forEach(o=>line(out,[x+o[0],y+o[1],0],[x+o[0],y+o[1],9],'#a9b2bc',1.2));return}
  sprite(out,[x,y,6],(g,P)=>{const a=P([x,y,3]),b=P([x,y,9.5]);if(!a||!b)return;const h=a[1]-b[1];if(h<4)return;const gold=SV.night?'#c99a2e':'#e2b13c';
    g.strokeStyle=gold;g.fillStyle=gold;g.lineCap='round';g.lineWidth=Math.max(1.5,h*.09);const X=a[0],Y=a[1];
    g.beginPath();g.moveTo(X,Y-h*.48);g.lineTo(X-h*.12,Y);g.moveTo(X,Y-h*.48);g.lineTo(X+h*.28,Y-h*.2);g.moveTo(X,Y-h*.48);g.lineTo(X,Y-h*.82);g.moveTo(X,Y-h*.75);g.lineTo(X-h*.24,Y-h*.6);g.moveTo(X,Y-h*.75);g.lineTo(X+h*.2,Y-h*.95);g.stroke();
    g.beginPath();g.arc(X,Y-h*.9,h*.08,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(X+h*.34,Y-h*.14,h*.06,0,7);g.fill()});
}
function addTrainPitch(out,ground,pl,lv,f){
  const x0=-34,x1=34,y0=96,y1=134,c=[70,150,78];
  ground.push({v:[[x0-3,y0-3,0],[x1+3,y0-3,0],[x1+3,y1+3,0],[x0-3,y1+3,0]],d:rgbs(cmul(c,.85)),n:rgbs(cmul(c,.3))});
  const xe=x0+(x1-x0)*f;ground.push({v:[[x0,y0,0],[xe,y0,0],[xe,y1,0],[x0,y1,0]],d:rgbs(c),n:rgbs(cmul(c,.3))});
  if(f<1)return;
  pl.push([[x0,y0,.05],[x1,y0,.05],[x1,y1,.05],[x0,y1,.05],[x0,y0,.05]]);pl.push([[0,y0,.05],[0,y1,.05]]);
  pl.push(Array.from({length:25},(_,i)=>[5*Math.cos(i/24*Math.PI*2),115+5*Math.sin(i/24*Math.PI*2),.05]));
  [-1,1].forEach(sd=>{const gx=sd*x1;line(out,[gx,111.5,0],[gx,111.5,2],'#fff',1.6);line(out,[gx,118.5,0],[gx,118.5,2],'#fff',1.6);line(out,[gx,111.5,2],[gx,118.5,2],'#fff',1.6)});
  for(let x=x0-3;x<=x1+3;x+=6){line(out,[x,y0-3,0],[x,y0-3,2.2],'#7f8a94',1);line(out,[x,y1+3,0],[x,y1+3,2.2],'#7f8a94',1)}
  line(out,[x0-3,y0-3,2.2],[x1+3,y0-3,2.2],'#7f8a94',1);line(out,[x0-3,y1+3,2.2],[x1+3,y1+3,2.2],'#7f8a94',1);
  if(lv>2){box(out,42,100,0,60,116,7,[236,236,232]);box(out,41.6,99.6,7,60.4,116.4,7.6,[30,80,190]);for(let z=1.2;z<6.5;z+=2.6)for(let yy=101;yy<115;yy+=3.4)face(out,[[41.95,yy,z],[41.95,yy+2.4,z],[41.95,yy+2.4,z+1.6],[41.95,yy,z+1.6]],[140,190,230],{glow:SV.night?1:0,flat:1});
    sprite(out,[51,99.8,8.8],(g,P)=>{const q=P([51,99.8,8.8]);if(!q)return;const f=Math.max(5,q[2]*2.4);g.font=`900 ${f}px Rubik,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillStyle=SV.night?'#ffe9a8':'#24323f';g.fillText('אקדמיה',q[0],q[1])})}
  if(lv>1){for(let r=0;r<4;r++)box(out,-16,y1+4+r*1.2,0,16,y1+5.2+r*1.2,.6+r*.6,r%2?[200,60,60]:[220,220,220]);
    [[x0-5,y0-5],[x1+5,y0-5],[x0-5,y1+5],[x1+5,y1+5]].forEach(([x,y])=>{line(out,[x,y,0],[x,y,14],'#9aa3ad',1.4);box(out,x-1.2,y-.3,14,x+1.2,y+.3,15.4,[255,248,214],{glow:1,flat:1});SV.lamps.push([x,y,15])})}
}
function addTunnel(out,lv,f,col){
  if(f<.3)return;const y0=lv>1?31:36.4;box(out,-3.2,y0,0,3.2,39.3,2.6,lv>1?col:[70,74,82]);
  box(out,-3.4,y0-.2,2.6,3.4,39.3,3,col);face(out,[[-2,y0-.05,0],[2,y0-.05,0],[2,y0-.05,2.2],[-2,y0-.05,2.2]],[22,24,28]);
  if(lv>2)[-1,1].forEach(sd=>{const x0=sd*8,x1=sd*20;box(out,Math.min(x0,x1),36.3,0,Math.max(x0,x1),38.6,.7,cmul(col,.7));
    face(out,[[x0,36.2,2.1],[x1,36.2,2.1],[x1,38.7,2.4],[x0,38.7,2.4]],[200,225,240],{a:.55,flat:1});face(out,[[x0,38.7,0],[x1,38.7,0],[x1,38.7,2.4],[x0,38.7,2.4]],[200,225,240],{a:.4,flat:1})});
}
function addRacks(out,p){const lv=stLv(p,'main'),R=ST_ROWS[lv],y=ST_Y0+R*ST_RD,z=R*ST_RH+.6+(stLv(p,'roof')?5.9:0);
  for(let i=-3;i<=3;i++)box(out,i*12-1,y-1.6,z,i*12+1,y-.4,z+.9,[50,50,56]);SV.fireZ=z;SV.fireY=y}
function addOffice(out,lv){const x=132,y=96;box(out,x-5,y-2,0,x+5,y+2,2.8,[245,245,245]);box(out,x-5.1,y-2.1,2.2,x+5.1,y+2.1,2.8,[30,80,190]);
  face(out,[[x-3,y-2.05,1],[x-1,y-2.05,1],[x-1,y-2.05,2],[x-3,y-2.05,2]],[140,190,230]);
  if(lv>1){box(out,x-5,y-2,2.8,x+5,y+2,5.6,[245,245,245]);box(out,x-5.1,y-2.1,5,x+5.1,y+2.1,5.6,[240,140,30])}
  if(lv>2){box(out,x-5,y-2,5.6,x+5,y+2,8.4,[245,245,245]);box(out,x-5.1,y-2.1,7.8,x+5.1,y+2.1,8.4,[30,80,190]);for(let i=0;i<4;i++)box(out,x+8+i*2.6,y-1.2,0,x+10+i*2.6,y+1.2,1.2+(i%2)*1.2,[230,120,30])}}
function addRail(out,ground,lv,f,col){
  const y=-142,x0=-280,x1=x0+560*f,gr=[150,140,128],rl=[90,92,98];
  ground.push({v:[[x0,y-4,0],[x1,y-4,0],[x1,y+4,0],[x0,y+4,0]],d:rgbs(gr),n:rgbs(cmul(gr,.35))});
  [-1.6,1.6].forEach(o=>ground.push({v:[[x0,y+o-.18,0],[x1,y+o-.18,0],[x1,y+o+.18,0],[x0,y+o+.18,0]],d:rgbs(rl),n:rgbs(cmul(rl,.5))}));
  if(f<1)return;
  const L=lv>1?64:44,px=34;box(out,px-L/2,y+4.4,0,px+L/2,y+8.4,1,[200,198,192]);
  for(let x=px-L/2+2;x<=px+L/2-2;x+=8)box(out,x-.3,y+7.4,1,x+.3,y+8,5.6,[120,126,134]);
  box(out,px-L/2,y+3.8,5.6,px+L/2,y+8.8,6.2,cmul(col,.9));
  sprite(out,[px,y+6,7.4],(g,P)=>{const q=P([px,y+6,7.4]);if(!q)return;const f2=Math.max(5,q[2]*2.6);g.font=`800 ${f2}px Rubik,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
    const w=g.measureText('תחנת האצטדיון').width+f2;g.fillStyle='#1d5fd1';g.fillRect(q[0]-w/2,q[1]-f2*.75,w,f2*1.5);g.fillStyle='#fff';g.fillText('תחנת האצטדיון',q[0],q[1]+1)});
  for(let x=x0;x<x1;x+=40){line(out,[x,y+3.2,0],[x,y+3.2,7.5],'#8b939c',1);line(out,[x,y+3.2,7.2],[x,y-1.6,7.2],'#8b939c',.8)}
  line(out,[x0,y,6.8],[x1,y,6.8],'#4a4f56',.7);
}
function addTram(out,p,t){const lv=stLv(p,'rail');if(!lv)return;const col=hexRgb(p.color),n=lv>1?3:2,len=11,per=lv>1?22000:30000,ph=(t%per)/per;
  // drive in, stop at the station, drive on
  const xs=-320,xe=320,stop=34-((n-1)*len)/2,k1=.38,k2=.62,x=ph<k1?xs+(stop-xs)*(1-Math.pow(1-ph/k1,2)):ph<k2?stop:stop+(xe-stop)*Math.pow((ph-k2)/(1-k2),2),y=-142;
  for(let i=0;i<n;i++){const cx=x-i*(len+.6);if(cx<-300||cx>300)continue;box(out,cx-len/2,y-1.4,.6,cx+len/2,y+1.4,3.6,col,{nk:.6});box(out,cx-len/2,y-1.3,3.6,cx+len/2,y+1.3,3.9,[240,240,240]);
    for(let w=-len/2+1;w<len/2-1;w+=2.2)face(out,[[cx+w,y+1.45,1.9],[cx+w+1.6,y+1.45,1.9],[cx+w+1.6,y+1.45,3.2],[cx+w,y+1.45,3.2]],[180,215,240],{glow:SV.night?1:0,flat:1,nrm:[0,1,0]})}}
function addGate(out,lv,f,col){
  const y=-118,H=(lv>1?12:9)*Math.min(1,f*1.15),hw=lv>1?12:9;if(H<.5)return;
  [-1,1].forEach(sd=>box(out,sd*hw-1.4,y-1.4,0,sd*hw+1.4,y+1.4,H,[236,232,224]));if(f<1)return;
  box(out,-hw-1.8,y-1.6,H-2.6,hw+1.8,y+1.6,H,col);
  sprite(out,[0,y-1.7,H-1.3],(g,P)=>{const a=P([-hw,y-1.7,H-1.3]),b2=P([hw,y-1.7,H-1.3]),q=P([0,y-1.7,H-1.3]);if(!a||!b2||!q)return;const w=Math.abs(b2[0]-a[0]),fs=Math.max(5,q[2]*1.8);
    g.font=`900 ${fs}px Rubik,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillStyle='#fff';g.fillText(SV.name||'',q[0],q[1]+1,Math.max(20,w*.95))});
  for(let x=-hw+3;x<hw-2;x+=3)box(out,x-.4,y-.6,0,x+.4,y+.6,1.1,[60,64,70]);
  if(lv>1)[-1,1].forEach(sd=>{const fx=sd*(hw+5);line(out,[fx,y,0],[fx,y,15],'#d9dde2',1.2);sprite(out,[fx,y,15],(g,P,t)=>{const q=P([fx,y,15]);if(!q)return;const s2=q[2]*3.4,w=Math.sin(t/240+sd)*s2*.18;
    g.fillStyle=rgbs(col);g.beginPath();g.moveTo(q[0],q[1]);g.quadraticCurveTo(q[0]+s2*.5,q[1]+w,q[0]+s2,q[1]+s2*.15+w*.5);g.lineTo(q[0],q[1]+s2*.55);g.fill()})});
}
function addHotel(out,lv,f,col){
  const x=128,y=-112,fl=[0,4,7,10][lv],FH=3,Hf=fl*FH,H=Hf*Math.min(1,f*1.05),w=7,d=6;if(H<.5)return;
  box(out,x-w,y-d,0,x+w,y+d,H,[226,230,236]);
  const built=Math.floor(H/FH);
  for(let i=0;i<built;i++){const z=i*FH+.9,lit=(i*7)%3;
    for(let j=0;j<4;j++){const u=-w+1.2+j*3.2;face(out,[[x+u,y+d+.05,z],[x+u+2.2,y+d+.05,z],[x+u+2.2,y+d+.05,z+1.5],[x+u,y+d+.05,z+1.5]],(i+j)%3===lit?[255,226,150]:[120,165,205],{glow:(i+j)%3===lit?1:0,flat:1,nrm:[0,1,0]});
      face(out,[[x-w-.05,y-d+1.2+j*2.6,z],[x-w-.05,y-d+3.2+j*2.6,z],[x-w-.05,y-d+3.2+j*2.6,z+1.5],[x-w-.05,y-d+1.2+j*2.6,z+1.5]],(i+j+1)%3===lit?[255,226,150]:[120,165,205],{glow:(i+j+1)%3===lit?1:0,flat:1,nrm:[-1,0,0]})}}
  if(f<1){for(let z=2;z<Hf;z+=3)line(out,[x-w-1,y+d+1,z],[x+w+1,y+d+1,z],'#a9b2bc',1);return}
  box(out,x-w-.4,y-d-.4,H,x+w+.4,y+d+.4,H+1,col);
  sprite(out,[x,y+d+.2,H+2.6],(g,P)=>{const q=P([x,y+d+.2,H+2.6]);if(!q)return;const fs=Math.max(6,q[2]*3);g.font=`900 ${fs}px Rubik,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.direction='ltr';
    g.fillStyle=SV.night?'#ffe9a8':'#24323f';g.fillText('HOTEL',q[0],q[1])});
}
function addSolar(out,k,lv,f){
  const L=ST_LEN[k][lv],m=standMap(k),rows=ST_ROWS[lv],D=rows*ST_RD,Z=rows*ST_RH+4.5,h=L/2,n=Math.max(3,Math.round(L/10)),nf=Math.ceil(n*f);
  for(let i=0;i<nf;i++){const u0=-h+L*i/n+.8,u1=-h+L*(i+1)/n-.8;
    for(let r=0;r<3;r++){const v0=-1+r*(D+1.6)/3+.4,v1=v0+(D+1.6)/3-.8,z=t=>Z+.18+1.4*(t+3)/(D+3.6);
      face(out,[m(u0,v0,z(v0)),m(u1,v0,z(v0)),m(u1,v1,z(v1)),m(u0,v1,z(v1))],[38,62,118],{nk:.5})}}
}
// Fans walking around the plaza, fireworks over the stands
function stadLife(p,t){
  const out=[];addTram(out,p,t);
  const gl=stLv(p,'grass');if(gl&&!SV.night){const on=Math.floor(t/6000)%2===0;if(on)[[-30,-16],[30,16],[-30,16],[30,-16],[0,0],[-44,0],[44,0]].slice(0,[0,3,5,7][gl]).forEach(([sx,sy],i)=>{
    sprite(out,[sx,sy,1],(g,P,tt)=>{const c=P([sx,sy,0]);if(!c)return;const a=tt/900+i*1.3;g.fillStyle='rgba(225,240,255,.75)';
      for(let j=0;j<10;j++){const r=j/10,an=a+r*.25,x=sx+Math.cos(an)*r*9,y=sy+Math.sin(an)*r*9,z=Math.sin(r*Math.PI)*2.4,q=P([x,y,z]);if(q){g.beginPath();g.arc(q[0],q[1],Math.max(.8,q[2]*.35),0,7);g.fill()}}})})}
  if(stLv(p,'blimp')){const a=t/26000,bx=Math.cos(a)*120,by=Math.sin(a)*90,bz=78,dir=a+Math.PI/2;
    sprite(out,[bx,by,bz],(g,P)=>{const q=P([bx,by,bz]),q2=P([bx+Math.cos(dir)*10,by+Math.sin(dir)*10,bz]);if(!q||!q2)return;const L=Math.max(18,q[2]*30),H=L*.32,ang=Math.atan2(q2[1]-q[1],q2[0]-q[0]),flip=Math.abs(ang)>Math.PI/2;
      g.save();g.translate(q[0],q[1]);g.rotate(flip?ang+Math.PI:ang);g.fillStyle=SV.night?'#c9ced6':'#f2f4f7';g.beginPath();g.ellipse(0,0,L/2,H/2,0,0,7);g.fill();
      g.fillStyle=safeColor(p.color);g.beginPath();g.moveTo(-L*.42,0);g.lineTo(-L*.6,-H*.55);g.lineTo(-L*.5,0);g.lineTo(-L*.6,H*.55);g.fill();g.fillRect(-L*.12,H*.42,L*.24,H*.22);
      g.fillStyle=safeColor(p.color);g.font=`900 ${H*.5}px Rubik,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillText(p.team,0,1,L*.7);g.restore()})}
  const cap=stCap(p);if(!cap)return out;const col=safeColor(p.color),n=Math.min(36,6+Math.round(cap/1500));
  for(let i=0;i<n;i++){const sp=(i%2?1:-1)*(.00003+(i%5)*.000006),a=i*1.7+t*sp,k=1+(i%4)*.05,x=Math.cos(a)*112*k,y=Math.sin(a)*100*k,shirt=i%3?col:'#ffffff';
    sprite(out,[x,y,1],(g,P,tt)=>{const q=P([x,y,0]),h=P([x,y,1.75]);if(!q||!h)return;const H=q[1]-h[1];if(H<2.5)return;const st=Math.sin(tt/140+i)*H*.08;
      g.fillStyle='#2b3440';g.fillRect(q[0]-H*.11+st,q[1]-H*.42,H*.09,H*.42);g.fillRect(q[0]+H*.02-st,q[1]-H*.42,H*.09,H*.42);
      g.fillStyle=shirt;g.fillRect(q[0]-H*.15,q[1]-H*.8,H*.3,H*.4);g.fillStyle=SKINS[i%SKINS.length];g.beginPath();g.arc(q[0],q[1]-H*.9,H*.1,0,7);g.fill()})}
  if(stLv(p,'fire')&&SV.fireZ){for(let k=0;k<3*stLv(p,'fire');k++){const per=2600+k*700,age=((t+k*900)%per)/per,seed=Math.floor((t+k*900)/per)+k*13;
    const x=((seed*37)%90)-45,y=SV.fireY-6,cols=['#ffd23f','#ff5d8f','#7bdff2','#b2f7ef',col],c=cols[seed%cols.length],z=SV.fireZ+12+Math.min(age,.45)*60;
    sprite(out,[x,y,z],(g,P)=>{const q=P([x,y,z]);if(!q)return;
      if(age<.45){g.fillStyle='rgba(255,230,160,.9)';g.fillRect(q[0]-1,q[1]-1,2,4);return}
      const e=(age-.45)/.55,R=e*q[2]*18;g.fillStyle=c;g.globalAlpha=Math.max(0,1-e);
      for(let j=0;j<18;j++){const an=j/18*Math.PI*2;g.beginPath();g.arc(q[0]+Math.cos(an)*R,q[1]+Math.sin(an)*R+e*e*R*.4,Math.max(1,q[2]*.6),0,7);g.fill()}g.globalAlpha=1})}}
  return out;
}
// Fireworks in the broadcast view after a home goal
(function(){const gf=window.goalFx,dfo=window.drawFxOver;
  if(typeof gf==='function')window.goalFx=function(side){gf.apply(this,arguments);if(side===0&&M&&M.venue==='home'&&stLv(cur(),'fire'))M.fw={t:performance.now()}};
  if(typeof dfo==='function')window.drawFxOver=function(g,c){dfo.apply(this,arguments);if(!M||!M.fw)return;const e0=(c.t-M.fw.t)/1000,nb=6*stLv(cur(),'fire');if(e0>2+.45*nb){M.fw=null;return}
    const cols=['#ffd23f','#ff5d8f','#7bdff2',safeColor(cur().color),'#ffffff'];
    for(let k=0;k<nb;k++){const e=e0-k*.45;if(e<0||e>1.6)continue;const x=c.w*(.12+((k*37)%76)/100),y=c.sh*(.25+(k%3)*.12),R=Math.min(1,e/.9)*c.w*.07;g.globalAlpha=Math.max(0,1-e/1.6);g.fillStyle=cols[k%cols.length];
      for(let j=0;j<20;j++){const an=j/20*Math.PI*2;g.beginPath();g.arc(x+Math.cos(an)*R,y+Math.sin(an)*R+e*e*8,Math.max(1.8,c.w*.0042),0,7);g.fill();g.beginPath();g.arc(x+Math.cos(an)*R*.55,y+Math.sin(an)*R*.55+e*e*6,Math.max(1.2,c.w*.003),0,7);g.fill()}}g.globalAlpha=1}})();
