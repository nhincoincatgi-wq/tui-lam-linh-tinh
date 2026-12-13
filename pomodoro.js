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
  return {phase,settings,sessionMs,remainingMs,running,end:running?raw.end:0,cycle:clampInt(raw.cycle,0,0,4),stats,message:typeof raw.message==="string"?raw.message.slice(0,180):"",completedAt:Number.isFinite(raw.completedAt)?raw.completedAt:0};
}
function remaining(s,now=Date.now()){return s.running?Math.max(0,Math.min(s.sessionMs,s.end-now)):s.remainingMs}
function choose(s,phase){if(!Object.prototype.hasOwnProperty.call(modes,phase)||s.running)return s;const sessionMs=s.settings[phase]*MINUTE;return {...s,phase,sessionMs,remainingMs:sessionMs,running:false,end:0,message:"",completedAt:0}}
function reset(s){const sessionMs=s.settings[s.phase]*MINUTE;return {...s,sessionMs,remainingMs:sessionMs,running:false,end:0,message:"",completedAt:0}}
function start(s,now=Date.now()){if(s.running)return s;const ms=s.remainingMs||s.settings[s.phase]*MINUTE;return {...s,running:true,remainingMs:ms,end:now+ms,message:"",completedAt:0}}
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
  return {completed:true,finished,state:{...s,phase,cycle,stats,sessionMs,remainingMs:sessionMs,running:false,end:0,message,completedAt:at}};
}
function display(ms){const sec=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(sec/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0")}
function todayStats(s,now=Date.now()){const day=dayOf(now);return s.stats.day===day?s.stats:{day,rounds:0,minutes:0}}
const engine={initial,normalize,remaining,choose,reset,start,pause,applySettings,advance,display,todayStats,dayOf};
if(typeof module==="object"&&module.exports){module.exports=engine;return}
if(!document.body||document.getElementById("cqm-pomo"))return;
const root=document.createElement("div");root.id="cqm-pomo";root.innerHTML=`
<section class="pomo-panel" id="pomo-panel" aria-label="Đồng hồ Pomodoro" hidden>
  <div class="pomo-head"><div><h2>Pomodoro</h2><p>Học tập trung, nghỉ đúng lúc.</p></div><button type="button" id="pomo-close" class="pomo-icon" aria-label="Đóng đồng hồ">×</button></div>
  <div class="pomo-modes" aria-label="Chế độ đồng hồ">
    <button type="button" data-pomo-mode="focus" aria-pressed="true">Học</button><button type="button" data-pomo-mode="short" aria-pressed="false">Nghỉ ngắn</button><button type="button" data-pomo-mode="long" aria-pressed="false">Nghỉ dài</button>
  </div>
  <div id="pomo-ring" class="pomo-ring" role="progressbar" aria-label="Tiến độ phiên" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
    <div class="pomo-ring-inner"><span id="pomo-phase">Tập trung</span><strong id="pomo-time">25:00</strong><span id="pomo-state">Sẵn sàng bắt đầu</span></div>
  </div>
  <div class="pomo-actions"><button type="button" id="pomo-start" class="pomo-primary">▶ Bắt đầu</button><button type="button" id="pomo-reset" class="pomo-secondary" title="Đặt lại phiên">↺ Đặt lại</button></div>
  <div id="pomo-message" class="pomo-message" role="status" aria-live="polite" hidden></div>
  <div class="pomo-stats"><div><small>Chu kỳ hiện tại</small><div id="pomo-rounds" class="pomo-rounds" aria-label="0 trên 4 phiên"><i></i><i></i><i></i><i></i></div></div><div><small>Hôm nay</small><b id="pomo-stats">0 phiên · 0 phút</b></div></div>
  <details class="pomo-config"><summary>⚙ Cài đặt thời gian và âm báo</summary><form id="pomo-settings">
    <div class="pomo-fields"><label>Học (phút)<input id="pomo-focus" inputmode="numeric" type="number" min="1" max="120" required value="25"></label><label>Nghỉ ngắn<input id="pomo-short" inputmode="numeric" type="number" min="1" max="60" required value="5"></label><label>Nghỉ dài<input id="pomo-long" inputmode="numeric" type="number" min="1" max="120" required value="15"></label></div>
    <label class="pomo-check"><input id="pomo-sound" type="checkbox" checked> Âm báo cuối phiên</label>
    <button type="submit" id="pomo-apply" class="pomo-secondary">Áp dụng</button><p id="pomo-setting-hint">Đặt lại phiên hiện tại khi áp dụng thời gian mới.</p>
  </form></details>
</section>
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
function open(open){panel.hidden=!open;toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Thu gọn đồng hồ Pomodoro":"Mở đồng hồ Pomodoro");if(open)syncSettings()}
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
syncSettings();tick();setInterval(tick,500);
})();
