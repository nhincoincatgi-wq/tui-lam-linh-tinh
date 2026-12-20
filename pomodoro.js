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
const gameBank=window.STUDY_DATA?.lessons?.filter(l=>l.qs?.length).flatMap(l=>l.qs.map(q=>({...q,id:l.id,cat:l.cat,title:l.title})))||[];
const escapeGame=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function randomize(list){let a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function pickQuestion(previous){
 const file=location.pathname?.split("/").pop()?.split(".")[0],part=location.hash.split("/")[1]?.replace(/^(?:tinh-huong-|trong-tam-|mang-[0-3]-)/,"");
 const topic=part;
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
  (gameBank.length?'<p>Trả lời đúng một câu để chơi tiếp.</p>':''));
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
