// Printable worksheets built from the question banks: vocabulary, grammar, reading. Every sheet ends with an answer key on its own page.
// Called from build-pages.js. Output: learn/ws-*.html (+ learn/worksheets.html index). PDFs: node tools/make-pdfs.js
module.exports=function({page,esc,BANDS,VOCAB,READING,GRAMMAR,SETS}){
  const rnd=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const shuf=(a,seed)=>{const r=rnd(seed),b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
  const L='abcd',out=[];
  const head=(title,band)=>`<article class="ws"><h1>${esc(title)}</h1><p class="lv">${esc(band)}</p>
<div class="who"><span>שם: ______________________</span><span>תאריך: ______________</span><span>ציון: ________</span></div>
<p class="noprint"><button class="sh" onclick="window.print()">🖨️ הדפסה</button> <a class="sh" href="pdf/FILE.pdf" download>⬇️ הורדת PDF</a></p>`;
  const seen={};
  BANDS.forEach((b,bi)=>{
    // ---- vocabulary ----
    const vs=[];const vk=new Set();VOCAB[bi].forEach(w=>{if(w&&w.en&&w.he&&!vk.has(w.en.toLowerCase())){vk.add(w.en.toLowerCase());vs.push(w)}});
    const vsh=shuf(vs,100+bi);
    for(let k=0;k<SETS.vocab;k++){
      const ws=vsh.slice(k*20,k*20+20);if(ws.length<20)break;
      const A=ws.slice(0,10),B=ws.slice(10),file=`ws-vocab-${b.s}-${k+1}.html`,t=`דף עבודה באוצר מילים ${k+1}: ${b.n}`;
      const body=head(t,b.n).replace('FILE',file.replace('.html',''))+`<h2>חלק א: כתבו את התרגום לעברית</h2><table class="wst">${A.map((w,i)=>`<tr><td>${i+1}.</td><td class="en">${esc(w.en)}</td><td class="line"></td></tr>`).join('')}</table>
<h2>חלק ב: כתבו את המילה באנגלית</h2><table class="wst">${B.map((w,i)=>`<tr><td>${i+11}.</td><td>${esc(w.he)}</td><td class="line en"></td></tr>`).join('')}</table>
<div class="key"><h2>תשובות</h2><table class="wst">${ws.map((w,i)=>`<tr><td>${i+1}.</td><td class="en">${esc(w.en)}</td><td>${esc(w.he)}</td></tr>`).join('')}</table></div></article>`;
      page(file,t,`דף עבודה להדפסה באוצר מילים עם 20 מילים ותשובות, לתלמידי ${b.n}.`,body,t);out.push({file,t,kind:'vocab',b:bi});
    }
    // ---- grammar ----
    const gs=GRAMMAR[bi].filter(g=>g&&g.s&&g.o&&g.o.length>=2&&g.s.includes('___')&&g.h),gsh=shuf(gs,200+bi);
    for(let k=0;k<SETS.grammar;k++){
      const it=gsh.slice(k*20,k*20+20);if(it.length<20)break;
      const file=`ws-grammar-${b.s}-${k+1}.html`,t=`דף עבודה בדקדוק ${k+1}: ${b.n}`;
      const body=head(t,b.n).replace('FILE',file.replace('.html',''))+`<h2>הקיפו את התשובה הנכונה</h2><ol class="wsq">${it.map(g=>`<li><span class="en">${esc(g.s)}</span><br><span class="opts en">${g.o.map((o,i)=>`<span>${L[i]}) ${esc(o)}</span>`).join('')}</span></li>`).join('')}</ol>
<div class="key"><h2>תשובות והסברים</h2><ol class="wsq">${it.map(g=>`<li><b class="en">${L[g.a]}) ${esc(g.o[g.a])}</b> <span class="muted">${esc(g.h)}</span></li>`).join('')}</ol></div></article>`;
      page(file,t,`דף עבודה להדפסה בדקדוק עם 20 שאלות, תשובות והסברים, לתלמידי ${b.n}.`,body,t);out.push({file,t,kind:'grammar',b:bi});
    }
    // ---- reading ----
    const rs=READING[bi].filter(r=>r&&r.p&&r.q&&r.q.length),rsh=shuf(rs,300+bi);
    for(let k=0;k<SETS.reading;k++){
      const it=rsh.slice(k*2,k*2+2);if(it.length<2)break;
      const file=`ws-reading-${b.s}-${k+1}.html`,t=`דף עבודה בהבנת הנקרא ${k+1}: ${b.n}`;
      const body=head(t,b.n).replace('FILE',file.replace('.html',''))+it.map((r,i)=>`<h2 class="en">${i+1}. ${esc(r.t||'')}</h2><div class="passage">${esc(r.p)}</div><ol class="wsq">${r.q.map(q=>`<li><span class="en">${esc(q.q)}</span><br><span class="opts en">${q.o.map((o,j)=>`<span>${L[j]}) ${esc(o)}</span>`).join('')}</span></li>`).join('')}</ol>`).join('')+
        `<div class="key"><h2>תשובות</h2>${it.map((r,i)=>`<p><b>${i+1}.</b> ${r.q.map((q,j)=>`${j+1}) <span class="en">${L[q.a]}</span>`).join(' &nbsp; ')}</p>`).join('')}</div></article>`;
      page(file,t,`דף עבודה להדפסה בהבנת הנקרא עם שני קטעים, שאלות ותשובות, לתלמידי ${b.n}.`,body,t);out.push({file,t,kind:'reading',b:bi});
    }
  });
  // index
  const names={vocab:'אוצר מילים',grammar:'דקדוק',reading:'הבנת הנקרא'};
  const idx=`<article><h1>דפי עבודה להדפסה באנגלית</h1><p class="lead">דפי עבודה מוכנים להדפסה או להורדה כ-PDF, עם תשובות בעמוד האחרון. מתאימים לשיעורי בית, לתגבור ולמורים. כל דף נוצר מהמאגר של ״ליגת האנגלית״ והתוכן מתעדכן.</p>
${[3,0,1,2,4].map(bi=>BANDS[bi]).map((b)=>{const bi=BANDS.indexOf(b);return `<h2>${b.n}</h2><div class="grid">${out.filter(o=>o.b===bi).map(o=>`<a href="${o.file}"><b>${esc(names[o.kind])} ${o.file.split('-').pop().replace('.html','')}</b><small>${o.kind==='reading'?'2 קטעים עם שאלות':'20 '+(o.kind==='vocab'?'מילים':'שאלות')}</small></a>`).join('')}</div>`}).join('')}</article>`;
  page('worksheets.html','דפי עבודה להדפסה באנגלית','דפי עבודה חינמיים להדפסה באנגלית באוצר מילים, דקדוק והבנת הנקרא, עם תשובות, לכיתות א׳ עד י״ב.',idx,'דפי עבודה');
  return out;
};
