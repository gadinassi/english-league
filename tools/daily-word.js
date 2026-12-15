// "Word of the day": a static, crawlable page for today (+ a short archive). The word is chosen from the vocabulary bank by the calendar date,
// so a daily rebuild (GitHub Actions, .github/workflows/daily-word.yml) shows a new word every day without any manual work.
module.exports=function({page,esc,BANDS,VOCAB,SENTENCES,fs,path,OUT,today}){
  const day=d=>Math.floor(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())/864e5);
  // one fixed list for the whole site: the beginner + intermediate banks, words that are single tokens (easy to show and say)
  const pool=[];const seen=new Set();
  [0,1].forEach(bi=>VOCAB[bi].forEach(w=>{if(w&&w.en&&w.he&&/^[a-z]+$/i.test(w.en)&&w.en.length>=4&&!seen.has(w.en.toLowerCase())){seen.add(w.en.toLowerCase());pool.push({...w,bi})}}));
  pool.sort((a,b)=>a.en.localeCompare(b.en));
  // fixed pseudo-random order, so neighbouring days are unrelated words
  const order=pool.map((_,i)=>i).sort((a,b)=>((a*2654435761)>>>0)%100003-((b*2654435761)>>>0)%100003);
  const pick=d=>pool[order[day(d)%pool.length]];
  const sentenceFor=w=>{const re=new RegExp('\\b'+w.en+'s?\\b','i');for(let bi=0;bi<3;bi++){const s=(SENTENCES[bi]||[]).find(x=>x&&x.en&&re.test(x.en));if(s)return s}return null};
  const iso=d=>d.toISOString().slice(0,10),fmt=d=>d.toLocaleDateString('he-IL',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  const card=(w,d,big)=>{const s=sentenceFor(w);
    return `<h2 class="en" ${big?'':''}>${esc(w.en)}</h2><p class="lead"><b>${esc(w.he)}</b> <span class="muted">· ${BANDS[w.bi].n}</span></p>
${s?`<div class="passage"><b>Example:</b> ${esc(s.en)}</div><p class="muted">${esc(s.he||'')}</p>`:''}
<p class="noprint"><button class="sh" id="say" type="button" data-w="${esc(w.en)}">🔊 הקשבה להגייה</button></p>`};
  const t=today,w0=pick(t),days=[];for(let i=1;i<=14;i++){const d=new Date(t.getTime()-i*864e5);days.push([d,pick(d)])}
  const body=`<article><h1>המילה היומית באנגלית</h1><p class="lv">${fmt(t)}</p>${card(w0,t,true)}
<h2>איך זוכרים?</h2><ol><li>אמרו את המילה בקול שלוש פעמים.</li><li>כתבו משפט משלכם עם המילה.</li><li>חזרו אליה מחר ובעוד שלושה ימים.</li></ol>
<h2>המילים של 14 הימים האחרונים</h2><table><tr><th>תאריך</th><th>English</th><th>עברית</th></tr>${days.map(([d,w])=>`<tr><td>${fmt(d)}</td><td class="en">${esc(w.en)}</td><td>${esc(w.he)}</td></tr>`).join('')}</table>
<p>רוצים עוד מילים? ב<a href="vocabulary-${BANDS[w0.bi].s}.html">רשימת המילים המלאה</a> יש מאות מילים עם תרגום, ובמשחק אפשר לתרגל אותן.</p></article>
<script>document.getElementById('say').onclick=function(){try{var u=new SpeechSynthesisUtterance(this.dataset.w);u.lang='en-US';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}</script>`;
  page('word-of-the-day.html','המילה היומית באנגלית',`המילה היומית באנגלית: ${w0.en} (${w0.he}) עם משפט לדוגמה והגייה, ורשימת המילים של 14 הימים האחרונים.`,body,'המילה היומית');
  return {word:w0,date:iso(t)};
};
