// Public, opt-in Supabase Realtime room. No account credentials, writes to
// the progress database, or persistent message history.
window.setupNhiRoom=function(base,publicKey){
 "use strict";
 const el=id=>document.getElementById("room-"+id);
 const box=document.getElementById("room"),open=el("open"),state=el("state"),badge=el("badge");
 const join=el("join"),live=el("live"),name=el("name"),input=el("input"),send=el("send"),go=el("go");
 const log=el("log"),hint=el("hint"),names=el("names"),people=el("people"),down=el("new"),retry=el("retry");
 const topic="realtime:cqm-chat-v2";
 const endpoint=base.replace(/^https:/,"wss:")+"/realtime/v1/websocket?vsn=1.0.0&apikey="+encodeURIComponent(publicKey);
 const users=new Map(),muted=new Set(),recent=new Map();
 const clean=(s,n)=>typeof s==="string"&&s.length<=n?s.normalize("NFC").replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069\u200b\ufeff]/g," ").replace(/\s+/g," ").trim():"";
 const normal=val=>clean(val,24);
 const safeId=id=>typeof id==="string"&&/^[a-f0-9]{24}$/.test(id);
 const elem=(tag,s)=>{const e=document.createElement(tag);e.textContent=s;return e};
 const token=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>v.toString(16).padStart(2,"0")).join("");
 let id="",nick="",socket=null,ready=false,tries=0,seq=0,pending=null,unread=0,lastSend=0;
 let reconnect,deadline,pulse,ping,ackTimer,joinRef,trackRef,beatRef,paused=false;
 function status(text){
  state.textContent=text;open.dataset.online=String(ready);
  go.disabled=!ready||!!pending;
  input.disabled=!ready;
 }
 function counter(n){
  unread=n;badge.hidden=!n;badge.textContent=n>99?"99+":String(n);
  open.setAttribute("aria-label",n?"Chat chung · "+n+" tin mới":"Chat chung");
 }
 function bottom(){
  log.scrollTop=log.scrollHeight;down.hidden=true;counter(0);
 }
 function view(visible){
  box.hidden=!visible;open.setAttribute("aria-expanded",String(visible));
  if(visible){bottom();if(!id)name.focus();else if(ready)input.focus();else el("close").focus()}
  else open.focus({preventScroll:true});
 }
 function displayUsers(){
  if(ready)status(users.size+" đang trong phòng");
  if(names.hidden)return;
  names.replaceChildren();
  for(const [key,label] of users){
   const row=elem("div","");row.append(elem("span",key===id?label+" (em)":label));
   if(key!==id){
    const mute=elem("button",muted.has(key)?"Bỏ ẩn":"Ẩn tin");mute.type="button";
    mute.onclick=()=>{
     if(!users.has(key))return;
     if(muted.has(key))muted.delete(key);
     else{
      muted.add(key);
      for(const msg of Array.from(log.children))if(msg.dataset.sender===key)msg.remove();
      bottom();
     }
     displayUsers();
    };
    row.append(mute);
   }
   names.append(row);
  }
 }
 function presence(payload,full){
  if(!payload||typeof payload!=="object")return;
  if(full)users.clear();
  else for(const key of Object.keys(payload.leaves||{})){users.delete(key);recent.delete(key)}
  for(const [key,item] of Object.entries(full?payload:payload.joins||{})){
   if(!safeId(key)||users.size>=500)continue;
   const label=normal(item?.metas?.[0]?.nick);
   if(label)users.set(key,label);
  }
  if(ready)users.set(id,nick);
  displayUsers();
 }
 function write(label,text,sender,mine=false){
  const follow=mine||log.scrollHeight-log.clientHeight-log.scrollTop<45;
  const row=elem("div","");
  row.className=mine?"room-msg mine":"room-msg";row.dataset.sender=sender;
  const time=new Date().toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit",hour12:false});
  row.append(elem("small",(mine?"Em":label)+" · "+time),elem("p",text));
  log.append(row);
  while(log.childElementCount>100)log.firstElementChild.remove();
  if(!mine&&(box.hidden||document.hidden))counter(unread+1);
  else if(follow)bottom();else down.hidden=false;
 }
 function incoming(msg){
  const key=msg?.sender;
  if(!ready||key===id||!users.has(key)||muted.has(key))return;
  const text=clean(msg?.text,400),now=Date.now();
  if(!text||now-(recent.get(key)||0)<800)return;
  recent.set(key,now);write(users.get(key),text,key);
 }
 function settle(ok){
  if(!pending)return;
  const text=pending.text;pending=null;clearTimeout(ackTimer);
  if(ok){write(nick,text,id,true);input.value="";hint.textContent=""}
  else hint.textContent="Chưa xác nhận được tin. Kiểm tra trước khi gửi lại.";
  input.readOnly=false;go.disabled=!ready;
 }
 function stop(){
  clearInterval(pulse);clearTimeout(ping);clearTimeout(deadline);clearTimeout(reconnect);
  const old=socket;socket=null;ready=false;settle(false);
  if(old){old.onmessage=old.onopen=old.onerror=old.onclose=null;old.close()}
  users.clear();recent.clear();names.replaceChildren();retry.hidden=true;
 }
 function failed(){
  stop();if(!id||paused)return;
  if(navigator.onLine===false){status("Mất mạng · Đang chờ kết nối");retry.hidden=false;return}
  if(tries>=4){status("Chưa kết nối được phòng");retry.hidden=false;return}
  status("Đang kết nối lại…");reconnect=setTimeout(connect,1500*2**tries++);
 }
 function push(event,payload){
  if(!socket||socket.readyState!==1)return null;
  const ref=String(++seq),heartbeat=event==="heartbeat";
  if(event==="phx_join")joinRef=ref;
  try{
   socket.send(JSON.stringify({topic:heartbeat?"phoenix":topic,event,payload,ref,join_ref:heartbeat?null:joinRef}));
   return ref;
  }catch{return null}
 }
 function heartbeat(){
  beatRef=push("heartbeat",{});
  if(!beatRef){failed();return}
  clearTimeout(ping);ping=setTimeout(failed,13000);
 }
 function receive(e){
  if(typeof e.data!=="string"||e.data.length>262144)return;
  let m;try{m=JSON.parse(e.data)}catch{return}
  if(!m||typeof m!=="object")return;
  const {event,payload:p,ref}=m;
  if(m.topic==="phoenix"&&event==="phx_reply"&&ref===beatRef){clearTimeout(ping);return}
  if(m.topic!==topic)return;
  if(event==="phx_error"||event==="phx_close"||(event==="system"&&p?.status==="error")){failed();return}
  if(event==="phx_reply"){
   if(ref===joinRef){
    if(p?.status!=="ok"){failed();return}
    trackRef=push("presence",{type:"presence",event:"track",payload:{nick}});
    if(!trackRef)failed();
   }else if(trackRef&&ref===trackRef){
    if(p?.status!=="ok"){failed();return}
    clearTimeout(deadline);tries=0;ready=true;users.set(id,nick);displayUsers();
    pulse=setInterval(heartbeat,20000);
    if(!box.hidden&&document.activeElement===el("close"))input.focus();
   }else if(pending&&ref===pending.ref)settle(p?.status==="ok");
  }else if(event==="presence_state")presence(p,true);
  else if(event==="presence_diff")presence(p,false);
  else if(event==="broadcast"&&p?.event==="say")incoming(p.payload);
 }
 function connect(){
  if(!id||paused)return;
  stop();status("Đang kết nối…");trackRef=beatRef=null;
  if(navigator.onLine===false){failed();return}
  try{
   const ws=socket=new WebSocket(endpoint);
   deadline=setTimeout(failed,13000);
   ws.onopen=()=>{
    if(ws!==socket)return;
    const config={broadcast:{ack:true,self:false},presence:{enabled:true,key:id},private:false,postgres_changes:[]};
    if(!push("phx_join",{config}))failed();
   };
   ws.onmessage=e=>{if(ws===socket)receive(e)};
   ws.onerror=ws.onclose=()=>{if(ws===socket)failed()};
  }catch{failed()}
 }
 function leave(){
  if(!id)return;
  id=nick="";stop();tries=lastSend=0;muted.clear();log.replaceChildren();
  join.hidden=false;live.hidden=el("leave").hidden=names.hidden=true;
  people.setAttribute("aria-expanded","false");el("me").textContent=hint.textContent=name.value=input.value="";
  status("Phòng công khai · Cầu qua môn");counter(0);if(!box.hidden)name.focus();
 }
 join.onsubmit=e=>{
  e.preventDefault();if(id)return;
  nick=normal(name.value);
  if(!nick||!/[\p{L}\p{N}]/u.test(nick)){status("Biệt danh cần có chữ hoặc số.");name.focus();return}
  id=token();join.hidden=true;live.hidden=el("leave").hidden=false;
  el("me").textContent=nick;el("close").focus();connect();
 };
 send.onsubmit=e=>{
  e.preventDefault();if(!ready||pending)return;
  const text=clean(input.value,400);
  if(!text){hint.textContent="Nhập nội dung tin nhắn.";return}
  if(Date.now()-lastSend<1100){hint.textContent="Đợi một giây rồi gửi tiếp nhé.";return}
  const ref=push("broadcast",{type:"broadcast",event:"say",payload:{sender:id,text}});
  if(!ref){failed();return}
  lastSend=Date.now();pending={ref,text};hint.textContent="Đang gửi…";input.readOnly=go.disabled=true;
  ackTimer=setTimeout(()=>settle(false),9000);input.focus();
 };
 people.onclick=()=>{names.hidden=!names.hidden;people.setAttribute("aria-expanded",String(!names.hidden));displayUsers()};
 retry.onclick=()=>{tries=0;connect()};
 open.onclick=()=>view(box.hidden);el("close").onclick=()=>view(false);
 el("leave").onclick=leave;down.onclick=bottom;
 box.addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();view(false)}});
 log.addEventListener("scroll",()=>{if(log.scrollHeight-log.clientHeight-log.scrollTop<20)down.hidden=true});
 window.addEventListener("offline",()=>{if(id)failed()});
 window.addEventListener("online",()=>{if(id&&!ready){tries=0;connect()}});
 window.addEventListener("pagehide",()=>{paused=true;stop()});
 window.addEventListener("pageshow",()=>{if(paused){paused=false;connect()}});
 document.addEventListener("visibilitychange",()=>{
  if(document.hidden||!id)return;
  if(!box.hidden&&unread)bottom();
  if(ready)heartbeat();else if(!socket){tries=0;connect()}
 });
 open.hidden=false;
 return leave;
};
