const VERSION='gym-pro-v54-12-20261207';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./gym-pro-logo.webp','./favicon.png'];
self.addEventListener('install',event=>{self.skipWaiting();event.waitUntil(caches.open(VERSION).then(cache=>cache.addAll(CORE)))});
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('gym-pro-')&&key!==VERSION)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin)return;
 if(event.request.mode==='navigate'||url.pathname.endsWith('/index.html')){
  event.respondWith((async()=>{try{const response=await fetch(event.request,{cache:'no-store'});if(response.ok){const cache=await caches.open(VERSION);await cache.put('./index.html',response.clone())}return response}catch(e){return (await caches.match('./index.html'))||new Response('GYM PRO no disponible sin conexión',{status:503})}})());return;
 }
 if(/\.mp4$/i.test(url.pathname))return;
 event.respondWith((async()=>{const cache=await caches.open(VERSION);const hit=await cache.match(event.request);if(hit)return hit;try{const response=await fetch(event.request);if(response.ok)cache.put(event.request,response.clone()).catch(()=>{});return response}catch(e){return new Response('',{status:504})}})());
});
