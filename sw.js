/* Service worker for "ליגת האנגלית": makes the site installable and lets it open without a connection.
   Network first, so every visit gets the newest version; the cached copy is used only when offline.
   Only this site's own files are cached: Firebase, fonts and ads always go to the network. */
const CACHE='el-v9';
// install: cache the page plus every local script / style it references, so the app also opens offline right after the first visit
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(async c=>{
  const base=['./','./index.html','./app.css','./icon.svg'];
  try{const html=await (await fetch('./index.html',{cache:'no-store'})).text();
    const urls=[...html.matchAll(/(?:src|href)="([^"#:]+\.(?:js|css|svg|png|webmanifest)[^"]*)"/g)].map(m=>'./'+m[1].replace(/^\.?\//,''));
    await Promise.all(base.concat(urls).map(u=>c.add(u).catch(()=>{})));
  }catch(err){await c.addAll(base).catch(()=>{})}}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(u.pathname.endsWith('.apk')||u.pathname.endsWith('version.json'))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})
    .catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
