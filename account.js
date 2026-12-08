"use strict";
/* ============ ACCOUNT: change password, recovery code, forgotten password ============ */
function acField(id,label,val,attrs){return `<div class="field"><label for="${id}">${label}</label><input id="${id}" value="${esc(val||'')}" ${attrs||'type="password" autocomplete="off"'}></div>`}
function renderAccountModal(L,m){
  if(m.type==='recovery'){
    const title=m.why==='addpw'?'הסיסמה נשמרה! וקוד שחזור':m.why==='signup'?'עוד דבר חשוב: קוד שחזור':m.why==='changed'?'הסיסמה שונתה':'קוד שחזור חדש';
    const lead=m.why==='changed'?'זה קוד השחזור החדש שלכם. הקוד הקודם כבר לא עובד.':m.why==='renew'?'זה הקוד החדש. הקוד הקודם כבר לא עובד.':'אם תשכחו את הסיסמה, תוכלו לבחור סיסמה חדשה עם שם המשתמש והקוד הזה.';
    L.innerHTML=`<div class="modal-bg"><div class="modal" role="dialog" aria-labelledby="rc-t">
      <h2 id="rc-t">${title}</h2><p>${lead}</p>
      <div class="rccode" dir="ltr">${esc(m.code)}</div>
      <p class="muted" style="font-size:14px">שמרו אותו במקום בטוח: צלמו את המסך, כתבו במחברת או תנו להורים. <b>הקוד מוצג רק עכשיו.</b> בלי הקוד אי אפשר לשחזר סיסמה שנשכחה (אפשר ליצור קוד חדש בכל זמן, כשמחוברים).</p>
      <div class="actions"><button class="btn primary" data-act="ac_done">שמרתי את הקוד</button><button class="btn ghost" data-act="ac_copy">העתקה</button></div></div></div>`;
    return true;
  }
  const err=`<div class="err" role="alert">${esc(m.err||'')}</div>`;
  const acts=label=>`<div class="actions"><button class="btn primary" type="submit" ${UI.busy?'disabled':''}>${UI.busy?'רגע...':label}</button><button class="btn ghost" type="button" data-act="closeModal">ביטול</button></div>`;
  if(m.type==='changePw'){
    L.innerHTML=`<div class="modal-bg" data-act="closeModalBg"><form class="modal" id="acPwForm" novalidate><h2>שינוי סיסמה</h2>
      ${acField('ac-cur','הסיסמה הנוכחית',m.cur,'type="password" autocomplete="current-password"')}
      ${acField('ac-p1','סיסמה חדשה (לפחות 6 תווים)',m.p1,'type="password" autocomplete="new-password"')}
      ${acField('ac-p2','הסיסמה החדשה שוב',m.p2,'type="password" autocomplete="new-password"')}
      <p class="muted" style="font-size:13px;margin:0 0 6px">אחרי השינוי תקבלו קוד שחזור חדש.</p>${err}${acts('שינוי')}</form></div>`;
    return true;
  }
  if(m.type==='addPw'){
    L.innerHTML=`<div class="modal-bg" data-act="closeModalBg"><form class="modal" id="acAddForm" novalidate><h2>הוספת סיסמה</h2>
      <p>נכנסתם עם Google. עם סיסמה אפשר להיכנס לאותו חשבון גם באפליקציה לאנדרואיד: שם המשתמש <b dir="auto">${esc(cur().name)}</b> והסיסמה שתבחרו כאן.</p>
      ${acField('ac-p1','סיסמה (לפחות 6 תווים)',m.p1,'type="password" autocomplete="new-password"')}
      ${acField('ac-p2','הסיסמה שוב',m.p2,'type="password" autocomplete="new-password"')}
      <p class="muted" style="font-size:13px;margin:0 0 6px">הכניסה עם Google תמשיך לעבוד. אחרי השמירה תקבלו גם קוד שחזור.</p>${err}${acts('שמירה')}</form></div>`;
    return true;
  }
  if(m.type==='renewRc'){
    L.innerHTML=`<div class="modal-bg" data-act="closeModalBg"><form class="modal" id="acRcForm" novalidate><h2>קוד שחזור</h2>
      <p>קוד השחזור מאפשר לבחור סיסמה חדשה אם שוכחים אותה. יצירת קוד חדש מבטלת את הקוד הקודם.</p>
      ${acField('ac-cur','הסיסמה הנוכחית',m.cur,'type="password" autocomplete="current-password"')}${err}${acts('יצירת קוד חדש')}</form></div>`;
    return true;
  }
  if(m.type==='forgot'){
    L.innerHTML=`<div class="modal-bg" data-act="closeModalBg"><form class="modal" id="acFgForm" novalidate><h2>שכחתי את הסיסמה</h2>
      <p class="muted" style="font-size:14px;margin-top:0">כותבים את שם המשתמש ואת קוד השחזור שקיבלתם בהרשמה, ובוחרים סיסמה חדשה.</p>
      ${acField('ac-user','שם משתמש',m.user,'maxlength="12" autocomplete="username"')}
      ${acField('ac-code','קוד שחזור',m.code,'class="codein2" dir="ltr" maxlength="16" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-EFGH-JK23"')}
      ${acField('ac-p1','סיסמה חדשה (לפחות 6 תווים)',m.p1,'type="password" autocomplete="new-password"')}
      ${acField('ac-p2','הסיסמה החדשה שוב',m.p2,'type="password" autocomplete="new-password"')}
      ${err}${acts('שמירה וכניסה')}
      <p class="muted" style="font-size:13px;margin:10px 0 0">אין לכם קוד שחזור? אז אי אפשר לשחזר את החשבון, כי אין לנו מייל או טלפון שלכם. אפשר לפתוח משתמש חדש.</p></form></div>`;
    return true;
  }
  return false;
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="ac_"]');if(!el)return;
  switch(el.dataset.act){
    case 'ac_forgot':UI.modal={type:'forgot',user:($('#l-user')||{}).value||''};renderModal();setTimeout(()=>{const i=$(UI.modal&&UI.modal.user?'#ac-code':'#ac-user');if(i)i.focus()},30);break;
    case 'ac_pw':UI.modal={type:'changePw'};renderModal();setTimeout(()=>{const i=$('#ac-cur');if(i)i.focus()},30);break;
    case 'ac_addpw':UI.modal={type:'addPw'};renderModal();setTimeout(()=>{const i=$('#ac-p1');if(i)i.focus()},30);break;
    case 'ac_rc':UI.modal={type:'renewRc'};renderModal();setTimeout(()=>{const i=$('#ac-cur');if(i)i.focus()},30);break;
    case 'ac_done':UI.modal=null;renderModal();toast('מעולה. שמרו את הקוד במקום בטוח');break;
    case 'ac_copy':{const c=UI.modal&&UI.modal.code;if(!c)break;
      (navigator.clipboard?navigator.clipboard.writeText(c):Promise.reject()).then(()=>toast('הקוד הועתק')).catch(()=>toast('סמנו את הקוד והעתיקו אותו'));break}
  }
});
document.addEventListener('submit',async e=>{
  const id=e.target.id;if(!['acPwForm','acRcForm','acFgForm','acAddForm'].includes(id))return;
  e.preventDefault();const m=UI.modal;if(!m||UI.busy)return;
  const v=k=>{const el=$('#'+k);return el?el.value:''};
  m.cur=v('ac-cur');m.p1=v('ac-p1');m.p2=v('ac-p2');m.user=v('ac-user');if(id==='acFgForm')m.code=v('ac-code');
  if(id!=='acRcForm'&&m.p1!==m.p2){m.err='שתי הסיסמאות החדשות לא זהות.';renderModal();return}
  UI.busy=true;m.err='';renderModal();
  try{
    if(id==='acPwForm'){const code=await Backend.changePassword(m.cur,m.p1);UI.busy=false;UI.modal={type:'recovery',code,why:'changed'};renderModal();return}
    if(id==='acAddForm'){const code=await Backend.addPassword(m.p1);UI.busy=false;UI.modal={type:'recovery',code,why:'addpw'};renderModal();render();return}
    if(id==='acRcForm'){const code=await Backend.renewRecovery(m.cur);UI.busy=false;UI.modal={type:'recovery',code,why:'renew'};renderModal();return}
    await Backend.recoverPassword(m.user,m.code,m.p1);UI.busy=false;UI.modal=null;enterHub();toast('הסיסמה עודכנה. ברוכים השבים!');return;
  }catch(err){m.err=err.message}
  UI.busy=false;renderModal();
});
