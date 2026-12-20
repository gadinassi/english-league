/* extras.js v1: three reading / vocabulary extras.
   1) Newspaper headline after a match: an English headline written from the result, one short comprehension question (+3 coins once per match).
   2) Short stories: a passage for the player's band, read-aloud, 3 questions (+10 coins for 2+ right, once per story). p.stDone = flat list of story ids.
   3) Memory game: 6 word/translation pairs from the player's band (+8 coins, once a day). p.mgD = last rewarded day.
   Entry card with the two games on the learning home. */
(function(){
  const S=[
  {id:'s31',b:3,t:'My Cat Momo',x:"I have a cat. Her name is Momo. She is small and white. She likes milk. Every morning she sits on my bed.",q:[["What is the cat's name?","Momo","Milo","Mimi"],["What color is Momo?","White","Black","Brown"],["Where does she sit in the morning?","On my bed","On a chair","In the garden"]]},
  {id:'s32',b:3,t:'The Red Ball',x:"Dan has a red ball. He plays in the park with his friend Sam. They run and kick the ball. Then it rains, and they go home.",q:[["What color is the ball?","Red","Blue","Green"],["Who plays with Dan?","Sam","Tom","Ben"],["What happens at the end?","It rains","It snows","They eat"]]},
  {id:'s01',b:0,t:'A Day at the Beach',x:"Last Saturday, Maya went to the beach with her family. They swam in the sea and built a big sandcastle. At noon they ate sandwiches under an umbrella. In the evening, Maya was tired but very happy.",q:[["When did Maya go to the beach?","Last Saturday","Last Sunday","Yesterday"],["What did they build?","A sandcastle","A boat","A house"],["How was Maya in the evening?","Tired but happy","Sad","Hungry"]]},
  {id:'s02',b:0,t:'The New Student',x:"Tom is new at school. He is shy, and he sits alone at lunch. Lina sees him and says, \"Come and sit with us!\" Now Tom has three new friends.",q:[["How is Tom?","Shy","Angry","Loud"],["Who invites Tom to sit with them?","Lina","The teacher","Sam"],["How many new friends does Tom have?","Three","Two","Five"]]},
  {id:'s11',b:1,t:'The Lost Wallet',x:"On the way to school, Omer found a wallet on the street. Inside there was money and an ID card. He could have kept the money, but he took the wallet to the police. The next day, the owner called to thank him and gave him a small present.",q:[["Where did Omer find the wallet?","On the street","At school","In the park"],["What did Omer do with the wallet?","He took it to the police","He kept the money","He threw it away"],["What did the owner do?","Thanked him and gave a present","Ignored him","Called the police on him"]]},
  {id:'s12',b:1,t:'Rainy Day Plans',x:"It was raining all weekend, so Noa and her brother could not play outside. They decided to bake a cake instead. The first cake burned because they forgot to set a timer, but the second one was delicious.",q:[["Why couldn't they play outside?","It was raining","It was too cold","They had homework"],["Why did the first cake burn?","They forgot the timer","The oven was broken","There was no sugar"],["How was the second cake?","Delicious","Burned","Very small"]]},
  {id:'s21',b:2,t:'The Science Fair',x:"Yael had been preparing her project for three weeks. She built a small machine that cleans water using sand and stones. On the day of the fair, she felt nervous because the judges asked difficult questions. Although she did not win first prize, the judges said her idea was the most useful in the room.",q:[["How long did Yael prepare?","Three weeks","Three days","Three months"],["What does her machine do?","It cleans water","It makes music","It grows plants"],["What did the judges say?","Her idea was the most useful","She won first prize","Her project was too simple"]]},
  {id:'s22',b:2,t:'Learning to Cycle',x:"When Adam was eight, he was afraid of riding a bike. His grandfather ran next to him and held the seat. After many falls, Adam finally rode alone. \"The secret,\" said his grandfather, \"is not to stop trying.\"",q:[["Who helped Adam learn?","His grandfather","His father","A friend"],["What happened after many falls?","Adam rode alone","Adam gave up","Adam bought a car"],["What is the grandfather's advice?","Do not stop trying","Wear a helmet","Ride faster"]]},
  {id:'s41',b:4,t:'A Choice About the Future',x:"Daniel had always wanted to study engineering, but his parents hoped he would become a doctor. After months of arguments, he asked them to visit a university open day with him. Seeing the robotics lab, his mother began to understand his passion. In the end, they agreed that he should follow the path he truly loved.",q:[["What did Daniel want to study?","Engineering","Medicine","Law"],["What helped his mother understand him?","Seeing the robotics lab","A long phone call","A letter from a teacher"],["How did the story end?","His parents accepted his choice","Daniel became a doctor","Daniel left the university"]]},
  {id:'s42',b:4,t:'The Silent Phone',x:"Last month, Lior's school ran an experiment: no phones for one week. At first the students complained, but by Wednesday they were talking more during breaks. Some even started a football game in the yard. Most students admitted they felt less stressed, though they still missed their messages.",q:[["What was the experiment?","No phones for a week","No homework for a week","A football tournament"],["What changed by Wednesday?","Students talked more","Students stayed home","Students got higher grades"],["How did most students feel at the end?","Less stressed","More tired","Angry at the teachers"]]}
  ];
  const $o=id=>document.getElementById(id);
  const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  function overlay(html){close();const o=document.createElement('div');o.id='xBox';o.innerHTML=`<div class="xcard"><button class="xclose btn ghost" id="xClose" type="button" aria-label="סגור">✕</button>${html}</div>`;document.body.appendChild(o);$o('xClose').onclick=close;return o}
  function close(){const o=$o('xBox');if(o)o.remove()}
  function reward(p,n,msg){addCoins(p,n);save(p);toast(msg)}

  /* ---------- stories ---------- */
  function storyStart(){
    const p=cur();if(!p)return;const b=bandOf(p.grade),done=Array.isArray(p.stDone)?p.stDone:[];
    const mine=S.filter(s=>s.b===b),fresh=mine.filter(s=>!done.includes(s.id)),s=(fresh.length?fresh:mine)[Math.floor(Math.random()*(fresh.length||mine.length))];
    const o=overlay(`<h3>📖 ${esc(s.t)}</h3><p class="xtxt" dir="ltr">${esc(s.x)}</p><div class="buyrow"><button class="btn small" id="xSay" type="button">🔊 הקראה</button><button class="btn primary" id="xQs" type="button">לשאלות ←</button></div>`);
    $o('xSay').onclick=()=>speak(s.x);
    $o('xQs').onclick=()=>{let i=0,ok=0;const ask=()=>{
      if(i>=s.q.length){const win=ok>=2;
        if(win&&!(p.stDone||[]).includes(s.id)){p.stDone=(p.stDone||[]).concat(s.id).slice(-30);reward(p,10,'📖 +10 מטבעות על הבנת הנקרא!')}
        overlay(`<h3>${win?'🎉 כל הכבוד!':'💪 כמעט!'}</h3><p>ענו נכון על ${ok} מתוך ${s.q.length}.</p><div class="buyrow"><button class="btn primary" id="xAgain" type="button">סיפור נוסף</button><button class="btn" id="xOk" type="button">סיום</button></div>`);
        $o('xAgain').onclick=storyStart;$o('xOk').onclick=close;return}
      const q=s.q[i],opts=shuf(q.slice(1));
      overlay(`<div class="muted">שאלה ${i+1} מתוך ${s.q.length}</div><p class="xtxt small" dir="ltr">${esc(s.x)}</p><h3 dir="ltr">${esc(q[0])}</h3><div class="xopts" dir="ltr">${opts.map(t=>`<button class="btn xopt" type="button" data-r="${t===q[1]?1:0}">${esc(t)}</button>`).join('')}</div>`);
      document.querySelectorAll('#xBox .xopt').forEach(bn=>bn.onclick=()=>{const r=bn.dataset.r==='1';if(r)ok++;
        document.querySelectorAll('#xBox .xopt').forEach(x=>{x.disabled=true;if(x.dataset.r==='1')x.classList.add('good')});if(!r)bn.classList.add('bad');
        setTimeout(()=>{i++;ask()},900)})};ask()};
  }

  /* ---------- memory game ---------- */
  function memStart(){
    const p=cur();if(!p)return;
    const pool=(VOCAB[bandOf(p.grade)]||[]).filter(w=>w.en&&w.he&&w.en.length<=9&&w.he.length<=12&&!w.en.includes(' '));
    const ws=shuf(pool).slice(0,6);if(ws.length<6)return toast('אין מספיק מילים למשחק');
    const cards=shuf(ws.flatMap((w,k)=>[{k,t:w.en,l:'en'},{k,t:w.he,l:'he'}]));
    let first=null,lock=false,moves=0,found=0;
    const o=overlay(`<h3>🃏 משחק זיכרון</h3><p class="muted">מצאו זוגות: מילה באנגלית והתרגום שלה. מהלכים: <b id="xMv">0</b></p><div class="xgrid">${cards.map((c,i)=>`<button type="button" class="xc" data-i="${i}" aria-label="קלף"><span>?</span></button>`).join('')}</div>`);
    const els=[...o.querySelectorAll('.xc')];
    els.forEach(el=>el.onclick=()=>{
      const i=+el.dataset.i,c=cards[i];if(lock||el.classList.contains('up')||el.classList.contains('ok'))return;
      el.classList.add('up');el.firstChild.textContent=c.t;el.dir=c.l==='en'?'ltr':'rtl';if(c.l==='en')speak(c.t);
      if(!first){first={i,el,c};return}
      moves++;$o('xMv').textContent=moves;const a=first;first=null;
      if(a.c.k===c.k&&a.i!==i){a.el.classList.add('ok');el.classList.add('ok');found++;
        if(found===6){const day=dayStr();let msg='';if(p.mgD!==day){p.mgD=day;addCoins(p,8);save(p);msg=' +8 מטבעות!'}
          setTimeout(()=>{overlay(`<h3>🎉 סיימתם ב-${moves} מהלכים!${msg}</h3><div class="buyrow"><button class="btn primary" id="xAgain" type="button">שוב</button><button class="btn" id="xOk" type="button">סיום</button></div>`);$o('xAgain').onclick=memStart;$o('xOk').onclick=close},600)}}
      else{lock=true;setTimeout(()=>{[a.el,el].forEach(x=>{x.classList.remove('up');x.firstChild.textContent='?';x.dir=''});lock=false},850)}
    });
  }

  /* ---------- newspaper headline ---------- */
  function headline(res,a,b,opp,team){
    const T=String(team||'Your team').toUpperCase(),O=String(opp||'Rivals').toUpperCase(),d=Math.abs(a-b);
    let h;
    if(res==='win')h=d>=3?`${T} CRUSH ${O} ${a}-${b}!`:d===1?`LATE DRAMA: ${T} EDGE PAST ${O}, ${a}-${b}`:`${T} BEAT ${O} ${a}-${b}`;
    else if(res==='draw')h=a===0?`NO GOALS AS ${T} AND ${O} SHARE THE POINTS`:`${T} AND ${O} SHARE THE POINTS, ${a}-${b}`;
    else h=d>=3?`${O} OVERWHELM ${T}, ${b}-${a}`:`${O} WIN ${b}-${a} AS ${T} FALL SHORT`;
    const he={win:'ניצחון',draw:'תיקו',loss:'הפסד'}[res];
    const qs=[
      {q:'According to the headline, what happened?',r:res==='win'?'Your team won':res==='draw'?'The match was a draw':'The other team won',w:['Your team won','The match was a draw','The other team won'].filter(x=>x!==(res==='win'?'Your team won':res==='draw'?'The match was a draw':'The other team won'))},
      {q:'How many goals were scored in total?',r:String(a+b),w:[String(a+b+1),String(a+b+2)]}];
    return {h,he,q:qs[Math.floor(Math.random()*qs.length)]}
  }
  function newsCard(){
    const p=cur(),m=M;if(!p||!m||!m.iv||m.hlDone)return;m.hlDone=true;
    const box=document.querySelector('#mextra');if(!box||box.querySelector('.newscard'))return;
    const v=headline(m.iv.res,m.iv.a,m.iv.b,m.iv.o,p.team),opts=shuf([v.q.r].concat(v.q.w));
    const d=document.createElement('div');d.className='newscard';
    d.innerHTML=`<div class="nhead">📰 THE DAILY WHISTLE</div><div class="nline" dir="ltr">${esc(v.h)}</div>
      <button class="btn small" type="button" data-nt="1">מה זה אומר?</button><span class="ntr" hidden>${esc(v.he)} · ${esc(m.iv.a)}-${esc(m.iv.b)}</span>
      <div class="nq" dir="ltr"><b>${esc(v.q.q)}</b><div class="xopts">${opts.map(t=>`<button class="btn xopt" type="button" data-r="${t===v.q.r?1:0}">${esc(t)}</button>`).join('')}</div></div>`;
    (box.querySelector('.card.result')||box).appendChild(d);
    d.querySelector('[data-nt]').onclick=e=>{d.querySelector('.ntr').hidden=false;e.target.remove()};
    d.querySelectorAll('.xopt').forEach(bn=>bn.onclick=()=>{const r=bn.dataset.r==='1';
      d.querySelectorAll('.xopt').forEach(x=>{x.disabled=true;if(x.dataset.r==='1')x.classList.add('good')});if(!r)bn.classList.add('bad');
      if(r&&!m.hlPaid){m.hlPaid=1;reward(p,3,'📰 +3 מטבעות על הבנת הכותרת!')}});
  }
  const em=window.endMatch;
  if(typeof em==='function')window.endMatch=function(){const r=em.apply(this,arguments);try{setTimeout(newsCard,200)}catch(e){}return r};

  /* ---------- entry card ---------- */
  const rl=window.renderLearnHome;
  if(typeof rl==='function')window.renderLearnHome=function(){
    const h=rl.apply(this,arguments);if(!cur()||window.HOME_MERGE)return h;
    const c=`<div class="xentry"><button class="btn" data-act="x_story">📖 סיפור קצר</button><button class="btn" data-act="x_mem">🃏 משחק זיכרון</button></div>`;
    const mark='<div class="section-title"><h2>מה לומדים היום?';return h.includes(mark)?h.replace(mark,c+mark):h};
  document.addEventListener('click',e=>{const el=e.target.closest('[data-act^="x_"]');if(!el)return;
    if(el.dataset.act==='x_story')storyStart();else if(el.dataset.act==='x_mem')memStart()});
  window.XSTORIES=S;window.xStory=storyStart;window.xMem=memStart;window.xHeadline=headline;
})();
