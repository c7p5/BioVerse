const base='bioverse:'+self.registration.scope+'|', cacheName=base+'6';
const urls='index.html style.css icon.svg icon192.png icon512.png manifest.webmanifest catalog.js lessons.js engine.js app.js labs.js study.js export.js audio.js stories.js voices.js guide-voice.js qr.js share.js start.js'.split(' ').map(f=>new URL(f,self.registration.scope).href);
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(urls)).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(base)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
self.onfetch=e=>{
 const target=new URL(e.request.url);target.search='';
 const url=target.href===self.registration.scope?urls[0]:target.href;
 if(e.request.method==='GET'&&urls.includes(url))e.respondWith(caches.open(cacheName).then(async c=>(await c.match(url))||fetch(e.request)));
};