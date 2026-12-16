"use strict";
/* Content the admin uploads from Excel (stored in Firestore content/custom).
   Loaded after every built-in content file. apply(data) appends the custom items to
   VOCAB / GRAMMAR / READING / SENTENCES / OPPOSITES / CATEGORIES and returns a report of
   what was added and what was skipped (and why). apply() can be called again: it first
   removes whatever the previous call added, so a new upload fully replaces the old one.

   Stored shape (levels b = 0,1,2,3,4 for grades 4-5, 6-7, 8-9, 1-3, 10-12; difficulty d = 1,2,3):
     vocab:      {b,e,h,d}                 english, hebrew
     grammar:    {b,d,s,o:[right,w1,w2],h}  sentence with ___, explanation
     reading:    {b,t,p,q,o:[right,w1,w2],d} title, passage (first row of a title), question
     sentences:  {b,e,h,d}
     opposites:  {b,a,o,d}
     categories: {b,h,w:[words]}
     lessons:    {id,b,ic,en,he,t,p,tb,x}  one slide per row; id/level/icon/names only needed on a topic's first row
                 p = paragraphs (new line or |, *bold*), tb = table "a = b; c = d", x = examples split by |
     lessonq:    {id,q,o:[right,w1,w2,w3?],h} practice question for topic id (built-in or uploaded)
   Optional r = the Excel row, used only in reports. */
const CustomContent=(()=>{
  let base=null;
  const LEVEL_HE=['ד׳–ה׳','ו׳–ז׳','ח׳–ט׳','א׳–ג׳','י׳–י״ב'];
  function snap(){
    base={v:VOCAB.map(a=>a.length),g:GRAMMAR.map(a=>a.length),r:READING.map(a=>a.length),s:SENTENCES.map(a=>a.length),
      o:OPPOSITES.map(a=>a.length),c:CATEGORIES.map(a=>a.length),cw:CATEGORIES.map(a=>a.map(c=>c.w.length)),
      tp:hasTopics()?{n:TOPICS.length,s:TOPICS.map(t=>t.slides.length),q:TOPICS.map(t=>t.q.length)}:null};
  }
  function reset(){
    if(!base)return;
    [0,1,2].forEach(b=>{
      VOCAB[b].length=base.v[b];GRAMMAR[b].length=base.g[b];READING[b].length=base.r[b];
      SENTENCES[b].length=base.s[b];OPPOSITES[b].length=base.o[b];CATEGORIES[b].length=base.c[b];
      CATEGORIES[b].forEach((c,i)=>{c.w.length=base.cw[b][i]});
    });
    if(base.tp){TOPICS.length=base.tp.n;TOPICS.forEach((t,i)=>{t.slides.length=base.tp.s[i];t.q.length=base.tp.q[i]})}
  }
  const hasTopics=()=>typeof TOPICS!=='undefined';
  const escH=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const splitP=s=>String(s||'').split(/\r?\n|\|/).map(x=>x.trim()).filter(Boolean);
  // One uploaded row -> one slide in the shape lessons.js draws
  function slideOf(it){
    return {t:String(it.t||'').trim()||'הסבר',
      p:splitP(it.p).map(x=>escH(x).replace(/\*([^*]+)\*/g,'<b>$1</b>')),
      r:String(it.tb||'').split(';').map(row=>row.split('=').map(c=>c.trim()).filter(Boolean)).filter(r=>r.length),
      x:splitP(it.x)};
  }
  const lvl=b=>[0,1,2].includes(b);
  const dd=d=>[1,2,3].includes(d)?d:2;
  function apply(data){
    if(!base)snap();
    reset();
    data=data||{};
    const rep={added:{vocab:0,grammar:0,reading:0,sentences:0,opposites:0,categories:0,lessons:0,lessonq:0},skipped:[]};
    const skip=(sheet,it,why)=>rep.skipped.push({sheet,row:it&&it.r,why});

    (data.vocab||[]).forEach(it=>{
      if(!lvl(it.b)||!it.e||!it.h)return skip('vocab',it,'שורה חסרה');
      const L=VOCAB[it.b];const e=String(it.e).trim(),k=e.toLowerCase();
      const same=L.find(w=>w.en.toLowerCase()===k);if(same)return skip('vocab',it,`המילה "${e}" כבר קיימת ברמה ${LEVEL_HE[it.b]}`);
      const he=L.find(w=>w.he===it.h);if(he)return skip('vocab',it,`התרגום "${it.h}" כבר משמש את המילה "${he.en}", ושתי תשובות נכונות יבלבלו`);
      L.push({en:e,he:String(it.h).trim(),d:dd(it.d)});rep.added.vocab++;
    });

    (data.grammar||[]).forEach(it=>{
      if(!lvl(it.b)||!it.s||!Array.isArray(it.o)||it.o.length<2)return skip('grammar',it,'שורה חסרה');
      if(GRAMMAR[it.b].some(g=>g.s===it.s))return skip('grammar',it,'המשפט כבר קיים');
      GRAMMAR[it.b].push({s:it.s,o:it.o.slice(),a:0,d:dd(it.d),h:it.h||''});rep.added.grammar++;
    });

    const passages={};
    (data.reading||[]).forEach(it=>{
      if(!lvl(it.b)||!it.t||!it.q||!Array.isArray(it.o)||it.o.length<2)return skip('reading',it,'שורה חסרה');
      const key=it.b+'|'+it.t;
      if(!passages[key]){
        if(READING[it.b].some(r=>r.t===it.t))return skip('reading',it,`כבר יש קטע בשם "${it.t}"`);
        passages[key]={b:it.b,r:{t:it.t,p:it.p||'',q:[]}};
      }
      const P=passages[key].r;if(!P.p&&it.p)P.p=it.p;
      if(P.q.some(q=>q.q===it.q))return skip('reading',it,'השאלה כבר קיימת בקטע הזה');
      P.q.push({q:it.q,o:it.o.slice(),a:0,d:dd(it.d)});
    });
    Object.values(passages).forEach(({b,r})=>{
      if(!r.p)return skip('reading',{},`לקטע "${r.t}" אין טקסט`);
      if(!r.q.length)return;
      READING[b].push(r);rep.added.reading+=r.q.length;
    });

    (data.sentences||[]).forEach(it=>{
      if(!lvl(it.b)||!it.e||!it.h)return skip('sentences',it,'שורה חסרה');
      if(SENTENCES[it.b].some(s=>s.en===it.e))return skip('sentences',it,'המשפט כבר קיים');
      SENTENCES[it.b].push({en:it.e,he:it.h,d:dd(it.d)});rep.added.sentences++;
    });

    (data.opposites||[]).forEach(it=>{
      if(!lvl(it.b)||!it.a||!it.o)return skip('opposites',it,'שורה חסרה');
      const used=new Set(OPPOSITES[it.b].flatMap(x=>[x.a.toLowerCase(),x.o.toLowerCase()]));
      const A=it.a.toLowerCase(),O=it.o.toLowerCase();
      if(used.has(A)||used.has(O))return skip('opposites',it,`"${used.has(A)?it.a:it.o}" כבר מופיעה בזוג הפכים אחר`);
      OPPOSITES[it.b].push({a:it.a,o:it.o,d:dd(it.d)});rep.added.opposites++;
    });

    (data.categories||[]).forEach(it=>{
      if(!lvl(it.b)||!it.h||!Array.isArray(it.w))return skip('categories',it,'שורה חסרה');
      const cats=CATEGORIES[it.b];const same=cats.find(c=>c.he===it.h);
      const taken=new Map();cats.forEach(c=>{if(c!==same)c.w.forEach(w=>taken.set(w.toLowerCase(),c.he))});
      const own=new Set(same?same.w.map(w=>w.toLowerCase()):[]);
      const dropped=[],words=[];
      it.w.forEach(w=>{const k=w.toLowerCase();if(taken.has(k))dropped.push(`${w} (כבר ב"${taken.get(k)}")`);else if(!own.has(k)){words.push(w);own.add(k)}});
      if(dropped.length)skip('categories',it,'מילים שדולגו: '+dropped.join(', '));
      if(same){same.w.push(...words);if(words.length)rep.added.categories++}
      else if(words.length>=4){cats.push({he:it.h,w:words});rep.added.categories++}
      else skip('categories',it,`בקטגוריה "${it.h}" נשארו פחות מ-4 מילים`);
    });
    if(hasTopics())applyLessons(data,rep,skip);
    return rep;
  }
  // Lessons: a topic id that already exists gets the new slides and questions; a new id becomes a new topic.
  function applyLessons(data,rep,skip){
    const find=id=>TOPICS.find(t=>t.id===id);
    const fresh={},order=[];
    (data.lessons||[]).forEach(it=>{
      const id=String(it.id||'').trim().toLowerCase();if(!id)return skip('lessons',it,'חסר מזהה שיעור');
      const t=find(id);
      if(t){const sl=slideOf(it);if(t.slides.some(x=>x.t===sl.t))return skip('lessons',it,`בשיעור "${id}" כבר יש שקף בשם "${sl.t}"`);t.slides.push(sl);rep.added.lessons++;return}
      if(!fresh[id]){fresh[id]={id,b:null,icon:'📘',en:'',he:'',slides:[],q:[],custom:true,rows:[]};order.push(id)}
      const T=fresh[id];T.rows.push(it);
      if(T.b===null&&lvl(it.b))T.b=it.b;if(it.ic)T.icon=String(it.ic).trim().slice(0,4);if(!T.en&&it.en)T.en=String(it.en).trim();if(!T.he&&it.he)T.he=String(it.he).trim();
      const sl=slideOf(it);if(T.slides.some(x=>x.t===sl.t))return skip('lessons',it,`כותרת השקף "${sl.t}" חוזרת פעמיים`);T.slides.push(sl);
    });
    const pending={};
    (data.lessonq||[]).forEach(it=>{
      const id=String(it.id||'').trim().toLowerCase();
      if(!it.q||!Array.isArray(it.o)||it.o.length<2)return skip('lessonq',it,'שורה חסרה');
      const t=find(id)||fresh[id];if(!t)return skip('lessonq',it,`אין שיעור עם המזהה "${id}"`);
      if(t.q.some(q=>q[0]===it.q))return skip('lessonq',it,'השאלה כבר קיימת בשיעור');
      const row=[String(it.q).replace(/_{2,}/g,'___'),it.o.slice(),it.h||'הכלל מופיע בהסבר של השיעור.'];
      if(fresh[id]){(pending[id]=pending[id]||[]).push([row,it]);t.q.push(row)}else{t.q.push(row);rep.added.lessonq++}
    });
    order.forEach(id=>{
      const T=fresh[id],first=T.rows[0];
      const why=T.b===null?'חסרה רמה (1-3) בשורה הראשונה של השיעור':!T.en?'חסר שם הנושא באנגלית':T.q.length<3?`לשיעור "${id}" יש ${T.q.length} שאלות תרגול, וצריך לפחות 3`:'';
      if(why){skip('lessons',first,why);(pending[id]||[]).forEach(([,it])=>skip('lessonq',it,`השיעור "${id}" לא נוסף`));return}
      delete T.rows;TOPICS.push(T);rep.added.lessons+=T.slides.length;rep.added.lessonq+=T.q.length;
    });
  }
  return {apply,reset,LEVEL_HE};
})();
