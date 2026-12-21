"use strict";
/* Admin: words people sent from send-words.html (Firestore wordRequests).
   The owner reads the text / photo, edits the lines "english - hebrew", sees what would be added
   (duplicates of existing words are skipped), approves -> merged into content/custom (same path as the Excel upload),
   and the request is deleted. Reject = delete. */
const W={list:null,err:'',edits:{},rows:{},lvl:{},open:{},mine:{},busy:false,msg:''};
const WEEK=7*24*3600*1000;
const IMGOK=s=>typeof s==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s);
async function loadWords(){
  try{
    const F=S.fb.F,q=F.query(F.collection(S.fb.db,'wordRequests'),F.orderBy('t','desc'),F.limit(100));
    const snap=await F.getDocs(q);W.list=snap.docs.map(d=>({id:d.id,...d.data()}));W.err='';
  }catch(e){W.list=null;W.err='קריאת הבקשות נכשלה: '+fbMsg(e)+' (ודאו שכללי Firestore המעודכנים פורסמו).'}
  render();
}
// "apple - תפוח", "apple: תפוח", "1. apple תפוח" -> {e,h}. A line with only English gives h=''.
function parseWordLines(txt){
  return String(txt||'').split(/\n+/).map(l=>l.replace(/^\s*(?:\d+[.)]|[•*-])\s*/,'').trim()).filter(Boolean).map(line=>{
    const hm=line.match(/[֐-׿][֐-׿\s'’"׳״,\/()-]*/);let h=hm?hm[0].trim().replace(/[,\s-]+$/,''):'';
    let e=(hm?line.replace(hm[0],' '):line).replace(/^[\s\-–—:=|,.\t]+|[\s\-–—:=|,.\t]+$/g,'').replace(/\s+/g,' ').trim();
    return {e,h};
  });
}
// Rows per request: {e,h,on,auto}. They are rebuilt from the textarea, keeping what was already edited/translated.
const TR={cache:{},busy:{}};
function syncRows(id,b){
  const old=W.rows[id]||[],keep=new Map(old.map(r=>[r.e.toLowerCase(),r]));
  W.rows[id]=parseWordLines(W.edits[id]).map(p=>{const o=keep.get(p.e.toLowerCase());
    return o?{e:p.e,h:p.h||o.h,on:o.on,auto:p.h?false:o.auto}:{e:p.e,h:p.h,on:true,auto:false}});
}
function rowErr(r,b){return SHEETS[0].check([r.e,r.h,b+1,2]).filter(Boolean)[0]||''}
function rowsOk(id,b){return (W.rows[id]||[]).filter(r=>r.on&&!rowErr(r,b))}
async function translateWord(e){
  const k=e.toLowerCase();if(TR.cache[k]!==undefined)return TR.cache[k];
  try{
    const r=await fetch('https://api.mymemory.translated.net/get?langpair=en|he&q='+encodeURIComponent(e));
    const j=await r.json();let t=(j&&j.responseData&&j.responseData.translatedText)||'';
    if(!/[\u0590-\u05FF]/.test(t)||/MYMEMORY|QUERY LENGTH/i.test(t))t='';
    return TR.cache[k]=t.replace(/\s+/g,' ').trim();
  }catch(x){return ''}
}
async function autoTranslate(id,onlyMissing=true){
  if(TR.busy[id])return;TR.busy[id]=true;const card=document.querySelector(`[data-wid="${CSS.escape(id)}"]`);
  const st=card&&card.querySelector('.wtrs');if(st)st.textContent='מתרגם...';
  try{
    for(const r of (W.rows[id]||[])){
      if(r.h||!r.e)continue;const t=await translateWord(r.e);
      if(t&&!r.h){r.h=t;r.auto=true;const rr=W.list&&W.list.find(x=>x.id===id);const c=document.querySelector(`[data-wid="${CSS.escape(id)}"]`);if(c)c.querySelector('.wprev').innerHTML=previewHtml(id,W.lvl[id]??(rr?rr.b:0)??0)}
    }
  }finally{TR.busy[id]=false;const s2=document.querySelector(`[data-wid="${CSS.escape(id)}"] .wtrs`);if(s2){const miss=(W.rows[id]||[]).filter(r=>!r.h).length;s2.textContent=miss?`לא נמצא תרגום ל-${miss} מילים, אפשר להקליד ידנית.`:''}}
}
function sumHtml(id,b){
  const rows=W.rows[id]||[],ok=rowsOk(id,b),sel=rows.filter(r=>r.on).length;let info='';
  if(ok.length){const rep=previewMerge({vocab:ok.map(r=>({b,d:2,e:r.e,h:r.h}))},false);info=`ייכנסו <b>${rep.added.vocab}</b> מילים${ok.length-rep.added.vocab?`, ${ok.length-rep.added.vocab} כבר קיימות ותידלגנה`:''}.`}
  return `נבחרו ${sel} מתוך ${rows.length}. ${sel-ok.length?`${sel-ok.length} מסומנות לא תקינות ולא ייכנסו. `:''}${info}`;
}
function previewHtml(id,b){
  const rows=W.rows[id]||[];
  return `<div class="arow" style="font-size:14px"><button class="btn small ghost" data-wall="${esc(id)}">סימון הכול</button><button class="btn small ghost" data-wnone="${esc(id)}">ניקוי סימון</button><button class="btn small" data-wtr="${esc(id)}">תרגום אוטומטי למילים בלי תרגום</button><span class="muted wtrs"></span></div>
  <table class="atable"><thead><tr><th>✓</th><th>English</th><th>עברית</th><th></th></tr></thead><tbody>${rows.map((r,i)=>{const er=rowErr(r,b);return `<tr data-wr="${i}"><td><input type="checkbox" data-wck="${esc(id)}|${i}" ${r.on?'checked':''}></td>
    <td><input dir="ltr" data-wen="${esc(id)}|${i}" value="${esc(r.e)}" style="width:100%;font:inherit"></td>
    <td><input data-whe="${esc(id)}|${i}" value="${esc(r.h)}" placeholder="תרגום" style="width:100%;font:inherit"></td>
    <td class="wst">${er?'⚠️ '+esc(er):r.auto?'🤖 אוטומטי, כדאי לבדוק':'✓'}</td></tr>`}).join('')||'<tr><td colspan="4">אין שורות</td></tr>'}</tbody></table>
  <p class="muted wsum" style="font-size:13px">${sumHtml(id,b)}</p>`;
}
function wordsHtml0(){
  if(W.list===null&&!W.err)return '<h2 style="margin:28px 0 0">מילים שנשלחו מהאתר</h2><div class="acard"><p class="muted">טוען...</p></div>';
  const head='<h2 style="margin:28px 0 0">מילים שנשלחו מהאתר</h2>'+(W.msg?`<div class="aok" role="status">${esc(W.msg)}</div>`:'');
  if(W.err)return head+`<div class="aerr" role="alert">${esc(W.err)}</div>`;
  if(!W.list.length)return head+'<div class="acard"><p class="muted">אין בקשות חדשות. הדף לשליחה: <a href="send-words.html" target="_blank">send-words.html</a></p></div>';
  return head+W.list.map(r=>{
    if(W.edits[r.id]===undefined){W.edits[r.id]=r.txt||'';syncRows(r.id,r.b||0)}
    const b=W.lvl[r.id]??r.b??0,when=r.t&&r.t.toDate?r.t.toDate().toLocaleString('he-IL'):'';
    return `<div class="acard" data-wid="${esc(r.id)}"><div class="arow" style="justify-content:space-between"><b>${esc(when)}</b><span class="muted">${r.img?'📷 עם צילום':'טקסט'}</span></div>
      ${r.uid?`<label class="arow" style="font-size:14px;background:#e4f7ea;border-radius:10px;padding:6px 10px"><input type="checkbox" data-wmine="${esc(r.id)}" ${W.mine[r.id]===false?'':'checked'}> 🎯 השולח ביקש תרגול אישי: להוסיף את המילים שאושרו כמשימה לשבוע למשתמש ${esc(String(r.uid).slice(0,6))}… (גם מילים שכבר קיימות במאגר)</label>`:''}
      ${IMGOK(r.img)?`<img src="${r.img}" alt="הצילום שנשלח" class="wimg" data-wzoom="${esc(r.id)}" style="max-width:${W.open[r.id]?'100%':'220px'};border-radius:10px;border:2px solid var(--line);cursor:zoom-in;margin:8px 0"><p class="muted" style="font-size:13px">לחצו על התמונה להגדלה, וכתבו את המילים בתיבה (מילה בכל שורה: english - עברית).</p>`:''}
      ${IMGOK(r.img)?`<div class="arow"><button class="btn ghost" data-wocr="${esc(r.id)}" ${W.busy?'disabled':''}>🔍 זהה טקסט מהצילום</button><span class="muted" style="font-size:13px" data-wocrmsg="${esc(r.id)}"></span></div>`:''}
      <textarea class="wtxt" data-wtxt="${esc(r.id)}" dir="ltr" style="width:100%;min-height:130px;font:inherit;padding:8px;border:2px solid var(--line);border-radius:10px">${esc(W.edits[r.id])}</textarea>
      <label class="arow" style="font-size:14px">רמה: <select data-wlvl="${esc(r.id)}">${['ד׳-ה׳','ו׳-ז׳','ח׳-ט׳','א׳-ג׳','י׳-י״ב'].map((n,i)=>`<option value="${i}" ${i===b?'selected':''}>${n}</option>`).join('')}</select></label>
      <div class="wprev">${previewHtml(r.id,b)}</div>
      <div class="arow"><button class="btn primary" data-wok="${esc(r.id)}" ${W.busy?'disabled':''}>אישור והוספה למאגר</button><button class="btn ghost" data-wno="${esc(r.id)}" ${W.busy?'disabled':''}>דחייה ומחיקה</button></div></div>`}).join('');
}
const bOf=id=>{const r=W.list.find(x=>x.id===id);return W.lvl[id]??(r?r.b:0)??0};
function refreshRow(id,i,card){const b=bOf(id),r=W.rows[id][i],tr=card.querySelector(`[data-wr="${i}"]`);
  tr.querySelector('.wst').textContent=rowErr(r,b)?'⚠️ '+rowErr(r,b):r.auto?'🤖 אוטומטי, כדאי לבדוק':'✓';card.querySelector('.wsum').innerHTML=sumHtml(id,b)}
document.addEventListener('input',e=>{
  const t=e.target,d=t.dataset||{};
  if(d.wtxt){const id=d.wtxt;W.edits[id]=t.value;syncRows(id,bOf(id));const card=t.closest('.acard');card.querySelector('.wprev').innerHTML=previewHtml(id,bOf(id));clearTimeout(TR.t);TR.t=setTimeout(()=>autoTranslate(id),900);return}
  const k=d.wen||d.whe;if(!k)return;const [id,i]=k.split('|');const r=W.rows[id][+i];
  if(d.wen)r.e=t.value.trim();else{r.h=t.value.trim();r.auto=false}
  refreshRow(id,+i,t.closest('.acard'));
});
document.addEventListener('change',e=>{
  const t=e.target,d=t.dataset||{};
  if(d.wlvl){const id=d.wlvl;W.lvl[id]=+t.value;t.closest('.acard').querySelector('.wprev').innerHTML=previewHtml(id,W.lvl[id]);return}
  if(d.wmine){W.mine[d.wmine]=t.checked;return}
  if(d.wck){const [id,i]=d.wck.split('|');W.rows[id][+i].on=t.checked;refreshRow(id,+i,t.closest('.acard'))}
});
document.addEventListener('click',async e=>{
  const g=a=>{const el=e.target.closest(`[${a}]`);return el?el.dataset[a.slice(5)]:null};
  const z=e.target.dataset&&e.target.dataset.wzoom;if(z){W.open[z]=!W.open[z];e.target.style.maxWidth=W.open[z]?'100%':'220px';return}
  const all=g('data-wall'),none=g('data-wnone'),tr=g('data-wtr');
  if(all||none){const id=all||none;W.rows[id].forEach(r=>r.on=!!all);const c=e.target.closest('.acard');c.querySelector('.wprev').innerHTML=previewHtml(id,bOf(id));return}
  if(tr){autoTranslate(tr);return}
  const oc=g('data-wocr');if(oc){runOcr(oc,e.target.closest('.acard'));return}
  const ok=e.target.closest('[data-wok]'),no=e.target.closest('[data-wno]');if(!ok&&!no||W.busy)return;
  const id=(ok||no).dataset.wok||(ok||no).dataset.wno,r=W.list.find(x=>x.id===id);if(!r)return;
  const F=S.fb.F,ref=F.doc(S.fb.db,'wordRequests',id);
  try{
    if(no){if(!confirm('למחוק את הבקשה בלי להוסיף מילים?'))return;W.busy=true;await F.deleteDoc(ref);W.msg='הבקשה נמחקה.';delete W.edits[id];delete W.rows[id]}
    else{
      const b=bOf(id),rows=rowsOk(id,b);
      if(!rows.length){alert('לא סומנו מילים תקינות להוספה.');return}
      if(!confirm(`להוסיף למאגר ${rows.length} מילים (מילים שכבר קיימות יידלגו)?`))return;
      W.busy=true;render();
      await loadCurrent();
      const {data}=combine((S.current&&S.current.data)||{},{vocab:rows.map(x=>({b,d:2,e:x.e,h:x.h}))},false);
      const clean=stripRows(data),counts={};SHEETS.forEach(s=>counts[s.key]=(clean[s.key]||[]).length);
      await F.setDoc(F.doc(S.fb.db,'content','custom'),{data:clean,counts,updated:Date.now(),by:S.user.email});
      // Personal practice: the approved words (even those already in the bank) become this student's task for a week
      if(r.uid&&W.mine[id]!==false){
        const now=Date.now(),ref2=F.doc(S.fb.db,'userWords',r.uid),old=await F.getDoc(ref2),prev=old.exists()?(old.data().words||[]):[];
        const live=prev.filter(w=>w.until>now&&!rows.some(x=>x.e.toLowerCase()===String(w.e).toLowerCase()));
        const words=live.concat(rows.map(x=>({e:x.e,h:x.h,t:now,until:now+WEEK}))).slice(-150);
        await F.setDoc(ref2,{words,updated:now});
      }
      // Words that were not approved stay in the request (as text); if none are left the request is removed.
      const left=W.rows[id].filter(x=>!rows.includes(x));
      if(left.length){await F.updateDoc(ref,{txt:left.map(x=>x.h?x.e+' - '+x.h:x.e).join('\n')});W.msg=`נוספו ${rows.length} מילים. ${left.length} מילים נשארו בבקשה.`}
      else{await F.deleteDoc(ref);W.msg='המילים נוספו למאגר. התלמידים יקבלו אותן בכניסה הבאה לאתר.'}
      await loadCurrent();delete W.edits[id];delete W.rows[id];
    }
    W.busy=false;await loadWords();
  }catch(err){W.busy=false;W.err='הפעולה נכשלה: '+fbMsg(err);render()}
});

// ---- the owner can hand a set of words to any participant (or to everyone) as their personal week task ----
const AS={open:false,users:null,sel:new Set(),all:false,q:'',busy:false,msg:'',err:''};
W.edits.ASSIGN='';W.rows.ASSIGN=[];W.lvl.ASSIGN=0;
function wordsHtml(){return wordsHtml0()+assignHtml()+taskHtml()}
function asList(){
  const q=AS.q.trim().toLowerCase(),us=(AS.users||[]).filter(u=>!q||u.n.toLowerCase().includes(q));
  return us.map(u=>`<label class="arow" style="font-size:14px"><input type="checkbox" data-asu="${esc(u.id)}" ${AS.sel.has(u.id)?'checked':''}> ${esc(u.n||'(ללא שם)')} <span class="muted">· ${esc(u.id.slice(0,6))}</span></label>`).join('')||'<span class="muted">לא נמצאו משתתפים</span>'}
function asCount(){return AS.all?(AS.users||[]).length:AS.sel.size}
function assignHtml(){
  const head='<h2 style="margin:28px 0 0">מילים לתרגול אישי של משתתפים</h2>';
  if(!AS.open)return head+`<div class="acard"><p class="muted">כתבו רשימת מילים והקצו אותה למשתמש מסוים או לכל המשתתפים. המילים יופיעו אצלם כמשימה לשבוע ויחזרו בתרגילים.</p><button class="btn" data-asopen>➕ הקצאת מילים</button></div>`;
  return head+(AS.msg?`<div class="aok" role="status">${esc(AS.msg)}</div>`:'')+(AS.err?`<div class="aerr" role="alert">${esc(AS.err)}</div>`:'')+`<div class="acard" data-wid="ASSIGN">
    <textarea class="wtxt" data-wtxt="ASSIGN" dir="ltr" placeholder="apple - תפוח&#10;library" style="width:100%;min-height:110px;font:inherit;padding:8px;border:2px solid var(--line);border-radius:10px">${esc(W.edits.ASSIGN)}</textarea>
    <label class="arow" style="font-size:14px">רמה: <select data-wlvl="ASSIGN">${['ד׳-ה׳','ו׳-ז׳','ח׳-ט׳','א׳-ג׳','י׳-י״ב'].map((n,i)=>`<option value="${i}" ${i===W.lvl.ASSIGN?'selected':''}>${n}</option>`).join('')}</select></label>
    <div class="wprev">${previewHtml('ASSIGN',W.lvl.ASSIGN)}</div>
    <h3 style="margin:14px 0 4px">למי?</h3>
    ${AS.users===null?'<p class="muted">טוען משתתפים...</p>':`<label class="arow"><input type="checkbox" data-asall ${AS.all?'checked':''}> לכל המשתתפים (${AS.users.length})</label>
    <input type="search" data-asq placeholder="חיפוש לפי שם" value="${esc(AS.q)}" style="width:100%;font:inherit;padding:6px 10px;border:2px solid var(--line);border-radius:10px;margin:6px 0">
    <div class="aslist" style="max-height:200px;overflow:auto">${asList()}</div>`}
    <p class="muted ascount">${asCount()} משתתפים נבחרו</p>
    <div class="arow"><button class="btn primary" data-asgo ${AS.busy?'disabled':''}>הוספה כמשימה לשבוע</button><button class="btn ghost" data-asclose>סגירה</button></div></div>`}
async function asLoadUsers(){
  try{const F=S.fb.F,snap=await F.getDocs(F.query(F.collection(S.fb.db,'scores'),F.orderBy('all','desc'),F.limit(500)));
    AS.users=snap.docs.map(d=>({id:d.id,n:String((d.data()||{}).n||'')}));AS.err=''}
  catch(e){AS.users=[];AS.err='טעינת המשתתפים נכשלה: '+fbMsg(e)}
  render()}
document.addEventListener('input',e=>{
  if(e.target.dataset&&e.target.dataset.asq!==undefined){AS.q=e.target.value;e.target.closest('.acard').querySelector('.aslist').innerHTML=asList()}});
document.addEventListener('change',e=>{
  const d=e.target.dataset||{},card=e.target.closest&&e.target.closest('.acard');
  if(d.asall!==undefined){AS.all=e.target.checked;card.querySelector('.ascount').textContent=asCount()+' משתתפים נבחרו'}
  else if(d.asu){e.target.checked?AS.sel.add(d.asu):AS.sel.delete(d.asu);card.querySelector('.ascount').textContent=asCount()+' משתתפים נבחרו'}});
document.addEventListener('click',async e=>{
  if(e.target.closest('[data-asopen]')){AS.open=true;AS.msg='';render();if(AS.users===null)asLoadUsers();return}
  if(e.target.closest('[data-asclose]')){AS.open=false;render();return}
  if(!e.target.closest('[data-asgo]')||AS.busy)return;
  const b=W.lvl.ASSIGN,rows=rowsOk('ASSIGN',b),uids=AS.all?(AS.users||[]).map(u=>u.id):[...AS.sel];
  if(!rows.length){alert('אין מילים תקינות (סמנו והשלימו תרגום).');return}
  if(!uids.length){alert('בחרו לפחות משתתף אחד.');return}
  if(!confirm(`להקצות ${rows.length} מילים ל-${uids.length} משתתפים כמשימה לשבוע?`))return;
  AS.busy=true;AS.err='';render();
  try{
    const F=S.fb.F,now=Date.now(),mine=rows.map(x=>({e:x.e,h:x.h,t:now,until:now+WEEK})),out=[];
    for(let i=0;i<uids.length;i+=25){await Promise.all(uids.slice(i,i+25).map(async uid=>{
      const old=await F.getDoc(F.doc(S.fb.db,'userWords',uid)),prev=old.exists()?(old.data().words||[]):[];
      const live=prev.filter(w=>w.until>now&&!mine.some(m=>m.e.toLowerCase()===String(w.e).toLowerCase()));
      out.push([uid,live.concat(mine).slice(-150)])}))}
    for(let i=0;i<out.length;i+=400){const bt=F.writeBatch(S.fb.db);out.slice(i,i+400).forEach(([uid,words])=>bt.set(F.doc(S.fb.db,'userWords',uid),{words,updated:now}));await bt.commit()}
    AS.msg=`${rows.length} מילים הוקצו ל-${uids.length} משתתפים. הן יופיעו אצלם בכניסה הבאה.`;W.edits.ASSIGN='';W.rows.ASSIGN=[];AS.sel.clear();AS.all=false;
  }catch(err){AS.err='ההקצאה נכשלה: '+fbMsg(err)}
  AS.busy=false;render()});

// OCR: read the words from the photo in the browser (Tesseract.js is loaded only when the button is pressed).
// The text is appended to the box for the admin to correct; nothing is saved until "approve".
let TESS=null;
function loadTess(){return TESS||(TESS=new Promise((res,rej)=>{if(window.Tesseract)return res(window.Tesseract);
  const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';sc.onload=()=>res(window.Tesseract);sc.onerror=()=>{TESS=null;rej(new Error('load'))};document.head.appendChild(sc)}))}
function cleanOcr(t){const seen=new Set(),out=[];
  String(t||'').split(/\r?\n/).forEach(l=>{l=l.replace(/[|_*•·●○■□▪►»«"“”]/g,' ').replace(/\s+/g,' ').trim();if(!l)return;
    const m=l.match(/^([A-Za-z][A-Za-z' -]{0,38}?)\s*(?:[-–—:=]\s*)?([\u0590-\u05ff][\u0590-\u05ff ,'׳"\-()]*)?$/);
    if(!m)return;const e=m[1].trim().toLowerCase(),h=(m[2]||'').trim();if(e.length<2||seen.has(e))return;seen.add(e);out.push(h?e+' - '+h:e)});
  return out}
async function runOcr(id,card){
  const r=W.list.find(x=>x.id===id),msg=card.querySelector('[data-wocrmsg]'),btn=card.querySelector('[data-wocr]');if(!r||!IMGOK(r.img))return;
  btn.disabled=true;msg.textContent='טוען את מנוע הזיהוי…';
  try{const T=await loadTess();msg.textContent='מזהה טקסט… (עשוי לקחת כחצי דקה)';
    const res=await T.recognize(r.img,'eng+heb',{logger:m=>{if(m.status==='recognizing text')msg.textContent='מזהה טקסט… '+Math.round((m.progress||0)*100)+'%'}});
    const lines=cleanOcr(res&&res.data&&res.data.text);
    if(!lines.length){msg.textContent='לא זוהו מילים. אפשר להקליד ידנית.';return}
    const ta=card.querySelector('[data-wtxt]'),cur=ta.value.trim();ta.value=(cur?cur+'\n':'')+lines.join('\n');
    W.edits[id]=ta.value;syncRows(id,bOf(id));card.querySelector('.wprev').innerHTML=previewHtml(id,bOf(id));
    msg.textContent=`זוהו ${lines.length} שורות. בדקו ותקנו לפני האישור.`;clearTimeout(TR.t);TR.t=setTimeout(()=>autoTranslate(id),900)
  }catch(x){msg.textContent='הזיהוי לא זמין כרגע (נדרש חיבור לרשת). אפשר להקליד ידנית.'}
  finally{btn.disabled=false}}


// ---- the owner gives a text task (e.g. the message about a test) to chosen participants: double points, must be done every day until a date ----
const dstr=d=>{const z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())};
const TK={open:false,title:'',text:'',until:dstr(new Date(Date.now()+7*864e5)),sel:new Set(),all:false,q:'',busy:false,msg:'',err:''};
function tkList(){
  const q=TK.q.trim().toLowerCase(),us=(AS.users||[]).filter(u=>!q||u.n.toLowerCase().includes(q));
  return us.map(u=>`<label class="arow" style="font-size:14px"><input type="checkbox" data-tku="${esc(u.id)}" ${TK.sel.has(u.id)?'checked':''}> ${esc(u.n||'(ללא שם)')} <span class="muted">· ${esc(u.id.slice(0,6))}</span></label>`).join('')||'<span class="muted">לא נמצאו משתתפים</span>'}
function tkCount(){return TK.all?(AS.users||[]).length:TK.sel.size}
function taskHtml(){
  const head='<h2 style="margin:28px 0 0">משימה יומית עם ניקוד כפול</h2>';
  if(!TK.open)return head+`<div class="acard"><p class="muted">הדביקו הודעה (למשל על מבחן), בחרו משתתפים ותאריך סיום. המשימה תופיע אצלם בראש עמוד הבית, כל תרגול שלה נותן ניקוד כפול, והיא חוזרת בכל יום עד התאריך.</p><button class="btn" data-tkopen>➕ משימה חדשה</button></div>`;
  return head+(TK.msg?`<div class="aok" role="status">${esc(TK.msg)}</div>`:'')+(TK.err?`<div class="aerr" role="alert">${esc(TK.err)}</div>`:'')+`<div class="acard">
    <label class="arow" style="font-size:14px">כותרת: <input data-tktitle value="${esc(TK.title)}" placeholder="מבחן באנגלית" maxlength="60" style="flex:1;font:inherit;padding:6px 10px;border:2px solid var(--line);border-radius:10px"></label>
    <textarea data-tktext placeholder="הדביקו כאן את ההודעה" style="width:100%;min-height:200px;font:inherit;padding:8px;border:2px solid var(--line);border-radius:10px;margin-top:8px">${esc(TK.text)}</textarea>
    <p class="muted" style="font-size:12px;margin:2px 0" data-tkcnt>${TK.text.length} / 1500 תווים</p>
    <label class="arow" style="font-size:14px">חוזרת בכל יום עד (כולל): <input type="date" data-tkuntil value="${esc(TK.until)}" style="font:inherit;padding:4px 8px;border:2px solid var(--line);border-radius:10px"></label>
    <h3 style="margin:14px 0 4px">למי?</h3>
    ${AS.users===null?'<p class="muted">טוען משתתפים...</p>':`<label class="arow"><input type="checkbox" data-tkall ${TK.all?'checked':''}> לכל המשתתפים (${AS.users.length})</label>
    <input type="search" data-tkq placeholder="חיפוש לפי שם" value="${esc(TK.q)}" style="width:100%;font:inherit;padding:6px 10px;border:2px solid var(--line);border-radius:10px;margin:6px 0">
    <div class="tklist" style="max-height:200px;overflow:auto">${tkList()}</div>`}
    <p class="muted tkcount">${tkCount()} משתתפים נבחרו</p>
    <div class="arow"><button class="btn primary" data-tkgo ${TK.busy?'disabled':''}>שליחת המשימה</button><button class="btn ghost" data-tkclose>סגירה</button></div></div>`}
document.addEventListener('input',e=>{
  const d=e.target.dataset||{};
  if(d.tktitle!==undefined)TK.title=e.target.value;
  else if(d.tktext!==undefined){TK.text=e.target.value;const c=e.target.closest('.acard').querySelector('[data-tkcnt]');if(c)c.textContent=TK.text.length+' / 1500 תווים'}
  else if(d.tkuntil!==undefined)TK.until=e.target.value;
  else if(d.tkq!==undefined){TK.q=e.target.value;e.target.closest('.acard').querySelector('.tklist').innerHTML=tkList()}});
document.addEventListener('change',e=>{
  const d=e.target.dataset||{},card=e.target.closest&&e.target.closest('.acard');
  if(d.tkall!==undefined){TK.all=e.target.checked;card.querySelector('.tkcount').textContent=tkCount()+' משתתפים נבחרו'}
  else if(d.tku){e.target.checked?TK.sel.add(d.tku):TK.sel.delete(d.tku);card.querySelector('.tkcount').textContent=tkCount()+' משתתפים נבחרו'}});
document.addEventListener('click',async e=>{
  if(e.target.closest('[data-tkopen]')){TK.open=true;TK.msg='';render();if(AS.users===null)asLoadUsers();return}
  if(e.target.closest('[data-tkclose]')){TK.open=false;render();return}
  if(!e.target.closest('[data-tkgo]')||TK.busy)return;
  const text=TK.text.trim(),title=(TK.title.trim()||'משימה מהמורה').slice(0,60),uids=TK.all?(AS.users||[]).map(u=>u.id):[...TK.sel];
  const end=/^\d{4}-\d\d-\d\d$/.test(TK.until)?new Date(TK.until+'T23:59:59').getTime():0;
  if(!text){alert('הדביקו טקסט למשימה.');return}
  if(text.length>1500){alert('הטקסט ארוך מדי (עד 1500 תווים).');return}
  if(!(end>Date.now())){alert('בחרו תאריך סיום עתידי.');return}
  if(!uids.length){alert('בחרו לפחות משתתף אחד.');return}
  if(!confirm(`לשלוח את המשימה "${title}" ל-${uids.length} משתתפים, עד ${TK.until}?`))return;
  TK.busy=true;TK.err='';render();
  try{
    const F=S.fb.F,now=Date.now(),task={id:'t'+now,title,text,t:now,until:end},out=[];
    for(let i=0;i<uids.length;i+=25){await Promise.all(uids.slice(i,i+25).map(async uid=>{
      const old=await F.getDoc(F.doc(S.fb.db,'userTasks',uid)),prev=old.exists()?(old.data().tasks||[]):[];
      out.push([uid,prev.filter(x=>x.until>now).concat(task).slice(-5)])}))}
    for(let i=0;i<out.length;i+=400){const bt=F.writeBatch(S.fb.db);out.slice(i,i+400).forEach(([uid,tasks])=>bt.set(F.doc(S.fb.db,'userTasks',uid),{tasks,updated:now}));await bt.commit()}
    TK.msg=`המשימה נשלחה ל-${uids.length} משתתפים. היא תופיע אצלם בכניסה הבאה לאתר.`;TK.title='';TK.text='';TK.sel.clear();TK.all=false;
  }catch(err){TK.err='השליחה נכשלה: '+fbMsg(err)+' (ודאו שכללי Firestore המעודכנים פורסמו).'}
  TK.busy=false;render()});
