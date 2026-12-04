"use strict";
/* Content the admin uploads from Excel (stored in Firestore content/custom).
   Loaded after every built-in content file. apply(data) appends the custom items to
   VOCAB / GRAMMAR / READING / SENTENCES / OPPOSITES / CATEGORIES and returns a report of
   what was added and what was skipped (and why). apply() can be called again: it first
   removes whatever the previous call added, so a new upload fully replaces the old one.

   Stored shape (levels b = 0,1,2 for grades 4-5, 6-7, 8-9; difficulty d = 1,2,3):
     vocab:      {b,e,h,d}                 english, hebrew
     grammar:    {b,d,s,o:[right,w1,w2],h}  sentence with ___, explanation
     reading:    {b,t,p,q,o:[right,w1,w2],d} title, passage (first row of a title), question
     sentences:  {b,e,h,d}
     opposites:  {b,a,o,d}
     categories: {b,h,w:[words]}
   Optional r = the Excel row, used only in reports. */
const CustomContent=(()=>{
  let base=null;
  const LEVEL_HE=['ד׳–ה׳','ו׳–ז׳','ח׳–ט׳'];
  function snap(){
    base={v:VOCAB.map(a=>a.length),g:GRAMMAR.map(a=>a.length),r:READING.map(a=>a.length),s:SENTENCES.map(a=>a.length),
      o:OPPOSITES.map(a=>a.length),c:CATEGORIES.map(a=>a.length),cw:CATEGORIES.map(a=>a.map(c=>c.w.length))};
  }
  function reset(){
    if(!base)return;
    [0,1,2].forEach(b=>{
      VOCAB[b].length=base.v[b];GRAMMAR[b].length=base.g[b];READING[b].length=base.r[b];
      SENTENCES[b].length=base.s[b];OPPOSITES[b].length=base.o[b];CATEGORIES[b].length=base.c[b];
      CATEGORIES[b].forEach((c,i)=>{c.w.length=base.cw[b][i]});
    });
  }
  const lvl=b=>[0,1,2].includes(b);
  const dd=d=>[1,2,3].includes(d)?d:2;
  function apply(data){
    if(!base)snap();
    reset();
    data=data||{};
    const rep={added:{vocab:0,grammar:0,reading:0,sentences:0,opposites:0,categories:0},skipped:[]};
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
    return rep;
  }
  return {apply,reset,LEVEL_HE};
})();
