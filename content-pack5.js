"use strict";
/* ============ CONTENT PACK 5: more questions in every category, for the three level bands ============
   Data lives in content-pack5-b0/b1/b2.js (window.P5[band]). Merged here without touching what already exists:
   exact duplicates of existing words / sentences / passages are skipped. Loaded after content-pack4.js. */
(function(){
const PACKS=[window.P5||{},window.P6||{},window.P7||{}];  // pack 6 comes after pack 5, so existing question numbers never move
const ADD=window.P5_ADDED={vocab:0,grammar:0,reading:0,sentences:0,opposites:0,categories:0};
PACKS.forEach(P5=>[0,1,2].forEach(b=>{
  const x=P5[b];if(!x)return;
  if(x.vocab){const en=new Set(VOCAB[b].map(w=>w.en.toLowerCase())),he=new Set(VOCAB[b].map(w=>w.he));
    x.vocab.trim().split('\n').forEach(l=>{const[e,h,d]=l.split('|').map(s=>s.trim());if(!e||!h||!(+d>=1&&+d<=3))return;const k=e.toLowerCase();
      if(en.has(k)||he.has(h))return;VOCAB[b].push({en:e,he:h,d:+d});en.add(k);he.add(h);ADD.vocab++})}
  (x.grammar||[]).forEach(g=>{if(!g||!g.s||!Array.isArray(g.o)||g.o.length<2||!(g.a>=0&&g.a<g.o.length))return;
    if(GRAMMAR[b].some(y=>y.s===g.s))return;GRAMMAR[b].push(g);ADD.grammar++});
  (x.reading||[]).forEach(r=>{if(!r||!r.t||!r.p||!Array.isArray(r.q)||!r.q.length)return;
    if(READING[b].some(y=>y.t===r.t))return;READING[b].push(r);ADD.reading++});
  if(x.sentences){const have=new Set(SENTENCES[b].map(s=>s.en));
    x.sentences.trim().split('\n').forEach(l=>{const[en,he,d]=l.split('|').map(s=>s.trim());if(!en||!he||have.has(en))return;SENTENCES[b].push({en,he,d:+d||2});have.add(en);ADD.sentences++})}
  if(x.opposites){const used=new Set(OPPOSITES[b].flatMap(y=>[y.a.toLowerCase(),y.o.toLowerCase()]));
    x.opposites.trim().split('\n').forEach(l=>{const[a,o,d]=l.split('|').map(s=>s.trim());if(!a||!o)return;const A=a.toLowerCase(),O=o.toLowerCase();
      if(used.has(A)||used.has(O))return;OPPOSITES[b].push({a,o,d:+d||2});used.add(A);used.add(O);ADD.opposites++})}
  (x.categories||[]).forEach(c=>{const taken=new Set(CATEGORIES[b].flatMap(y=>y.w.map(w=>w.toLowerCase())));
    const words=(c.w||[]).filter(w=>!taken.has(w.toLowerCase()));if(words.length<5||CATEGORIES[b].some(y=>y.he===c.he))return;
    CATEGORIES[b].push({he:c.he,w:words});ADD.categories++});
}));
})();
