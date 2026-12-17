const V="nhi-study-20261217-orders56", CORE=[
 "./",
 "./index.html",
 "./assets/icon-192.webp",
 "./manifest.webmanifest",
 "./styles.css?v=20261216-feedback44",
 "./study-data.js?v=20261213-float16",
 "./content/ho-hap.js?v=20261213-float16",
 "./content/tieu-hoa.js?v=20261213-float16",
 "./content/tim-mach.js?v=20261215-heart37",
 "./content/so-sinh.js?v=20261213-float16",
 "./content/than.js?v=20261213-float16",
 "./content/nhiem.js?v=20261214-dengue2026",
 "./content/bo-sung.js?v=20261213-float16",
 "./content/y6/tieu-chay.js?v=20261215-core42",
 "./content/y6/viem-phoi.js?v=20261215-core42",
 "./content/y6/hen.js?v=20261215-core42",
 "./content/y6/vtpq.js?v=20261215-core42",
 "./content/y6/kawasaki.js?v=20261215-core42",
 "./content/y6/suy-tim.js?v=20261215-core42",
 "./content/y6/tim-bam-sinh.js?v=20261215-core42",
 "./content/y6/fallot.js?v=20261215-core42",
 "./content/y6/vang-da.js?v=20261215-core42",
 "./content/y6/nks.js?v=20261215-core42",
 "./content/y6/hcth.js?v=20261215-core42",
 "./content/y6/vctc.js?v=20261215-core42",
 "./content/y6/ntt.js?v=20261215-core42",
 "./content/y6/tttc.js?v=20261215-core42",
 "./content/y6/tcm.js?v=20261215-core42",
 "./content/y6/dengue.js?v=20261215-core42",
 "./content/y6/vmn.js?v=20261215-core42",
 "./bank-y6.js?v=20261215-core42",
 "./study-lab.js?v=20261216-feedback44",
 "./room.css?v=20261214-chat32",
 "./room.js?v=20261214-chat32",
 "./account.js?v=20261214-chat32",
 "./quiz-feedback.js?v=20261216-feedback44",
 "./orders.js?v=20261217-orders56",  "./content/orders/ho-hap.js?v=20261217-orders56",
 "./content/orders/tim-mach.js?v=20261217-orders56",
 "./content/orders/so-sinh.js?v=20261217-orders56",
 "./content/orders/than.js?v=20261217-orders56",
 "./content/orders/nhiem.js?v=20261217-orders56",
 "./app.js?v=20261217-orders56",
 "./appearance.js?v=20261216-feedback44",
 "./music.js?v=20261213-float16",
 "./pomodoro.css?v=20261215-calc39",
 "./pomodoro.js?v=20261216-feedback44",
 "./assets/phat.webp"
];
self.addEventListener("install",event=>{
 event.waitUntil(caches.open(V).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys
  .filter(key=>key.startsWith("nhi-study-")&&key!==V)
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
