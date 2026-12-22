const V="cqm-noi2b", CORE=[
  "./",
  "./index.html",
  "./assets/icon-192.webp",
  "./manifest.webmanifest?v=20261220-reset1",
  "./styles.css?v=20261216-feedback44",
  "./anatomy.css?v=20261220-review1",
  "./bank-y6.js?v=20261220-reset1",
  "./study-lab.js?v=20261220-review1",
  "./quiz-feedback.js?v=20261216-feedback44",
  "./atlas.css?v=20261220-review1",
  "./app.js?v=noi2b",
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
