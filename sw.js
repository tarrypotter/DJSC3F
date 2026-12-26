/* 항상 최신본을 먼저 받고, 인터넷이 없을 때만 저장본을 보여 준다 (배포가 바로 보이도록) */
/* 저장소는 tarrypotter.github.io 의 다른 앱과 함께 쓰므로 djsc3f- 것만 지운다 */
const C='djsc3f-v6';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('djsc3f-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||!r.url.startsWith('http'))return;
  const nav=r.mode==='navigate',key=nav?new URL('./',self.registration.scope).href:r;
  e.respondWith(fetch(r,nav?{cache:'no-cache'}:undefined).then(x=>{if(x.ok||x.type==='opaque'){const c=x.clone();e.waitUntil(caches.open(C).then(k=>k.put(key,c)));}return x;})
    .catch(()=>caches.open(C).then(k=>k.match(key)).then(x=>x||Response.error())));
});
/* 음료 알림을 누르면 열려 있는 화면으로 돌아감 */
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(c=>c.url.startsWith(self.registration.scope));return c?c.focus():self.clients.openWindow(self.registration.scope);}));});
