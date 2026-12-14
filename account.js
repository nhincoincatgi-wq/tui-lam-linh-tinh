(()=>{
"use strict";
// Use a public Supabase publishable key only. Restricted by Postgres RLS.
const base="",publicKey="";
if(!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(base)||!publicKey.startsWith("sb_publishable_"))return;
const $=id=>document.getElementById(id);
const btn=$("account-btn"),modal=$("nhi-account"),form=$("acct-form"),submit=$("acct-submit"),mode=$("acct-mode");
const email=$("acct-email"),pass=$("acct-pass"),status=$("acct-status"),user=$("acct-user");
const message=(msg,badge="")=>{status.textContent=msg;btn.dataset.state=badge;btn.title=badge?msg:"Tài khoản"};
let creating=false,busy=false,session=null,revision=0,baseline="",timer,flight,conflict=false;
function paint(){
 form.hidden=!!session;user.hidden=!session;
 $("acct-title").textContent=session?"Tài khoản":creating?"Tạo tài khoản":"Đăng nhập";
 $("acct-who").textContent=session?.user.email||"";
 btn.querySelector("span").textContent=session?"Tài khoản":"Đăng nhập";
 submit.textContent=creating?"Đăng ký":"Đăng nhập";
 mode.textContent=creating?"Đã có tài khoản? Đăng nhập":"Chưa có tài khoản? Đăng ký";
 pass.autocomplete=creating?"new-password":"current-password";
 for(const el of [mode,submit,email,pass,$("acct-sync"),$("acct-logout"),$("acct-close")])el.disabled=busy;
}
async function request(path,method="GET",body,token){
 const res=await fetch(base+path,{method,cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer",
  headers:{apikey:publicKey,"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{}),...(path.startsWith("/rest/")&&body?{Prefer:"return=representation"}:{})},
  body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(14000)});
 const result=await res.json().catch(()=>null);
 if(!res.ok)throw Object.assign(Error("request"),{status:res.status,code:result?.error_code});
 return result;
}
async function table(rev,progress){
 const s=session;
 if(!s)throw Error("session");
 if(Date.now()>s.until){
  const fresh=await request("/auth/v1/token?grant_type=refresh_token","POST",{refresh_token:s.refresh_token});
  if(s!==session||fresh.user.id!==s.user.id)throw Error("session");
  Object.assign(s,fresh,{until:Date.now()+(fresh.expires_in-60)*1000});
 }
 const id=s.user.id,endpoint="/rest/v1/nhi_y6_progress";
 const where="?user_id=eq."+encodeURIComponent(id);
 if(!progress)return request(endpoint+where+"&select=revision,progress","GET",null,s.access_token);
 return request(endpoint+(rev?where+"&revision=eq."+rev:""),rev?"PATCH":"POST",
   {user_id:id,revision:rev+1,progress},s.access_token);
}
window.setupNhiAccount=({select,snapshot,cleanProgress,toast})=>{
 const dirty=()=>!!session&&JSON.stringify(snapshot())!==baseline;
 const ok=()=>message("Đã đồng bộ tiến độ.","ok");
 function apply(row){
  const p=cleanProgress(row.progress);
  revision=row.revision;conflict=false;
  select(session.user.id,p);
  baseline=JSON.stringify(snapshot());ok();
 }
 function changed(){
  if(!session||conflict||!dirty())return;if(!session.access_token)return;
  clearTimeout(timer);message("Đang lưu tiến độ…","wait");timer=setTimeout(()=>sync(false),600);
 }
 function sync(manual){
  clearTimeout(timer);
  if(flight)return flight;
  flight=(async()=>{
   if(!session)return;
   if(manual){
    const [row]=await table();
    if(!row)throw Error("progress");
    if(row.revision!==revision){
     if(!dirty()||confirm("Máy khác vừa lưu bài. Chọn OK để dùng bản trên mạng và thay tiến độ trong tab này. Chọn Hủy để giữ nguyên.")){apply(row);return}
     if(!confirm("Thay bản trên mạng bằng tiến độ trong tab này?")){conflict=true;message("Hai bản khác nhau. Bấm Đồng bộ ngay để chọn bản cần giữ.","error");return}
     revision=row.revision;
    }
    conflict=false;
   }
   if(!dirty()){ok();return}
   const data=snapshot();
   const rows=await table(revision,data);
   if(!rows?.length){conflict=true;message("Máy khác đã lưu bài. Bấm Đồng bộ ngay để chọn bản cần giữ.","error");toast("Có bản mới trên máy khác. Mở Tài khoản để đồng bộ.");return}
   revision=rows[0].revision;baseline=JSON.stringify(data);
   if(dirty())changed();else ok();
  })().catch(()=>message("Chưa đồng bộ. Kiểm tra mạng rồi bấm Đồng bộ ngay.","error")).finally(()=>{flight=null});
  return flight;
 }
 async function enter(auth){
  if(!auth?.user?.id||!auth.access_token)throw Error("login");
  const guest=snapshot();
  session={...auth,until:Date.now()+(auth.expires_in-60)*1000};
  try{
   let [row]=await table();
   if(!row){
    const g=guest.study;
    const hasData=g.merit||g.done.length||g.saved.length||g.prayerCredits||Object.keys(g.oral).length||
      Object.values(g.quizProgress).some(q=>Object.keys(q.answers).length)||guest.path.last||Object.keys(guest.path.read).length;
    const copy=hasData&&confirm("Đưa tiến độ khách trên máy này vào tài khoản mới? Chọn Hủy để bắt đầu từ đầu. Dữ liệu khách vẫn được giữ riêng.");
    [row]=await table(0,copy?guest:cleanProgress({version:1,study:{},path:{}}));
   }
   apply(row);form.reset();modal.close();toast("Đã đăng nhập và đồng bộ.");
  }catch(err){session=null;throw err}
 }
 async function action(fn){
  if(busy)return;
  busy=true;paint();
  try{await fn()}catch(err){
   message(err.status===429?"Thử lại sau ít phút nhé.":err.code==="email_not_confirmed"?"Hãy xác nhận email trước khi đăng nhập.":err.code==="invalid_credentials"?"Email hoặc mật khẩu chưa đúng.":err.code==="weak_password"?"Hãy chọn mật khẩu mạnh hơn.":"Chưa kết nối được tài khoản. Tiến độ trên máy vẫn được giữ.");
  }finally{busy=false;paint()}
 }
 form.onsubmit=e=>{
  e.preventDefault();action(async()=>{
   message(creating?"Đang tạo tài khoản…":"Đang đăng nhập…");
   const body={email:email.value.trim(),password:pass.value};pass.value="";
   const auth=await request(creating?"/auth/v1/signup":"/auth/v1/token?grant_type=password","POST",body);
   if(creating&&!auth?.access_token){creating=false;message("Kiểm tra email để xác nhận rồi đăng nhập. Nếu đã đăng ký, dùng mật khẩu hiện tại.");return}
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
  if(dirty()&&!confirm("Tiến độ chưa đồng bộ có thể mất. Vẫn đăng xuất?"))return;
  clearTimeout(timer);const token=session.access_token;
  session=null;conflict=false;baseline="";revision=0;
  select(null,null);form.reset();creating=false;message("");modal.close();toast("Đã về chế độ khách.");
  request("/auth/v1/logout?scope=local","POST",null,token).catch(()=>{});
 });
 window.addEventListener("beforeunload",e=>{if(dirty()){e.preventDefault();e.returnValue=""}});
 window.addEventListener("online",()=>{if(!busy&&!conflict&&dirty())sync(false)});
 document.addEventListener("visibilitychange",()=>{
  if(!session||busy||flight||conflict)return;
  if(document.hidden){if(dirty())sync(false)}
  else if(!dirty()&&!document.querySelector("textarea:focus,input:focus"))sync(true);
 });
 btn.hidden=false;paint();return changed;
};
})();
