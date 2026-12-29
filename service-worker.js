const C='sunnah-with-zohaib-v105';
const FILES=['./','./index.html','./fonts.css?v=104','./style.css?v=104','./script.js?v=104','./prayer.js?v=104','./data.js?v=104','./translations.js?v=104','./extra-data.js?v=104','./add-tools.js?v=104','./upgrade.js?v=104','./noor.js?v=104','./upgrade.css?v=104','./add-worship.js?v=104','./add-content-dec28.js?v=104','./add-general.js?v=104','./add-hadith.js?v=104','./dedupe.js?v=104','./dedupe2.js?v=104','./islam-expand.js?v=104','./languages.js?v=104','./quran-full-1.js?v=104','./quran-full-2.js?v=104','./quran-full-3.js?v=104','./quran-full-4.js?v=104','./quran-full-5.js?v=104','./quran-full-6.js?v=104','./quran-full-7.js?v=104','./manifest.json','./icon.svg','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
/* Malik 2026-12-26 blank fix:
   - Cache-first har cheez: home hamesha foran dikhe, online ho ya offline.
   - Background mein fresh copy cache hoti rahegi (stale-while-revalidate).
   - Naya version tab hi activate ho jab core files precache ho jayein,
     warna purana version chalta rahe. Purani cache foran delete nahi:
     update race mein home blank ho jata tha. */
const CORE=['./index.html','./style.css?v=104','./script.js?v=104','./data.js?v=104'];
self.addEventListener('install',e=>{
  self.skipWaiting(); /* v80: naya SW foran activate, precache ka intezar nahi warna slow phone purani Urdu line par atka rehta hai */
  e.waitUntil((async()=>{
    const c=await caches.open(C);
    const results=await Promise.allSettled(FILES.map(u=>
      fetch(u,{cache:'reload'}).then(r=>{if(r&&r.ok)return c.put(u,r);throw new Error(u);})
    ));
    const coreOk=CORE.every(u=>results[FILES.indexOf(u)].status==='fulfilled');
    await self.skipWaiting(); /* Malik 2026-12-27: core fail par bhi naya SW activate ho, warna phone purani cache (purane labels/duplicate) par atka rehta tha. Activate mein purani cache tab hi delete hogi jab nayi core maujood ho. */
  })());
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    /* Sirf bohat purani caches saaf karo, pichli wali fallback rakho */
    /* Malik 2026-12-26: purani tamam caches delete, warna purani script/link wapas aata tha.
       Naya core precache ho chuka hai, is liye blank ka khatra nahi. */
    const nc=await caches.open(C);const coreThere=await nc.match('./index.html');if(coreThere){const ks=(await caches.keys()).filter(k=>k.startsWith('sunnah-with-zohaib-')&&k!==C);await Promise.all(ks.map(k=>caches.delete(k)));}
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  const sameOrigin=url.origin===self.location.origin;
  e.respondWith((async()=>{
    const curCache=await caches.open(C);
    /* Version wali file exact match: purani style.css?v=104 nayi v75 ko na roke.
       Pehle ignoreSearch:true tha, is liye phone purani cached style deta raha. */
    let cached=await curCache.match(e.request,{ignoreSearch:!url.search});
    if(!cached&&e.request.mode==='navigate')cached=await caches.match('./index.html',{ignoreSearch:true});
    const net=fetch(e.request,{cache:sameOrigin?'no-cache':'default'}).then(res=>{
      if(res&&(res.ok||res.type==='opaque')){const copy=res.clone();caches.open(C).then(c=>c.put(e.request,copy)).catch(()=>{});}
      return res;
    }).catch(()=>null);
    /* Navigation: online ho to fresh index pehle (2.5s timeout), warna cache.
       Cache-first index ki wajah se phone purane kharab version par atka rehta tha. */
    const isCore=/\/(index\.html|script\.js|style\.css|fonts\.css|data\.js|translations\.js|extra-data\.js|prayer\.js|add-tools\.js|upgrade\.js|upgrade\.css|add-worship\.js|add-content-dec28\.js|add-general\.js|add-hadith\.js|dedupe\.js|dedupe2\.js|islam-expand\.js|languages\.js|quran-full(-[1-7])?\.js)$/.test(url.pathname);
    if((e.request.mode==='navigate'||isCore)&&cached){
      const fresh=await Promise.race([net,new Promise(r=>setTimeout(()=>r(null),6000))]);
      if(fresh&&fresh.ok)return fresh;
      return cached;
    }
    if(cached){net.catch(()=>{});return cached;}
    const res=await net;
    if(res)return res;
    if(e.request.mode==='navigate')return (await caches.match('./index.html',{ignoreSearch:true}))||(await caches.match('./',{ignoreSearch:true}))||Response.error();
    return Response.error();
  })());
});

self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting();});
