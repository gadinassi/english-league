"use strict";
/* admin-ai.js v1: the owner photographs a page of a book, a free Gemini model reads the picture and proposes exercises
   (words, fill-in-the-blank, reading questions, sentences, opposites). The owner edits/ticks them, and they are published
   through the same path as the Excel upload (content/custom). The API key is a FREE Google AI Studio key kept only in this
   browser (localStorage); nothing is sent anywhere except the photo + instructions to Google. */
const GN={open:false,key:'',imgs:[],lvl:0,types:{vocab:1,grammar:1,reading:1,sentences:1},busy:false,status:'',items:null,msg:'',err:''};
try{GN.key=localStorage.getItem('adm_gkey')||''}catch(e){}
const GN_TYPES=[['vocab','מילים'],['grammar','השלמת משפט'],['reading','הבנת הנקרא'],['sentences','בניית משפט'],['opposites','הפכים']];
const GN_MODELS=['gemini-2.5-flash','gemini-flash-latest','gemini-2.0-flash'];
const GN_LV=['כיתות ד׳–ה׳','כיתות ו׳–ז׳','כיתות ח׳–ט׳','כיתות א׳–ג׳','כיתות י׳–י״ב'];
const GN_SH=k=>SHEETS.find(s=>s.key===k);


function aiHtml(){
  const head='<h2 style="margin:28px 0 0">✨ תרגילים מצילום של דף מהספר (AI חינמי)</h2>';
  if(!GN.open)return head+`<div class="acard"><p class="muted">מצלמים דף מהספר, ה-AI קורא אותו ומציע מילים, משפטים להשלמה ושאלות הבנת הנקרא. אתם בודקים, מתקנים ומאשרים, והתרגילים נכנסים לאתר.</p><button class="btn" data-gnopen>📷 פתיחה</button></div>`;
  const types=GN_TYPES.map(([k,n])=>`<label style="font-size:14px;margin-inline-end:12px"><input type="checkbox" data-gntype="${k}" ${GN.types[k]?'checked':''}> ${n}</label>`).join('');
  return head+(GN.msg?`<div class="aok" role="status">${esc(GN.msg)}</div>`:'')+(GN.err?`<div class="aerr" role="alert">${esc(GN.err)}</div>`:'')+`<div class="acard">
    <details ${GN.key?'':'open'}><summary style="cursor:pointer;font-weight:700">🔑 מפתח Gemini חינמי ${GN.key?'(הוגדר)':'(נדרש פעם אחת)'}</summary>
      <ol style="font-size:14px;line-height:1.7;margin:8px 0">
        <li>נכנסים ל-<a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> עם חשבון Google.</li>
        <li>לוחצים Create API key (במסלול החינמי, בלי כרטיס אשראי).</li>
        <li>מדביקים כאן את המפתח. הוא נשמר רק בדפדפן הזה.</li></ol>
      <input type="password" dir="ltr" data-gnkey value="${esc(GN.key)}" placeholder="AIza..." style="width:100%;font:inherit;padding:6px 10px;border:2px solid var(--line);border-radius:10px">
      <p class="muted" style="font-size:12px">במסלול החינמי של Google יש מגבלת בקשות ליום, ו-Google רשאית להשתמש בתוכן לשיפור המוצרים שלה. אל תצלמו מידע אישי.</p></details>
    <h3 style="margin:14px 0 6px">1. צילום הדף</h3>
    <div class="arow"><label class="btn primary" for="gnFile">📷 צילום / בחירת תמונה</label><input type="file" id="gnFile" accept="image/*" capture="environment" multiple hidden>
      <span class="muted" style="font-size:13px">עד 4 תמונות. כדאי לצלם ישר, באור טוב.</span></div>
    <div class="arow">${GN.imgs.map((s,i)=>`<span style="position:relative"><img src="${s}" alt="" style="height:90px;border-radius:8px;border:2px solid var(--line)"><button class="btn small ghost" data-gnrm="${i}" style="position:absolute;top:2px;inset-inline-start:2px;padding:0 6px">✕</button></span>`).join('')}</div>
    <h3 style="margin:14px 0 6px">2. מה להכין</h3>
    <label class="arow" style="font-size:14px">רמה: <select data-gnlvl>${GN_LV.map((n,i)=>`<option value="${i}" ${i===GN.lvl?'selected':''}>${n}</option>`).join('')}</select></label>
    <div style="margin-top:6px">${types}</div>
    <div class="arow"><button class="btn primary" data-gngo ${GN.busy?'disabled':''}>${GN.busy?'ה-AI עובד...':'✨ הכנת תרגילים'}</button><span class="muted gnst" style="font-size:13px">${esc(GN.status)}</span></div>
    ${GN.items?gnItemsHtml():''}
    <div class="arow"><button class="btn ghost" data-gnclose>סגירה</button></div></div>`}
function gnItemErr(it){const s=GN_SH(it.k);const c=it.c.map(x=>String(x==null?'':x).trim());return (s.check(c).filter(Boolean)[0])||''}
function gnItemsHtml(){
  if(!GN.items.length)return '<p class="muted">ה-AI לא החזיר תרגילים. נסו תמונה ברורה יותר.</p>';
  const ok=GN.items.filter(it=>it.on&&!gnItemErr(it)).length;
  return `<h3 style="margin:16px 0 6px">3. בדיקה ואישור</h3><p class="muted" style="font-size:13px">ה-AI יכול לטעות: קראו כל פריט, תקנו בתיבות, והורידו את הסימון ממה שלא מתאים.</p>
  ${GN.items.map((it,i)=>{const s=GN_SH(it.k),er=gnItemErr(it);
    return `<div class="gnit" data-gni="${i}" style="border:2px solid var(--line);border-radius:12px;padding:8px 10px;margin:8px 0">
    <div class="arow" style="justify-content:space-between;margin:0"><label><input type="checkbox" data-gnck="${i}" ${it.on?'checked':''}> <b>${s.name}</b></label><span class="gnerr" style="font-size:13px;color:#8a1c1c">${er?'⚠️ '+esc(er):''}</span></div>
    ${s.head.map((h,j)=>{if(h===LEVEL_COL||h===DIFF_COL)return '';if(it.k==='reading'&&j===1&&!it.first)return '';
      const long=String(it.c[j]||'').length>60||(it.k==='reading'&&j===1);
      return `<label style="display:block;font-size:12px;color:var(--ink-soft);margin-top:4px">${esc(h.replace(/\s*\(.*$/,''))}${long?`<textarea data-gnc="${i}|${j}" dir="auto" style="width:100%;min-height:${j===1&&it.k==='reading'?110:48}px;font:inherit;font-size:14px;padding:6px;border:2px solid var(--line);border-radius:8px">${esc(it.c[j])}</textarea>`:`<input data-gnc="${i}|${j}" dir="auto" value="${esc(it.c[j])}" style="width:100%;font:inherit;font-size:14px;padding:5px 8px;border:2px solid var(--line);border-radius:8px">`}</label>`}).join('')}</div>`}).join('')}
  <div class="arow"><button class="btn primary" data-gnpub ${GN.busy||!ok?'disabled':''}>הוספה לאתר (<span class="gnok">${ok}</span>)</button></div>`}
function gnResize(file){return new Promise((res,rej)=>{const im=new Image(),u=URL.createObjectURL(file);
  im.onload=()=>{const M=1600,k=Math.min(1,M/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
    c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.85))};
  im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('img'))};im.src=u})}
function gnPrompt(){
  const want=GN_TYPES.filter(([k])=>GN.types[k]).map(([k])=>k);
  return `You are an English teacher in Israel. The attached photo(s) show a page from an English textbook for Hebrew-speaking students (${GN_LV[GN.lvl]}).
Read the page and create exercises ONLY from what is on the page (its words, phrases, sentences, grammar, texts). Do not invent topics that are not on the page.
Return ONLY JSON with these keys (omit a key if the page does not suit it; create the keys: ${want.join(', ')}):
{"vocab":[{"e":"English word or short phrase","h":"Hebrew translation"}],
 "grammar":[{"s":"English sentence with ___ in place of the missing word","ok":"correct answer","w1":"wrong answer","w2":"wrong answer","h":"short Hebrew explanation of the rule"}],
 "reading":[{"title":"short title","text":"passage in English copied or lightly shortened from the page","qs":[{"q":"question in English","ok":"correct answer","w1":"wrong answer","w2":"wrong answer"}]}],
 "sentences":[{"e":"English sentence of 3-12 words ending with punctuation","h":"Hebrew translation"}],
 "opposites":[{"a":"word","o":"its opposite"}]}
Rules: 8-15 vocab items, 6-10 grammar items, up to 2 reading passages with 3-4 questions each, 6-10 sentences, as many opposites as appear. Exactly one answer is correct and the wrong answers are clearly wrong. Hebrew must be natural and correct. English words contain only letters, spaces, apostrophes or hyphens.`}
function gnToItems(j){
  const L=GN.lvl+1,out=[],S=v=>String(v==null?'':v).replace(/\s+/g,' ').trim(),on=GN.types;
  if(on.vocab)(j.vocab||[]).forEach(x=>out.push({k:'vocab',c:[S(x.e),S(x.h),L,2],on:true}));
  if(on.grammar)(j.grammar||[]).forEach(x=>out.push({k:'grammar',c:[S(x.s).replace(/_{2,}/g,'___'),S(x.ok),S(x.w1),S(x.w2),S(x.h),L,2],on:true}));
  if(on.reading)(j.reading||[]).forEach(p=>(p.qs||[]).forEach((q,i)=>out.push({k:'reading',first:i===0,c:[S(p.title),String(p.text||'').trim(),S(q.q),S(q.ok),S(q.w1),S(q.w2),L,2],on:true})));
  if(on.sentences)(j.sentences||[]).forEach(x=>out.push({k:'sentences',c:[S(x.e),S(x.h),L,2],on:true}));
  if(on.opposites)(j.opposites||[]).forEach(x=>out.push({k:'opposites',c:[S(x.a),S(x.o),L,2],on:true}));
  return out}
async function gnCall(){
  const parts=[{text:gnPrompt()}].concat(GN.imgs.map(d=>({inline_data:{mime_type:'image/jpeg',data:d.split(',')[1]}})));
  let last='';
  for(const m of GN_MODELS){
    const url=`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,body=JSON.stringify({contents:[{parts}],generationConfig:{responseMimeType:'application/json',temperature:.3}});
    let r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':GN.key},body});
    if(r.status===401)r=await fetch(url+'?key='+encodeURIComponent(GN.key),{method:'POST',headers:{'Content-Type':'application/json'},body});   // some keys (AQ. format) only work one way
    if(r.status===404){last='model';continue}
    const j=await r.json().catch(()=>({}));
    if(!r.ok){const msg=(j.error&&j.error.message)||('HTTP '+r.status);
      if(r.status===429)throw new Error('עברתם את המגבלה החינמית של Google. נסו שוב בעוד דקה, או מחר.');
      if(r.status===400&&/API key/i.test(msg))throw new Error('המפתח לא תקין. בדקו שהדבקתם אותו נכון.');
      if(r.status===401)throw new Error('Google דחתה את המפתח (401). מפתחות בפורמט AQ. עדיין לא עובדים בכל חשבון. נסו מפתח בפורמט AIza: ב-console.cloud.google.com ← APIs & Services ← Credentials ← Create credentials ← API key, והפעילו Generative Language API.');
      if(r.status===403)throw new Error('המפתח לא מורשה (403). צרו מפתח חדש ב-AI Studio.');
      throw new Error(msg)}
    const t=(((j.candidates||[])[0]||{}).content||{}).parts;const txt=t&&t.map(x=>x.text||'').join('')||'';
    if(!txt)throw new Error('ה-AI לא החזיר תשובה (ייתכן שהתמונה נחסמה). נסו תמונה אחרת.');
    return JSON.parse(txt.replace(/^```(?:json)?\s*|\s*```$/g,''))}
  throw new Error('לא נמצא מודל זמין ('+last+').')}
document.addEventListener('input',e=>{
  const d=e.target.dataset||{};
  if(d.gnkey!==undefined){GN.key=e.target.value.trim();try{localStorage.setItem('adm_gkey',GN.key)}catch(x){}return}
  if(d.gnc){const [i,j]=d.gnc.split('|').map(Number),it=GN.items[i];it.c[j]=e.target.value;
    const box=e.target.closest('.gnit'),er=gnItemErr(it);box.querySelector('.gnerr').textContent=er?'⚠️ '+er:'';
    const ok=GN.items.filter(x=>x.on&&!gnItemErr(x)).length,c=document.querySelector('.gnok');if(c)c.textContent=ok}});
document.addEventListener('change',async e=>{
  const d=e.target.dataset||{};
  if(d.gnlvl!==undefined){GN.lvl=+e.target.value;return}
  if(d.gntype){GN.types[d.gntype]=e.target.checked?1:0;return}
  if(d.gnck){GN.items[+d.gnck].on=e.target.checked;const ok=GN.items.filter(x=>x.on&&!gnItemErr(x)).length,c=document.querySelector('.gnok');if(c)c.textContent=ok;return}
  if(e.target.id==='gnFile'&&e.target.files.length){
    GN.err='';const fl=[...e.target.files].slice(0,4-GN.imgs.length);
    try{for(const f of fl)GN.imgs.push(await gnResize(f))}catch(x){GN.err='לא הצלחתי לקרוא את התמונה.'}
    e.target.value='';render()}});
document.addEventListener('click',async e=>{
  if(e.target.closest('[data-gnopen]')){GN.open=true;GN.msg='';render();return}
  if(e.target.closest('[data-gnclose]')){GN.open=false;render();return}
  const rm=e.target.closest('[data-gnrm]');if(rm){GN.imgs.splice(+rm.dataset.gnrm,1);render();return}
  if(e.target.closest('[data-gngo]')&&!GN.busy){
    GN.err='';GN.msg='';
    if(!GN.key){GN.err='הדביקו קודם מפתח Gemini חינמי.';render();return}
    if(!GN.imgs.length){GN.err='צלמו או בחרו תמונה.';render();return}
    if(!Object.values(GN.types).some(Boolean)){GN.err='סמנו לפחות סוג תרגיל אחד.';render();return}
    GN.busy=true;GN.status='שולח ל-AI וקורא את הדף... (עד חצי דקה)';GN.items=null;render();
    try{GN.items=gnToItems(await gnCall());GN.status=''}catch(x){GN.err='ההכנה נכשלה: '+(x&&x.message||x);GN.status=''}
    GN.busy=false;render();return}
  if(e.target.closest('[data-gnpub]')&&!GN.busy){
    const sel=GN.items.filter(it=>it.on&&!gnItemErr(it));if(!sel.length)return;
    const add={};SHEETS.forEach(s=>add[s.key]=[]);const pass={};
    sel.forEach((it,n)=>{const s=GN_SH(it.k),c=it.c.map(x=>typeof x==='number'?x:String(x==null?'':x).trim());
      if(it.k==='reading'){const t=c[0];if(pass[t]===undefined){const src=GN.items.find(x=>x.k==='reading'&&x.c[0]===t&&x.first);pass[t]=true;c[1]=String((src||it).c[1]||'').trim()}else c[1]=''}
      add[it.k].push(s.row(c,n+1))});
    const rep=previewMerge(add,false),n=Object.values(rep.added).reduce((a,b)=>a+b,0);
    if(!n){alert('כל הפריטים כבר קיימים באתר, אין מה להוסיף.');return}
    if(!confirm(`להוסיף לאתר ${n} פריטים חדשים?${rep.skipped.length?` (${rep.skipped.length} ידולגו כי כבר קיימים)`:''}`))return;
    GN.busy=true;render();
    try{await loadCurrent();const {data}=combine((S.current&&S.current.data)||{},add,false),clean=stripRows(data),counts={};SHEETS.forEach(s=>counts[s.key]=(clean[s.key]||[]).length);
      await S.fb.F.setDoc(S.fb.F.doc(S.fb.db,'content','custom'),{data:clean,counts,updated:Date.now(),by:S.user.email});
      await loadCurrent();GN.msg=`נוספו ${n} תרגילים. התלמידים יקבלו אותם בכניסה הבאה.`;GN.items=null;GN.imgs=[]}
    catch(x){GN.err='הפרסום נכשל: '+fbMsg(x)}
    GN.busy=false;render()}});
{const prev=wordsHtml;wordsHtml=function(){return prev()+aiHtml()}}
