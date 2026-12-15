(function(){
"use strict";
// Shared with the main study app and all standalone quiz pages.
const STORAGE="cau-qua-mon-pomodoro-v1",MINUTE=60000;
const modes={focus:"Tập trung",short:"Nghỉ ngắn",long:"Nghỉ dài"};
const limits={focus:[1,120],short:[1,60],long:[1,120]};
const formatter=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric",month:"2-digit",day:"2-digit"});
const dayOf=ms=>formatter.format(new Date(ms));
function clampInt(x,fallback,min,max){x=Number(x);return Number.isFinite(x)?Math.max(min,Math.min(max,Math.round(x))):fallback}
function initial(now=Date.now()){return {phase:"focus",settings:{focus:25,short:5,long:15,sound:true},sessionMs:25*MINUTE,remainingMs:25*MINUTE,running:false,end:0,cycle:0,stats:{day:dayOf(now),rounds:0,minutes:0},message:"",completedAt:0}}
function normalize(raw,now=Date.now()){
  const d=initial(now);if(!raw||typeof raw!=="object")return d;
  const phase=Object.prototype.hasOwnProperty.call(modes,raw.phase)?raw.phase:d.phase;
  const settings={...d.settings};for(const k of Object.keys(limits))settings[k]=clampInt(raw.settings?.[k],settings[k],...limits[k]);
  settings.sound=raw.settings?.sound!==false;
  const sessionMs=clampInt(raw.sessionMs,settings[phase]*MINUTE,MINUTE,120*MINUTE);
  const remainingMs=clampInt(raw.remainingMs,sessionMs,0,sessionMs);
  const running=raw.running===true&&Number.isFinite(raw.end)&&raw.end>0;
  const stats=raw.stats&&typeof raw.stats==="object"?{day:typeof raw.stats.day==="string"?raw.stats.day:d.stats.day,rounds:clampInt(raw.stats.rounds,0,0,10000),minutes:clampInt(raw.stats.minutes,0,0,1000000)}:d.stats;
  return {breakId:Number(raw.breakId)||0,phase,settings,sessionMs,remainingMs,running,end:running?raw.end:0,cycle:clampInt(raw.cycle,0,0,4),stats,message:typeof raw.message==="string"?raw.message.slice(0,180):"",completedAt:Number.isFinite(raw.completedAt)?raw.completedAt:0};
}
function remaining(s,now=Date.now()){return s.running?Math.max(0,Math.min(s.sessionMs,s.end-now)):s.remainingMs}
function choose(s,phase){if(!Object.prototype.hasOwnProperty.call(modes,phase)||s.running)return s;const sessionMs=s.settings[phase]*MINUTE;return {...s,breakId:0,phase,sessionMs,remainingMs:sessionMs,running:false,end:0,message:"",completedAt:0}}
function reset(s){const sessionMs=s.settings[s.phase]*MINUTE;return {...s,breakId:0,sessionMs,remainingMs:sessionMs,running:false,end:0,message:"",completedAt:0}}
function start(s,now=Date.now()){if(s.running)return s;const ms=s.remainingMs||s.settings[s.phase]*MINUTE;return {...s,breakId:s.phase==="focus"?0:(s.breakId||now),running:true,remainingMs:ms,end:now+ms,message:"",completedAt:0}}
function pause(s,now=Date.now()){if(!s.running)return s;if(s.end<=now)return advance(s,now).state;return {...s,running:false,end:0,remainingMs:remaining(s,now)}}
function applySettings(s,settings){if(s.running)return s;const next={...s.settings};for(const k of Object.keys(limits))next[k]=clampInt(settings[k],next[k],...limits[k]);return reset({...s,settings:next})}
function advance(s,now=Date.now()){
  if(!s.running||s.end>now)return {state:s,completed:false};
  const finished=s.phase,at=s.end;let cycle=s.cycle,stats={...s.stats},phase,message;
  if(finished==="focus"){
    cycle=cycle%4+1;const day=dayOf(at);if(stats.day!==day)stats={day,rounds:0,minutes:0};stats.rounds++;stats.minutes+=Math.round(s.sessionMs/MINUTE);
    phase=cycle===4?"long":"short";message=cycle===4?"Hoàn thành 4 phiên! Đến lúc nghỉ dài.":"Hết giờ học! Đến lúc nghỉ ngắn.";
  }else{if(finished==="long")cycle=0;phase="focus";message="Hết giờ nghỉ. Sẵn sàng học tiếp!"}
  const sessionMs=s.settings[phase]*MINUTE;
  return {completed:true,finished,state:{...s,breakId:0,phase,cycle,stats,sessionMs,remainingMs:sessionMs,running:false,end:0,message,completedAt:at}};
}
function display(ms){const sec=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(sec/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0")}
function todayStats(s,now=Date.now()){const day=dayOf(now);return s.stats.day===day?s.stats:{day,rounds:0,minutes:0}}
// Calculator grammar accepts numbers and arithmetic only.
function calculate(text){
 let i=0;
 const take=c=>text[i]===c&&++i;
 function factor(){
  if(take("-"))return -factor();
  if(take("+"))return factor();
  const sqrt=take("√");
  let n;
  if(take("(")){
   n=sum();
   if(!take(")"))throw Error("Thiếu dấu )");
  }else{
   const m=/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/.exec(text.slice(i));
   if(!m)throw Error("Kiểm tra phép tính");
   n=Number(m[0]);i+=m[0].length;
  }
  if(sqrt){
   if(n<0)throw Error("Không thể lấy căn số âm");
   n=Math.sqrt(n);
  }
  if(take("%"))n/=100;
  return n;
 }
 function product(){
  let n=factor();
  while(i<text.length&&"*/".includes(text[i])){
   const op=text[i++],b=factor();
   if(op==="/"&&b===0)throw Error("Không thể chia cho 0");
   n=op==="*"?n*b:n/b;
  }
  return n;
 }
 function sum(){
  let n=product();
  while(i<text.length&&"+-".includes(text[i])){
   const op=text[i++],b=product();
   n=op==="+"?n+b:n-b;
  }
  return n;
 }
 const result=sum();
 if(i!==text.length||!Number.isFinite(result))throw Error("Kiểm tra phép tính");
 return String(Number(result.toPrecision(14)));
}
const engine={calculate,initial,normalize,remaining,choose,reset,start,pause,applySettings,advance,display,todayStats,dayOf};
if(typeof module==="object"&&module.exports){module.exports=engine;return}
if(!document.body||document.getElementById("cqm-pomo"))return;
const root=document.createElement("div");root.id="cqm-pomo";root.innerHTML=`
<section class="pomo-panel" id="pomo-panel" aria-label="Đồng hồ Pomodoro" hidden>
  <div class="pomo-head"><div><h2>Pomodoro</h2><p>Minigame mở trong giờ nghỉ.</p></div><button type="button" id="pomo-close" class="pomo-icon" aria-label="Đóng đồng hồ">×</button></div>
  <div class="pomo-modes" aria-label="Chế độ đồng hồ">
    <button type="button" data-pomo-mode="focus" aria-pressed="true">Học</button><button type="button" data-pomo-mode="short" aria-pressed="false">Nghỉ ngắn</button><button type="button" data-pomo-mode="long" aria-pressed="false">Nghỉ dài</button>
  </div>
  <div id="pomo-ring" class="pomo-ring" role="progressbar" aria-label="Tiến độ phiên" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
    <div class="pomo-ring-inner"><span id="pomo-phase">Tập trung</span><strong id="pomo-time">25:00</strong><span id="pomo-state">Sẵn sàng bắt đầu</span></div>
  </div>
  <div class="pomo-actions"><button type="button" id="pomo-start" class="pomo-primary">▶ Bắt đầu</button><button type="button" id="pomo-reset" class="pomo-secondary" title="Đặt lại phiên">↺ Đặt lại</button></div>
  <button id="pm-open" type="button" class="pomo-secondary" hidden>🎮 Chơi minigame</button>
  <div id="pm-game" hidden><div class="pm-strip"><button id="pm-leave" class="pomo-secondary" type="button">‹ Về nghỉ</button><strong id="pm-clock"></strong></div><div id="pm-board"></div></div>
  <div id="pomo-message" class="pomo-message" role="status" aria-live="polite" hidden></div>
  <div class="pomo-stats"><div><small>Chu kỳ hiện tại</small><div id="pomo-rounds" class="pomo-rounds" aria-label="0 trên 4 phiên"><i></i><i></i><i></i><i></i></div></div><div><small>Hôm nay</small><b id="pomo-stats">0 phiên · 0 phút</b></div></div>
  <details class="pomo-config"><summary>⚙ Cài đặt thời gian và âm báo</summary><form id="pomo-settings">
    <div class="pomo-fields"><label>Học (phút)<input id="pomo-focus" inputmode="numeric" type="number" min="1" max="120" required value="25"></label><label>Nghỉ ngắn<input id="pomo-short" inputmode="numeric" type="number" min="1" max="60" required value="5"></label><label>Nghỉ dài<input id="pomo-long" inputmode="numeric" type="number" min="1" max="120" required value="15"></label></div>
    <label class="pomo-check"><input id="pomo-sound" type="checkbox" checked> Âm báo cuối phiên</label>
    <button type="submit" id="pomo-apply" class="pomo-secondary">Áp dụng</button><p id="pomo-setting-hint">Đặt lại phiên hiện tại khi áp dụng thời gian mới.</p>
  </form></details>
</section>
<button type="button" id="calc-toggle" aria-label="Máy tính" title="Máy tính" aria-expanded="false" aria-controls="calc-panel"><svg width="24" height="28" viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="1" width="20" height="26" rx="4"/><rect x="6" y="5" width="12" height="5" rx="1"/><path stroke-linecap="round" stroke-width="2.4" d="M7 15h0m5 0h0m5 0h0M7 19h0m5 0h0m5 0v4M7 23h0m5 0h0"/></svg></button>
<section id="calc-panel" class="pomo-panel" tabindex="-1" aria-label="Máy tính" hidden>
<div class="pomo-head"><strong>Máy tính</strong><button type="button" class="pomo-icon" id="calc-close" aria-label="Đóng máy tính">×</button></div>
<div class="calc-display"><div id="calc-trail"></div><output id="calc-screen" aria-live="polite">0</output></div>
<div id="calc-keys"></div></section>
<button id="pomo-toggle" class="pomo-badge" type="button" aria-controls="pomo-panel" aria-expanded="false" aria-label="Mở đồng hồ Pomodoro"><span class="pomo-badge-icon" aria-hidden="true">◷</span><span class="pomo-badge-copy"><span id="pomo-badge-label">Pomodoro</span><strong id="pomo-badge-time">25:00</strong></span><span id="pomo-dot" class="pomo-dot" aria-hidden="true"></span></button>`;
document.body.appendChild(root);
const $=id=>document.getElementById(id),panel=$("pomo-panel"),toggle=$("pomo-toggle"),displayEl=$("pomo-time"),badgeTime=$("pomo-badge-time"),phaseEl=$("pomo-phase"),stateEl=$("pomo-state"),badgeLabel=$("pomo-badge-label"),ring=$("pomo-ring"),startButton=$("pomo-start"),messageEl=$("pomo-message"),statsEl=$("pomo-stats"),dots=$("pomo-rounds"),settingForm=$("pomo-settings"),apply=$("pomo-apply"),soundInput=$("pomo-sound"),hint=$("pomo-setting-hint");
const buttons=[...root.querySelectorAll("[data-pomo-mode]")],fields={focus:$("pomo-focus"),short:$("pomo-short"),long:$("pomo-long")};
let state=initial(),audioCtx,lastAlarm=0;
function read(){try{const value=localStorage.getItem(STORAGE);return value?normalize(JSON.parse(value)):null}catch{return null}}
function save(){try{localStorage.setItem(STORAGE,JSON.stringify(state))}catch{}}
function sync(){const saved=read();if(saved)state=saved}
sync();
function syncSettings(){Object.keys(fields).forEach(k=>fields[k].value=state.settings[k]);soundInput.checked=state.settings.sound}
function setText(el,value){if(el.textContent!==value)el.textContent=value}
function render(now=Date.now()){
  gameTick(now);
  const ms=remaining(state,now),text=display(ms),pct=Math.round(100*(1-ms/state.sessionMs)),daily=todayStats(state,now);
  setText(displayEl,text);setText(badgeTime,text);setText(phaseEl,modes[state.phase]);
  setText(stateEl,state.running?"Đang đếm ngược":ms<state.sessionMs?"Đã tạm dừng":state.message?"Phiên tiếp theo sẵn sàng":"Sẵn sàng bắt đầu");
  setText(badgeLabel,state.running?modes[state.phase]:state.message?"Đến giờ chuyển phiên":ms<state.sessionMs?"Tạm dừng":"Pomodoro");
  root.dataset.phase=state.phase;root.dataset.running=String(state.running);root.dataset.finished=String(!!state.message);
  ring.style.setProperty("--pomo-progress",pct+"%");ring.setAttribute("aria-valuenow",String(pct));
  setText(startButton,state.running?"Ⅱ Tạm dừng":ms<state.sessionMs?"▶ Tiếp tục":"▶ Bắt đầu");
  buttons.forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.pomoMode===state.phase));b.disabled=state.running});
  dots.setAttribute("aria-label",state.cycle+" trên 4 phiên");[...dots.children].forEach((d,i)=>d.classList.toggle("active",i<state.cycle));
  setText(statsEl,daily.rounds+" phiên · "+daily.minutes+" phút");
  messageEl.hidden=!state.message;setText(messageEl,state.message);
  Object.values(fields).forEach(f=>f.disabled=state.running);apply.disabled=state.running;setText(hint,state.running?"Tạm dừng đồng hồ để đổi thời gian.":"Đặt lại phiên hiện tại khi áp dụng thời gian mới.");
}
function unlockSound(){if(!state.settings.sound)return;const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;try{audioCtx??=new Audio();audioCtx.resume()?.catch(()=>{})}catch{}}
function chime(){
  if(!state.settings.sound||!audioCtx||audioCtx.state!=="running")return;
  try{const t=audioCtx.currentTime;[523.25,659.25,783.99].forEach((freq,i)=>{const osc=audioCtx.createOscillator(),gain=audioCtx.createGain(),at=t+i*.18;osc.type="sine";osc.frequency.value=freq;osc.connect(gain);gain.connect(audioCtx.destination);gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(.085,at+.025);gain.gain.exponentialRampToValueAtTime(.001,at+.55);osc.start(at);osc.stop(at+.57)})}catch{}
}
function alarm(now){if(state.completedAt>lastAlarm){lastAlarm=state.completedAt;if(now-state.completedAt<10000)chime()}}
function tick(){
  const now=Date.now();if(state.running&&state.end<=now){
    // Re-read immediately before completing, so another tab cannot credit the same session twice.
    sync();const result=advance(state,now);if(result.completed){state=result.state;save();}
  }
  alarm(now);render(now);
}
function beforeChange(){sync();tick()}
function change(next){state=next;save();render()}
function open(open){panel.hidden=!open;toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Thu gọn đồng hồ Pomodoro":"Mở đồng hồ Pomodoro");if(open)syncSettings();else if(!gameZone.hidden)leaveGame()}
toggle.addEventListener("click",()=>open(panel.hidden));$("pomo-close").addEventListener("click",()=>{open(false);toggle.focus()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){open(false);toggle.focus()}});
buttons.forEach(b=>b.addEventListener("click",()=>{beforeChange();change(choose(state,b.dataset.pomoMode));syncSettings()}));
startButton.addEventListener("click",()=>{beforeChange();unlockSound();change(state.running?pause(state):start(state))});
$("pomo-reset").addEventListener("click",()=>{beforeChange();change(reset(state));syncSettings()});
settingForm.addEventListener("submit",e=>{e.preventDefault();beforeChange();if(state.running)return;change(applySettings(state,Object.fromEntries(Object.keys(fields).map(k=>[k,fields[k].value]))));syncSettings()});
soundInput.addEventListener("change",()=>{beforeChange();state={...state,settings:{...state.settings,sound:soundInput.checked}};save();if(state.settings.sound)unlockSound();render()});
window.addEventListener("storage",e=>{if(e.key===STORAGE){sync();syncSettings();tick()}});
document.addEventListener("visibilitychange",()=>{if(!document.hidden){sync();tick()}});
window.addEventListener("pageshow",()=>{sync();tick()});
// Game state is separate from quiz attempts, merit and Pomodoro statistics.
const gameZone=$("pm-game"),gameStart=$("pm-open"),gameBoard=$("pm-board"),gameClock=$("pm-clock"),gameExit=$("pm-leave");
const gameKey="nhi-break-game-y6-38",levelKey="nhi-break-difficulty-1";
const configs={
 easy:{label:"Vừa",pairs:4,mistakes:6,sea:3,bubbles:10,bubbleMs:2100,echo:4,lightMs:500,size:9,scanMs:24000,wrong:4},
 hard:{label:"Khó",pairs:6,mistakes:5,sea:4,bubbles:14,bubbleMs:1250,echo:6,lightMs:390,size:16,scanMs:20000,wrong:3}
};
const games={pairs:{title:"Vườn đôi",icon:"🌸"},pop:{title:"Bong bóng biển",icon:"🫧"},echo:{title:"Nhịp nhớ",icon:"✨"},scan:{title:"Săn số",icon:"🔢"}};
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function readLevel(){try{return localStorage.getItem(levelKey)==="easy"?"easy":"hard"}catch{return "hard"}}
let level=readLevel();
function setLevel(next){if(!has(configs,next))return;level=next;try{localStorage.setItem(levelKey,next)}catch{}}
const gameBank=window.STUDY_DATA?.lessons?.filter(l=>l.qs?.length).flatMap(l=>l.qs.map(q=>({...q,id:l.id,cat:l.cat,title:l.title})))||[{"question":"Trẻ 18 tháng thở 42 lần/phút khi nằm yên. Kết luận?","options":["Nhịp thở bình thường","Thở nhanh theo tuổi","Chẩn đoán chắc chắn viêm phổi nặng","Chẩn đoán hen"],"answer":1,"explanation":"Ngưỡng 12–59 tháng là ≥40 lần/phút; chưa đủ để phân độ nặng.","id":"viem-phoi","cat":"ho-hap","title":"Viêm phổi cộng đồng"},{"question":"Dấu hiệu nào ưu tiên đánh giá nhập viện vì nặng?","options":["Tím trung ương hoặc SpO₂ rất thấp","Sốt 38,2°C đơn độc","Ho 2 ngày","Ran ẩm thưa nhưng trẻ chơi tốt"],"answer":0,"explanation":"Thiếu oxy là dấu nguy hiểm, cần xử trí ngay.","id":"viem-phoi","cat":"ho-hap","title":"Viêm phổi cộng đồng"},{"question":"X-quang ngực ở viêm phổi nhẹ ngoại trú?","options":["Bắt buộc tất cả trường hợp","Thay thế khám phổi","Dùng để xác định chắc vi khuẩn","Không bắt buộc thường quy nếu lâm sàng rõ"],"answer":3,"explanation":"Hình ảnh hỗ trợ khi chẩn đoán chưa rõ, nặng hoặc biến chứng.","id":"viem-phoi","cat":"ho-hap","title":"Viêm phổi cộng đồng"},{"question":"Kháng sinh ngoại trú đầu tay thường dùng khi nghi phế cầu?","options":["Vancomycin","Metronidazole","Amoxicillin","Fluconazole"],"answer":2,"explanation":"Amoxicillin là lựa chọn thường dùng khi phù hợp tuổi, tình trạng và phác đồ.","id":"viem-phoi","cat":"ho-hap","title":"Viêm phổi cộng đồng"},{"question":"Trẻ viêm phổi sốt kéo dài, gõ đục và giảm rì rào bên phải. Nghĩ biến chứng?","options":["Viêm tai giữa","Tràn dịch màng phổi","Cơn hen","Tắc ruột"],"answer":1,"explanation":"Khám gợi ý dịch màng phổi; siêu âm hỗ trợ xác định.","id":"viem-phoi","cat":"ho-hap","title":"Viêm phổi cộng đồng"},{"question":"Tiêu chí nào giúp xác định hen ở trẻ ≤5 tuổi?","options":["Một lần ho khan","Dị ứng thức ăn đơn độc","X-quang tăng sáng đơn độc","Khò khè tái diễn, loại nguyên nhân khác, đáp ứng điều trị hen"],"answer":3,"explanation":"GINA nhấn mạnh kết hợp mẫu triệu chứng, loại trừ và đáp ứng.","id":"hen","cat":"ho-hap","title":"Hen phế quản"},{"question":"Dấu hiệu cơn nguy kịch?","options":["Ran rít nhẹ nhưng nói câu dài","Ho sau chạy","Phổi im lặng kèm lơ mơ","SpO₂ 98%, trẻ chơi"],"answer":2,"explanation":"Giảm tiếng thở có thể do tắc nghẽn rất nặng, không phải đã cải thiện.","id":"hen","cat":"ho-hap","title":"Hen phế quản"},{"question":"Thuốc cắt cơn thường dùng tại cấp cứu?","options":["Amoxicillin","Salbutamol hít","Montelukast đơn độc","Thuốc long đờm"],"answer":1,"explanation":"SABA giãn cơ trơn phế quản nhanh.","id":"hen","cat":"ho-hap","title":"Hen phế quản"},{"question":"Điều trị kiểm soát căn bản?","options":["Chứa corticosteroid hít (ICS) phù hợp tuổi","Chỉ SABA mỗi ngày","Kháng sinh kéo dài","Corticosteroid uống lâu dài thường quy"],"answer":0,"explanation":"ICS giảm viêm đường thở và nguy cơ cơn kịch phát.","id":"hen","cat":"ho-hap","title":"Hen phế quản"},{"question":"Yếu tố nguy cơ tử vong do hen?","options":["Không có triệu chứng 1 năm","Chủng ngừa đầy đủ","Khò khè lần đầu nhẹ","Từng phải đặt nội khí quản vì hen"],"answer":3,"explanation":"Tiền căn cơn gần tử vong là yếu tố nguy cơ quan trọng.","id":"hen","cat":"ho-hap","title":"Hen phế quản"},{"question":"Đối tượng điển hình nhất?","options":["Nhũ nhi khò khè lần đầu sau viêm long","Trẻ 10 tuổi đau ngực gắng sức","Trẻ 6 tuổi khò khè tái diễn","Sơ sinh tím ngay lúc sinh"],"answer":0,"explanation":"VTPQ thường gặp ở trẻ nhỏ, sau nhiễm virus.","id":"vtpq","cat":"ho-hap","title":"Viêm tiểu phế quản"},{"question":"Tác nhân phổ biến?","options":["Phế cầu luôn luôn","Nấm Candida","Ký sinh trùng","RSV"],"answer":3,"explanation":"RSV thường gây VTPQ, dù nhiều virus khác có thể gây bệnh.","id":"vtpq","cat":"ho-hap","title":"Viêm tiểu phế quản"},{"question":"Điều trị thường quy?","options":["Kháng sinh phổ rộng","Corticoid uống mọi ca","Hỗ trợ hô hấp và dinh dưỡng/dịch","Salbutamol cho mọi trẻ"],"answer":2,"explanation":"Đa số tự giới hạn; chăm sóc hỗ trợ, tránh thuốc không có lợi thường quy.","id":"vtpq","cat":"ho-hap","title":"Viêm tiểu phế quản"},{"question":"Khi nào nên chụp X-quang?","options":["Mọi khò khè lần đầu nhẹ","Nghi biến chứng hoặc chẩn đoán khác","Chỉ để tìm tác nhân virus","Mọi trẻ RSV dương tính"],"answer":1,"explanation":"Hình ảnh không đặc hiệu, có thể khiến dùng kháng sinh không cần thiết.","id":"vtpq","cat":"ho-hap","title":"Viêm tiểu phế quản"},{"question":"Yếu tố tiên lượng nặng?","options":["Sinh non, tuổi rất nhỏ hoặc tim bẩm sinh","Trẻ 18 tháng khỏe mạnh","Đã đủ vaccine","Ho nhẹ không khó thở"],"answer":0,"explanation":"Các nhóm dễ suy hô hấp/ngưng thở cần theo dõi sát.","id":"vtpq","cat":"ho-hap","title":"Viêm tiểu phế quản"},{"question":"Có mất nước theo WHO cần bao nhiêu dấu hiệu phù hợp?","options":["1 dấu","Ít nhất 2 dấu","3 dấu bắt buộc","Phải có tụt HA"],"answer":1,"explanation":"Cần phối hợp các dấu, không dựa một dấu đơn độc.","id":"tieu-chay","cat":"tieu-hoa","title":"Tiêu chảy cấp"},{"question":"Trẻ 10 kg có mất nước, lượng ORS B trong 4 giờ theo WHO?","options":["750 mL","75 mL","100 mL","1500 mL"],"answer":0,"explanation":"75 mL/kg × 10 kg = 750 mL; đánh giá lại và bù mất tiếp.","id":"tieu-chay","cat":"tieu-hoa","title":"Tiêu chảy cấp"},{"question":"Dấu gợi ý ngoại khoa khi tiêu máu?","options":["Tiêu lỏng 2 lần, chơi","Không sốt, ăn bình thường","Khát nước đơn độc","Đau bụng từng cơn, khóc thét, nôn"],"answer":3,"explanation":"Lồng ruột cần loại trừ, không mặc định nhiễm khuẩn.","id":"tieu-chay","cat":"tieu-hoa","title":"Tiêu chảy cấp"},{"question":"Tiêu chảy nước nhẹ, uống tốt: kháng sinh?","options":["Ceftriaxone cho mọi trẻ","Vancomycin uống","Không dùng thường quy","Metronidazole mọi trường hợp"],"answer":2,"explanation":"Đa số virus; ORS và dinh dưỡng là cốt lõi.","id":"tieu-chay","cat":"tieu-hoa","title":"Tiêu chảy cấp"},{"question":"Triệu chứng gợi mất nước nặng?","options":["Uống háo hức và vẫn tỉnh","Li bì và uống kém","Ăn giảm ít","Ho khan"],"answer":1,"explanation":"Li bì và không uống được là hai dấu thuộc nhóm nặng.","id":"tieu-chay","cat":"tieu-hoa","title":"Tiêu chảy cấp"},{"question":"Dấu kết mạc điển hình Kawasaki?","options":["Hai bên, không xuất tiết","Mủ vàng nhiều","Chỉ một mắt đau sâu","Viêm loét giác mạc luôn có"],"answer":0,"explanation":"Viêm kết mạc không mủ là một trong năm biểu hiện.","id":"kawasaki","cat":"tim-mach","title":"Kawasaki"},{"question":"Biến chứng quan trọng nhất cần sàng lọc?","options":["Viêm phế quản","Sỏi thận","Lồng ruột","Tổn thương động mạch vành"],"answer":3,"explanation":"Viêm mạch vành có thể để lại phình và huyết khối.","id":"kawasaki","cat":"tim-mach","title":"Kawasaki"},{"question":"CLS nền tảng đánh giá mạch vành?","options":["Soi phân","X-quang cổ","Siêu âm tim đo Z-score","Đo FEV1"],"answer":2,"explanation":"Định lượng Z-score theo kích thước cơ thể giúp phân tầng nguy cơ.","id":"kawasaki","cat":"tim-mach","title":"Kawasaki"},{"question":"Siêu âm tim bình thường ngày 5 có loại trừ Kawasaki?","options":["Có chắc chắn","Không","Chỉ cần ECG thay thế","Không cần khám lại"],"answer":1,"explanation":"Tổn thương mạch vành có thể xuất hiện sau; chẩn đoán chủ yếu lâm sàng.","id":"kawasaki","cat":"tim-mach","title":"Kawasaki"},{"question":"Điều trị nền tảng giai đoạn cấp?","options":["IVIG và aspirin theo chuyên khoa","Chỉ kháng sinh","Chỉ paracetamol","Chỉ lợi tiểu"],"answer":0,"explanation":"IVIG sớm giảm nguy cơ tổn thương mạch vành.","id":"kawasaki","cat":"tim-mach","title":"Kawasaki"},{"question":"Triệu chứng suy tim điển hình ở nhũ nhi?","options":["Đau đầu đơn độc","Tiểu gắt","Ngứa da","Bú ngắt quãng, vã mồ hôi, chậm tăng cân"],"answer":3,"explanation":"Bú là gắng sức chính của nhũ nhi.","id":"suy-tim","cat":"tim-mach","title":"Tiếp cận tim bẩm sinh & suy tim"},{"question":"Dấu khám gợi ứ trệ hệ tĩnh mạch hệ thống?","options":["Ran rít thì thở ra đơn độc","Hạch cổ","Gan to","Đau khớp"],"answer":2,"explanation":"Gan to thường là dấu sung huyết hữu ích ở trẻ.","id":"suy-tim","cat":"tim-mach","title":"Tiếp cận tim bẩm sinh & suy tim"},{"question":"Ross IV nghĩa là?","options":["Không triệu chứng","Triệu chứng ngay khi nghỉ","Chỉ vã mồ hôi nhẹ khi bú","Chỉ gắng sức mạnh"],"answer":1,"explanation":"Ross xếp mức IV khi triệu chứng hiện diện cả lúc nghỉ.","id":"suy-tim","cat":"tim-mach","title":"Tiếp cận tim bẩm sinh & suy tim"},{"question":"CLS quan trọng xác định nguyên nhân cấu trúc?","options":["Siêu âm tim","Soi phân","Đường huyết","Xét nghiệm vi sinh mũi họng"],"answer":0,"explanation":"Siêu âm xác định giải phẫu và huyết động.","id":"suy-tim","cat":"tim-mach","title":"Tiếp cận tim bẩm sinh & suy tim"},{"question":"Dấu gợi cung lượng tim thấp?","options":["Tăng cân tốt","Mạch rõ, chơi bình thường","Da ấm hồng luôn luôn","Chi lạnh, CRT kéo dài, mạch yếu"],"answer":3,"explanation":"Giảm tưới máu ngoại vi cảnh báo cung lượng thấp.","id":"suy-tim","cat":"tim-mach","title":"Tiếp cận tim bẩm sinh & suy tim"},{"question":"Tiếng T2 tách đôi cố định gợi tật nào?","options":["ASD","VSD","PDA","Fallot luôn luôn"],"answer":0,"explanation":"Tăng dòng và thời gian tống máu thất phải làm T2 tách đôi cố định.","id":"tim-bam-sinh","cat":"tim-mach","title":"Thông liên nhĩ, thông liên thất, còn ống động mạch"},{"question":"Âm thổi liên tục dưới đòn trái kèm mạch nảy?","options":["ASD","Hẹp van hai lá","Hở ba lá","PDA"],"answer":3,"explanation":"PDA có chênh áp ĐMC–ĐMP cả tâm thu và tâm trương.","id":"tim-bam-sinh","cat":"tim-mach","title":"Thông liên nhĩ, thông liên thất, còn ống động mạch"},{"question":"VSD điển hình nghe gì?","options":["Âm thổi tâm trương ở mỏm","T2 tách đôi cố định luôn","Âm thổi toàn tâm thu bờ trái ức","Không bao giờ có âm thổi"],"answer":2,"explanation":"Dòng qua lỗ thông thất thường phát sinh toàn tâm thu.","id":"tim-bam-sinh","cat":"tim-mach","title":"Thông liên nhĩ, thông liên thất, còn ống động mạch"},{"question":"Buồng tim tăng gánh thể tích chủ yếu ASD?","options":["Nhĩ trái và thất trái","Nhĩ phải và thất phải","Chỉ thất trái","Không ảnh hưởng buồng tim"],"answer":1,"explanation":"Shunt trái-phải ở nhĩ tăng thể tích tim phải.","id":"tim-bam-sinh","cat":"tim-mach","title":"Thông liên nhĩ, thông liên thất, còn ống động mạch"},{"question":"Tại sao không đánh giá VSD chỉ bằng độ lớn âm thổi?","options":["Lỗ nhỏ có thể thổi rất lớn do chênh áp cao","Lỗ lớn luôn không có âm thổi","Âm thổi không liên quan dòng máu","Chỉ trẻ lớn mới có âm thổi"],"answer":0,"explanation":"Độ lớn âm thổi không phản ánh trực tiếp kích thước hoặc nguy cơ tăng áp phổi.","id":"tim-bam-sinh","cat":"tim-mach","title":"Thông liên nhĩ, thông liên thất, còn ống động mạch"},{"question":"Tổn thương không thuộc Fallot?","options":["VSD","ĐMC cưỡi ngựa","Thông liên nhĩ bắt buộc","Tắc nghẽn đường ra thất phải"],"answer":2,"explanation":"ASD có thể kèm nhưng không là một trong bốn thành phần.","id":"fallot","cat":"tim-mach","title":"Tứ chứng Fallot"},{"question":"Mức độ tím chính phụ thuộc gì?","options":["Chiều cao","Mức độ tắc nghẽn đường ra thất phải","Số lượng hồng cầu đơn độc","Độ lớn tiếng T2"],"answer":1,"explanation":"Tắc đường ra thất phải làm giảm dòng máu phổi và tăng shunt phải-trái.","id":"fallot","cat":"tim-mach","title":"Tứ chứng Fallot"},{"question":"Âm thổi tâm thu Fallot thường do gì?","options":["Tắc đường ra thất phải","Thông nhĩ","Hở van hai lá luôn","PDA luôn"],"answer":0,"explanation":"VSD lớn có chênh áp thấp; âm thổi chủ yếu từ hẹp phổi.","id":"fallot","cat":"tim-mach","title":"Tứ chứng Fallot"},{"question":"Tư thế gối-ngực có ý nghĩa?","options":["Giảm hoàn toàn máu tới phổi","Tăng viêm phế quản","Chữa khỏi tật","Tăng sức cản hệ thống, giảm shunt phải-trái"],"answer":3,"explanation":"Có thể hỗ trợ tạm thời trong cơn tím khi chờ xử trí cấp cứu.","id":"fallot","cat":"tim-mach","title":"Tứ chứng Fallot"},{"question":"CLS xác định giải phẫu?","options":["Xét nghiệm phân","Chỉ CTM","Siêu âm tim","Chỉ X-quang"],"answer":2,"explanation":"Siêu âm xác định cấu trúc và huyết động.","id":"fallot","cat":"tim-mach","title":"Tứ chứng Fallot"},{"question":"Vàng da xuất hiện lúc 12 giờ tuổi có ý nghĩa?","options":["Sinh lý bình thường","Chờ 7 ngày","Chỉ do bú mẹ","Bất thường, cần đo bilirubin và tìm nguyên nhân"],"answer":3,"explanation":"Vàng da trong 24h là dấu cảnh báo, phải đánh giá sớm.","id":"vang-da","cat":"so-sinh","title":"Vàng da sơ sinh"},{"question":"Ngưỡng chiếu đèn dựa vào gì?","options":["Chỉ màu lòng bàn tay","Chỉ cân nặng","TSB, giờ tuổi, tuổi thai, nguy cơ độc thần kinh","TSB cố định cho mọi trẻ"],"answer":2,"explanation":"Dùng biểu đồ cho từng nguy cơ và tuổi giờ.","id":"vang-da","cat":"so-sinh","title":"Vàng da sơ sinh"},{"question":"Xét nghiệm gợi tán huyết miễn dịch?","options":["CRP đơn độc","DAT (Coombs trực tiếp)","ALT","Điện giải"],"answer":1,"explanation":"DAT phát hiện kháng thể/bổ thể gắn hồng cầu, hỗ trợ chẩn đoán.","id":"vang-da","cat":"so-sinh","title":"Vàng da sơ sinh"},{"question":"Dấu bệnh não do bilirubin?","options":["Bú kém, ngủ gà, ưỡn người","Hắt hơi đơn độc","Tiêu lỏng 1 lần","Khò khè nhẹ"],"answer":0,"explanation":"Thay đổi thần kinh ở trẻ vàng da cần xử trí cấp cứu.","id":"vang-da","cat":"so-sinh","title":"Vàng da sơ sinh"},{"question":"Phân bạc màu và bilirubin trực tiếp tăng nghĩ gì?","options":["Vàng da sinh lý","Hen","Thiếu sắt","Ứ mật, cần đánh giá bệnh gan mật"],"answer":3,"explanation":"Cần tìm nguyên nhân ứ mật, không trì hoãn.","id":"vang-da","cat":"so-sinh","title":"Vàng da sơ sinh"},{"question":"Sơ sinh nhiễm trùng nặng có thể không sốt không?","options":["Không, luôn sốt ≥39°C","Chỉ nếu ≥1 tháng","Không nếu bú giảm","Có, có thể hạ nhiệt hoặc thân nhiệt bình thường"],"answer":3,"explanation":"Nhiễm trùng sơ sinh thường biểu hiện rất không đặc hiệu.","id":"nks","cat":"so-sinh","title":"Nhiễm khuẩn sơ sinh"},{"question":"Yếu tố nguy cơ nhiễm sớm?","options":["Bé mọc răng","Đi nhà trẻ","Mẹ sốt và vỡ ối kéo dài","Chơi thể thao"],"answer":2,"explanation":"Môi trường trong ối và lây quanh sinh làm tăng nguy cơ.","id":"nks","cat":"so-sinh","title":"Nhiễm khuẩn sơ sinh"},{"question":"Cấy máu lấy khi nào?","options":["Sau 3 ngày kháng sinh","Trước kháng sinh nếu không làm trì hoãn xử trí","Chỉ khi CRP tăng cao","Không cần ở nghi sepsis"],"answer":1,"explanation":"Cấy máu xác định tác nhân và hỗ trợ chỉnh thuốc.","id":"nks","cat":"so-sinh","title":"Nhiễm khuẩn sơ sinh"},{"question":"CRP bình thường lúc đầu có loại trừ sepsis?","options":["Không","Có hoàn toàn","Chỉ khi Hb thấp","Chỉ khi mẹ sốt"],"answer":0,"explanation":"CRP có thể chưa tăng trong giai đoạn sớm.","id":"nks","cat":"so-sinh","title":"Nhiễm khuẩn sơ sinh"},{"question":"Dấu hiệu cần ưu tiên ABC ngay?","options":["Hắt hơi 1 lần","Da hồng, bú tốt","Nấc cụt","Ngưng thở, tím, CRT kéo dài"],"answer":3,"explanation":"Có nguy cơ suy hô hấp hoặc sốc; không chờ xét nghiệm.","id":"nks","cat":"so-sinh","title":"Nhiễm khuẩn sơ sinh"},{"question":"uPCR đạt ngưỡng thận hư ở trẻ?","options":["≥2 g/g","≥0,2 g/g","≥0,02 g/g","≥20 g/g"],"answer":0,"explanation":"KDIGO 2025 định nghĩa protein niệu mức thận hư ≥2 g/g.","id":"hcth","cat":"than","title":"Hội chứng thận hư"},{"question":"Albumin ngưỡng hỗ trợ chẩn đoán?","options":["<50 g/L","<45 g/L","<1 g/L","<30 g/L"],"answer":3,"explanation":"HCTH: protein niệu mức thận hư + albumin <30 g/L hoặc phù nếu albumin chưa có.","id":"hcth","cat":"than","title":"Hội chứng thận hư"},{"question":"Tiêu chuẩn lui bệnh hoàn toàn?","options":["Giảm phù sau 1 ngày","Protein 2+","Que thử âm/vết ≥3 ngày liên tiếp","Albumin tăng nhưng protein còn 4+"],"answer":2,"explanation":"Lui bệnh cần đánh giá protein niệu theo thời gian.","id":"hcth","cat":"than","title":"Hội chứng thận hư"},{"question":"Dấu gợi cần sinh thiết ở ca không điển hình?","options":["Phù mi mắt đơn thuần","Kháng steroid hoặc C3 thấp kéo dài","Lần đầu điển hình đáp ứng","Tiền căn cảm cúm"],"answer":1,"explanation":"Sinh thiết dành cho kháng thuốc hoặc đặc điểm không điển hình.","id":"hcth","cat":"than","title":"Hội chứng thận hư"},{"question":"Trẻ HCTH sốt đau bụng, nghĩ biến chứng gì?","options":["Viêm phúc mạc/nhiễm trùng","Hen","Viêm tai giữa chắc chắn","Dị vật đường thở"],"answer":0,"explanation":"Thể dịch và mất protein gây tăng nguy cơ nhiễm trùng; cần đánh giá sớm.","id":"hcth","cat":"than","title":"Hội chứng thận hư"},{"question":"Dấu cặn lắng đặc hiệu gợi nguồn cầu thận?","options":["Trụ hồng cầu","Tinh thể urat","Nhiều tế bào biểu mô lát","Vi khuẩn đơn độc"],"answer":0,"explanation":"Trụ HC hình thành trong ống thận, gợi viêm cầu thận.","id":"vctc","cat":"than","title":"Viêm cầu thận cấp"},{"question":"C3 trong viêm cầu thận hậu liên cầu thường?","options":["Tăng cao","Không bao giờ thay đổi","Phải bằng 0","Giảm"],"answer":3,"explanation":"C3 giảm do hoạt hóa bổ thể, hồi phục sau diễn tiến.","id":"vctc","cat":"than","title":"Viêm cầu thận cấp"},{"question":"Tiểu máu sau viêm họng 10 ngày, phù, tăng HA gợi?","options":["Viêm bàng quang","HCTH đơn độc","Viêm cầu thận hậu liên cầu","Hen"],"answer":2,"explanation":"Khoảng tiềm tàng phù hợp hậu liên cầu.","id":"vctc","cat":"than","title":"Viêm cầu thận cấp"},{"question":"Biến chứng cần đánh giá tức thì khi đau đầu, nôn, co giật?","options":["Thiếu sắt","Tăng huyết áp cấp cứu","Dị ứng thức ăn","Tái phát hen"],"answer":1,"explanation":"Tăng HA nặng có thể gây bệnh não và co giật.","id":"vctc","cat":"than","title":"Viêm cầu thận cấp"},{"question":"Điều trị trọng tâm của PSGN?","options":["Kiểm soát phù, HA, dịch và diệt liên cầu còn tồn tại","Steroid cho mọi trẻ","Truyền dịch nhanh mọi ca","Kháng sinh thay mọi hỗ trợ"],"answer":0,"explanation":"Điều trị chủ yếu hỗ trợ, xử trí quá tải dịch và HA.","id":"vctc","cat":"than","title":"Viêm cầu thận cấp"},{"question":"Trẻ sốt 39°C, đau hông lưng, cấy niệu dương nghĩ?","options":["NTT dưới đơn thuần","HCTH","Viêm cầu thận chắc chắn","NTT trên"],"answer":3,"explanation":"Sốt và triệu chứng toàn thân gợi viêm đài bể thận.","id":"ntt","cat":"than","title":"Nhiễm trùng tiểu"},{"question":"Tác nhân NTT thường gặp nhất?","options":["RSV","Phế cầu","E. coli","Candida ở mọi trẻ"],"answer":2,"explanation":"Vi khuẩn đường ruột thường đi lên niệu đạo.","id":"ntt","cat":"than","title":"Nhiễm trùng tiểu"},{"question":"Mẫu túi tiểu cấy dương dùng để khẳng định?","options":["Có, luôn đủ","Không, nguy cơ nhiễm bẩn cao","Chỉ cần một vi khuẩn bất kỳ","Không cần lâm sàng"],"answer":1,"explanation":"Mẫu túi dễ nhiễm bẩn; cần mẫu đáng tin.","id":"ntt","cat":"than","title":"Nhiễm trùng tiểu"},{"question":"Thuốc không nên chọn cho NTT trên?","options":["Nitrofurantoin","Kháng sinh đạt mô thận phù hợp","Cefalosporin theo phác đồ","Thuốc dựa kháng sinh đồ"],"answer":0,"explanation":"Nitrofurantoin đạt nồng độ niệu nhưng không đủ mô thận.","id":"ntt","cat":"than","title":"Nhiễm trùng tiểu"},{"question":"Đã 2 lần NTT trên, lần này sốt NTT trên thì?","options":["Lần đầu","Chỉ NTT dưới","Không chỉ định đánh giá thêm","NTT trên tái phát, cần tìm YTNC"],"answer":3,"explanation":"NTT trên tái phát cần đánh giá bất thường tiết niệu/biến chứng.","id":"ntt","cat":"than","title":"Nhiễm trùng tiểu"},{"question":"Creatinine tăng 0,4 mg/dL trong 48h gợi?","options":["Đáp ứng tiêu chuẩn AKI","Không đáng kể mọi trẻ","Luôn CKD giai đoạn cuối","HCTH"],"answer":0,"explanation":"Tăng ≥0,3 mg/dL trong 48h đáp ứng tiêu chí chức năng KDIGO.","id":"tttc","cat":"than","title":"Tổn thương thận cấp"},{"question":"Tiểu <0,5 mL/kg/h trong 7h?","options":["Bình thường","Bắt buộc CKD","Tiêu chuẩn HCTH","Đáp ứng tiêu chí lượng tiểu AKI"],"answer":3,"explanation":"Mốc <0,5 mL/kg/h ≥6h là một tiêu chí AKI.","id":"tttc","cat":"than","title":"Tổn thương thận cấp"},{"question":"Tiêu chảy mất nước gây AKI loại gì ban đầu?","options":["Sau thận","Bẩm sinh","Trước thận","Không liên quan"],"answer":2,"explanation":"Giảm thể tích làm giảm tưới máu thận.","id":"tttc","cat":"than","title":"Tổn thương thận cấp"},{"question":"CLS ưu tiên khi K+ tăng rõ?","options":["Chụp sọ","ECG và đánh giá cấp cứu","Soi phân","IgE"],"answer":1,"explanation":"Tăng K+ có nguy cơ rối loạn nhịp, xử trí khẩn.","id":"tttc","cat":"than","title":"Tổn thương thận cấp"},{"question":"Siêu âm thận-bàng quang giúp gì?","options":["Tìm tắc nghẽn và bất thường cấu trúc","Chẩn đoán mọi bệnh cầu thận","Xác định mọi tác nhân","Đo glucose"],"answer":0,"explanation":"Đặc biệt hữu ích khi nghi AKI sau thận.","id":"tttc","cat":"than","title":"Tổn thương thận cấp"},{"question":"Tác nhân liên quan nhiều biến chứng nặng?","options":["RSV","Phế cầu","Dengue","EV71"],"answer":3,"explanation":"EV71 thường liên quan biểu hiện thần kinh và ca nặng.","id":"tcm","cat":"nhiem","title":"Tay chân miệng"},{"question":"Giật mình ghi nhận ngay khi khám, không dấu độ cao hơn, thuộc?","options":["Độ 1","Độ 2a","Độ 2b nhóm 1","Độ 4"],"answer":2,"explanation":"Một dấu giật mình lúc khám đủ thuộc nhóm 1 độ 2b theo QĐ 292.","id":"tcm","cat":"nhiem","title":"Tay chân miệng"},{"question":"Chỉ sang thương da-niêm, không biến chứng: phân độ?","options":["Độ 2b","Độ 1","Độ 3","Độ 4"],"answer":1,"explanation":"Độ 1 chưa có dấu biến chứng.","id":"tcm","cat":"nhiem","title":"Tay chân miệng"},{"question":"Dấu báo rối loạn thần kinh thực vật nặng?","options":["Mạch >170/phút lúc không sốt","Bóng nước ở mông đơn độc","Đau miệng","Sổ mũi nhẹ"],"answer":0,"explanation":"Nhịp quá nhanh không giải thích và rối loạn vận mạch thuộc độ 3.","id":"tcm","cat":"nhiem","title":"Tay chân miệng"},{"question":"Xử trí trẻ độ 2b?","options":["Cho về không theo dõi","Chỉ bôi thuốc da","Kháng sinh thường quy tại nhà","Nhập viện/chuyển tuyến có khả năng hồi sức"],"answer":3,"explanation":"Độ 2b có biến chứng thần kinh nặng, cần giám sát sát.","id":"tcm","cat":"nhiem","title":"Tay chân miệng"},{"question":"Dengue thường nguy hiểm nhất lúc nào?","options":["Sau 1 tháng","Chỉ ngày đầu","Ngày 3–7, có thể khi giảm sốt","Chỉ khi sốt ≥40°C"],"answer":2,"explanation":"Thoát huyết tương thường xuất hiện quanh giai đoạn hạ sốt.","id":"dengue","cat":"nhiem","title":"Sốt xuất huyết Dengue"},{"question":"Dấu hiệu cảnh báo?","options":["Ngứa nhẹ khi hồi phục","Đau bụng nhiều liên tục và nôn nhiều","Thèm ăn","Sổ mũi đơn độc"],"answer":1,"explanation":"Đau bụng/nôn tăng là dấu cảnh báo cần đánh giá nhập viện.","id":"dengue","cat":"nhiem","title":"Sốt xuất huyết Dengue"},{"question":"HA 100/85 mmHg, chi lạnh, mạch nhanh nhỏ?","options":["Nghĩ sốc với hiệu áp 15 mmHg","HA tâm thu còn nên loại sốc","Chắc tăng HA cấp","Chỉ hạ đường"],"answer":0,"explanation":"Hiệu áp hẹp ≤20 mmHg và giảm tưới máu gợi sốc bù.","id":"dengue","cat":"nhiem","title":"Sốt xuất huyết Dengue"},{"question":"Hct giảm nhanh trong khi sốc không cải thiện?","options":["Luôn là hồi phục","Chỉ cần truyền nhiều dịch hơn","Không có ý nghĩa","Nghĩ xuất huyết nặng"],"answer":3,"explanation":"Hct phải đọc cùng tưới máu; giảm trong sốc có thể do chảy máu.","id":"dengue","cat":"nhiem","title":"Sốt xuất huyết Dengue"},{"question":"Thuốc hạ sốt nên tránh?","options":["Paracetamol khi đúng chỉ định","ORS","Aspirin/ibuprofen","Dịch uống phù hợp"],"answer":2,"explanation":"NSAID/aspirin tăng nguy cơ chảy máu và biến chứng.","id":"dengue","cat":"nhiem","title":"Sốt xuất huyết Dengue"},{"question":"DNT gợi viêm màng não vi khuẩn?","options":["Không tế bào và glucose cao chắc chắn","Lympho ít, glucose bình thường luôn","Chỉ RBC tăng","Đa nhân tăng, protein tăng, glucose giảm"],"answer":3,"explanation":"Mẫu dịch điển hình nhiễm vi khuẩn nhưng có ngoại lệ.","id":"vmn","cat":"nhiem","title":"Viêm màng não"},{"question":"Trẻ nghi VMN nhưng đang sốc, chọc DNT?","options":["Chọc ngay trước hồi sức","Chờ kết quả CTM 2 ngày","Ổn định ABC, không trì hoãn kháng sinh; chọc khi an toàn","Không điều trị khi chưa có dịch"],"answer":2,"explanation":"Chọc dò trong bất ổn là nguy hiểm; điều trị sớm quan trọng.","id":"vmn","cat":"nhiem","title":"Viêm màng não"},{"question":"Dấu thần kinh ở sơ sinh có thể là?","options":["Cứng gáy bắt buộc","Bú kém, li bì, thóp phồng","Đau đầu tự mô tả","Tê chi đơn độc"],"answer":1,"explanation":"Sơ sinh có dấu không đặc hiệu, có thể không có cứng gáy.","id":"vmn","cat":"nhiem","title":"Viêm màng não"},{"question":"Ban xuất huyết không mất màu kèm sốt/sốc gợi?","options":["Nhiễm não mô cầu","Tay chân miệng độ 1","Hen","HCTH"],"answer":0,"explanation":"Não mô cầu có thể gây nhiễm khuẩn huyết tối cấp.","id":"vmn","cat":"nhiem","title":"Viêm màng não"},{"question":"Theo dõi di chứng quan trọng sau viêm màng não vi khuẩn?","options":["Chỉ chiều cao","Chỉ thị lực","Chỉ cân nặng","Thính lực và thần kinh"],"answer":3,"explanation":"Giảm thính lực và di chứng thần kinh có thể xuất hiện.","id":"vmn","cat":"nhiem","title":"Viêm màng não"}];
const escapeGame=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function randomize(list){let a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function pickQuestion(previous){
 const file=location.pathname?.split("/").pop()?.split(".")[0],part=location.hash.split("/")[1]?.replace(/^(?:tinh-huong-|trong-tam-|mang-[0-3]-)/,"");
 const topic=({"tieu-hoa":"tieu-chay",hen:"hen",vtpq:"vtpq","viem-phoi":"viem-phoi","ho-hap":"ho-hap"})[file]||part;
 const all=gameBank.map((q,i)=>({q,i})),pool=all.filter(x=>x.i!==previous);
 const match=pool.filter(({q})=>q.id===topic||q.cat===topic);
 return randomize(match.length?match:pool.length?pool:all)[0]?.i
}
function getLock(){try{return JSON.parse(localStorage.getItem(gameKey)||"null")||{}}catch{return {}}}
let gate=getLock(),game=null,job=0;
function setGate(next){gate=next;try{localStorage.setItem(gameKey,JSON.stringify(next))}catch{}}
const activeGate=()=>!!state.breakId&&gate.breakId===state.breakId&&Number.isInteger(gate.q)&&!!gameBank[gate.q];
function canPlay(){return state.running&&state.phase!=="focus"&&state.end>Date.now()}
function gameTick(now){
 gameStart.hidden=state.phase==="focus";
 gameStart.textContent=state.running?"🎮 Chơi minigame":"🎮 Bắt đầu nghỉ & chơi";
 if(gameZone.hidden)return;
 if(!canPlay()){leaveGame();if(!panel.hidden)(state.phase==="focus"?startButton:gameStart).focus();return}
 setText(gameClock,display(remaining(state,now)));
 if(game?.kind==="scan"){
  const left=game.deadline-now,el=$("pm-scan-time");
  if(left<=0)lost("scan");
  else if(el)setText(el,Math.ceil(left/1000)+" giây");
 }
}
function leaveGame(){clearTimeout(job);game=null;gameZone.hidden=true;gameBoard.innerHTML="";root.dataset.game="off"}
function paintGame(markup){
 const focused=document.activeElement,restore=gameBoard.contains(focused),act=focused?.dataset?.play,i=focused?.dataset?.index;
 gameBoard.innerHTML=markup;panel.scrollTop=0;
 if(restore){
  const targets=[...gameBoard.querySelectorAll("button:not(:disabled)")];
  const same=targets.find(b=>b.dataset.play===act&&b.dataset.index===i);
  (same??targets[0]??gameBoard.querySelector("h3"))?.focus({preventScroll:true});
 }
}
function heading(title){return '<h3 tabindex="-1">'+title+'</h3>'}
function menu(){
 clearTimeout(job);game=null;gate=getLock();
 if(activeGate()){quizGate();return}
 const c=configs[level],descriptions={
  pairs:"Lật thẻ tìm "+c.pairs+" cặp giống nhau.",
  pop:"Chạm "+c.bubbles+" bong bóng trước khi chúng tan.",
  echo:"Xem và lặp lại dãy ô sáng, dài dần tới "+c.echo+" nhịp.",
  scan:"Chạm số 1 đến "+c.size+" trong "+c.scanMs/1000+" giây."
 };
 paintGame(heading("Góc nghỉ giữa giờ")+
  '<div class="pm-level" role="group" aria-label="Độ khó">'+Object.entries(configs).map(([id,c])=>
  '<button type="button" data-play="level" data-index="'+id+'" aria-pressed="'+(level===id)+'">'+c.label+'</button>').join("")+'</div>'+
  Object.entries(games).map(([id,g])=>'<button type="button" data-play="'+id+'" class="pm-pick"><span aria-hidden="true">'+g.icon+'</span><span><b>'+g.title+'</b><small>'+descriptions[id]+'</small></span></button>').join("")+
  '<p>Thua một ván? Trả lời đúng 1 câu Nhi để chơi tiếp. Không tính điểm học.</p>');
}
function openGame(){
 beforeChange();if(state.phase==="focus")return;
 if(!state.running){unlockSound();change(start(state));}
 if(!canPlay())return;
 gameZone.hidden=false;root.dataset.game="on";gameTick(Date.now());menu();
 gameBoard.querySelector("h3")?.focus({preventScroll:true});
}
function lost(kind,previous){
 clearTimeout(job);const q=pickQuestion(previous);
 if(q===undefined){menu();return}
 setGate({kind,breakId:state.breakId,q,level:game?.level??gate.level??level,choice:null});quizGate()
}
function quizGate(){
 const q=gameBank[gate.q],chosen=gate.choice,answered=Number.isInteger(chosen),correct=answered&&chosen===q.answer;
 game={kind:"question",level:gate.level??level};
 paintGame(heading(correct?"Đúng rồi! Thêm 1 lượt chơi":answered?"Chưa đúng, thử lại nhé":"Hết lượt · Giải cứu bằng 1 câu")+
 '<small>'+escapeGame(q.title)+'</small><p class="pm-prompt">'+escapeGame(q.question)+'</p>'+
 q.options.map((a,i)=>'<button type="button" data-play="answer" data-index="'+i+'" class="pm-option '+(answered&&i===q.answer?"pm-ok":answered&&i===chosen?"pm-wrong":"")+'" '+(answered?"disabled":"")+'>'+"ABCD"[i]+'. '+escapeGame(a)+'</button>').join("")+
 (answered?'<p><b>Đáp án '+"ABCD"[q.answer]+'.</b> </p>'+(window.explainY6?window.explainY6(q,chosen,escapeGame):escapeGame(q.explanation))+'<button type="button" class="pomo-primary" data-play="'+(correct?"retry":"another")+'">'+(correct?"Chơi tiếp ›":"Thử câu khác ›")+'</button>':""));
}
function win(kind){
 clearTimeout(job);const {cfg,level:wonLevel}=game;
 const headings={pairs:"Đã tìm đủ "+cfg.pairs+" cặp!",pop:"Đã chạm đủ "+cfg.bubbles+" bong bóng!",echo:"Nhớ đúng "+cfg.echo+" nhịp!",scan:"Đã chạm đủ "+cfg.size+" số!"};
 game={kind:"won",previous:kind,level:wonLevel};
 paintGame(heading(headings[kind])+'<p>Hoàn thành chế độ '+cfg.label+'.</p><div class="pm-win"><button type="button" class="pomo-primary" data-play="replay">Chơi lại</button><button type="button" class="pomo-secondary" data-play="menu">Chọn trò khác</button></div>');
}
function startGame(kind,selected=level){
 if(!has(games,kind)){menu();return}
 clearTimeout(job);const level=has(configs,selected)?selected:"hard",cfg=configs[level];
 const common={kind,level,cfg};
 if(kind==="pairs"){
  const icons=randomize(["🪷","🌻","🌸","🍀","🍉","🍓","🌵","🍄"]).slice(0,cfg.pairs);
  game={...common,cards:randomize([...icons,...icons]),matched:[],flips:[],mistakes:0};pairsView()
 }else if(kind==="pop"){
  game={...common,hits:0,misses:0,slot:-1};bubbleView()
 }else if(kind==="echo"){
  game={...common,pattern:[Math.floor(Math.random()*4)],entered:0,lit:-1,watch:true};echoRound()
 }else{
  game={...common,cells:randomize(Array.from({length:cfg.size},(_,i)=>i+1)),target:1,misses:0,deadline:Date.now()+cfg.scanMs};scanView()
 }
}
function pairsView(){
 const g=game;
 paintGame(heading("Vườn đôi")+'<p>'+g.matched.length/2+'/'+g.cfg.pairs+' cặp · Còn '+(g.cfg.mistakes-g.mistakes)+' lần ghép sai</p><div class="pm-cards">'+g.cards.map((icon,i)=>{
 const found=g.matched.includes(i),up=found||g.flips.includes(i);
 return '<button type="button" data-play="flip" data-index="'+i+'" aria-label="Thẻ '+(i+1)+': '+(up?icon:"chưa lật")+'" '+(up?"disabled":"")+' class="'+(found?"pm-done":up?"pm-up":"")+'">'+(up?icon:"✦")+'</button>'
 }).join("")+'</div><p>Nhớ vị trí và ghép hai thẻ giống nhau.</p>');
}
function flip(i){
 const g=game;if(g.kind!=="pairs"||g.flips.length===2||g.flips.includes(i)||g.matched.includes(i)||!g.cards[i])return;
 g.flips.push(i);
 if(g.flips.length<2){pairsView();return}
 if(g.cards[g.flips[0]]===g.cards[i]){
  g.matched.push(...g.flips);g.flips=[];if(g.matched.length===g.cards.length)win("pairs");else pairsView();return
 }
 pairsView();job=setTimeout(()=>{if(game!==g||!canPlay())return;g.mistakes++;g.flips=[];if(g.mistakes>=g.cfg.mistakes)lost("pairs");else pairsView()},750)
}
function bubbleView(){
 clearTimeout(job);const g=game;if(!canPlay()||g.kind!=="pop")return;
 const grid=g.cfg.sea,max=grid*grid;
 const next=g.slot<0?Math.floor(Math.random()*max):(g.slot+1+Math.floor(Math.random()*(max-1)))%max;g.slot=next;
 paintGame(heading("Bong bóng biển")+'<p>'+g.hits+'/'+g.cfg.bubbles+' bong bóng · Còn '+(3-g.misses)+' lần bỏ lỡ</p><div class="pm-sea" style="--pm-sea-size:'+grid+'"><button type="button" class="pm-orb" data-play="popit" aria-label="Chạm bong bóng" style="grid-row:'+(Math.floor(next/grid)+1)+';grid-column:'+(next%grid+1)+';--pm-bubble-ms:'+g.cfg.bubbleMs+'ms"></button></div><p>Chạm bong bóng đang sáng trước khi nó tan.</p>');
 job=setTimeout(()=>{if(g!==game||!canPlay())return;if(document.hidden){bubbleView();return}if(++g.misses>=3)lost("pop");else bubbleView()},g.cfg.bubbleMs)
}
const pads=[["▲","Tam giác"],["●","Tròn"],["■","Vuông"],["◆","Thoi"]];
function echoView(){
 const g=game;
 paintGame(heading("Nhịp nhớ")+'<p>Vòng '+g.pattern.length+'/'+g.cfg.echo+' · <span id="pm-echo-status">'+(g.watch?"Nhìn dãy ô sáng…":"Đến lượt em")+'</span></p><div class="pm-pads" aria-label="Bốn ô nhịp">'+pads.map(([icon,name],i)=>
 '<button class="pm-pad" type="button" data-play="echohit" data-index="'+i+'" aria-label="'+name+'" '+(g.watch?"disabled":"")+'>'+icon+'</button>'
 ).join("")+'</div><p>Mỗi vòng thêm một ô. Chạm lại theo đúng thứ tự.</p>');
}
function echoRound(){
 clearTimeout(job);const g=game;g.watch=true;g.lit=-1;g.entered=0;echoView();let step=0;
 function next(){
  if(game!==g||!canPlay()||document.hidden)return;
  if(step===g.pattern.length){g.watch=false;echoView();return}
  const b=gameBoard.querySelector('[data-play="echohit"][data-index="'+g.pattern[step++]+'"]');if(!b)return;
  g.lit=Number(b.dataset.index);b.classList.add("pm-lit");
  job=setTimeout(()=>{if(game!==g||!canPlay())return;b.classList.remove("pm-lit");g.lit=-1;job=setTimeout(next,230)},g.cfg.lightMs)
 }
 job=setTimeout(next,450)
}
function echoHit(i){
 const g=game;if(g.kind!=="echo"||g.watch||!pads[i])return;
 if(g.pattern[g.entered]!==i){lost("echo");return}
 g.entered++;
 if(g.entered===g.pattern.length){
  if(g.entered===g.cfg.echo){win("echo");return}
  g.pattern.push(Math.floor(Math.random()*4));echoRound();return
 }
 setText($("pm-echo-status"),"Đúng "+g.entered+"/"+g.pattern.length+" nhịp")
}
function scanView(){
 const g=game,columns=Math.sqrt(g.cfg.size);
 paintGame(heading("Săn số")+'<p id="pm-scan-caption"><b id="pm-scan-next">Tìm số '+g.target+'</b> · <span id="pm-scan-time">'+Math.ceil(g.cfg.scanMs/1000)+' giây</span> · <span id="pm-scan-misses">'+g.cfg.wrong+' lượt chạm sai</span></p><div class="pm-numbers" style="--pm-num-size:'+columns+'" aria-label="Bảng số">'+g.cells.map(n=>'<button type="button" data-play="scanpick" data-index="'+n+'">'+n+'</button>').join("")+'</div><p>Chạm lần lượt từ 1 đến '+g.cfg.size+' trước khi hết giờ.</p>');
}
function scanPick(n,b){
 const g=game;if(g.kind!=="scan"||!g.cells.includes(n)||n<g.target)return;
 if(Date.now()>=g.deadline){lost("scan");return}
 if(n===g.target){
  b.disabled=true;if(++g.target>g.cfg.size){win("scan");return}
  setText($("pm-scan-next"),"Tìm số "+g.target);
 }else{
  b.classList.remove("pm-oops");void b.offsetWidth;b.classList.add("pm-oops");
  if(++g.misses>=g.cfg.wrong){lost("scan");return}
  setText($("pm-scan-misses"),(g.cfg.wrong-g.misses)+" lượt chạm sai")
 }
}
gameStart.addEventListener("click",openGame);gameExit.addEventListener("click",()=>{leaveGame();gameStart.focus()});
gameBoard.addEventListener("click",e=>{
 const b=e.target.closest("[data-play]");if(!b||!canPlay()||b.disabled)return;
 const act=b.dataset.play,i=Number(b.dataset.index);
 if(act==="menu"){menu();return}
 if(act==="level"){setLevel(b.dataset.index);menu();return}
 if(has(games,act)){if(activeGate())quizGate();else startGame(act);return}
 if(!game)return;
 if(act==="replay"&&game.kind==="won"){startGame(game.previous,game.level);return}
 if(act==="flip")flip(i);
 if(act==="popit"&&game.kind==="pop"){if(++game.hits===game.cfg.bubbles)win("pop");else bubbleView()}
 if(act==="echohit")echoHit(i);
 if(act==="scanpick")scanPick(i,b);
 if(game?.kind!=="question"||!activeGate())return;
 const q=gameBank[gate.q];
 if(act==="answer"&&gate.choice===null&&Number.isInteger(i)&&q.options[i]!==undefined){window.quizFeedback?.(i===q.answer);setGate({...gate,choice:i});quizGate()}
 if(act==="another"&&Number.isInteger(gate.choice)&&gate.choice!==q.answer)lost(gate.kind,gate.q);
 if(act==="retry"&&gate.choice===q.answer){const {kind,level:selected}=gate;setGate({});startGame(kind,selected)}
});
document.addEventListener("visibilitychange",()=>{
 if(!gameZone.hidden&&canPlay()&&game?.kind==="echo"&&game.watch){
  if(document.hidden)clearTimeout(job);else echoRound()
 }
});
window.addEventListener("storage",e=>{if(e.key===gameKey){gate=getLock();if(!gameZone.hidden&&canPlay())menu()}});

const calc=$("calc-panel"),calcToggle=$("calc-toggle"),screen=$("calc-screen"),trail=$("calc-trail");
let formula="",finished=false;
const symbols=s=>s.replaceAll("*","×").replaceAll("/","÷").replaceAll(".",",").replaceAll("-","−");
function enterCalc(k){
 if(k==="AC"){formula="";finished=false;trail.textContent=""}
 else if(k==="="){
  if(!formula||finished)return;
  try{
   const answer=calculate(formula);
   trail.textContent=symbols(formula)+" =";formula=answer;finished=true;
  }catch(e){trail.textContent=e.message;return}
 }else{
  trail.textContent="";
  if(k==="⌫")formula=formula.endsWith("√(")?formula.slice(0,-2):formula.slice(0,-1);
  else{
   if(finished&&/^[\d.(√]/.test(k))formula="";
   if(formula.length>=96){trail.textContent="Phép tính quá dài";return}
   if(k==="√")k="√(";
   if(k==="."&&formula.split(/[()*/+%-]/).pop().includes("."))return;
   if(/[\d)%]$/.test(formula)&&/^[√(]/.test(k)||/[)%]$/.test(formula)&&/^[\d.]/.test(k))formula+="*";
   formula+=k;
  }
  finished=false;
 }
 screen.textContent=symbols(formula)||"0";screen.scrollLeft=screen.scrollWidth;
}
for(const k of ["AC","(",")","⌫","√","%","/","*","7","8","9","-","4","5","6","+","1","2","3","=","0","."]){
 const btn=document.createElement("button");btn.type="button";btn.dataset.calc=k;
 btn.textContent=symbols(k);
 if(k==="⌫"||k==="AC")btn.setAttribute("aria-label",k==="AC"?"Xóa hết":"Xóa một ký tự");
 btn.addEventListener("click",()=>enterCalc(k));$("calc-keys").appendChild(btn);
}
function showCalc(show){
 if(show&&!panel.hidden)open(false);
 calc.hidden=!show;calcToggle.setAttribute("aria-expanded",String(show));
 if(show)calc.focus({preventScroll:true});
}
calcToggle.addEventListener("click",()=>showCalc(calc.hidden));
$("calc-close").addEventListener("click",()=>{showCalc(false);calcToggle.focus()});
toggle.addEventListener("click",()=>showCalc(false));
document.addEventListener("keydown",e=>{
 if(calc.hidden||e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
 if(e.key==="Escape"){showCalc(false);calcToggle.focus();e.preventDefault();e.stopPropagation();return}
 if(e.target.closest?.("textarea,input,select,[contenteditable],dialog"))return;
 const k=({Enter:"=",Backspace:"⌫",Delete:"AC",",":".",x:"*",X:"*"})[e.key]||e.key;
 if(!/^(?:[0-9()+*/.=%\u002d]|⌫|AC)$/.test(k))return;
 e.preventDefault();e.stopPropagation();enterCalc(k);
},true);

syncSettings();tick();setInterval(tick,500);
})();
