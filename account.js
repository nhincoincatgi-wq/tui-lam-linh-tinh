(()=>{
"use strict";
// Use a public Supabase publishable key only. Restricted by Postgres RLS.
const base="https://ekbcojseovloexsesjbd.supabase.co",publicKey="sb_publishable_-SsliiNFj6VuMSTEMxqqyQ_t2ihxzsN";
if(!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(base)||!publicKey.startsWith("sb_publishable_"))return;
// The room is independent of study accounts: never pass a session or study data.
let leaveRoom;
try{leaveRoom=window.setupNhiRoom?.(base,publicKey)}catch{}
const $=id=>document.getElementById(id);
const btn=$("account-btn"),modal=$("nhi-account"),form=$("acct-form"),submit=$("acct-submit"),mode=$("acct-mode");
const alias=$("acct-name"),pass=$("acct-pass"),status=$("acct-status"),user=$("acct-user");
const message=(msg,badge="")=>{status.textContent=msg;btn.dataset.state=badge;btn.title=badge?msg:"Tài khoản"};
let creating=false,busy=false,session=null,revision=0,baseline="",timer,flight,conflict=false;
function paint(){
 form.hidden=!!session;user.hidden=!session;
 $("acct-title").textContent=session?"Tài khoản":creating?"Tạo tài khoản":"Đăng nhập";
 $("acct-who").textContent=session?.name||"";
 btn.querySelector("span").textContent=session?"Tài khoản":"Đăng nhập";
 submit.textContent=creating?"Đăng ký":"Đăng nhập";
 mode.textContent=creating?"Đã có tài khoản? Đăng nhập":"Chưa có tài khoản? Đăng ký";
 pass.autocomplete=creating?"new-password":"current-password";
 for(const el of [mode,submit,alias,pass,$("acct-sync"),$("acct-logout"),$("acct-close")])el.disabled=busy;
}
async function rpc(req){
 const res=await fetch(base+"/rest/v1/rpc/nhi_study",{method:"POST",cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer",
  headers:{apikey:publicKey,"Content-Type":"application/json"},body:JSON.stringify({req}),signal:AbortSignal.timeout(16000)});
 const data=await res.json();
 if(!res.ok||data.error&&data.error!=="conflict")throw Object.assign(Error("request"),{code:data.error});
 return data;
}
// Keep the previous course intact when the same account switches to Nội 2.
let priorCourse;
function readCourse(row){
 if(!row?.progress)return row;
 const p=row.progress;
 if(p.course==="noi2"){
  priorCourse=p.priorCourse;
  return row;
 }
 if(p.version!==1||!p.study||!p.path)throw Error("invalid progress");
 priorCourse=p;
 return {...row,progress:{version:1,study:{},path:{}}};
}
async function table(revision,progress){
 if(progress)progress={...progress,course:"noi2",priorCourse};
 const row=await rpc({action:progress?"save":"load",token:session.token,revision,progress});
 return row.error==="conflict"||!row.progress?[]:[progress?row:readCourse(row)];
}
window.setupNhiAccount=({select,snapshot,cleanProgress,toast,onHonor=()=>{}})=>{
 // Only a tab-local draft of the same validated payload can survive a quick reload.
 const draftKey="cqm-noi2-unsent-1";
 function draft(p){
  try{
   if(p)window.sessionStorage.setItem(draftKey,JSON.stringify({id:session.id,revision,p}));
   else window.sessionStorage.removeItem(draftKey);
  }catch{}
 }
 const dirty=()=>!!session&&JSON.stringify(snapshot())!==baseline;
 const ok=()=>message("Đã đồng bộ tiến độ.","ok");
 function apply(row){
  const p=cleanProgress(row.progress);draft(null);
  revision=row.revision;conflict=false;
  select(session.id,p);
  const state=snapshot();
  baseline=JSON.stringify(state);ok();
  if(p.study?.training?.mock?.done===false&&state.study?.training?.mock?.done){baseline="";changed()}
 }
 function changed(){
  if(!session||conflict)return;
  if(!dirty()){if(!flight)draft(null);return}
  draft(snapshot());clearTimeout(timer);message("Đang lưu tiến độ…","wait");timer=setTimeout(()=>sync(false),600);
 }
 function sync(manual){
  clearTimeout(timer);
  if(flight)return flight;
  flight=(async()=>{
   if(!session)return;
   if(manual){
    const active=session,[row]=await table();if(active!==session)return;
    if(!row)throw Error("progress");
    if(row.revision!==revision){
     if(!dirty()||confirm("Máy khác vừa lưu bài. Chọn OK để dùng bản trên mạng và thay tiến độ trong tab này. Chọn Hủy để giữ nguyên.")){apply(row);return}
     if(!confirm("Thay bản trên mạng bằng tiến độ trong tab này?")){conflict=true;message("Hai bản khác nhau. Bấm Đồng bộ ngay để chọn bản cần giữ.","error");return}
     revision=row.revision;
    }
    conflict=false;
   }
   if(!dirty()){draft(null);ok();return}
   const data=snapshot();
   const active=session,rows=await table(revision,data);if(active!==session)return;
   if(!rows?.length){conflict=true;message("Máy khác đã lưu bài. Bấm Đồng bộ ngay để chọn bản cần giữ.","error");toast("Có bản mới trên máy khác. Mở Tài khoản để đồng bộ.");return}
   revision=rows[0].revision;baseline=JSON.stringify(data);
   if(dirty())changed();else {draft(null);ok()}
  })().catch(()=>message("Chưa đồng bộ. Kiểm tra mạng rồi bấm Đồng bộ ngay.","error")).finally(()=>{flight=null});
  return flight;
 }
 async function enter(auth){
  if(!auth?.id||!auth.token)throw Error("login");
  const guest=snapshot();
  priorCourse=undefined;session=auth;
  try{
   let [row]=await table();
   if(!row){
    const g=guest.study;
    const hasData=g.training?.mock||g.training?.daily||g.training?.date||g.training?.stars?.length||Object.keys(g.training?.last||{}).length||g.merit||g.done.length||g.saved.length||g.prayerCredits||Object.keys(g.oral).length||
      Object.values(g.quizProgress).some(q=>Object.keys(q.answers).length)||guest.path.last||Object.keys(guest.path.read).length;
    const copy=hasData&&confirm("Đưa tiến độ khách trên máy này vào tài khoản mới? Chọn Hủy để bắt đầu từ đầu. Dữ liệu khách vẫn được giữ riêng.");
    [row]=await table(0,copy?guest:cleanProgress({version:1,study:{},path:{}}));
   }
   apply(row);refreshHonor();const stored=storeLogin(auth);form.reset();modal.close();toast(stored?"Đã đăng nhập và đồng bộ.":"Đã đăng nhập nhưng trình duyệt không cho ghi nhớ.");
  }catch(err){session=null;throw err}
 }
 async function action(fn){
  if(busy)return;
  busy=true;paint();
  try{await fn()}catch(err){
   message(({taken:"Tên đã có người dùng. Chọn tên khác nhé.",wrong:"Tên hoặc PIN chưa đúng.",wait:"Nhập sai nhiều lần. Thử lại sau 15 phút.",invalid:"Dùng tên không dấu và PIN đúng 4 số.",expired:"Hết phiên. Hãy đăng nhập lại."})[err.code]||"Chưa kết nối được. Hãy kiểm tra mạng rồi thử lại.");
  }finally{busy=false;paint()}
 }
 form.onsubmit=e=>{
  e.preventDefault();action(async()=>{
   message(creating?"Đang tạo tài khoản…":"Đang đăng nhập…");
   const body={action:creating?"register":"login",name:alias.value.trim(),pin:pass.value};pass.value="";
   const auth=await rpc(body);
   await enter(auth);
  });
 };
 mode.onclick=()=>{creating=!creating;pass.value="";message("");paint()};
 btn.onclick=()=>{paint();modal.showModal()};
 $("acct-close").onclick=()=>modal.close();
 modal.oncancel=e=>{if(busy)e.preventDefault()};
 modal.onclose=()=>{pass.value="";if(!session){message("");creating=false}};
 $("acct-sync").onclick=()=>action(async()=>{if(flight)await flight;await sync(true)});
 $("acct-logout").onclick=()=>action(async()=>{
  if(flight)await flight;
  if(dirty())await sync(false);
  if(!session)return;
  if(dirty()&&!confirm("Tiến độ chưa đồng bộ có thể mất. Vẫn đăng xuất?"))return;
  clearTimeout(timer);const token=session.token;clearLogin(token);draft(null);$("ranks").open=false;$("rank-list").replaceChildren();
  session=null;stopHonor();leaveRoom?.();conflict=false;baseline="";revision=0;
  select(null,null);form.reset();creating=false;message("");modal.close();toast("Đã về chế độ khách.");
  rpc({action:"logout",token}).catch(()=>{});
 });
 window.addEventListener("beforeunload",e=>{if(dirty()){e.preventDefault();e.returnValue=""}});
 window.addEventListener("online",()=>{if(!busy&&!conflict&&dirty())sync(false)});
 document.addEventListener("visibilitychange",()=>{
  if(!session||busy||flight||conflict)return;
  if(document.hidden){if(dirty())sync(false)}
  else if(!dirty()&&!document.querySelector("textarea:focus,input:focus"))sync(true);
 });
 const ranks=$("ranks"),list=$("rank-list"),join=$("listed");
 // The honor roll uses the same opt-in board and session as the full ranking.
 // Keep names in memory only. Vietnam's even hours are odd UTC hours.
 const period=2*60*60*1000,offset=7*60*60*1000;
 const nextSlot=now=>(Math.floor((now+offset)/period)+1)*period-offset;
 const clock=time=>new Date(time).toLocaleTimeString("vi-VN",{timeZone:"Asia/Ho_Chi_Minh",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
 let refreshTimer,expires=0,generation=0,loading=false;
 function stopHonor(){
  generation++;clearTimeout(refreshTimer);expires=0;loading=false;onHonor(null);
 }
 function schedule(time){
  clearTimeout(refreshTimer);expires=time;
  refreshTimer=setTimeout(refreshHonor,Math.max(1,time-Date.now()));
 }
 function showLeaders(rows){
  if(!Array.isArray(rows))throw Error("board");
  const valid=rows.filter(r=>r&&typeof r.name==="string"&&r.name.trim()&&Number.isSafeInteger(Number(r.points))&&Number(r.points)>0);
  const points=valid.reduce((high,r)=>Math.max(high,Number(r.points)),0);
  const leaders=valid.filter(r=>Number(r.points)===points).map(r=>r.name);
  const next=nextSlot(Date.now());
  generation++;loading=false;schedule(next);
  onHonor({names:leaders,points,next:clock(next)});
 }
 async function refreshHonor(){
  if(!session||document.hidden||(location.hash&&location.hash!=="#home")||loading||Date.now()<expires)return;
  const active=session,request=++generation;loading=true;
  onHonor({notice:"Đang cập nhật…"});
  try{
   const data=await rpc({action:"board",token:active.token});
   if(request===generation&&active===session)showLeaders(data.ranks);
  }catch{
   if(request!==generation||active!==session)return;
   loading=false;onHonor({notice:"Chưa tải được thứ hạng"});
   schedule(Math.min(nextSlot(Date.now()),Date.now()+60000));
  }
 }
 document.addEventListener("visibilitychange",refreshHonor);
 window.addEventListener("pageshow",refreshHonor);
 window.addEventListener("hashchange",refreshHonor);
 window.addEventListener("online",refreshHonor);
 document.addEventListener("click",event=>{
  if(!event.target.closest("#merit-honor")||busy)return;
  if(session){ranks.open=true}
  else creating=false;
  paint();modal.showModal();
 });
 async function board(listed){
  const active=session;if(!active)return;
  join.disabled=true;list.textContent="Đang tải…";
  try{
   if(flight)await flight;
   if(dirty())await sync(false);
   const data=await rpc({action:"board",token:active.token,listed});
   if(active!==session)return;
   showLeaders(data.ranks);join.checked=data.listed;list.textContent="";
   if(!data.ranks.length)list.textContent="Chưa có ai tham gia.";
   for(const item of data.ranks){
    const row=document.createElement("div"),label=document.createElement("span"),count=document.createElement("b");
    label.textContent=item.place+". "+item.name;count.textContent=item.points.toLocaleString("vi-VN")+" lần lạy";
    if(item.name===active.name)row.className="self";
    row.append(label,count);list.append(row);
   }
  }catch{list.textContent="Không tải được bảng xếp hạng.";if(listed!==undefined)join.checked=!listed}
  finally{join.disabled=false}
 }
 ranks.ontoggle=()=>{if(ranks.open)board()};
 join.onchange=()=>board(join.checked);
 
 const authKey="cqm-noi2-login-v1",remember=$("acct-remember");
 function readLogin(place){
  try{
   const s=JSON.parse(window[place].getItem(authKey));
   if(s&&s.id&&typeof s.token==="string"&&s.token&&typeof s.name==="string"&&s.until>Date.now())return s;
   if(s)window[place].removeItem(authKey);
  }catch{}
 }
 function clearLogin(token){
  for(const place of ["sessionStorage","localStorage"])try{
   if(!token||readLogin(place)?.token===token)window[place].removeItem(authKey);
  }catch{}
 }
 function storeLogin(auth){
  clearLogin();
  const saved={id:auth.id,token:auth.token,name:auth.name||alias.value.trim(),until:Date.now()+30*86400000};
  try{window[remember.checked?"localStorage":"sessionStorage"].setItem(authKey,JSON.stringify(saved));return true}
  catch{return false}
 }
 function restore(){
  const place=readLogin("sessionStorage")?"sessionStorage":"localStorage";
  const saved=readLogin(place);
  if(!saved)return;
  const app=$("app");app.inert=true;btn.disabled=true;
  btn.querySelector("span").textContent="Kết nối…";message("Đang tải tiến độ…","wait");
  action(async()=>{
   try{
    const row=readCourse(await rpc({action:"load",token:saved.token}));
    if(!row?.progress||saved.token!==readLogin(place)?.token)throw Object.assign(Error("login"),{code:"expired"});
    let pending=null;
    try{
     const savedDraft=JSON.parse(window.sessionStorage.getItem(draftKey));
     if(savedDraft?.id===saved.id&&savedDraft.revision===row.revision)pending=cleanProgress(savedDraft.p);
    }catch{}
    session=saved;apply(pending?{...row,progress:pending}:row);
    if(pending){baseline="";changed()}
    refreshHonor();
   }catch(e){
    session=null;
    const expired=["expired","invalid","wrong"].includes(e.code);
    if(expired)clearLogin(saved.token);
    const info=expired?"Phiên đã hết hạn. Hãy đăng nhập lại.":"Chưa tải được tài khoản. Đang học với tư cách khách. Hãy tải lại khi có mạng.";
    toast(info);message(info,"error");
   }finally{app.inert=false;btn.disabled=false}
  });
 }
 window.addEventListener("storage",e=>{
  if(e.key!==authKey||!session||!e.oldValue)return;
  try{
   if(JSON.parse(e.oldValue)?.token!==session.token||readLogin("localStorage")?.token===session.token)return;
   clearTimeout(timer);draft(null);session=null;stopHonor();leaveRoom?.();conflict=false;revision=0;baseline="";
   $("ranks").open=false;$("rank-list").replaceChildren();select(null,null);
   paint();message("");toast("Đã đổi phiên ở tab khác. Đang ở chế độ khách.");
  }catch{}
 });


 btn.hidden=false;paint();restore();return changed;
};
})();
