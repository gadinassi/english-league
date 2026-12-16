"use strict";
/* ============ ADMIN: add questions from Excel ============
   Google sign-in, allowed only for ADMIN_EMAIL (Firestore rules enforce the same).
   Template download -> fill in Excel -> upload -> check -> publish to Firestore content/custom. */
const ADMIN_EMAIL='gnassi@gmail.com';
const FB_VER='10.12.2';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HEB=/[֐-׿]/;
const S={fb:null,user:null,current:null,parsed:null,report:null,busy:false,msg:'',err:''};

/* ---------- the template: one definition drives the template, the parser and the export ---------- */
const LEVEL_COL='רמה (1-3)',DIFF_COL='קושי (1-3)';
const SHEETS=[
 {key:'vocab',name:'מילים',head:['מילה באנגלית','תרגום לעברית',LEVEL_COL,DIFF_COL],width:[22,26,11,11],
  help:'מילה או צירוף קצר באנגלית ותרגום אחד לעברית. כל מילה משמשת אוטומטית בכל תרגילי המילים: תרגום, שמיעה, איות, הקלדה, אות חסרה, נכון או לא וכרטיסיות.',
  ex:[['penguin','פינגווין',1,2],['schedule','לוח זמנים',2,2],['negotiate','לנהל משא ומתן',3,3]],
  row:(c,r)=>({b:c[2]-1,d:c[3],e:c[0],h:c[1],r}),
  check:(c)=>[!c[0]&&'חסרה מילה באנגלית',c[0]&&!/^[A-Za-z][A-Za-z '’.-]*$/.test(c[0])&&'המילה באנגלית יכולה להכיל רק אותיות באנגלית, רווח, מקף וגרש',!c[1]&&'חסר תרגום',c[1]&&!HEB.test(c[1])&&'התרגום צריך להיות בעברית'],
  out:it=>[it.e,it.h,it.b+1,it.d]},
 {key:'grammar',name:'דקדוק',head:['משפט עם ___ במקום החסר','תשובה נכונה','תשובה שגויה 1','תשובה שגויה 2','הסבר בעברית (מוצג אחרי התשובה)',LEVEL_COL,DIFF_COL],width:[40,16,16,16,44,11,11],
  help:'משפט באנגלית עם שלושה קווים תחתונים ___ במקום המילה החסרה, תשובה נכונה ושתי שגויות. הסדר מתערבב לבד בזמן התרגיל.',
  ex:[['My sister ___ to music every evening.','listens','listen','listening','עם he / she / it מוסיפים s לפועל בהווה פשוט.',1,2],['We ___ dinner when the lights went out.','were having','had','have','פעולה מתמשכת בעבר: was / were + ing.',2,3]],
  row:(c,r)=>({b:c[5]-1,d:c[6],s:c[0].replace(/_{2,}/g,'___'),o:[c[1],c[2],c[3]].filter(Boolean),h:c[4],r}),
  check:(c)=>[!c[0]&&'חסר משפט',c[0]&&!/_{2,}/.test(c[0])&&'במשפט חייב להיות ___ במקום החסר',!c[1]&&'חסרה תשובה נכונה',(!c[2]||!c[3])&&'צריך שתי תשובות שגויות',new Set([c[1],c[2],c[3]].filter(Boolean)).size<[c[1],c[2],c[3]].filter(Boolean).length&&'שתי תשובות זהות'],
  out:it=>[it.s,it.o[0],it.o[1]||'',it.o[2]||'',it.h||'',it.b+1,it.d]},
 {key:'reading',name:'קריאה',head:['כותרת הקטע','טקסט הקטע (רק בשורה הראשונה של הקטע)','שאלה','תשובה נכונה','תשובה שגויה 1','תשובה שגויה 2',LEVEL_COL,DIFF_COL],width:[20,60,36,24,24,24,11,11],
  help:'קטע קריאה עם כמה שאלות: כל שאלה בשורה משלה, עם אותה כותרת. את טקסט הקטע כותבים רק בשורה הראשונה. התשובות יכולות להיות באנגלית או בעברית.',
  ex:[['The Lost Kite','On Sunday, Gal flew his new red kite at the beach. The wind was very strong, and suddenly the string broke. The kite flew away over the sea. Gal was sad, but his dad promised to help him build a new one.','What colour was the kite?','Red','Blue','Green',1,1],
      ['The Lost Kite','','Why did the kite fly away?','The string broke','Gal let it go','It started to rain',1,2]],
  row:(c,r)=>({b:c[6]-1,d:c[7],t:c[0],p:c[1],q:c[2],o:[c[3],c[4],c[5]].filter(Boolean),r}),
  check:(c)=>[!c[0]&&'חסרה כותרת',!c[2]&&'חסרה שאלה',!c[3]&&'חסרה תשובה נכונה',(!c[4]||!c[5])&&'צריך שתי תשובות שגויות'],
  out:it=>[it.t,it.p||'',it.q,it.o[0],it.o[1]||'',it.o[2]||'',it.b+1,it.d]},
 {key:'sentences',name:'משפטים',head:['משפט באנגלית','תרגום לעברית',LEVEL_COL,DIFF_COL],width:[44,40,11,11],
  help:'לתרגיל "בניית משפט": התלמיד רואה את התרגום ומסדר את המילים באנגלית. 3 עד 12 מילים, עם סימן פיסוק בסוף.',
  ex:[['I usually walk to school with my friends.','בדרך כלל אני הולך לבית הספר עם החברים שלי.',1,2],['The museum was closed because of the storm.','המוזיאון היה סגור בגלל הסערה.',2,2]],
  row:(c,r)=>({b:c[2]-1,d:c[3],e:c[0].replace(/\s+/g,' '),h:c[1],r}),
  check:(c)=>{const n=c[0]?c[0].trim().split(/\s+/).length:0;return[!c[0]&&'חסר משפט',c[0]&&(n<3||n>12)&&'המשפט צריך 3 עד 12 מילים',!c[1]&&'חסר תרגום',c[1]&&!HEB.test(c[1])&&'התרגום צריך להיות בעברית']},
  out:it=>[it.e,it.h,it.b+1,it.d]},
 {key:'opposites',name:'הפכים',head:['מילה','ההפך שלה',LEVEL_COL,DIFF_COL],width:[20,20,11,11],
  help:'זוג מילים באנגלית שהן הפכים. מילה שכבר מופיעה בזוג אחר באותה רמה תדולג, כדי שלא יהיו שתי תשובות נכונות.',
  ex:[['wide','narrow',2,2],['inside','outside',1,1]],
  row:(c,r)=>({b:c[2]-1,d:c[3],a:c[0],o:c[1],r}),
  check:(c)=>[!c[0]&&'חסרה מילה',!c[1]&&'חסר ההפך',c[0]&&c[1]&&c[0].toLowerCase()===c[1].toLowerCase()&&'המילה וההפך זהים'],
  out:it=>[it.a,it.o,it.b+1,it.d]},
 {key:'categories',name:'קטגוריות',head:['שם הקטגוריה בעברית','מילים באנגלית, מופרדות בפסיק',LEVEL_COL],width:[24,70,11],
  help:'לתרגיל "מה לא שייך?". קטגוריה חדשה צריכה לפחות 4 מילים. שם של קטגוריה קיימת מוסיף לה מילים, ואז אפשר גם מילה אחת. מילה ששייכת כבר לקטגוריה אחרת תדולג.',
  ex:[['פירות','grape, mango, pear, peach, cherry, lemon',1],['כלי מטבח','spoon, fork, knife, plate, bowl, pan',2]],
  row:(c,r)=>({b:c[2]-1,h:c[0],w:[...new Set(String(c[1]).split(/[,،;]/).map(x=>x.trim()).filter(Boolean))],r}),
  check:(c)=>[!c[0]&&'חסר שם קטגוריה',String(c[1]).split(/[,،;]/).map(x=>x.trim()).filter(Boolean).length<1&&'חסרות מילים'],
  out:it=>[it.h,it.w.join(', '),it.b+1]},
 {key:'lessons',name:'שיעורים',optLevel:true,
  head:['מזהה שיעור',LEVEL_COL,'אייקון','שם הנושא באנגלית','שם הנושא בעברית','כותרת השקף','הסבר (כל פסקה בשורה חדשה או מופרדת ב- |)','טבלה: שורות מופרדות ב- ; ועמודות ב- =','דוגמאות באנגלית, מופרדות ב- |'],width:[14,11,8,26,24,24,64,44,54],
  help:'כל שורה היא שקף הסבר אחד. כל השקפים של אותו שיעור מקבלים אותו מזהה. רמה, אייקון ושם הנושא נכתבים רק בשורה הראשונה של שיעור חדש. מזהה של שיעור קיים (ראו הרשימה בסוף ההוראות) מוסיף לו שקפים. בהסבר אפשר להדגיש עם *כוכביות*. בדוגמאות ובטבלה, [סוגריים מרובעים] מדגישים את החלק החשוב, למשל He play[s]. שיעור חדש צריך גם לפחות 3 שאלות בגיליון "שאלות שיעור".',
  ex:[['freq',2,'🗓️','Adverbs of frequency','מילות תדירות: כמה פעמים?','מה זה מילות תדירות?','מילים שאומרות *כמה פעמים* עושים משהו.|הן באות *לפני* הפועל הרגיל, אבל *אחרי* am / is / are.','always = תמיד; usually = בדרך כלל; sometimes = לפעמים; never = אף פעם','I [always] eat breakfast.|She is [never] late.|We [sometimes] play chess.'],
      ['freq','','','','','שאלה: How often?','שואלים *How often...?* כדי לדעת כמה פעמים.|עונים למשל: every day, once a week, twice a month.','once = פעם אחת; twice = פעמיים; three times = שלוש פעמים','How [often] do you swim?|I swim [twice] a week.']],
  row:(c,r)=>({id:c[0].toLowerCase(),b:c[1]?c[1]-1:null,ic:c[2],en:c[3],he:c[4],t:c[5],p:c[6],tb:c[7],x:c[8],r}),
  check:(c)=>[!c[0]&&'חסר מזהה שיעור',c[0]&&!/^[A-Za-z0-9_-]+$/.test(c[0])&&'המזהה: רק אותיות באנגלית, ספרות, מקף או קו תחתון, בלי רווחים',!c[5]&&'חסרה כותרת לשקף',!c[6]&&!c[7]&&!c[8]&&'השקף ריק: צריך הסבר, טבלה או דוגמאות',
    c[7]&&!c[7].includes('=')&&'בטבלה מפרידים עמודות עם = (למשל: go = goes)',c[8]&&HEB.test(c[8].replace(/\([^)]*\)/g,''))&&'הדוגמאות צריכות להיות באנגלית (הסבר בעברית אפשר בסוגריים עגולים)'],
  out:it=>[it.id,it.b==null?'':it.b+1,it.ic||'',it.en||'',it.he||'',it.t||'',it.p||'',it.tb||'',it.x||'']},
 {key:'lessonq',name:'שאלות שיעור',head:['מזהה שיעור','שאלה עם ___ במקום החסר','תשובה נכונה','תשובה שגויה 1','תשובה שגויה 2 (לא חובה)','תשובה שגויה 3 (לא חובה)','הסבר בעברית (מוצג אחרי התשובה)'],width:[14,44,16,16,16,16,48],
  help:'שאלות התרגול של שיעור. המזהה הוא של שיעור מגיליון "שיעורים" או של שיעור קיים באתר. צריך תשובה נכונה ולפחות תשובה שגויה אחת. אפשר להוסיף רמז בעברית בסוגריים עגולים בסוף השאלה, למשל (תמיד). כל תרגול בוחר 8 שאלות מהשיעור.',
  ex:[['freq','I ___ brush my teeth before bed. (תמיד)','always','never','sometimes','','תמיד = always.'],
      ['freq','She is ___ late. She is always on time.','never','always','usually','','היא תמיד מגיעה בזמן, אז היא אף פעם לא מאחרת: never.'],
      ['freq','___ often do you play football?','How','What','When','','כמה פעמים = How often.'],
      ['freq','We usually ___ to the park on Saturday.','go','goes','going','','מילת התדירות לא משנה את הפועל: we go.'],
      ['ps0','My sister ___ her teeth every morning.','brushes','brush','brushs','','brush נגמר ב- sh, לכן es.']],
  row:(c,r)=>({id:c[0].toLowerCase(),q:c[1].replace(/_{2,}/g,'___'),o:[c[2],c[3],c[4],c[5]].filter(Boolean),h:c[6],r}),
  check:(c)=>{const o=[c[2],c[3],c[4],c[5]].filter(Boolean);return[!c[0]&&'חסר מזהה שיעור',!c[1]&&'חסרה שאלה',c[1]&&!/_{2,}/.test(c[1])&&'בשאלה חייב להיות ___ במקום החסר',!c[2]&&'חסרה תשובה נכונה',!c[3]&&'צריך לפחות תשובה שגויה אחת',new Set(o.map(x=>x.toLowerCase())).size<o.length&&'שתי תשובות זהות']},
  out:it=>[it.id,it.q,it.o[0],it.o[1]||'',it.o[2]||'',it.o[3]||'',it.h||'']}];

function instructionsSheet(){
  const rows=[
   ['ליגת האנגלית: טמפלט להוספת שאלות ותרגילים'],[''],
   ['איך זה עובד'],
   ['1. ממלאים את הגיליונות (הלשוניות למטה). אפשר למלא רק חלק מהם ולהשאיר אחרים ריקים.'],
   ['2. שורה 1 בכל גיליון היא הכותרות. לא משנים אותה ולא מזיזים עמודות.'],
   ['3. השורות שמתחת לכותרת הן דוגמאות. אפשר להשאיר אותן (הן ייכנסו לאתר) או למחוק.'],
   ['4. שומרים את הקובץ ומעלים אותו בדף הניהול. הדף בודק כל שורה ומראה שגיאות לפני הפרסום.'],
   ['5. פרסום מוסיף רק שורות חדשות. מה שכבר הועלה נשאר, ושורה שכבר קיימת לא תיכנס פעמיים. לתיקון או מחיקה: מורידים את "התוכן הנוכחי", עורכים, ומעלים עם הסימון "להחליף את כל מה שהועלה".'],[''],
   ['עמודות שחוזרות בכל הגיליונות'],
   ['רמה: 1 = כיתות ד׳–ה׳, 2 = כיתות ו׳–ז׳, 3 = כיתות ח׳–ט׳, 4 = כיתות א׳–ג׳, 5 = כיתות י׳–י״ב'],
   ['קושי: 1 = קל, 2 = בינוני, 3 = קשה (כמו כפתורי הקושי באתר). קושי גבוה שווה יותר נקודות.'],[''],
   ['הגיליונות']];
  SHEETS.forEach(s=>{rows.push(['« '+s.name+' »']);rows.push([s.help]);rows.push(['עמודות: '+s.head.join(' | ')]);rows.push([''])});
  rows.push(['כללים שהאתר בודק לבד']);
  rows.push(['• מילה שכבר קיימת באתר באותה רמה, או תרגום עברי שכבר משמש מילה אחרת, תדולג ותופיע ברשימה בדף הניהול.']);
  rows.push(['• אין לכתוב את אותה תשובה פעמיים. תשובה נכונה תמיד בעמודה "תשובה נכונה". האתר מערבב את הסדר.']);
  rows.push(['• אין צורך לשמור אחרי כל שינוי באתר: התוכן נטען אוטומטית אצל כל התלמידים בכניסה הבאה.']);
  if(typeof TOPICS!=='undefined'){rows.push(['']);rows.push(['השיעורים שכבר קיימים באתר (המזהה מוסיף להם שקפים או שאלות)']);
    TOPICS.filter(t=>!t.custom).forEach(t=>rows.push([`${t.id}   ·   רמה ${t.b+1}   ·   ${t.en}   ·   ${t.he}`]))}
  const ws=XLSX.utils.aoa_to_sheet(rows);ws['!cols']=[{wch:120}];return ws;
}
function buildWorkbook(data,withExamples){
  const wb=XLSX.utils.book_new();wb.Workbook={Views:[{RTL:true}]};
  XLSX.utils.book_append_sheet(wb,instructionsSheet(),'הוראות');
  SHEETS.forEach(s=>{
    const body=data?(data[s.key]||[]).map(s.out):withExamples?s.ex:[];
    const ws=XLSX.utils.aoa_to_sheet([s.head,...body]);ws['!cols']=s.width.map(w=>({wch:w}));
    XLSX.utils.book_append_sheet(wb,ws,s.name);
  });
  return wb;
}
function downloadTemplate(){XLSX.writeFile(buildWorkbook(null,true),'english-league-template.xlsx')}
function downloadCurrent(){XLSX.writeFile(buildWorkbook((S.current&&S.current.data)||{},false),'english-league-content-'+new Date().toISOString().slice(0,10)+'.xlsx')}

/* ---------- parse + check ---------- */
const cell=v=>String(v??'').replace(/ /g,' ').trim();
function parseWorkbook(buf){
  const wb=XLSX.read(buf,{type:'array'});
  const data={},errors=[],counts={};
  SHEETS.forEach(s=>{
    data[s.key]=[];counts[s.key]={rows:0,ok:0};
    const ws=wb.Sheets[s.name];if(!ws)return;
    const rows=XLSX.utils.sheet_to_json(ws,{header:1,defval:'',raw:false,blankrows:false});
    rows.slice(1).forEach((raw,i)=>{
      const c=s.head.map((h,j)=>cell(raw[j]));if(c.every(x=>!x))return;
      const r=i+2;counts[s.key].rows++;
      // level and difficulty columns are numbers 1-3
      const li=s.head.indexOf(LEVEL_COL),di=s.head.indexOf(DIFF_COL);
      const msgs=s.check(c).filter(Boolean);
      if(li>=0&&!(s.optLevel&&!c[li])){const lv=parseInt(c[li],10);if(![1,2,3,4,5].includes(lv))msgs.push('רמה צריכה להיות מספר מ-1 עד 5');else c[li]=lv}
      if(di>=0){const dv=parseInt(c[di],10);if(![1,2,3].includes(dv))msgs.push('קושי צריך להיות 1, 2 או 3');else c[di]=dv}
      if(msgs.length){msgs.forEach(m=>errors.push({sheet:s.name,row:r,msg:m}));return}
      data[s.key].push(s.row(c,r));counts[s.key].ok++;
    });
  });
  return {data,errors,counts};
}
const stripRows=data=>{const o={};for(const k in data)o[k]=(data[k]||[]).map(it=>{const x=Object.assign({},it);delete x.r;return x});return o};
// Identity of a row: the same item uploaded twice is recognised and not added again.
const low=s=>String(s||'').trim().toLowerCase();
const IDENT={vocab:it=>it.b+'|'+low(it.e),grammar:it=>it.b+'|'+low(it.s),reading:it=>it.b+'|'+low(it.t)+'|'+low(it.q),
  sentences:it=>it.b+'|'+low(it.e),opposites:it=>it.b+'|'+[low(it.a),low(it.o)].sort().join('|'),categories:it=>it.b+'|'+String(it.h).trim(),
  lessons:it=>low(it.id)+'|'+low(it.t),lessonq:it=>low(it.id)+'|'+low(it.q)};
// Publishing ADDS: the new rows are appended to what is already uploaded; rows already there are skipped.
// replace=true keeps only the new file (used to fix or remove rows).
function combine(cur,add,replace){
  const out={},dup=[];
  SHEETS.forEach(s=>{
    const k=s.key,id=IDENT[k];const list=replace?[]:(cur[k]||[]).map(x=>Object.assign({},x,{r:undefined}));
    const seen=new Map(list.map((x,i)=>[id(x),i]));
    (add[k]||[]).forEach(it=>{
      const key=id(it);
      if(!seen.has(key)){seen.set(key,list.length);list.push(Object.assign({},it));return}
      if(k==='categories'){ // same category again: add only its new words
        const c=list[seen.get(key)];const have=new Set(c.w.map(low));const extra=it.w.filter(w=>!have.has(low(w)));
        if(extra.length){c.w=c.w.concat(extra);return}
      }
      dup.push({sheet:k,row:it.r,why:'כבר הועלה קודם'});
    });
    out[k]=list;
  });
  return {data:out,dup};
}
// What the upload would change, measured against built-in content plus what is already uploaded.
function previewMerge(add,replace){
  const cur=replace?{}:((S.current&&S.current.data)||{});
  const {data,dup}=combine(cur,add,replace);
  const before=CustomContent.apply(cur).added;const after=CustomContent.apply(data);CustomContent.reset();
  const added={};SHEETS.forEach(s=>added[s.key]=Math.max(0,after.added[s.key]-(replace?0:before[s.key])));
  // categories are counted in words, since a new upload often only adds words to an existing category
  const words=d=>(d.categories||[]).reduce((n,c)=>n+c.w.length,0);added.categories=Math.max(0,words(data)-words(cur));
  return {data,added,skipped:dup.concat(after.skipped.filter(x=>x.row))};
}

/* ---------- Firebase ---------- */
async function initFb(){
  const C=window.APP_CONFIG||{};if(!C.firebase){S.err='אין חיבור ל-Firebase בהגדרות האתר (config.js).';render();return}
  const base='https://www.gstatic.com/firebasejs/'+FB_VER+'/';
  const [app,auth,fs]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
  // A separate app instance, so the admin's Google login never mixes with a student login in the same browser.
  const a=app.initializeApp(C.firebase,'admin');
  S.fb={A:auth,auth:auth.getAuth(a),F:fs,db:fs.getFirestore(a)};
  auth.onAuthStateChanged(S.fb.auth,async u=>{
    S.user=u;S.err='';
    if(u&&(u.email||'').toLowerCase()!==ADMIN_EMAIL){S.err='החשבון '+u.email+' אינו מורשה. הכניסה מותרת רק לחשבון של מנהל האתר.';await auth.signOut(S.fb.auth);S.user=null}
    if(S.user)await loadCurrent();
    render();
    if(S.user&&typeof loadStats==='function')loadStats();
    if(S.user&&typeof loadWords==='function')loadWords();
  });
}
async function loadCurrent(){
  try{const s=await S.fb.F.getDoc(S.fb.F.doc(S.fb.db,'content','custom'));S.current=s.exists()?s.data():null}
  catch(e){S.current=null;S.err='קריאת התוכן הנוכחי נכשלה: '+fbMsg(e)}
}
function fbMsg(e){const c=(e&&e.code)||'';
  if(c.includes('operation-not-allowed'))return 'הכניסה עם Google לא הופעלה. ב-Firebase: Authentication > Sign-in method > Google > Enable.';
  if(c.includes('unauthorized-domain'))return 'הדומיין לא מורשה. ב-Firebase: Authentication > Settings > Authorized domains > להוסיף את gadinassi.github.io.';
  if(c.includes('popup-closed')||c.includes('cancelled-popup'))return 'חלון הכניסה נסגר.';
  if(c.includes('popup-blocked'))return 'הדפדפן חסם את חלון הכניסה. אפשרו חלונות קופצים לאתר ונסו שוב.';
  if(c.includes('permission-denied'))return 'אין הרשאה. ודאו שכללי Firestore המעודכנים פורסמו.';
  return (e&&e.message)||'שגיאה לא ידועה';}
async function signIn(){
  try{const p=new S.fb.A.GoogleAuthProvider();p.setCustomParameters({login_hint:ADMIN_EMAIL,prompt:'select_account'});await S.fb.A.signInWithPopup(S.fb.auth,p)}
  catch(e){S.err=fbMsg(e);render()}
}
async function publish(clear){
  if(S.busy)return;
  const data=clear?{}:stripRows(S.report.data);
  const counts={};SHEETS.forEach(s=>counts[s.key]=(data[s.key]||[]).length);
  const total=Object.values(counts).reduce((a,b)=>a+b,0);
  const n=clear?0:Object.values(S.report.added).reduce((a,b)=>a+b,0);
  if(!confirm(clear?'למחוק את כל התוכן שהועלה מאקסל? התוכן המובנה באתר נשאר.':S.replace?`להחליף את כל מה שהועלה קודם בקובץ הזה (${total} שורות)?`:`להוסיף לאתר ${n} פריטים חדשים? מה שכבר הועלה נשאר.`))return;
  S.busy=true;S.err='';render();
  try{
    await S.fb.F.setDoc(S.fb.F.doc(S.fb.db,'content','custom'),{data,counts,updated:Date.now(),by:S.user.email});
    await loadCurrent();S.parsed=null;S.report=null;S.replace=false;S.msg=clear?'התוכן שהועלה נמחק.':'פורסם! התלמידים יקבלו את התוכן החדש בכניסה הבאה לאתר.';
  }catch(e){S.err='הפרסום נכשל: '+fbMsg(e)}
  S.busy=false;render();
}

/* ---------- render ---------- */
const SHEET_HE=Object.fromEntries(SHEETS.map(s=>[s.key,s.name]));
function countsTable(counts,label){
  return `<table class="atable"><thead><tr><th>גיליון</th><th>${label}</th></tr></thead><tbody>${SHEETS.map(s=>`<tr><td>${s.name}</td><td class="num">${counts[s.key]??0}</td></tr>`).join('')}</tbody></table>`;
}
function render(){
  const A=$('#admin');
  if(!S.fb&&!S.err){A.innerHTML='<p>טוען...</p>';return}
  const err=S.err?`<div class="aerr" role="alert">${esc(S.err)}</div>`:'';
  const msg=S.msg?`<div class="aok" role="status">${esc(S.msg)}</div>`:'';
  if(!S.user){A.innerHTML=`${err}<div class="acard"><h2>כניסת מנהל</h2><p>הדף הזה מיועד למנהל האתר בלבד.</p>
    <button class="btn primary" id="aSign" ${S.fb?'':'disabled'}>כניסה עם Google</button></div>`;return}
  const cur=S.current;
  const curHtml=cur?`<p>עודכן לאחרונה: <b>${new Date(cur.updated).toLocaleString('he-IL')}</b></p>${countsTable(cur.counts||{},'שורות באתר')}
     <div class="arow"><button class="btn" id="aExport">הורדת התוכן הנוכחי לעריכה</button><button class="btn ghost" id="aClear">מחיקת כל מה שהועלה</button></div>`
    :'<p class="muted">עדיין לא הועלה תוכן מאקסל. האתר משתמש רק בתוכן המובנה.</p>';
  let up='';
  if(S.parsed){
    const P=S.parsed,R=S.report;const total=R?Object.values(R.added).reduce((a,b)=>a+b,0):0;
    const errs=P.errors.length?`<h3>שגיאות (${P.errors.length}) – יש לתקן באקסל ולהעלות שוב</h3><ul class="alist">${P.errors.slice(0,200).map(e=>`<li><b>${esc(e.sheet)}</b>, שורה ${e.row}: ${esc(e.msg)}</li>`).join('')}</ul>`:'';
    const sk=R&&R.skipped.length?`<h3>ידולגו (${R.skipped.length})</h3><p class="muted">השורות האלה תקינות, אבל כבר הועלו, חוזרות על תוכן קיים באתר, או היו יוצרות שאלה עם שתי תשובות נכונות.</p><ul class="alist">${R.skipped.slice(0,200).map(s=>`<li><b>${esc(SHEET_HE[s.sheet]||s.sheet)}</b>${s.row?`, שורה ${s.row}`:''}: ${esc(s.why)}</li>`).join('')}</ul>`:'';
    up=`<div class="acard"><h2>בדיקת הקובץ: ${esc(P.file)}</h2>
      <table class="atable"><thead><tr><th>גיליון</th><th>שורות</th><th>תקינות</th><th>ייכנסו לאתר</th></tr></thead><tbody>
      ${SHEETS.map(s=>`<tr><td>${s.name}</td><td class="num">${P.counts[s.key].rows}</td><td class="num">${P.counts[s.key].ok}</td><td class="num">${R?R.added[s.key]:'-'}</td></tr>`).join('')}</tbody></table>
      <p class="muted" style="font-size:13px">בקטעי קריאה הספירה היא של שאלות. בקטגוריות: מילים חדשות. בשיעורים: שקפים.</p>
      ${errs}${sk}
      <label class="arow" style="font-size:14px"><input type="checkbox" id="aReplace" ${S.replace?'checked':''}> להחליף את כל מה שהועלה קודם בקובץ הזה (לתיקון או מחיקה של שורות)</label>
      <div class="arow"><button class="btn primary" id="aPublish" ${P.errors.length||(!total&&!S.replace)||S.busy?'disabled':''}>${S.busy?'מפרסם...':S.replace?'החלפה ופרסום':`הוספה לאתר (${total})`}</button><button class="btn ghost" id="aCancel">ביטול</button></div>
      ${P.errors.length?'<p class="muted" style="font-size:13px">אי אפשר לפרסם כל עוד יש שגיאות.</p>':!total&&!S.replace?'<p class="muted" style="font-size:13px">אין בקובץ שום דבר חדש להוסיף.</p>':''}</div>`;
  }
  A.innerHTML=`${err}${msg}
   <div class="acard"><div class="arow" style="justify-content:space-between"><span>מחובר: <b dir="ltr">${esc(S.user.email)}</b></span><button class="btn small ghost" id="aOut">יציאה</button></div></div>
   ${typeof statsHtml==='function'?statsHtml():''}
   ${typeof wordsHtml==='function'?wordsHtml():''}
   <h2 style="margin:28px 0 0">ניהול תוכן</h2>
   <div class="acard"><h2>1. הורדת הטמפלט</h2><p>קובץ אקסל עם גיליון הוראות, גיליון לכל סוג תרגיל ושורות דוגמה.</p><button class="btn green" id="aTpl">הורדת טמפלט אקסל</button></div>
   <div class="acard"><h2>2. העלאת הקובץ</h2><p>הדף בודק כל שורה. בפרסום נוספות רק השורות החדשות, ומה שכבר הועלה נשאר. שום דבר לא עולה לאתר בלי לחיצה על הכפתור.</p>
     <label class="btn primary" for="aFile">בחירת קובץ אקסל</label><input type="file" id="aFile" accept=".xlsx,.xls" hidden></div>
   ${up}
   <div class="acard"><h2>התוכן שהועלה כרגע</h2>${curHtml}</div>`;
}
document.addEventListener('click',e=>{
  const id=e.target.closest('button')&&e.target.closest('button').id;if(!id)return;
  if(id==='aSign')signIn();
  if(id==='aOut')S.fb.A.signOut(S.fb.auth);
  if(id==='aTpl')downloadTemplate();
  if(id==='aExport')downloadCurrent();
  if(id==='aClear')publish(true);
  if(id==='aPublish')publish(false);
  if(id==='aCancel'){S.parsed=null;S.report=null;render()}
});
document.addEventListener('change',async e=>{
  if(e.target.id==='aReplace'){S.replace=e.target.checked;if(S.parsed&&!S.parsed.errors.length)S.report=previewMerge(S.parsed.data,S.replace);render();return}
  if(e.target.id!=='aFile'||!e.target.files[0])return;
  const f=e.target.files[0];S.msg='';S.err='';
  try{const P=parseWorkbook(await f.arrayBuffer());P.file=f.name;S.parsed=P;S.report=P.errors.length?null:previewMerge(P.data,S.replace)}
  catch(err){console.error(err);S.err='לא הצלחתי לקרוא את הקובץ. ודאו שזה קובץ אקסל (xlsx) שנבנה מהטמפלט.'}
  e.target.value='';render();
});
render();
initFb().catch(e=>{console.error(e);S.err='החיבור ל-Firebase נכשל: '+fbMsg(e);render()});
