#!/usr/bin/env node
// Generates the static, crawlable /learn/ section from the game's own content banks + hand-written guides.
// Run from repo root:  node tools/build-pages.js
const fs=require('fs'),vm=require('vm'),path=require('path');
const ROOT=path.join(__dirname,'..'),OUT=path.join(ROOT,'learn'),SITE='https://gadinassi.github.io/english-league';
const guides=[...require('./guides.js'),...require('./guides2.js'),...require('./guides3.js')];
const sb={console,localStorage:{getItem(){return null},setItem(){}},document:{addEventListener(){},getElementById(){return null}},SENTENCES:[[],[],[]],OPPOSITES:[[],[],[]],CATEGORIES:[[],[],[]],GRAMMAR:[[],[],[]]};
sb.window=sb;vm.createContext(sb);
for(const f of ['content-modes.js','content.js','content-more.js','content-extra.js','content-pack4.js','content-pack5-b0.js','content-pack5-b1.js','content-pack5-b2.js','content-pack6-b0.js','content-pack6-b1.js','content-pack6-b2.js','content-pack7-b0.js','content-pack7-b1.js','content-pack7-b2.js','content-pack5.js','content-grades.js']){
  try{vm.runInContext(fs.readFileSync(path.join(ROOT,f),'utf8')+'\n;',sb,{filename:f})}catch(e){console.error('skip',f,e.message)}}
const get=n=>vm.runInContext(`typeof ${n}!=="undefined"?${n}:null`,sb);
const VOCAB=get('VOCAB'),READING=get('READING');
const BANDS=[{n:'כיתות ד׳-ה׳',s:'grades-4-5'},{n:'כיתות ו׳-ז׳',s:'grades-6-7'},{n:'כיתות ח׳-ט׳',s:'grades-8-9'},{n:'כיתות א׳-ג׳',s:'grades-1-3'},{n:'כיתות י׳-י״ב',s:'grades-10-12'}];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

const SHARE_BAR=(title,url)=>{const u=encodeURIComponent(url),t=encodeURIComponent(title+' | ליגת האנגלית');
return `<div class="share" data-title="${esc(title)}" data-url="${url}"><b>שתפו:</b>
<a class="sh wa" target="_blank" rel="noopener" href="https://wa.me/?text=${t}%20${u}">WhatsApp</a>
<a class="sh tg" target="_blank" rel="noopener" href="https://t.me/share/url?url=${u}&text=${t}">Telegram</a>
<a class="sh fb" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${u}">Facebook</a>
<a class="sh x" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${t}&url=${u}">X</a>
<a class="sh em" href="mailto:?subject=${t}&body=${u}">מייל</a>
<a class="sh sm" href="sms:?&body=${t}%20${u}">SMS</a>
<button class="sh cp" type="button">העתקת קישור</button><button class="sh nat" type="button" hidden>שיתוף…</button></div>`};
const SHARE_JS=`<script>(function(){var d=document.querySelector('.share');if(!d)return;var url=d.dataset.url,title=d.dataset.title;var n=d.querySelector('.nat');if(navigator.share){n.hidden=false;n.onclick=function(){navigator.share({title:title,url:url}).catch(function(){})}}
d.querySelector('.cp').onclick=function(){var b=this;function ok(){b.textContent='הועתק ✓';setTimeout(function(){b.textContent='העתקת קישור'},1800)}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(ok,function(){prompt('העתיקו:',url)})}else{prompt('העתיקו:',url)}}})();</script>`;
const pages=[];
// "Updated" date per page: it moves only when the page body really changes (the daily rebuild must not restamp everything).
const DATES_FILE=path.join(__dirname,'page-dates.json'),TODAY=new Date().toISOString().slice(0,10);
const DATES=fs.existsSync(DATES_FILE)?JSON.parse(fs.readFileSync(DATES_FILE,'utf8')):{};
const updated=(file,body)=>{const h=require('crypto').createHash('sha1').update(body).digest('hex').slice(0,12),o=DATES[file];
  const d=o&&(!o.h||o.h===h)?o.d:TODAY;DATES[file]={d,h};return d};
function page(file,title,desc,body,crumbs){
  const url=`${SITE}/learn/${file}`;
  const date=updated(file,body),he=date.split('-').reverse().map(Number).join('.');
  body=body.replace('</h1>',`</h1><p class="byline">מאת <a href="../about.html">גדי נשיא</a> · עודכן: <time datetime="${date}">${he}</time></p>`);
  const ld=JSON.stringify({'@context':'https://schema.org','@type':'Article',headline:title,inLanguage:'he',dateModified:date,author:{'@type':'Person',name:'Gadi Nassi',url:`${SITE}/about.html`},mainEntityOfPage:url}).replace(/</g,'\\u003c');
  const html=`<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | ליגת האנגלית</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">
<meta name="google-adsense-account" content="ca-pub-8028256336722063"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="article"><meta property="og:locale" content="he_IL">
<link rel="icon" href="../icon.svg"><link rel="stylesheet" href="learn.css"><script type="application/ld+json">${ld}</script></head><body>
<header class="lh"><a class="brand" href="../index.html">⚽ ליגת האנגלית</a><nav><a href="how-to-play.html">איך משחקים</a><a href="index.html">מדריכים</a><a href="vocabulary-grades-4-5.html">אוצר מילים</a><a href="reading-grades-4-5.html">הבנת הנקרא</a><a class="play" href="../index.html">שחקו במשחק</a></nav></header>
<main><p class="crumbs"><a href="../index.html">בית</a> › <a href="index.html">ללמוד אנגלית</a>${crumbs?' › '+esc(crumbs):''}</p>${body}
${SHARE_BAR(title,url)}
<aside class="cta"><b>רוצים לתרגל בכיף?</b> ב״ליגת האנגלית״ עונים על שאלות, מנצחים במשחקי כדורגל ובונים קבוצה משלכם. בחינם. <a href="../index.html">לכניסה למשחק ›</a></aside></main>
<footer><a href="../send-words.html">שלחו לנו מילים</a> · <a href="../teacher.html">למורים</a> · <a href="../about.html#contact">יצירת קשר</a> · <a href="../about.html">אודות</a> · <a href="../privacy.html">מדיניות פרטיות</a> · <a href="index.html">כל המדריכים</a></footer>${SHARE_JS}</body></html>`;
  fs.writeFileSync(path.join(OUT,file),html);pages.push(file);
}
const KEEPD=['img','pdf'],KEEP=path.join(ROOT,'.learn-keep');KEEPD.forEach(d=>{if(fs.existsSync(path.join(OUT,d)))fs.cpSync(path.join(OUT,d),path.join(KEEP,d),{recursive:true})});fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});if(fs.existsSync(KEEP)){fs.cpSync(KEEP,OUT,{recursive:true});fs.rmSync(KEEP,{recursive:true})}
fs.writeFileSync(path.join(OUT,'learn.css'),`:root{--bg:#0f1b2d;--card:#172844;--tx:#eef3fb;--mu:#9fb2cf;--ac:#2fd07a;--bd:#2a3f64}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--tx);font:17px/1.75 Rubik,Arial,sans-serif}
a{color:#7cc4ff}.lh{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center;justify-content:space-between;padding:14px 5vw;background:#0a1424;border-bottom:1px solid var(--bd)}
.brand{font-weight:700;font-size:20px;color:var(--ac);text-decoration:none}.lh nav{display:flex;flex-wrap:wrap;gap:6px 16px}.lh nav a{text-decoration:none;color:var(--tx)}.lh .play{background:var(--ac);color:#06210f;padding:4px 14px;border-radius:20px;font-weight:600}
main{max-width:860px;margin:0 auto;padding:22px 5vw 50px}h1{font-size:30px;line-height:1.3;margin:.3em 0}h2{font-size:22px;margin:1.6em 0 .4em;color:var(--ac)}
.lv,.byline{color:var(--mu);font-size:14px}.byline{margin:0 0 10px}.crumbs{color:var(--mu);font-size:14px}.lead{font-size:18px;color:#cfdcf0}
table{border-collapse:collapse;width:100%;margin:12px 0;background:var(--card);border-radius:10px;overflow:hidden}th,td{padding:8px 12px;border-bottom:1px solid var(--bd);text-align:right}th{background:#1f3558}
td.en{direction:ltr;text-align:left;font-weight:600}.mist li,.quiz li{margin:6px 0}.mist,.quiz{padding-inline-start:22px}
details{background:var(--card);border:1px solid var(--bd);border-radius:10px;padding:10px 14px;margin:10px 0}summary{cursor:pointer;font-weight:600}
.passage{direction:ltr;text-align:left;background:var(--card);padding:14px 18px;border-radius:12px;border-inline-start:4px solid var(--ac)}.q{direction:ltr;text-align:left}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;margin:16px 0}.grid a{display:block;background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:14px 16px;text-decoration:none;color:var(--tx)}.grid a:hover{border-color:var(--ac)}.grid small{display:block;color:var(--mu)}
figure{margin:16px 0;text-align:center}figure img{max-width:100%;height:auto;border:1px solid var(--bd);border-radius:14px}figcaption{color:var(--mu);font-size:15px;margin-top:8px;text-align:right}
.share{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:30px 0 10px}.sh{font:inherit;font-size:14px;padding:5px 13px;border-radius:18px;border:1px solid var(--bd);background:var(--card);color:var(--tx);text-decoration:none;cursor:pointer}.sh.wa{background:#1f7a46}.sh.tg{background:#1d6fa5}.sh.fb{background:#2a4a8a}.sh.x{background:#222}.sh[hidden]{display:none}
.cta{margin-top:36px;background:#123a2a;border:1px solid var(--ac);border-radius:12px;padding:14px 18px}footer{text-align:center;color:var(--mu);padding:24px;border-top:1px solid var(--bd);font-size:14px}.en{direction:ltr;unicode-bidi:embed}
i{unicode-bidi:isolate;direction:ltr}.mist li{unicode-bidi:plaintext}\n@media print{body{background:#fff;color:#000;font-size:11pt;line-height:1.45}th,td{padding:2px 8px}.wsq li{margin:6px 0}.lh,.share,.cta,footer,.crumbs,.noprint{display:none!important}main{max-width:none;padding:0}h2{color:#000;font-size:13pt;margin:.9em 0 .3em}h1{font-size:19pt}.who{display:flex;justify-content:space-between}.key{page-break-before:always}.passage{background:none;border:1px solid #888}table{background:none}th,td{border-color:#999}}
.who{display:flex;flex-wrap:wrap;gap:8px 24px;margin:14px 0;color:var(--mu)}.wst td.line{border-bottom:1px solid var(--mu);width:55%}.wsq li{margin:10px 0}.opts{display:flex;flex-wrap:wrap;gap:4px 22px;color:var(--mu)}.muted{color:var(--mu);font-size:14px}
@media(max-width:600px){table{font-size:14px}th,td{padding:6px 5px}body{font-size:16px}h1{font-size:25px}}`);
// guides
guides.forEach(g=>{
  const sec=g.secs.map(([h,b])=>`<h2>${h}</h2>${b}`).join('');
  const body=`<article><h1>${esc(g.title)}</h1><p class="lv">${esc(g.lv)}</p><p class="lead">${g.intro}</p>${sec}
<h2>טעויות נפוצות</h2><ul class="mist">${g.mist.map(m=>`<li class="en-mix">${m}</li>`).join('')}</ul>
<h2>בדקו את עצמכם</h2><ol class="quiz">${g.quiz.map(([q,a])=>`<li><span class="en">${esc(q)}</span><details><summary>התשובה</summary><span class="en">${esc(a)}</span></details></li>`).join('')}</ol></article>`;
  page(`${g.slug}.html`,g.title,g.desc,body,g.title);
});
// vocabulary
const topicNote='ברשימה כל מילה עם תרגום לעברית. כדאי לקרוא בקול, לכתוב משפט עם כל מילה ולתרגל במשחק.';
VOCAB.forEach((arr,i)=>{
  const seen=new Set(),rows=arr.filter(w=>w&&w.en&&w.he&&!seen.has(w.en.toLowerCase())&&seen.add(w.en.toLowerCase())).sort((a,b)=>a.en.localeCompare(b.en));
  const letters={};rows.forEach(w=>{const L=w.en[0].toUpperCase();(letters[L]=letters[L]||[]).push(w)});
  const body=`<article><h1>אוצר מילים באנגלית ל${BANDS[i].n}</h1><p class="lead">${rows.length} מילים נפוצות באנגלית בסדר אלפביתי, עם תרגום לעברית. ${topicNote}</p>
<p class="lv">קפיצה לאות: ${Object.keys(letters).map(L=>`<a href="#l${L}">${L}</a>`).join(' ')}</p>
${Object.entries(letters).map(([L,ws])=>`<h2 id="l${L}">${L}</h2><table><tr><th>English</th><th>עברית</th></tr>${ws.map(w=>`<tr><td class="en">${esc(w.en)}</td><td>${esc(w.he)}</td></tr>`).join('')}</table>`).join('')}
<p>רמות אחרות: ${BANDS.map((b,j)=>j===i?'':`<a href="vocabulary-${b.s}.html">${b.n}</a>`).filter(Boolean).join(' · ')}</p></article>`;
  page(`vocabulary-${BANDS[i].s}.html`,`אוצר מילים באנגלית ל${BANDS[i].n}`,`רשימת ${rows.length} מילים באנגלית עם תרגום לעברית, בסדר אלפביתי, לתלמידי ${BANDS[i].n}.`,body,`אוצר מילים ${BANDS[i].n}`);
});
// reading
READING.forEach((arr,i)=>{
  const L=['ABCDEFG'];
  const items=arr.filter(r=>r&&r.p&&r.q);
  const body=`<article><h1>הבנת הנקרא באנגלית ל${BANDS[i].n}</h1><p class="lead">${items.length} קטעי קריאה קצרים עם שאלות. קראו את הקטע, ענו על השאלות, ואז לחצו כדי לראות את התשובה.</p>
${items.map((r,k)=>`<h2 class="en" id="t${k+1}">${k+1}. ${esc(r.t||'')}</h2><div class="passage">${esc(r.p)}</div>${r.q.map((q,j)=>`<div class="q"><p><b>${j+1}. ${esc(q.q)}</b></p><ul>${q.o.map(o=>`<li>${esc(o)}</li>`).join('')}</ul><details><summary>Answer</summary>${esc(q.o[q.a])}</details></div>`).join('')}`).join('')}
<p>רמות אחרות: ${BANDS.map((b,j)=>j===i?'':`<a href="reading-${b.s}.html">${b.n}</a>`).filter(Boolean).join(' · ')}</p></article>`;
  page(`reading-${BANDS[i].s}.html`,`הבנת הנקרא באנגלית ל${BANDS[i].n}`,`${items.length} קטעי קריאה באנגלית עם שאלות ותשובות, לתלמידי ${BANDS[i].n}.`,body,`הבנת הנקרא ${BANDS[i].n}`);
});
// how-to-play guide with screenshots (images are committed in learn/img, taken from the live game without needing an account)
const steps=[['01-home','נכנסים לדף הבית','בדף הראשי רואים כמה תלמידים מחוברים עכשיו. אפשר להכנס עם כינוי וסיסמה, או להירשם בכמה שניות. אין צורך במייל או בטלפון.'],
['02-signup','נרשמים בלי פרטים אישיים','בוחרים כינוי (לא שם מלא), סיסמה, כיתה, שם לקבוצה וצבע. אחרי ההרשמה מקבלים קוד שחזור, כדאי לשמור אותו למקרה ששוכחים סיסמה.'],
['03-learn-home','לומדים: שיעורים, אתגר יומי ושיחה','בלשונית "לימוד" יש תרגילים בכל הרמות, אתגר יומי שמתחדש כל יום ושיחה באנגלית עם עוזר. כל תשובה נכונה מרוויחה נקודות.'],
['07-lesson','פותרים תרגיל','סוגי התרגילים משתנים: בניית משפט מהמילים, בחירה מתוך אפשרויות, תרגום והשלמה. שאלה שטעיתם בה תחזור אליכם בהמשך, ושאלה שענית עליה נכון לא תחזור שוב.'],
['04-team','בונים קבוצה','בלשונית "הקבוצה" בוחרים הרכב, מחליפים שחקנים, ממנים קפטן ומשדרגים. ככל שלומדים יותר, הקבוצה חזקה יותר.'],
['05-shop','קונים בחנות','בחנות מוצאים שחקנים, מדים, אצטדיון ואווירה וצוות. התשלום הוא בנקודות שהרווחתם בלימוד.'],
['06-league','משחקים בליגה','בלשונית "הקבוצה" ו"ליגה" מתחרים בחברים ובקבוצות אחרות, אפשר גם להצטרף לליגה פרטית עם קוד וללמוד יחד עם הכיתה.']];
const hb=`<article><h1>איך משחקים ב״ליגת האנגלית״: מדריך עם תמונות</h1><p class="lv">מדריך למתחילים · בלי צורך להתחבר</p><p class="lead">״ליגת האנגלית״ היא משחק חינמי שבו לומדים אנגלית ובונים קבוצת כדורגל. המדריך הזה מראה בתמונות את השלבים הראשונים, כך שאפשר להבין מה מחכה בפנים עוד לפני שנרשמים.</p>
${steps.map((x,i)=>`<h2>${i+1}. ${x[1]}</h2><figure><img src="img/${x[0]}.png" alt="${esc(x[1])}" width="390" height="780" loading="lazy"><figcaption>${x[2]}</figcaption></figure>`).join('')}
<h2>שאלות נפוצות</h2><details><summary>האם צריך לשלם?</summary>לא. המשחק חינמי, והנקודות מרוויחים בלימוד.</details><details><summary>האם צריך מייל או טלפון?</summary>לא. מספיק כינוי וסיסמה. פרטים נוספים ב<a href="../privacy.html">מדיניות הפרטיות</a>.</details><details><summary>באילו מכשירים אפשר לשחק?</summary>בכל דפדפן, בטלפון, בטאבלט ובמחשב. אפשר גם להוסיף את המשחק למסך הבית.</details><details><summary>איזו רמה מתאימה לי?</summary>המשחק מחולק לחמש רמות: כיתות א׳-ג׳, ד׳-ה׳, ו׳-ז׳, ח׳-ט׳ וי׳-י״ב. בוחרים כיתה בהרשמה, והשאלות מותאמות.</details>
<p>יש לכם מילים משיעורי הבית? <a href="../send-words.html">שלחו אותן לנו</a>, בלי הרשמה, והן יתווספו למאגר.</p>
<p><a href="../index.html"><b>מוכנים? לכניסה למשחק ›</b></a></p></article>`;
fs.mkdirSync(path.join(OUT,'img'),{recursive:true});
page('how-to-play.html','איך משחקים: מדריך עם תמונות','מדריך מצולם למשחק ליגת האנגלית: הרשמה, לימוד, בניית קבוצה, חנות וליגה, בלי צורך להתחבר.',hb,'איך משחקים');
const GRAMMAR=get('GRAMMAR');
require('./worksheets.js')({page,esc,BANDS,VOCAB,READING,GRAMMAR,SETS:{vocab:5,grammar:4,reading:3}});
require('./daily-word.js')({page,esc,BANDS,VOCAB,SENTENCES:get('SENTENCES'),fs,path,OUT,today:new Date(Date.UTC(...(()=>{const n=new Date();return [n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()]})()))});
// hub
const hub=`<article><h1>ללמוד אנגלית: מדריכים, אוצר מילים וקריאה</h1><p class="lead">כאן תמצאו הסברים בעברית על נושאי הדקדוק החשובים בבית הספר היסודי והחטיבה, רשימות מילים עם תרגום וקטעי קריאה לתרגול. כל התכנים נכתבו ונבדקו עבור תלמידי כיתות א׳ עד י״ב, ותואמים את השאלות במשחק ״ליגת האנגלית״.</p>
<h2>התחלה</h2><div class="grid"><a href="word-of-the-day.html"><b>המילה היומית</b><small>מילה חדשה בכל יום עם הגייה</small></a><a href="worksheets.html"><b>דפי עבודה להדפסה</b><small>אוצר מילים, דקדוק וקריאה, עם תשובות</small></a><a href="how-to-play.html"><b>איך משחקים: מדריך עם תמונות</b><small>הרשמה, לימוד, קבוצה, חנות וליגה</small></a></div>
<h2>מדריכי דקדוק</h2><div class="grid">${guides.map(g=>`<a href="${g.slug}.html"><b>${esc(g.title)}</b><small>${esc(g.lv)}</small></a>`).join('')}</div>
<h2>אוצר מילים</h2><div class="grid">${BANDS.map((b,i)=>`<a href="vocabulary-${b.s}.html"><b>מילים ל${b.n}</b><small>${new Set(VOCAB[i].map(w=>w.en.toLowerCase())).size} מילים עם תרגום</small></a>`).join('')}</div>
<h2>הבנת הנקרא</h2><div class="grid">${BANDS.map((b,i)=>`<a href="reading-${b.s}.html"><b>קטעי קריאה ל${b.n}</b><small>${READING[i].length} קטעים עם שאלות</small></a>`).join('')}</div>
<h2>איך ללמוד נכון?</h2><p>עשרה עד חמש עשרה דקות ביום עדיפות על שעה פעם בשבוע. קראו את ההסבר, פתרו את שאלות הבדיקה, ואז תרגלו במשחק, שבו שאלות שטעיתם בהן חוזרות אליכם עד שתשלטו בהן.</p></article>`;
page('index.html','ללמוד אנגלית: מדריכים, מילים וקריאה','מדריכי דקדוק באנגלית בעברית, רשימות אוצר מילים עם תרגום וקטעי הבנת הנקרא לתלמידי כיתות א׳ עד י״ב.',hub,'');
// site files
const all=['index.html',...pages.filter(p=>p!=='index.html')].map(p=>`${SITE}/learn/${p}`);
const top=['',...['about.html','privacy.html','send-words.html','teacher.html']].map(p=>`${SITE}/${p}`);
fs.writeFileSync(path.join(ROOT,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...top,...all].map(u=>`<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT,'robots.txt'),`User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(ROOT,'ads.txt'),`google.com, pub-8028256336722063, DIRECT, f08c47fec0942fa0\n`);
fs.writeFileSync(DATES_FILE,JSON.stringify(DATES,null,1)+'\n');
console.log('pages',pages.length,'vocab',VOCAB.map(a=>a.length),'reading',READING.map(a=>a.length));
