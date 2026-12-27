// Offline im Bus: erst das Netz (höchstens 3 Sekunden), sonst die gespeicherte Fassung
const C="weimarpass-5c097c74",F=["./","fonts/jost.woff2","fonts/serif.woff2","fonts/serif-italic.woff2",...["ge","de","ku","en","zeit","orte","vier"].map(x=>`bilder/${x}.jpg`),"bilder/karte-hell.webp","bilder/karte-dunkel.webp"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("weimarpass-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 const key=e.request.mode==="navigate"?"./":e.request;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key);
  const net=fetch(e.request).then(r=>{if(r.ok)c.put(key,r.clone());return r});
  if(!old)return net;net.catch(()=>{});
  if(e.request.mode!=="navigate")return old;
  return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(f=>setTimeout(()=>f(old),3000))])})());
});
