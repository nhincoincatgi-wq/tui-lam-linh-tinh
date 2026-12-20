const V="cqm-20261220-atlas3", CORE=[
  "./",
  "./index.html",
  "./assets/icon-192.webp",
  "./manifest.webmanifest?v=20261220-reset1",
  "./styles.css?v=20261216-feedback44",
  "./study-data.js?v=20261220-atlas3",
  "./anatomy.js?v=20261220-atlas3",
  "./anatomy.css?v=20261220-atlas3",
  "./anatomy-day2.js?v=20261220-atlas3",
  "./anatomy-days3-7.js?v=20261220-atlas3",
  "./bank-y6.js?v=20261220-reset1",
  "./study-lab.js?v=20261216-feedback44",
  "./room.css?v=20261214-chat32",
  "./quiz-feedback.js?v=20261216-feedback44",
  "./orders.js?v=20261220-reset1",
  "./atlas.css?v=20261220-atlas3",
  "./atlas-view.js?v=20261220-atlas3",
  "./atlas-supplement.js?v=20261220-atlas3",
  "./atlas.js?v=20261220-atlas3",
  "./app.js?v=20261220-atlas3",
  "./appearance.js?v=20261216-feedback44",
  "./music.js?v=20261213-float16",
  "./pomodoro.css?v=20261215-calc39",
  "./pomodoro.js?v=20261220-reset1",
  "./assets/phat.webp"
];
self.addEventListener("install",event=>{
 event.waitUntil(caches.open(V).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys
  .filter(key=>(key.startsWith("nhi-study-")||key.startsWith("cqm-"))&&key!==V)
  .map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==self.location.origin)return;
 const nav=req.mode==="navigate";
 event.respondWith((async()=>{
  const cache=await caches.open(V);
  try{
   const res=await fetch(req,nav?{cache:"no-cache"}:{});
   if(res.ok){
    const copy=res.clone();
    cache.put(req,copy).catch(()=>{});
   }else if(res.status>=500){
    const cached=await cache.match(req);
    if(cached)return cached;
   }
   return res;
  }catch{
   return (await cache.match(req))||(nav&&await cache.match("./index.html"))||Response.error();
  }
 })());
});
