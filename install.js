/* Install as an app.
   - Registers the service worker (installable site, opens without a connection).
   - On Android phones: offers the Android app (APK) and, when Chrome allows it, installing the site from the browser.
   - On computers: shows "install as an app" when the browser offers it.
   Nothing is shown inside the Android app itself. */
(function(){
  const APK='app/english-league.apk';
  // Inside the Android app: on every launch, compare the app's version with app/version.json and offer the update.
  async function appUpdateCheck(){
    const A=window.AndroidApp;if(!A)return;
    let have=0;try{have=typeof A.appVersion==='function'?+A.appVersion():typeof A.notify==='function'?3:2}catch(e){have=0}
    let v;try{v=await (await fetch('app/version.json?t='+Date.now(),{cache:'no-store'})).json()}catch(e){return}
    if(!v||!(v.code>have))return;
    const show=()=>{if(document.querySelector('.updbox'))return;
      const d=document.createElement('div');d.className='updbox';d.setAttribute('role','dialog');
      d.innerHTML=`<div class="updcard"><div class="updico">🆕</div><h2>יש גרסה חדשה לאפליקציה!</h2>
        <p>גרסה <b dir="ltr">${String(v.name).replace(/[^0-9.]/g,'')}</b> מוכנה להורדה.${Array.isArray(v.notes)&&v.notes.length?'</p><ul>'+v.notes.slice(0,5).map(n=>'<li>'+String(n).replace(/[<>&]/g,'')+'</li>').join('')+'</ul><p>':''} ההתקדמות שלכם נשמרת.</p>
        <a class="btn primary" href="${new URL(APK,location.href).href}">עדכון עכשיו</a><button class="btn ghost" data-upd="later">אחר כך</button>
        <p class="muted" style="font-size:13px;margin:10px 0 0">אחרי ההורדה פותחים את הקובץ ומאשרים "עדכון".</p></div>`;
      document.body.appendChild(d);
      d.querySelector('[data-upd]').onclick=()=>d.remove();
      d.querySelector('a').addEventListener('click',()=>setTimeout(()=>d.remove(),400));
    };
    if(document.readyState==='complete')setTimeout(show,1200);else addEventListener('load',()=>setTimeout(show,1200));
  }
  const inApp=!!window.IN_APP, android=/Android/i.test(navigator.userAgent);
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
  if(inApp)appUpdateCheck();
  if(inApp||standalone)return;
  let prompt=null;
  const foot=document.querySelector('.site-foot');
  const slot=document.createElement('span');slot.className='installslot';if(foot)foot.appendChild(slot);
  function draw(){
    const parts=[];
    parts.push(`<a href="${APK}" download>📱 הורדת האפליקציה לאנדרואיד</a>`);
    if(prompt)parts.push(`<button class="linkbtn" data-inst="1">⬇️ התקנה כאפליקציה</button>`);
    slot.innerHTML=parts.join(' · ');
    bar();
  }
  // A one-time bar on Android phones
  function bar(){
    if(!android||localStorage.getItem('el-appbar')==='0'||document.querySelector('.appbar'))return;
    const b=document.createElement('div');b.className='appbar';
    b.innerHTML=`<img src="icons/icon-192.png" alt=""><div><b>ליגת האנגלית לאנדרואיד</b><span>פותחים ישר מהמסך הראשי, בלי פרסומות</span></div>
      <a class="btn small primary" href="${APK}" download>הורדה</a><button class="appx" aria-label="סגירה">✕</button>`;
    document.body.appendChild(b);
    b.querySelector('.appx').onclick=()=>{localStorage.setItem('el-appbar','0');b.remove()};
    b.querySelector('a').addEventListener('click',()=>{localStorage.setItem('el-appbar','0');setTimeout(()=>b.remove(),300);
      setTimeout(()=>typeof toast==='function'&&toast('אחרי ההורדה פותחים את הקובץ ומאשרים התקנה'),400)});
  }
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;draw()});
  addEventListener('appinstalled',()=>{prompt=null;draw();typeof toast==='function'&&toast('האפליקציה הותקנה!')});
  document.addEventListener('click',async e=>{if(!e.target.closest('[data-inst]')||!prompt)return;prompt.prompt();try{await prompt.userChoice}catch(x){}prompt=null;draw()});
  draw();
})();
