"use strict";
/* Admin: words people sent from send-words.html (Firestore wordRequests).
   The owner reads the text / photo, edits the lines "english - hebrew", sees what would be added
   (duplicates of existing words are skipped), approves -> merged into content/custom (same path as the Excel upload),
   and the request is deleted. Reject = delete. */
const W={list:null,err:'',edits:{},lvl:{},open:{},busy:false,msg:''};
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
function wordRows(id,b){
  const rows=parseWordLines(W.edits[id]);const chk=SHEETS[0].check;
  return rows.map(r=>({...r,err:chk([r.e,r.h,b+1,2]).filter(Boolean)[0]||''}));
}
function previewHtml(id,b){
  const rows=wordRows(id,b),ok=rows.filter(r=>!r.err);
  let info='';
  if(ok.length){const rep=previewMerge({vocab:ok.map(r=>({b,d:2,e:r.e,h:r.h}))},false);info=`ייכנסו <b>${rep.added.vocab}</b> מילים${ok.length-rep.added.vocab?`, ${ok.length-rep.added.vocab} כבר קיימות ותידלגנה`:''}.`}
  return `<table class="atable"><tbody>${rows.map(r=>`<tr><td dir="ltr">${esc(r.e)}</td><td>${esc(r.h)}</td><td>${r.err?'⚠️ '+esc(r.err):'✓'}</td></tr>`).join('')||'<tr><td>אין שורות</td></tr>'}</tbody></table>
  <p class="muted" style="font-size:13px">${rows.length-ok.length?`${rows.length-ok.length} שורות לא תקינות לא ייכנסו. `:''}${info}</p>`;
}
function wordsHtml(){
  if(W.list===null&&!W.err)return '<h2 style="margin:28px 0 0">מילים שנשלחו מהאתר</h2><div class="acard"><p class="muted">טוען...</p></div>';
  const head='<h2 style="margin:28px 0 0">מילים שנשלחו מהאתר</h2>'+(W.msg?`<div class="aok" role="status">${esc(W.msg)}</div>`:'');
  if(W.err)return head+`<div class="aerr" role="alert">${esc(W.err)}</div>`;
  if(!W.list.length)return head+'<div class="acard"><p class="muted">אין בקשות חדשות. הדף לשליחה: <a href="send-words.html" target="_blank">send-words.html</a></p></div>';
  return head+W.list.map(r=>{
    if(W.edits[r.id]===undefined)W.edits[r.id]=r.txt||'';
    const b=W.lvl[r.id]??r.b??0,when=r.t&&r.t.toDate?r.t.toDate().toLocaleString('he-IL'):'';
    return `<div class="acard" data-wid="${esc(r.id)}"><div class="arow" style="justify-content:space-between"><b>${esc(when)}</b><span class="muted">${r.img?'📷 עם צילום':'טקסט'}</span></div>
      ${IMGOK(r.img)?`<img src="${r.img}" alt="הצילום שנשלח" class="wimg" data-wzoom="${esc(r.id)}" style="max-width:${W.open[r.id]?'100%':'220px'};border-radius:10px;border:2px solid var(--line);cursor:zoom-in;margin:8px 0"><p class="muted" style="font-size:13px">לחצו על התמונה להגדלה, וכתבו את המילים בתיבה (מילה בכל שורה: english - עברית).</p>`:''}
      <textarea class="wtxt" data-wtxt="${esc(r.id)}" dir="ltr" style="width:100%;min-height:130px;font:inherit;padding:8px;border:2px solid var(--line);border-radius:10px">${esc(W.edits[r.id])}</textarea>
      <label class="arow" style="font-size:14px">רמה: <select data-wlvl="${esc(r.id)}">${['ד׳-ה׳','ו׳-ז׳','ח׳-ט׳'].map((n,i)=>`<option value="${i}" ${i===b?'selected':''}>${n}</option>`).join('')}</select></label>
      <div class="wprev">${previewHtml(r.id,b)}</div>
      <div class="arow"><button class="btn primary" data-wok="${esc(r.id)}" ${W.busy?'disabled':''}>אישור והוספה למאגר</button><button class="btn ghost" data-wno="${esc(r.id)}" ${W.busy?'disabled':''}>דחייה ומחיקה</button></div></div>`}).join('');
}
document.addEventListener('input',e=>{
  const id=e.target.dataset&&e.target.dataset.wtxt;if(!id)return;
  W.edits[id]=e.target.value;const card=e.target.closest('.acard'),r=W.list.find(x=>x.id===id);
  card.querySelector('.wprev').innerHTML=previewHtml(id,W.lvl[id]??r.b??0);
});
document.addEventListener('change',e=>{
  const id=e.target.dataset&&e.target.dataset.wlvl;if(!id)return;
  W.lvl[id]=+e.target.value;const card=e.target.closest('.acard');card.querySelector('.wprev').innerHTML=previewHtml(id,W.lvl[id]);
});
document.addEventListener('click',async e=>{
  const z=e.target.dataset&&e.target.dataset.wzoom;if(z){W.open[z]=!W.open[z];e.target.style.maxWidth=W.open[z]?'100%':'220px';return}
  const ok=e.target.closest('[data-wok]'),no=e.target.closest('[data-wno]');if(!ok&&!no||W.busy)return;
  const id=(ok||no).dataset.wok||(ok||no).dataset.wno,r=W.list.find(x=>x.id===id);if(!r)return;
  const F=S.fb.F,ref=F.doc(S.fb.db,'wordRequests',id);
  try{
    if(no){if(!confirm('למחוק את הבקשה בלי להוסיף מילים?'))return;W.busy=true;await F.deleteDoc(ref);W.msg='הבקשה נמחקה.'}
    else{
      const b=W.lvl[id]??r.b??0,rows=wordRows(id,b).filter(x=>!x.err);
      if(!rows.length){alert('אין מילים תקינות להוספה.');return}
      if(!confirm(`להוסיף למאגר ${rows.length} מילים (מילים שכבר קיימות יידלגו)?`))return;
      W.busy=true;render();
      await loadCurrent();
      const {data}=combine((S.current&&S.current.data)||{},{vocab:rows.map(x=>({b,d:2,e:x.e,h:x.h}))},false);
      const clean=stripRows(data),counts={};SHEETS.forEach(s=>counts[s.key]=(clean[s.key]||[]).length);
      await F.setDoc(F.doc(S.fb.db,'content','custom'),{data:clean,counts,updated:Date.now(),by:S.user.email});
      await F.deleteDoc(ref);await loadCurrent();
      W.msg='המילים נוספו למאגר. התלמידים יקבלו אותן בכניסה הבאה לאתר.';
    }
    delete W.edits[id];W.busy=false;await loadWords();
  }catch(err){W.busy=false;W.err='הפעולה נכשלה: '+fbMsg(err);render()}
});
