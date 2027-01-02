const C='sunnah-with-zohaib-v115';
const CORE=['./', './index.html', './fonts.css?v=115', './style.css?v=115', './upgrade.css?v=115', './data.js?v=115', './translations.js?v=115', './extra-data.js?v=115', './prayer.js?v=115', './script.js?v=115', './add-tools.js?v=115', './upgrade.js?v=115', './noor.js?v=115', './add-general.js?v=115', './add-worship.js?v=115', './add-content-dec28.js?v=115', './add-ulama.js?v=115', './islam-expand.js?v=115', './add-hadith.js?v=115', './dedupe.js?v=115', './dedupe2.js?v=115', './languages.js?v=115', './quran-full-1.js?v=115', './quran-full-2.js?v=115', './quran-full-3.js?v=115', './quran-full-4.js?v=115', './quran-full-5.js?v=115', './quran-full-6.js?v=115', './quran-full-7.js?v=115', './manifest.json'];
const EXTRA=['./icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', 'https://cdn.jsdelivr.net/npm/jameel-noori/fonts/jameel-noori-nastaleeq4.woff2', 'https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Manrope:wght@400;600;700;800&family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Noto+Sans+KR:wght@400;700&display=swap'];
async function putRetry(c,u){for(let i=0;i<3;i++){try{const r=await fetch(u,{cache:'reload'});if(r&&(r.ok||r.type==='opaque')){await c.put(u,r);return true;}}catch(e){}await new Promise(r=>setTimeout(r,600*(i+1)));}return false;}
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);
  /* Core pehle, ek ek karke retry ke saath: ek file fail ho to baqi phir bhi cache hon */
  for(const u of CORE) await putRetry(c,u);
  await Promise.allSettled(EXTRA.map(u=>putRetry(c,u)));
  await self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const c=await caches.open(C);
  /* Purani cache sirf tab delete ho jab nayi cache mein saari core files maujood hon,
     warna purani mukammal cache offline fallback ke tor par rehne do */
  let complete=true;for(const u of CORE){if(!await c.match(u,{ignoreSearch:true}))complete=false;}
  if(complete){const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('sunnah-with-zohaib-')&&k!==C).map(k=>caches.delete(k)));}
  await self.clients.claim();})());});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const url=new URL(e.request.url);
  const same=url.origin===self.location.origin;
  const fontHost=['fonts.googleapis.com','fonts.gstatic.com','cdn.jsdelivr.net','unpkg.com','cdnjs.cloudflare.com'].includes(url.hostname);
  if(!same&&!fontHost)return;
  e.respondWith((async()=>{const c=await caches.open(C);
    /* ignoreSearch: file kisi bhi ?v= number se mangi jaye, cache wali mil jaye.
       Yehi asal bug tha: lazy files purane number se mangi ja rahi theen. */
    let cached=await c.match(e.request,{ignoreSearch:true});
    if(!cached)cached=await caches.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request,{cache:same?'no-cache':'default'}).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();c.put(e.request,cp).catch(()=>{});}return r;}).catch(()=>null);
    if(e.request.mode==='navigate'||/\.(html|js|css)$/.test(url.pathname)){
      if(cached){const fresh=await Promise.race([net,new Promise(r=>setTimeout(()=>r(null),4000))]);return (fresh&&fresh.ok)?fresh:cached;}
      const r=await net;if(r)return r;
    }else if(cached){net.catch(()=>{});return cached;}
    else{const r=await net;if(r)return r;}
    if(e.request.mode==='navigate')return (await caches.match('./index.html',{ignoreSearch:true}))||(await caches.match('./',{ignoreSearch:true}))||Response.error();
    return Response.error();})());});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting();});
