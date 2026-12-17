"use strict";
/* ============ PLACEMENT TEST ("מבחן אבחון") ============
   12 multiple-choice questions from the student's own grade band: 4 easy, 4 medium, 4 hard (2 words + 2 grammar in each tier).
   The result picks the starting difficulty (UI.diff 1-3), saved as p.pl = {d, s, of, t}; it is re-applied at every login.
   New accounts are offered the test once (right after sign-up, once the recovery-code window is closed); anyone without a result
   also sees a button on the learn home. Finishing gives PL_COIN points once. Skipping stores p.pl = {skip:1} (the button stays).
   Own full-screen overlay (#plBox), independent of render(). Loaded after owl.js. */
const PL_COIN=30,PL_TIER=4;
let PL=null; // {qs, i, ans, done}
const plShuf=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
function plBuild(p){
  const b=bandOf(p.grade),V=VOCAB[b].filter(w=>w&&w.en&&w.he),G=GRAMMAR[b].filter(g=>g&&g.s&&g.o&&g.o.length>=2&&g.s.includes('___'));
  const used=new Set(),qs=[];
  const vq=d=>{let c=plShuf(V.filter(w=>w.d===d&&!used.has(w.en)));if(!c.length)c=plShuf(V.filter(w=>!used.has(w.en)));const w=c[0];used.add(w.en);
    const wr=plShuf(V.filter(x=>x.he!==w.he)).slice(0,2).map(x=>x.he),opts=plShuf([w.he].concat(wr));
    return{d,kind:'v',prompt:w.en,hint:'מה פירוש המילה?',opts,a:opts.indexOf(w.he),en:true}};
  const gq=d=>{let c=plShuf(G.filter(g=>g.d===d&&!used.has(g.s)));if(!c.length)c=plShuf(G.filter(g=>!used.has(g.s)));if(!c.length)return vq(d);const g=c[0];used.add(g.s);
    const ord=plShuf(g.o.map((o,i)=>i)),opts=ord.map(i=>g.o[i]);
    return{d,kind:'g',prompt:g.s,hint:'השלימו את המשפט',opts,a:ord.indexOf(g.a),en:true}};
  [1,2,3].forEach(d=>{qs.push(vq(d),gq(d),vq(d),gq(d))});
  return qs;
}
function plClose(){const e=document.getElementById('plBox');if(e)e.remove();PL=null}
function plDraw(){
  let e=document.getElementById('plBox');if(!e){e=document.createElement('div');e.id='plBox';e.className='plbox';e.setAttribute('role','dialog');e.setAttribute('aria-label','מבחן אבחון');document.body.appendChild(e)}
  if(PL.intro){e.innerHTML=`<div class="plcard"><div style="text-align:center">${typeof yvOwlSvg==='function'?yvOwlSvg():'🦉'}</div><h2>מבחן אבחון קצר</h2>
    <p>12 שאלות, בערך 2 דקות, כדי לדעת מאיפה כדאי להתחיל. אין ציון שנשמר ואין עונש על טעויות. מי שמסיים מקבל <b class="num">+${PL_COIN}</b> נקודות.</p>
    <div class="actions" style="justify-content:center"><button class="btn primary" data-act="pl_go">מתחילים</button><button class="btn ghost" data-act="pl_skip">אולי בהמשך</button></div></div>`;return}
  if(PL.done){const r=PL.res,names={1:'קל',2:'בינוני',3:'קשה'};
    e.innerHTML=`<div class="plcard"><div style="font-size:46px;text-align:center">${r.s>=10?'🏆':r.s>=7?'⭐':'💪'}</div><h2>סיימתם!</h2><p class="bigscore num" style="text-align:center">${r.s}/${r.of}</p>
      <p>רמת ההתחלה שלכם: <b>${names[r.d]}</b>. אפשר תמיד לשנות אותה במסך הלימוד.</p>
      <p class="muted">קל ${r.t1}/${PL_TIER} · בינוני ${r.t2}/${PL_TIER} · קשה ${r.t3}/${PL_TIER}</p>
      ${r.up?`<p>🦉 הלכתם מצוין! כדאי לנסות גם שיעורים מהרמה הבאה, בלשונית "שיעורים".</p>`:''}
      <p><b class="num">+${PL_COIN}</b> נקודות</p><div class="actions" style="justify-content:center"><button class="btn primary" data-act="pl_end">ללמוד!</button></div></div>`;return}
  const q=PL.qs[PL.i],A=PL.ans!=null;
  e.innerHTML=`<div class="plcard"><div class="plprog">${PL.qs.map((_,i)=>`<span class="${i<PL.i?'ok':i===PL.i?'now':''}"></span>`).join('')}</div>
    <p class="muted" style="text-align:center;margin:6px 0">שאלה ${PL.i+1} מתוך ${PL.qs.length} · ${q.hint}</p>
    <div class="plq ${q.kind==='v'?'plw':''}" dir="ltr">${esc(q.prompt).replace('___','<span class="blank"></span>')}</div>
    <div class="opts">${q.opts.map((o,i)=>`<button class="opt ${A?(i===q.a?'right':i===PL.ans?'wrong':''):''}" data-act="pl_opt" data-i="${i}" ${A?'disabled':''}><span class="k">${i+1}</span><span ${q.kind==='g'?'dir="ltr"':''}>${esc(o)}</span></button>`).join('')}</div>
    ${A?`<div class="actions" style="justify-content:center;margin-top:10px"><button class="btn primary" data-act="pl_next">${PL.i+1<PL.qs.length?'הבא ←':'לתוצאה'}</button></div>`:''}
    <div style="text-align:center;margin-top:8px"><button class="btn small ghost" data-act="pl_skip">יציאה</button></div></div>`;
}
function plStart(intro){const p=cur();if(!p)return;PL={qs:plBuild(p),i:0,ans:null,done:false,intro:!!intro,right:[]};plDraw()}
function plFinish(){
  const p=cur(),t=[0,0,0,0];PL.qs.forEach((q,i)=>{if(PL.right[i])t[q.d]++});
  const s=t[1]+t[2]+t[3];let d=1;
  if(t[1]>=3&&t[2]>=3)d=2;
  if(t[1]>=3&&t[2]>=3&&t[3]>=3)d=3;
  if(t[1]<3&&t[2]<2)d=1; // missed the easy tier: stay on easy
  const first=!(p.pl&&p.pl.of);
  p.pl={d,s,of:PL.qs.length,t:Date.now()};
  if(first)addCoins(p,PL_COIN);
  save(p);UI.diff=d;
  PL.done=true;PL.res={d,s,of:PL.qs.length,t1:t[1],t2:t[2],t3:t[3],up:s>=11&&bandOf(p.grade)!==4};plDraw();
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="pl_"]');if(!el)return;const a=el.dataset.act;
  if(a==='pl_open'){plStart(true);return}
  if(!PL&&a!=='pl_open')return;
  if(a==='pl_go'){PL.intro=false;plDraw();return}
  if(a==='pl_skip'){const p=cur();if(p&&!(p.pl&&p.pl.of)){p.pl={skip:1};save(p)}plClose();return}
  if(a==='pl_opt'&&PL.ans==null){const q=PL.qs[PL.i];PL.ans=+el.dataset.i;PL.right[PL.i]=PL.ans===q.a;plDraw();return}
  if(a==='pl_next'){PL.ans=null;PL.i++;if(PL.i>=PL.qs.length)plFinish();else plDraw();return}
  if(a==='pl_end'){plClose();render();return}
});
// apply the saved starting difficulty at every login
const _plEnter=window.enterHub;
window.enterHub=function(){
  const r=_plEnter.apply(this,arguments);
  try{const p=cur();if(p&&p.pl&&p.pl.d){UI.diff=p.pl.d;render()}}catch(e){}
  return r};
// offer it once to a brand-new account (checked every 1.5 s, so it also fires after the recovery-code window is closed)
setInterval(()=>{
  try{
    const p=typeof cur==='function'?cur():null;
    if(p&&UI.view==='hub'&&!UI.modal&&!PL&&!p.pl&&!(p.earned>0)&&!LS.plOffered&&!LS.lesson&&!LS.topic&&(typeof M==='undefined'||!M)){
      LS.plOffered=true;plStart(true)}
  }catch(e){}
},1500);
// a button on the learn home for everyone without a result
const _plLH=window.renderLearnHome;
window.renderLearnHome=function(){
  let html=_plLH.apply(this,arguments);
  try{const p=cur();if(!p.pl||!p.pl.of){
    const box=`<button class="srsbanner nbbanner" data-act="pl_open"><span>🎯</span><b>מבחן אבחון</b><span class="muted">12 שאלות, ‎+${PL_COIN}‎ נקודות</span></button>`;
    const m='<div class="box srsbox">';if(html.includes(m))html=html.replace(m,box+m);else html=box+html}}catch(e){}
  return html};
