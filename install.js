/* Install as an app.
   - Registers the service worker (installable site, opens without a connection).
   - On Android phones: offers the Android app (APK) and, when Chrome allows it, installing the site from the browser.
   - On computers: shows "install as an app" when the browser offers it.
   Nothing is shown inside the Android app itself. */
(function(){
  const APK='app/english-league.apk';
  const inApp=!!window.IN_APP, android=/Android/i.test(navigator.userAgent);
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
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
