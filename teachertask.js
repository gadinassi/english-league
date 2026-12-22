"use strict";
/* teachertask.js v1: tasks the site owner sends from admin.html (userTasks/<uid>): a text (e.g. the message about a test),
   double points for practising, and it comes back every day until its end date.
   State: p.ttasks = [{id,title,text,t,until,done:'YYYY-MM-DD',prev:'YYYY-MM-DD',n}] (flat objects, no nested arrays). */
(function(){
  const BONUS=30;
  const TTEX={};   // exercises of book-page tasks, kept in memory only (not in the profile)
  const act=p=>(p&&Array.isArray(p.ttasks)?p.ttasks:[]).filter(t=>t&&t.id&&t.until>Date.now());
  async function sync(){
    const p=cur();if(!p||UI.view!=='hub'||!Backend.myTasks)return;
    const d=await Backend.myTasks();if(!d||!Array.isArray(d.tasks))return;
    const now=Date.now(),old=Array.isArray(p.ttasks)?p.ttasks:[],out=[];let added=0;
    d.tasks.forEach(w=>{if(!w||!w.id||!w.text||!(w.until>now))return;
      const k=old.find(x=>x.id===w.id);
      if(!k)added++;
      out.push({id:String(w.id).slice(0,24),title:String(w.title||'משימה').slice(0,60),text:String(w.text).slice(0,1500),t:w.t||now,until:w.until,
        done:k?k.done||'':'',prev:k?k.prev||'':'',n:k?k.n||0:0,x:Array.isArray(w.ex)?w.ex.length:0});
      if(Array.isArray(w.ex))TTEX[w.id]=w.ex});
    const same=JSON.stringify(out.map(x=>x.id+x.until))===JSON.stringify(old.map(x=>x.id+x.until));
    p.ttasks=out.slice(-5);
    if(added||!same){save(p);if(added)toast('📌 משימה חדשה מחכה לכם בעמוד הבית');render()}
  }
  window.ttHtml=function(p){
    const ts=act(p);if(!ts.length)return '';const today=dayStr();
    return ts.map(t=>{
      const done=t.done===today,left=Math.max(1,Math.ceil((t.until-Date.now())/864e5)),missed=!done&&t.done&&t.done!==yesterday();
      const sub=(t.x?`📚 ${t.x} תרגילים מהספר · `:'')+(done?`✅ בוצע היום · ${t.n} ימים בסך הכול · חוזרים מחר`:`חובה לתרגל היום · ניקוד כפול · עוד ${left} ${left===1?'יום':'ימים'}${missed?' · פספסתם יום, חוזרים!':''}`);
      return `<div class="ttcard ${done?'done':''}"><div class="tth"><span>📌</span><div><b>${esc(t.title)}</b><small>${esc(sub)}</small></div></div>
        <details><summary>קריאת ההודעה</summary><div class="tttext">${esc(t.text)}</div></details>
        <button class="btn ${done?'':'primary'}" data-act="tt_go" data-id="${esc(t.id)}">${done?'תרגול נוסף (ניקוד כפול)':'תרגול עכשיו · ניקוד כפול ×2'}</button></div>`}).join('')};
  const eh=window.enterHub;if(typeof eh==='function')window.enterHub=function(){const r=eh.apply(this,arguments);setTimeout(sync,3500);return r};
  // ---- exercises that came from a photo of a book page: build real questions from them ----
  const HEB=/[֐-׿]/;
  function mkQ(p,e,i,id){
    const key='tt:'+id+':'+i;
    try{
      if(e.k==='v')return makeVocabQ(p,pick(['en2he','he2en']),1,{en:e.en,he:e.he,d:1});
      if(e.k==='g'){const o=e.o.filter(Boolean),order=shuffle(o.map((x,j)=>j));
        return{type:'grammar',d:2,key,g:{s:e.s,o,a:0,h:e.h||'',d:2},options:order.map(j=>o[j]),answer:order.indexOf(0),optLang:'en'}}
      if(e.k==='r'){const o=e.o.filter(Boolean),order=shuffle(o.map((x,j)=>j));
        return{type:'reading',d:2,key,r:{t:e.t,p:e.p},q:{q:e.q,o,a:0,d:2},options:order.map(j=>o[j]),answer:order.indexOf(0),optLang:HEB.test(o[0])?'he':'en'}}
      if(e.k==='s'){const words=String(e.en).split(' ').filter(Boolean);if(words.length<3)return null;
        return{type:'build',d:2,key,s:{en:e.en,he:e.he,d:2},words,answer:words.join(' '),tiles:shuffle(words.slice()).map((w,j)=>({w,i:j,used:false})),slots:[]}}
      if(e.k==='o'){const bank=(typeof OPPOSITES!=='undefined'&&OPPOSITES[bandOf(p.grade)]||[]).flatMap(x=>[x.a,x.o]);
        const wrong=shuffle([...new Set(bank.filter(w=>w&&w.toLowerCase()!==e.a.toLowerCase()&&w.toLowerCase()!==e.o.toLowerCase()))]).slice(0,3);
        const opts=shuffle([e.o].concat(wrong));
        return{type:'opp',d:2,key,it:{a:e.a,o:e.o,d:2},word:e.a,right:e.o,options:opts,answer:opts.indexOf(e.o),optLang:'en'}}
    }catch(x){console.warn('tt question',x)}
    return null}
  async function exOf(id){
    if(TTEX[id])return TTEX[id];
    const d=Backend.myTasks?await Backend.myTasks():null,w=d&&(d.tasks||[]).find(x=>x.id===id);
    if(w&&Array.isArray(w.ex))TTEX[id]=w.ex;return TTEX[id]||[]}
  document.addEventListener('click',async e=>{
    const b=e.target.closest('[data-act="tt_go"]');if(!b)return;const p=cur();if(!p)return;
    const t=act(p).find(x=>x.id===b.dataset.id);if(!t)return;
    if(t.x){
      const ex=await exOf(t.id),list=shuffle(ex.map((x,i)=>mkQ(p,x,i,t.id)).filter(Boolean)).slice(0,14);
      if(list.length){
        LS.flash=null;LS.topic=null;LS.duel=null;
        LS.lesson={mode:'my',len:list.length,i:0,results:[],combo:0,best:0,earned:0,q:null,answered:false,lastKey:null,used:new Set(),boost:true,learnt:0,moved:0,list,tt:t.id};
        Backend.ping('learn');toast('ניקוד כפול ×2 לכל תשובה נכונה');nextQuestion();return}}
    const bs=p.boosts;p.boosts=0;try{startLesson('mixed')}finally{p.boosts=bs}
    if(LS.lesson){LS.lesson.boost=true;LS.lesson.tt=t.id;toast('ניקוד כפול ×2 לכל תשובה נכונה')}
  },true);
  const fl=window.finishLesson;
  if(typeof fl==='function')window.finishLesson=function(){
    const L=LS.lesson,id=L&&L.tt,r=fl.apply(this,arguments);
    if(id){const p=cur(),t=(p.ttasks||[]).find(x=>x.id===id),today=dayStr();
      if(t&&t.done!==today){t.n=(t.n||0)+1;t.prev=t.done||'';t.done=today;addCoins(p,BONUS);save(p);toast(`📌 משימה יומית הושלמה! +${BONUS} נקודות. מחכים לכם מחר`)}}
    return r};
  window.ttSync=sync;
})();
