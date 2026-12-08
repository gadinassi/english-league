/* ============ THE CUP ============
   An 8-team knockout next to the league: quarter-final, semi-final, final. Each match costs a ticket, like a league match.
   A draw goes to penalties. The quarter-final is at home, the semi-final away, the final on a neutral ground.
   The other ties are decided when you play yours. Win the final and the trophy goes into your cabinet.
   Loaded after app.js and stadium.js. Hooks: renderLeague (segment 'cup') -> renderCup(), endMatch (kind 'cup') -> cupResult(). */
const CUP_TEAMS=[
 {name:'Comma Cobras',c:'#2f9e6b'},{name:'Adverb Arrows',c:'#c24b3a'},{name:'Plural Panthers',c:'#3b3f8f'},
 {name:'Accent Antelopes',c:'#c98a1e'},{name:'Verb Vipers',c:'#5a8f29'},{name:'Rhyme Rhinos',c:'#7b6a58'},
 {name:'Prefix Pumas',c:'#b03a8c'},{name:'Synonym Swans',c:'#2b8ec4'},{name:'Question Quails',c:'#8a5a2b'},
 {name:'Alphabet Albatross',c:'#4d6b8a'},{name:'Dictionary Dragons',c:'#a8322d'},{name:'Story Stingrays',c:'#1f7f86'}];
const CUP_ROUND=['רבע גמר','חצי גמר','גמר'];
const CUP_VENUE=['home','away','neutral'];
const CUP_PRIZE={win:[40,60,250],lose:15};

// Firestore cannot store arrays inside arrays. Older cup saves kept the ties as [[a,b],...]: flatten them.
function cupOf(p){const c=p.cup||null;if(c&&c.hist)c.hist.forEach(h=>{if(h.pairs){h.alive=[].concat(...h.pairs);delete h.pairs}});return c}
window.fixProfile=p=>{cupOf(p)};   // run by Backend before every save
const pairsOf=a=>{const out=[];for(let i=0;i<a.length;i+=2)out.push([a[i],a[i+1]]);return out};
const myLevel=p=>{const r=ratings(p);return Math.round((r.ATT+r.MID+r.DEF+r.GK)/4)};
// The 7 rivals are drawn around your own level, so the cup is always a fair fight
function cupDraw(p){
  const lv=myLevel(p),pool=shuffle(CUP_TEAMS.slice()).slice(0,7);
  const teams=[{me:1,name:p.team,c:safeColor(p.color),str:lv}].concat(pool.map((t,i)=>({name:t.name,c:t.c,str:clamp(lv-8+Math.round(Math.random()*16)+(i%3),35,97)})));
  // you are slot 0; shuffle the others into slots 1..7
  const rest=shuffle(teams.slice(1));
  p.cup={id:Date.now(),teams:[teams[0]].concat(rest),round:0,alive:[0,1,2,3,4,5,6,7],hist:[],over:false,won:false,pens:null};
  save(p);
}
const cupPairs=c=>pairsOf(c.alive);
function cupRival(c){const pr=cupPairs(c).find(x=>x[0]===0||x[1]===0);return pr?(pr[0]===0?pr[1]:pr[0]):null}
function cupOppStr(c,k){return clamp(c.teams[k].str+c.round*3,35,97)}
// A small stadium for the rival, growing with its strength (shown when you play away)
function cupStad(t){const m=clamp(Math.round((t.str-30)/13),1,5),L={main:m,lights:Math.min(4,m)};if(m>1){L.east=m-1;L.screen=Math.min(3,m-1)}if(m>2){L.north=L.south=m-2;L.roof=Math.min(3,m-2)}if(m>3){L.vip=m-3;L.corner=m-3}
  const cap=typeof stCapL==='function'?stCapL(L):m*6000;return {n:'אצטדיון '+t.name,L,att:Math.round(cap*.8)}}

function cupPlay(){
  const p=cur(),c=cupOf(p);if(!c||c.over)return;const k=cupRival(c);if(k==null)return;const t=c.teams[k],s=cupOppStr(c,k);
  startMatch({kind:'cup',code:'CUP',name:t.name,c:t.c,r:{ATT:s,MID:s,DEF:s,GK:s},st:cupStad(t),venue:CUP_VENUE[c.round],cupRound:c.round});
}
// Called by endMatch. Returns the reward, the line under the score, and whether you lifted the cup.
function cupResult(res,a,b){
  const p=cur(),c=cupOf(p);if(!c||c.over)return {reward:0,tip:''};
  const k=cupRival(c),r=c.round;let through=res==='win',pens=null;
  if(res==='draw'){ // penalties: your keeper against their strikers, plus luck
    const me=ratings(p),pr=clamp(.5+(me.GK-cupOppStr(c,k))/160,.25,.75);through=Math.random()<pr;
    let x=3+Math.floor(Math.random()*2),y=x;if(through)y=x-1;else x=y-1;pens=[x,y];
  }
  // the other ties: the stronger side usually goes through
  const next=[];
  for(const [i,j] of cupPairs(c)){
    if(i===0||j===0){next.push(through?0:k);continue}
    const si=cupOppStr(c,i),sj=cupOppStr(c,j);next.push(Math.random()<si/(si+sj)?i:j);
  }
  c.hist.push({r,opp:k,a,b,pens,through,alive:c.alive.slice(),win:next.slice()});   // flat arrays only: Firestore rejects nested arrays
  c.alive=next;c.pens=pens;
  let reward,tip;
  if(!through){c.over=true;reward=CUP_PRIZE.lose;tip=`הודחתם ב${CUP_ROUND[r]}${pens?` בפנדלים ${pens[0]}:${pens[1]}`:''}. אפשר להגריל גביע חדש בלשונית הגביע.`}
  else{reward=CUP_PRIZE.win[r];
    if(r===2){c.over=true;c.won=true;p.cups=(p.cups||0)+1;tip=`${pens?`ניצחון בפנדלים ${pens[0]}:${pens[1]}! `:''}🏆 זכיתם בגביע! הגביע נכנס לארון הגביעים.`}
    else{c.round++;tip=`${pens?`עליתם בפנדלים ${pens[0]}:${pens[1]}. `:''}עליתם ל${CUP_ROUND[c.round]}! היריבה: <span dir="auto">${esc(c.teams[cupRival(c)].name)}</span>.`}}
  save(p);return {reward,tip,won:c.won,title:c.won?'זוכי הגביע!':through?'עולים שלב!':null};
}

function cupTeamRow(c,k,winSet,cls){
  const t=c.teams[k];const out=winSet&&!winSet.has(k);
  return `<div class="cupteam ${t.me?'me':''} ${out?'out':''} ${cls||''}"><i style="background:${safeColor(t.c)}"></i><span dir="auto">${esc(t.name)}</span><b class="num">${cupOppStr({...c,round:0},k)}</b></div>`;
}
function cupBracket(c){
  // column per round: the pairs of that round, with who went through
  const cols=[];
  for(let r=0;r<3;r++){
    const h=c.hist.find(x=>x.r===r);let pairs;
    if(h)pairs=pairsOf(h.alive);else if(r===c.round&&!c.over)pairs=cupPairs(c);else pairs=null;
    const n=[4,2,1][r];let html='';
    if(pairs){const won=h?new Set(h.win):null;
      html=pairs.map(pr=>`<div class="cuptie">${cupTeamRow(c,pr[0],won)}${cupTeamRow(c,pr[1],won)}${h&&(pr[0]===0||pr[1]===0)?`<small class="num">${h.a}:${h.b}${h.pens?` (פנדלים ${h.pens[0]}:${h.pens[1]})`:''}</small>`:''}</div>`).join('');
    }else html=Array.from({length:n},()=>`<div class="cuptie empty"><div class="cupteam">?</div><div class="cupteam">?</div></div>`).join('');
    cols.push(`<div class="cupcol"><h4>${CUP_ROUND[r]}</h4><div class="cupties">${html}</div></div>`);
  }
  const champ=c.over&&c.hist.length===3?c.teams[c.hist[2].win[0]]:null;
  cols.push(`<div class="cupcol final"><h4>🏆 אלופה</h4><div class="cupties"><div class="cupchamp">${champ?`<span dir="auto">${esc(champ.name)}</span>`:'?'}</div></div></div>`);
  return `<div class="cupbracket">${cols.join('')}</div>`;
}
function renderCup(){
  const p=cur(),c=cupOf(p);const cups=p.cups||0;
  const cabinet=`<div class="box"><h3>ארון הגביעים</h3><div class="cabinet">${cups?Array.from({length:Math.min(cups,12)},()=>'<span>🏆</span>').join(''):'<span class="muted" style="font-size:14px">עוד ריק. הגביע הראשון מחכה!</span>'}</div>
    ${cups?`<p class="muted" style="font-size:13px;margin:6px 0 0"><b class="num">${cups}</b> ${cups===1?'גביע':'גביעים'}</p>`:''}</div>`;
  const rules=`<div class="box"><h3>איך זה עובד</h3><table class="ptable">
    <tr><td>רבע גמר (בבית)</td><td class="num">‎+${CUP_PRIZE.win[0]}</td></tr>
    <tr><td>חצי גמר (בחוץ)</td><td class="num">‎+${CUP_PRIZE.win[1]}</td></tr>
    <tr><td>זכייה בגמר (מגרש ניטרלי)</td><td class="num">‎+${CUP_PRIZE.win[2]}</td></tr>
    <tr><td>הדחה</td><td class="num">‎+${CUP_PRIZE.lose}</td></tr></table>
    <p class="muted" style="font-size:13px;margin:8px 0 0">כל משחק עולה כרטיס. תיקו מוכרע בפנדלים: השוער שלכם נגד החלוצים שלהם.</p></div>`;
  let main;
  if(!c)main=`<div class="box cupintro"><div class="cupbig">🏆</div><h2>גביע האנגלית</h2><p>8 קבוצות, 3 משחקי נוקאאוט. מנצחים ממשיכים, מפסידים בחוץ.</p>
    <button class="btn primary" data-act="cupDraw">הגרלת הגביע</button></div>`;
  else{
    const k=c.over?null:cupRival(c);
    const head=c.over?(c.won?`<div class="cupmsg won">🏆 זכיתם בגביע! <button class="btn small primary" data-act="cupDraw">גביע חדש</button></div>`
        :`<div class="cupmsg">הודחתם ב${CUP_ROUND[c.hist[c.hist.length-1].r]}. <button class="btn small primary" data-act="cupDraw">הגרלת גביע חדש</button></div>`)
      :`<div class="cupnext"><div><small class="muted">${CUP_ROUND[c.round]} · ${['🏠 בבית','✈️ בחוץ','⚪ מגרש ניטרלי'][c.round]}</small>
          <b>${esc(p.team)} <span class="muted">נגד</span> <span dir="auto">${esc(c.teams[k].name)}</span></b>
          <small class="muted">חוזק היריבה: <span class="num">${cupOppStr(c,k)}</span> · אתם: <span class="num">${myLevel(p)}</span></small></div>
        <button class="btn primary" data-act="cupPlay" ${p.tickets<1?'disabled':''}>${I.ticket}למשחק</button></div>`;
    main=`<div class="box"><div class="section-title" style="margin-bottom:8px"><h2 style="font-size:22px">גביע האנגלית</h2></div>${head}${cupBracket(c)}</div>`;
  }
  return `<div class="learn-grid"><div>${main}</div><aside class="side">${ticketsBox(p)}${cabinet}${rules}</aside></div>`;
}
if(typeof BADGES!=='undefined')BADGES.push({id:'cup',name:'זוכי גביע',ok:p=>(p.cups||0)>=1});

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="cupDraw"],[data-act="cupPlay"]');if(!el)return;const p=cur();if(!p)return;
  if(el.dataset.act==='cupDraw'){const c=cupOf(p);if(c&&!c.over)return;cupDraw(p);render();toast('הגביע הוגרל! 8 קבוצות, 3 שלבים')}
  else cupPlay();
});
