"use strict";
/* ============ CAREER STORY: a short illustrated story in English, one chapter at a time ============
   Chapters open as the team wins matches (p.wins). Each chapter: read the story (every sentence can be heard,
   and a tap shows the Hebrew), then 3 questions. First pass pays points; a re-read is free practice.
   Hook: startLesson('story') -> startStory(). Progress: p.story = {chapterIndex: best correct}. */
const STORY_OPEN=[0,1,3,5,8,12,16,20,25,30];   // wins needed for each chapter
const STORY_PTS=40,STORY_Q=20;
// s: [English, Hebrew]. {T} = the team name, {N} = the student's name. q: [question, right, wrong, wrong]
const STORY=[
 {t:'The Trial',he:'מבחן הקבלה',sc:'pitch',s:[
  ['My name is {N}, and I love football more than anything.','קוראים לי {N}, ואני אוהב/ת כדורגל יותר מכל דבר.'],
  ['One sunny morning, I go to the stadium of {T}.','בוקר שמשי אחד אני הולך/ת לאצטדיון של {T}.'],
  ['Today is the big day: the trial for the team.','היום הוא היום הגדול: מבחן הקבלה לקבוצה.'],
  ['The coach is tall, and he has a loud voice.','המאמן גבוה, ויש לו קול חזק.'],
  ['"Show me what you can do!" he says.','„תראו לי מה אתם יודעים לעשות!” הוא אומר.'],
  ['I run fast, I pass the ball, and I score a goal.','אני רץ/ה מהר, מוסר/ת את הכדור ומבקיע/ה גול.'],
  ['The coach smiles. "Welcome to the team!"','המאמן מחייך. „ברוכים הבאים לקבוצה!”']],
  q:[['Where do I go in the morning?','to the stadium','to school','to the beach'],
     ['What is the coach like?','tall, with a loud voice','short and quiet','young and funny'],
     ['What happens at the end?','I join the team','I go home sad','the coach is angry']]},
 {t:'First Training',he:'האימון הראשון',sc:'locker',s:[
  ['My first training starts at four o\'clock.','האימון הראשון שלי מתחיל בארבע.'],
  ['In the dressing room, I meet my new teammates.','בחדר ההלבשה אני פוגש/ת את החברים החדשים לקבוצה.'],
  ['Dan is the goalkeeper. He is very friendly.','דן הוא השוער. הוא מאוד חברותי.'],
  ['Maya is our captain. She is the best player in the team.','מאיה היא הקפטנית שלנו. היא השחקנית הכי טובה בקבוצה.'],
  ['We run, we stretch, and we practice long passes.','אנחנו רצים, מתמתחים ומתאמנים במסירות ארוכות.'],
  ['After training, I am tired but very happy.','אחרי האימון אני עייף/ה אבל מאוד שמח/ה.']],
  q:[['When does the training start?','at four o\'clock','at nine o\'clock','at midnight'],
     ['Who is the captain?','Maya','Dan','the coach'],
     ['How do I feel after training?','tired but happy','sad and angry','bored']]},
 {t:'My First Match',he:'המשחק הראשון שלי',sc:'night',s:[
  ['It is Saturday night, and the stadium is full.','מוצאי שבת, והאצטדיון מלא.'],
  ['I can hear the fans singing our song.','אני שומע/ת את האוהדים שרים את השיר שלנו.'],
  ['My heart is beating fast. This is my first match!','הלב שלי דופק מהר. זה המשחק הראשון שלי!'],
  ['In the second half, Maya passes the ball to me.','במחצית השנייה מאיה מוסרת לי את הכדור.'],
  ['I kick it hard and... GOAL!','אני בועט/ת חזק ו... גול!'],
  ['We win two to one, and the fans shout my name.','אנחנו מנצחים שתיים–אחת, והאוהדים צועקים את השם שלי.']],
  q:[['When is the match?','on Saturday night','on Monday morning','on Friday afternoon'],
     ['Who passes the ball to me?','Maya','Dan','a fan'],
     ['What is the final score?','two to one','one to one','zero to two']]},
 {t:'A Rainy Week',he:'שבוע של גשם',sc:'rain',s:[
  ['This week, it rains every day.','השבוע יורד גשם כל יום.'],
  ['The pitch is wet, and the ball is heavy.','המגרש רטוב, והכדור כבד.'],
  ['We lose our match three to nothing.','אנחנו מפסידים במשחק שלוש–אפס.'],
  ['Everyone is quiet on the bus home.','כולם שקטים באוטובוס בדרך הביתה.'],
  ['The coach says, "A good team learns from a bad day."','המאמן אומר: „קבוצה טובה לומדת מיום רע.”'],
  ['The next morning, we train harder than ever.','בבוקר שאחרי אנחנו מתאמנים קשה מתמיד.']],
  q:[['What is the weather like this week?','it rains every day','it is hot and sunny','it snows'],
     ['What is the result of the match?','we lose three to nothing','we win','it is a draw'],
     ['What do we do the next morning?','we train harder','we stay in bed','we go to the beach']]},
 {t:'The Injury',he:'הפציעה',sc:'clinic',s:[
  ['In training, I fall and hurt my ankle.','באימון אני נופל/ת ונפצע/ת בקרסול.'],
  ['The doctor says I cannot play for two weeks.','הרופא אומר שאסור לי לשחק שבועיים.'],
  ['I am very sad, because I want to help my team.','אני מאוד עצוב/ה, כי אני רוצה לעזור לקבוצה שלי.'],
  ['Every day, I watch the training, and I learn a lot.','כל יום אני צופה באימון ולומד/ת הרבה.'],
  ['My teammates visit me and bring me chocolate.','החברים לקבוצה באים לבקר ומביאים לי שוקולד.'],
  ['After two weeks, I am back on the pitch!','אחרי שבועיים אני חוזר/ת למגרש!']],
  q:[['What do I hurt?','my ankle','my hand','my head'],
     ['How long can I not play?','two weeks','two days','two months'],
     ['What do my teammates bring me?','chocolate','flowers','a ball']]},
 {t:'The Derby',he:'הדרבי',sc:'night',s:[
  ['Today we play the derby against our biggest rival.','היום אנחנו משחקים בדרבי נגד היריבה הגדולה שלנו.'],
  ['Both teams are from the same city.','שתי הקבוצות מאותה עיר.'],
  ['The match is very hard, and nobody scores.','המשחק מאוד קשה, ואף אחד לא מבקיע.'],
  ['In the last minute, the referee gives us a penalty.','בדקה האחרונה השופט נותן לנו פנדל.'],
  ['Maya looks at me. "You take it," she says.','מאיה מסתכלת עליי. „את/ה בועט/ת,” היא אומרת.'],
  ['I score, and the whole city celebrates!','אני מבקיע/ה, וכל העיר חוגגת!']],
  q:[['Who do we play against?','our biggest rival','a team from far away','our friends'],
     ['What does the referee give us?','a penalty','a yellow card','a free kick'],
     ['Who takes the penalty?','I do','Maya does','Dan does']]},
 {t:'On TV',he:'בטלוויזיה',sc:'tv',s:[
  ['After the derby, a TV reporter wants to talk to me.','אחרי הדרבי כתבת טלוויזיה רוצה לדבר איתי.'],
  ['There are bright lights and a big camera.','יש אורות חזקים ומצלמה גדולה.'],
  ['"How do you feel?" she asks with a smile.','„איך את/ה מרגיש/ה?” היא שואלת בחיוך.'],
  ['"I feel great, but the goal is for the whole team," I answer.','„אני מרגיש/ה מצוין, אבל הגול שייך לכל הקבוצה,” אני עונה.'],
  ['That evening, my family watches me on TV.','באותו ערב המשפחה שלי רואה אותי בטלוויזיה.'],
  ['My little brother says I am a star.','אחי הקטן אומר שאני כוכב/ת.']],
  q:[['Who wants to talk to me?','a TV reporter','a teacher','the referee'],
     ['Who is the goal for, I say?','the whole team','only me','the coach'],
     ['Who says I am a star?','my little brother','the reporter','the coach']]},
 {t:'The Cup Final',he:'גמר הגביע',sc:'trophy',s:[
  ['We are in the cup final! The stadium is huge.','אנחנו בגמר הגביע! האצטדיון ענק.'],
  ['Our opponents are strong and fast.','היריבים שלנו חזקים ומהירים.'],
  ['At half time, we are losing one to nothing.','במחצית אנחנו מפגרים אפס–אחת.'],
  ['The coach says, "Believe in yourselves!"','המאמן אומר: „תאמינו בעצמכם!”'],
  ['Dan saves a penalty, and then we score two goals.','דן עוצר פנדל, ואז אנחנו מבקיעים שני גולים.'],
  ['We lift the cup high, and gold paper falls from the sky.','אנחנו מניפים את הגביע גבוה, ונייר זהב נופל מהשמיים.']],
  q:[['What is the score at half time?','we are losing one to nothing','we are winning','zero to zero'],
     ['Who saves a penalty?','Dan','Maya','the coach'],
     ['What falls from the sky?','gold paper','rain','snow']]},
 {t:'The National Team',he:'הנבחרת',sc:'plane',s:[
  ['One day, I get a letter from the national team.','יום אחד אני מקבל/ת מכתב מהנבחרת.'],
  ['"We want you to play for your country," it says.','„אנחנו רוצים שתשחק/י בשביל המדינה שלך,” כתוב בו.'],
  ['I fly to a tournament in another country.','אני טס/ה לטורניר במדינה אחרת.'],
  ['On the plane, I study English words, because everyone speaks English there.','במטוס אני לומד/ת מילים באנגלית, כי שם כולם מדברים אנגלית.'],
  ['I make new friends from many countries.','אני מכיר/ה חברים חדשים מהרבה מדינות.'],
  ['Playing for my country is a dream come true.','לשחק בשביל המדינה שלי זה חלום שהתגשם.']],
  q:[['Who sends me a letter?','the national team','my school','a TV channel'],
     ['Why do I study English on the plane?','everyone speaks English there','I have a test tomorrow','I am bored'],
     ['How do I feel about playing for my country?','it is a dream come true','it is boring','I am afraid']]},
 {t:'Champions!',he:'אלופים!',sc:'parade',s:[
  ['The season is over, and {T} are the champions!','העונה נגמרה, ו{T} הם האלופים!'],
  ['Thousands of fans wait for us in the city square.','אלפי אוהדים מחכים לנו בכיכר העיר.'],
  ['We ride an open bus with the trophy.','אנחנו נוסעים באוטובוס פתוח עם הגביע.'],
  ['I think about my first day at the trial.','אני חושב/ת על היום הראשון שלי במבחן הקבלה.'],
  ['Hard work, good friends, and a lot of English helped me.','עבודה קשה, חברים טובים והרבה אנגלית עזרו לי.'],
  ['This is the end of the season, but my story continues...','זה סוף העונה, אבל הסיפור שלי ממשיך...']],
  q:[['Who are the champions?','{T}','our rival','the national team'],
     ['How do we travel in the city?','on an open bus','by plane','by bike'],
     ['What helped me?','hard work, friends and English','only luck','only money']]}];

const stTx=(s,p)=>String(s).replace(/\{T\}/g,p.team||'The Team').replace(/\{N\}/g,p.name||'');
const storyOpen=(p,i)=>(p.wins||0)>=STORY_OPEN[i];
function storyDone(p){return Object.keys(p.story||{}).length}

/* ---------- illustration ---------- */
function storyScene(sc,col){
  col=safeColor(col);
  const sky={pitch:['#7cc6f2','#cdeefe'],locker:['#3d4a5c','#5d6b80'],night:['#081426','#1d3355'],rain:['#5b6875','#93a1ad'],clinic:['#dfeef5','#f6fbfd'],
    tv:['#1a1030','#3a2160'],trophy:['#16213e','#3b2f72'],plane:['#4aa3e8','#bfe3ff'],parade:['#ff9f6b','#ffe0a3']}[sc]||['#7cc6f2','#cdeefe'];
  const kid=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-34" r="9" fill="#f1c39a"/><path d="M-9-36a9 9 0 0 1 18 0q-4-3-9-3t-9 3z" fill="#2b1d14"/>
    <path d="M-11-24q0-4 4-4h14q4 0 4 4l-2 18h-18z" fill="${c}"/><rect x="-8" y="-6" width="7" height="14" rx="2" fill="#20262e"/><rect x="1" y="-6" width="7" height="14" rx="2" fill="#20262e"/></g>`;
  const ground={pitch:'#3c9a52',night:'#2a7a44',rain:'#4c7a5a',trophy:'#2a7a44',parade:'#9a8a78',plane:'#e9f4ff',locker:'#6d5a48',clinic:'#cfd8dc',tv:'#2a1d44'}[sc]||'#3c9a52';
  let art='';
  if(sc==='pitch')art=`<circle cx="250" cy="32" r="16" fill="#ffe27a"/><rect x="18" y="70" width="44" height="34" fill="none" stroke="#fff" stroke-width="3"/>${kid(150,118,1.1,col)}<circle cx="178" cy="114" r="6" fill="#fff" stroke="#333"/>${kid(230,112,.9,'#2c3e50')}`;
  if(sc==='locker')art=[30,80,130,180,230].map((x,i)=>`<rect x="${x}" y="22" width="40" height="70" rx="3" fill="${i%2?'#8aa0b8':'#7b90a8'}"/><circle cx="${x+33}" cy="58" r="2" fill="#333"/>`).join('')+kid(95,124,1,col)+kid(150,124,1,'#e07b16')+kid(205,124,1,'#7b3fc4');
  if(sc==='night'||sc==='trophy')art=`${[40,260].map(x=>`<rect x="${x}" y="10" width="4" height="60" fill="#9aa"/><ellipse cx="${x+2}" cy="10" rx="14" ry="6" fill="#fff8c8"/>`).join('')}
    ${Array.from({length:40},(_,i)=>`<circle cx="${8+i*7.4}" cy="${74+(i%3)*4}" r="2.6" fill="${['#ffcf5a','#e85d5d','#dfe8f2','#4f8cff'][i%4]}"/>`).join('')}${kid(150,124,1.15,col)}
    ${sc==='trophy'?`<g transform="translate(150 54)"><path d="M-14-20h28v10a14 14 0 0 1-28 0z" fill="#ffd34d" stroke="#b8860b"/><rect x="-4" y="4" width="8" height="10" fill="#e6b52e"/><rect x="-11" y="14" width="22" height="5" fill="#b8860b"/></g>${Array.from({length:18},(_,i)=>`<rect x="${(i*53)%300}" y="${(i*29)%60}" width="4" height="6" fill="#ffd34d" transform="rotate(${i*20} ${(i*53)%300} ${(i*29)%60})"/>`).join('')}`:''}`;
  if(sc==='rain')art=Array.from({length:50},(_,i)=>`<path d="M${(i*37)%300} ${(i*23)%100}l-4 9" stroke="#dff" stroke-opacity=".7" stroke-width="1.5"/>`).join('')+kid(150,124,1.1,col)+`<path d="M120 90q30-30 60 0z" fill="#2c3e50"/><rect x="149" y="90" width="2" height="18" fill="#2c3e50"/>`;
  if(sc==='clinic')art=`<rect x="200" y="20" width="60" height="44" rx="4" fill="#fff" stroke="#9bb"/><path d="M230 30v24M218 42h24" stroke="#e85d5d" stroke-width="6"/><rect x="60" y="96" width="140" height="12" rx="4" fill="#fff" stroke="#9bb"/>${kid(130,100,1,col)}<rect x="138" y="96" width="14" height="10" rx="3" fill="#fff" stroke="#bbb"/>`;
  if(sc==='tv')art=`<rect x="196" y="56" width="56" height="34" rx="5" fill="#222"/><circle cx="212" cy="73" r="10" fill="#444" stroke="#666"/><rect x="240" y="90" width="4" height="34" fill="#555"/><circle cx="60" cy="18" r="22" fill="#fff" fill-opacity=".15"/>${kid(120,124,1.15,col)}${kid(165,124,1.05,'#c2338a')}<rect x="146" y="88" width="3" height="16" fill="#111"/><circle cx="147.5" cy="87" r="4" fill="#333"/>`;
  if(sc==='plane')art=`<g transform="translate(150 50)"><path d="M-70 0q0-10 12-10h110q18 0 24 10-6 10-24 10h-110q-12 0-12-10z" fill="#fff" stroke="#9ab"/><path d="M-10-8l-24-30h14l34 30zM-10 8l-24 30h14l34-30z" fill="#dfe8f2" stroke="#9ab"/>${[-40,-26,-12,2,16,30].map(x=>`<circle cx="${x}" cy="-2" r="3" fill="#4aa3e8"/>`).join('')}<path d="M-60-8l-10-18h10l14 18z" fill="${col}"/></g>
    <ellipse cx="50" cy="100" rx="40" ry="12" fill="#fff"/><ellipse cx="250" cy="96" rx="44" ry="13" fill="#fff"/>`;
  if(sc==='parade')art=`<rect x="70" y="72" width="160" height="40" rx="6" fill="${col}"/><circle cx="100" cy="114" r="9" fill="#222"/><circle cx="200" cy="114" r="9" fill="#222"/>${kid(120,74,.8,'#fff')}${kid(150,74,.8,'#fff')}${kid(180,74,.8,'#fff')}
    <g transform="translate(150 34)"><path d="M-10-14h20v8a10 10 0 0 1-20 0z" fill="#ffd34d" stroke="#b8860b"/><rect x="-3" y="2" width="6" height="7" fill="#e6b52e"/></g>
    ${Array.from({length:24},(_,i)=>`<circle cx="${6+i*12.5}" cy="${118+(i%2)*6}" r="3.4" fill="${['#ffcf5a','#e85d5d','#4f8cff',col][i%4]}"/>`).join('')}`;
  return `<svg class="stsvg" viewBox="0 0 300 140" role="img" aria-hidden="true"><defs><linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
    <rect width="300" height="140" fill="url(#stSky)"/><rect y="104" width="300" height="36" fill="${ground}"/>${art}</svg>`;
}

/* ---------- flow ---------- */
function startStory(){UI.modal={type:'story',view:'list'};renderModal()}
function storyOpenCh(i){
  const p=cur();if(!storyOpen(p,i))return;
  const ch=STORY[i];
  const qs=ch.q.map(([q,...o])=>{const opts=shuffle(o.map((x,k)=>({x:stTx(x,p),ok:k===0})));return {q,opts:opts.map(z=>z.x),a:opts.findIndex(z=>z.ok)}});
  UI.modal={type:'story',view:'read',i,show:{},qs,qi:0,chosen:null,right:0};renderModal();
}
(window.MODALS=window.MODALS||{}).story=m=>{
  const p=cur();
  if(m.view==='list'){
    const done=p.story||{};
    const rows=STORY.map((ch,i)=>{const open=storyOpen(p,i),d=done[i];
      return `<button class="stch ${open?'':'locked'} ${d!=null?'done':''}" data-act="st_open" data-i="${i}" ${open?'':'disabled'}>
        <span class="stnum num">${i+1}</span><span class="sttxt"><b dir="ltr">${esc(ch.t)}</b><span>${esc(ch.he)}</span></span>
        <span class="ststat">${d!=null?`⭐ ${d}/3`:open?'חדש!':`🔒 ${STORY_OPEN[i]} ניצחונות`}</span></button>`}).join('');
    return `<div class="modal-bg"><div class="modal stmodal"><h2>📖 סיפור הקריירה שלי</h2>
      <p class="muted" style="margin:0 0 10px;font-size:14px">הסיפור שלכם באנגלית, פרק אחרי פרק. פרק חדש נפתח ככל שהקבוצה מנצחת (יש לכם <b class="num">${p.wins||0}</b> ניצחונות). קוראים, שומעים, ועונים על 3 שאלות.</p>
      <div class="stlist">${rows}</div><div class="actions"><button class="btn ghost" data-act="closeModal">סגירה</button></div></div></div>`;
  }
  const ch=STORY[m.i];
  if(m.view==='read'){
    const lines=ch.s.map(([en,he],k)=>`<div class="stline"><button class="tpsay" data-act="st_say" data-k="${k}" aria-label="השמעה">${I.speaker}</button>
      <div><p dir="ltr" class="en">${sayWords(stTx(en,p))}</p>${m.show[k]?`<p class="sthe">${esc(stTx(he,p))}</p>`:`<button class="linkbtn" data-act="st_he" data-k="${k}">תרגום</button>`}</div></div>`).join('');
    return `<div class="modal-bg"><div class="modal stmodal"><div class="sthead"><small class="muted">פרק ${m.i+1}</small><h2 dir="ltr">${esc(ch.t)}</h2></div>
      ${storyScene(ch.sc,p.color)}<div class="sttext">${lines}</div>
      <div class="actions"><button class="btn primary" data-act="st_quiz">לשאלות ✏️</button><button class="btn ghost" data-act="st_all">▶ השמעת כל הפרק</button><button class="btn ghost" data-act="st_list">כל הפרקים</button></div></div></div>`;
  }
  if(m.view==='quiz'){
    const Q=m.qs[m.qi],ans=m.chosen!=null;
    return `<div class="modal-bg"><div class="modal stmodal"><div class="sthead"><small class="muted">פרק ${m.i+1} · שאלה ${m.qi+1}/3</small><h2 dir="ltr">${esc(ch.t)}</h2></div>
      <div class="qsent en" dir="ltr" style="text-align:center;margin:8px 0 14px">${sayWords(Q.q)}</div>
      <div class="opts">${Q.opts.map((o,k)=>{let c='';if(ans){if(k===Q.a)c='right';else if(k===m.chosen)c='wrong'}
        return `<button class="opt ${c}" data-act="st_opt" data-k="${k}" ${ans?'disabled':''}><span class="k">${k+1}</span><span dir="ltr" class="en">${esc(o)}</span></button>`}).join('')}</div>
      ${ans?`<div class="actions"><button class="btn primary" data-act="st_qnext">${m.qi<2?'הבא ←':'לסיכום'}</button><button class="btn ghost" data-act="st_back">חזרה לסיפור</button></div>`:`<div class="actions"><button class="btn ghost" data-act="st_back">חזרה לסיפור</button></div>`}</div></div>`;
  }
  const next=STORY[m.i+1],nextOpen=next&&storyOpen(p,m.i+1);
  return `<div class="modal-bg"><div class="modal stmodal" style="text-align:center"><h2>${m.right===3?'⭐⭐⭐ קראתם והבנתם הכל!':'📖 סיימתם את הפרק'}</h2>
    <p style="font-size:18px"><b class="num">${m.right}/3</b> תשובות נכונות${m.pts?` · <b class="num">‎+${m.pts}</b> נקודות`:''}</p>
    ${m.pts?'':'<p class="muted" style="font-size:13px">על קריאה חוזרת לא מקבלים נקודות, אבל זה תרגול מעולה.</p>'}
    ${next?`<p class="muted">${nextOpen?`הפרק הבא, <b dir="ltr">${esc(next.t)}</b>, כבר פתוח!`:`הפרק הבא נפתח אחרי ${STORY_OPEN[m.i+1]} ניצחונות (יש לכם ${p.wins||0}).`}</p>`:'<p>🏆 סיימתם את כל הסיפור!</p>'}
    <div class="actions">${nextOpen?`<button class="btn primary" data-act="st_open" data-i="${m.i+1}">לפרק הבא</button>`:''}<button class="btn ghost" data-act="st_list">כל הפרקים</button><button class="btn ghost" data-act="closeModal">סגירה</button></div></div></div>`;
};
function storyFinish(m){
  const p=cur();p.story=p.story||{};const first=p.story[m.i]==null;
  m.pts=first?STORY_PTS+STORY_Q*m.right:0;if(m.pts)addCoins(p,m.pts);
  p.story[m.i]=Math.max(p.story[m.i]||0,m.right);
  if(typeof wkAdd==='function')for(let k=0;k<m.right;k++)wkAdd(p,'c');
  save(p);m.view='done';renderModal();render();if(m.right===3)confetti();
}
if(typeof BADGES!=='undefined')BADGES.push({id:'story',name:'סופר/ת הקריירה',ok:p=>Object.keys(p.story||{}).length>=STORY.length});

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="st_"]');if(!el)return;const m=UI.modal;if(!m||m.type!=='story')return;const p=cur();
  switch(el.dataset.act){
    case 'st_open':storyOpenCh(+el.dataset.i);break;
    case 'st_list':UI.modal={type:'story',view:'list'};renderModal();break;
    case 'st_he':m.show[+el.dataset.k]=true;renderModal();break;
    case 'st_say':speak(stTx(STORY[m.i].s[+el.dataset.k][0],p).replace(/"/g,''));break;
    case 'st_all':speak(STORY[m.i].s.map(x=>stTx(x[0],p).replace(/"/g,'')).join(' '));break;
    case 'st_quiz':try{speechSynthesis.cancel()}catch(x){}m.view='quiz';m.qi=0;m.chosen=null;m.right=0;renderModal();break;
    case 'st_back':m.view='read';renderModal();break;
    case 'st_opt':{if(m.chosen!=null)break;m.chosen=+el.dataset.k;const ok=m.chosen===m.qs[m.qi].a;if(ok)m.right++;fx('sfx',ok?'beep':'groan');renderModal();break}
    case 'st_qnext':if(m.qi<2){m.qi++;m.chosen=null;renderModal()}else storyFinish(m);break;
  }
});
