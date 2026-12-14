"use strict";
/* ============ THE REFEREE: catches students who guess instead of thinking ============
   A wrong answer given faster than a person could read the question counts as a "guess".
   3 guesses  -> yellow card: the referee appears and 25 points are taken away.
   3 more     -> red card: no matches or duels until the student finishes one special learning round (8 questions, 6 right).
   p.ref = {d:day, s:guesses since the last card, y:yellow cards today, red:true while sent off}. Yellow resets each day; red stays until the round is passed. */
const REF={FINE:25,NEED:3,RET_LEN:8,RET_OK:6,
  // minimum seconds to read a question: typed answers are never "fast guesses"
  minMs:q=>({type:0,build:0,spell:0,reading:2500,listen:2800,grammar:1500}[q.type]??1200)};
function refState(p){const t=dayStr();if(!p.ref||typeof p.ref!=='object')p.ref={d:t,s:0,y:0,red:false};
  if(p.ref.d!==t){p.ref.d=t;p.ref.s=0;p.ref.y=0}return p.ref}

// What the referee says. Each card shows one line about the foul and one about why learning matters.
// Lines are drawn without repeats (kept in p.ref.u); the pool refills only after every line was used.
const REF_LINES={
 yellow:['שמעתי את הלחיצות: מהר מדי, בלי לחשוב. זה ניחוש, וניחוש הוא עבירה.','ראיתי אותך עונה לפני שסיימת לקרוא. כרטיס צהוב!','תשובה אחרי חצי שנייה? כך לא משחקים הוגן.','ניחוש הוא כמו בעיטה עיוורת: לפעמים נכנס, ברוב הפעמים לא.','שריקה! לחיצה בלי לחשוב היא לא לימוד, זו הגרלה.','אני שופט הוגן: מי שחושב מנצח, מי שמנחש מקבל כרטיס.','הכרטיס הזה בא לעזור לך. עוצרים רגע וקוראים את השאלה.','עבירה! עניית שאלה בלי לקרוא אותה פוגעת בעיקר בך.'],
 yellowWhy:['כשחושבים לפני שעונים, המילה נקבעת בזיכרון. כשמנחשים, היא נעלמת מחר.','אנגלית היא השפה של סרטים, משחקים, מדע ואינטרנט. כל מילה שלומדים באמת פותחת עוד דלת.','מי שמבין ולא מנחש זוכר פי כמה. בחינה אמיתית לא נותנת הזדמנות לנחש.','שחקן טוב מתאמן על הטכניקה ולא על המזל. ככה גם לומדים שפה.','כל תשובה שחשבתם עליה היא אימון אמיתי לשרירי הזיכרון.','אנגלית פותחת לכם עבודות, טיולים וחברים מכל העולם. שווה לעצור לשנייה.','טעות אחרי מחשבה מלמדת אתכם משהו. טעות מניחוש לא מלמדת כלום.','ידע לא אפשר לקנות ולא אפשר להגריל. אפשר רק לבנות אותו, צעד אחרי צעד.'],
 red:['זה כבר פעם שנייה! כרטיס אדום, יוצאים מהמגרש.','אזהרה אחת כבר קיבלת. עכשיו אין ברירה: כרטיס אדום!','שריקה ארוכה: חוזרים לחדר ההלבשה ללמוד.','ניחוש אחרי אזהרה? כרטיס אדום, בלי ויכוחים.','שחקן שלא מכבד את המשחק יושב בחוץ. אבל תמיד אפשר לחזור.','כרטיס אדום! אבל אין עונש לנצח: סבב לימוד אחד ואתה בחזרה.'],
 redWhy:['בסבב החזרה תראה שכשחושבים, התשובות מגיעות לבד. זה הסוד של כל שחקן טוב.','הלימוד הוא האימון שלך: בלעדיו גם הקבוצה הכי חזקה לא מנצחת.','מילים שלמדת היום יעזרו לך בכיתה, בציונים ובכל מקום שבו מדברים אנגלית.','כל סבב שעושים בכוונה שווה יותר מעשרה סבבים של ניחושים.','אנגלית שלומדים נשארת איתך לכל החיים. ניחושים נעלמים בעוד דקה.','שחקני העל מתאמנים גם כשקשה. תחשוב על כל תשובה, ותחזור חזק יותר.']
};
function refLine(p,key){
  const st=refState(p);st.u=st.u||{};const pool=REF_LINES[key];
  let used=Array.isArray(st.u[key])?st.u[key]:[];
  let left=pool.map((_,i)=>i).filter(i=>!used.includes(i));
  if(!left.length){used=[];left=pool.map((_,i)=>i)}
  const i=left[Math.floor(Math.random()*left.length)];st.u[key]=used.concat(i);return pool[i];
}
function refereeSVG(card){
  const c=card==='red'?'#e5322b':'#ffd21f';
  return `<svg class="refsvg" viewBox="0 0 170 210" role="img" aria-label="שופט כדורגל מראה כרטיס ${card==='red'?'אדום':'צהוב'}">
  <ellipse cx="85" cy="203" rx="46" ry="6" fill="rgba(0,0,0,.18)"/>
  <rect x="62" y="150" width="17" height="46" rx="6" fill="#1b1b1b"/><rect x="91" y="150" width="17" height="46" rx="6" fill="#1b1b1b"/>
  <rect x="60" y="176" width="21" height="14" rx="4" fill="#f4f4f4"/><rect x="89" y="176" width="21" height="14" rx="4" fill="#f4f4f4"/>
  <rect x="56" y="192" width="27" height="9" rx="4" fill="#111"/><rect x="87" y="192" width="27" height="9" rx="4" fill="#111"/>
  <path d="M52 92 q33 -14 66 0 l6 62 h-78z" fill="#161616"/>
  <path d="M52 92 q33 -14 66 0 l2 12 q-35 -12 -70 0z" fill="#2b2b2b"/>
  <rect x="76" y="86" width="18" height="9" rx="3" fill="#f2c9a0"/><path d="M75 88 l10 12 l10 -12z" fill="#f4f4f4"/>
  <circle cx="85" cy="70" r="24" fill="#f2c9a0"/>
  <path d="M61 66 q2 -26 24 -26 q22 0 24 26 q-6 -12 -24 -12 q-18 0 -24 12z" fill="#2a1d14"/>
  <path d="M71 62 l9 3 M99 62 l-9 3" stroke="#2a1d14" stroke-width="3.2" stroke-linecap="round"/>
  <circle cx="77" cy="69" r="2.6" fill="#222"/><circle cx="93" cy="69" r="2.6" fill="#222"/>
  <path d="M78 84 q7 -4 14 0" stroke="#7a3b2a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <rect x="82" y="81" width="12" height="5" rx="2.4" fill="#c9ced6" stroke="#8b919b"/><path d="M94 83 q14 6 12 20" stroke="#8b919b" stroke-width="1.4" fill="none"/>
  <path d="M118 100 q12 -24 8 -60" stroke="#161616" stroke-width="15" fill="none" stroke-linecap="round"/>
  <circle cx="126" cy="38" r="9" fill="#f2c9a0"/>
  <g class="refcard"><rect x="113" y="3" width="26" height="36" rx="3" fill="${c}" stroke="rgba(0,0,0,.35)" stroke-width="1.5" transform="rotate(8 126 21)"/></g>
  <path d="M54 100 q-14 22 -8 50" stroke="#161616" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="46" cy="152" r="8" fill="#f2c9a0"/>
  </svg>`}
(window.MODALS=window.MODALS||{}).referee=m=>{
  const red=m.card==='red';
  return `<div class="modal-bg"><div class="modal refmodal ${red?'red':'yellow'}" role="alertdialog" aria-live="assertive">
    <div class="refstage">${refereeSVG(m.card)}<div class="refbubble"><b>${red?'כרטיס אדום!':'כרטיס צהוב!'}</b><p>${esc(m.say)}</p>
      <p class="refwhy"><b>למה ללמוד?</b> ${esc(m.why)}</p>
      ${red?'<p>כדי לחזור לשחק: סבב לימוד אחד של '+REF.RET_LEN+' שאלות, עם '+REF.RET_OK+' נכונות לפחות.</p>':`<p class="refmin">-${REF.FINE} נקודות</p>`}</div></div>
    ${red?`<div class="actions"><button class="btn primary" data-act="refReturn">לסבב החזרה למשחק</button></div>`
          :`<div class="actions"><button class="btn primary" data-act="closeModal">הבנתי, אחשוב לפני שאענה</button></div>`}
  </div></div>`};
function refShow(card){const p=cur();UI.modal={type:'referee',card,say:refLine(p,card),why:refLine(p,card+'Why')};save(p);renderModal();try{sfx(card==='red'?'whistle3':'whistle')}catch(e){}}
function refGuess(q,ms){return ms<REF.minMs(q)}
// ---- watch the answers ----
(function(){
  const nq=window.nextQuestion;
  window.nextQuestion=function(){const r=nq.apply(this,arguments);if(LS.lesson)LS.lesson.shownAt=performance.now();return r};
  const an=window.answer;
  window.answer=function(correct,chosen){
    const L=LS.lesson,p=cur();let guess=false;
    if(L&&p&&!L.answered&&L.q&&!L.red&&!L.list&&L.shownAt&&!correct){
      const st=refState(p);if(!st.red&&refGuess(L.q,performance.now()-L.shownAt))guess=true}
    const r=an.apply(this,arguments);
    if(guess){
      const st=refState(p);st.s++;
      if(st.s>=REF.NEED){
        st.s=0;
        if(st.y>=1){st.red=true;st.y=0;save(p);setTimeout(()=>refShow('red'),700)}
        else{st.y=1;p.coins=Math.max(0,p.coins-REF.FINE);save(p);render();setTimeout(()=>refShow('yellow'),700)}
      }else save(p);
    }
    return r;
  };
  const fl=window.finishLesson;
  window.finishLesson=function(){
    const L=LS.lesson,p=cur();
    if(L&&L.red&&p){const ok=L.results.filter(Boolean).length,st=refState(p);
      if(ok>=REF.RET_OK){st.red=false;st.s=0;st.y=0;save(p);L.redBack=true}else L.redFail=ok}
    return fl.apply(this,arguments);
  };
  const rs=window.renderSummary;
  window.renderSummary=function(){
    const h=rs.apply(this,arguments),L=LS.lesson;if(!L||!L.red)return h;
    const msg=L.redBack?`<div class="refnote ok"><b>✅ חזרתם למשחק!</b> השופט מסמן לכם לחזור למגרש.</div>`
      :`<div class="refnote bad"><b>🟥 עדיין בחוץ.</b> היו ${L.redFail||0} תשובות נכונות, צריך ${REF.RET_OK} מתוך ${REF.RET_LEN}. אפשר לנסות שוב מהמסך הראשי של הלימוד.</div>`;
    return msg+h};
  // red card: no matches, no duels, until the round is passed
  function gate(name){const f=window[name];if(typeof f!=='function')return;
    window[name]=function(){const p=cur();if(p&&refState(p).red){refShow('red');return}return f.apply(this,arguments)}}
  ['startMatch','stadMatchStart','duelSetup'].forEach(gate);
  const rl=window.renderLearnHome;
  if(typeof rl==='function')window.renderLearnHome=function(){
    const h=rl.apply(this,arguments),p=cur();if(!p)return h;
    const st=refState(p);
    const box=st.red?`<div class="box refbox red"><h3>🟥 כרטיס אדום</h3><p>הוצאתם מהמגרש כי ניחשתם. כדי לחזור לשחק: סבב לימוד של ${REF.RET_LEN} שאלות עם ${REF.RET_OK} תשובות נכונות לפחות.</p><button class="btn primary" data-act="refReturn">התחלת סבב חזרה</button></div>`
      :st.y?`<div class="box refbox yellow"><h3>🟨 כרטיס צהוב</h3><p>קיבלתם אזהרה היום. חושבים לפני שעונים, כי הכרטיס הבא הוא אדום.</p></div>`:'';
    if(!box)return h;const mark='<div class="box"><h3>יעד יומי</h3>';
    return h.includes(mark)?h.replace(mark,box+mark):h.replace('<aside class="side">','<aside class="side">'+box)};
})();
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="refReturn"]');if(!el)return;
  const p=cur();if(!p)return;UI.modal=null;renderModal();UI.tab='learn';LS.duel=null;LS.flash=null;LS.topic=null;
  startLesson('words');const L=LS.lesson;if(L&&!L.done){L.red=true;L.len=REF.RET_LEN;render()}
});
