(()=> {
"use strict";
// Original browser-synthesized meditation collection. No remote audio or recordings.
const $=id=>document.getElementById(id),button=$("music-toggle"),label=$("music-label"),list=$("music-list"),panel=$("music-panel"),tracksEl=$("music-tracks"),now=$("music-now"),volumeEl=$("music-volume"),volumeText=$("music-volume-text");
if(!button||!list||!panel)return;
const Audio=window.AudioContext||window.webkitAudioContext,Offline=window.OfflineAudioContext||window.webkitOfflineAudioContext;
const tracks=[
{id:"tinh-tam",name:"Tĩnh tâm",desc:"Giai điệu êm · chuông ngân",icon:"🪷",chords:[[50,57,64,66],[47,54,57,62],[43,50,57,59],[45,52,59,62]],melody:[[1.6,74],[5.7,69],[9.4,76],[14.5,71],[18.6,66],[22.1,69],[26.1,74],[30.5,71],[34.2,69],[38.6,64],[42.1,69],[44.6,74]],voice:"bell"},
{id:"chuong-chua",name:"Chuông chùa",desc:"Chuông trầm · khoảng lặng",icon:"🔔",chords:[[43,50,57],[43,55,62],[41,48,55],[43,50,55]],melody:[[1.2,55],[9.3,62],[16,67],[25.3,55],[34.6,60],[42.5,55]],voice:"bowl"},
{id:"gio-truc",name:"Gió trúc",desc:"Sáo nhẹ · giai điệu chậm",icon:"🎋",chords:[[48,55,62,64],[45,52,57,60],[41,48,55,57],[43,50,55,60]],melody:[[1,72],[4.3,74],[8.7,76],[12.5,79],[16.8,76],[20.3,72],[25,69],[29.2,72],[33.6,74],[38.5,67],[42.7,72]],voice:"flute"},
{id:"suoi-an-yen",name:"Suối an yên",desc:"Tiếng nước dịu · đàn gảy",icon:"💧",chords:[[50,57,62],[47,54,57],[43,50,57],[45,52,59]],melody:[[1,69],[3,74],[7,76],[10,81],[14,66],[16,71],[20,74],[26,69],[30,74],[32,79],[38,64],[42,69],[45,74]],voice:"pluck",noise:"stream"},
{id:"mua-dem",name:"Mưa đêm",desc:"Mưa đều · nền âm trầm",icon:"🌧️",chords:[[45,52,57],[41,48,55],[48,55,60],[43,50,57]],melody:[[5,69],[17,72],[29,67],[41,74]],voice:"soft",noise:"rain"},
{id:"sen-no",name:"Sen nở",desc:"Đàn gảy ấm · tiết tấu thư giãn",icon:"🌸",chords:[[48,55,60,64],[45,52,57,60],[41,48,57,60],[43,50,55,62]],melody:[[1,60],[2.5,67],[4.6,72],[7.4,76],[10.1,72],[13,57],[15.2,64],[17.5,69],[20.7,72],[25,60],[27.4,65],[29.6,69],[33,72],[37,62],[39.7,67],[42,74],[45,72]],voice:"pluck"}
];
const STORAGE="cau-qua-mon-music-v2";
let selected=tracks[0].id,volume=50,ctx,source,gain,wanted=false,loading=false,serial=0,playingId=null;
try{const p=JSON.parse(localStorage.getItem(STORAGE)||"{}");if(tracks.some(t=>t.id===p.track))selected=p.track;if(Number.isFinite(p.volume))volume=Math.max(0,Math.min(100,Math.round(p.volume)))}catch{}
function save(){try{localStorage.setItem(STORAGE,JSON.stringify({track:selected,volume}))}catch{}}
const getTrack=()=>tracks.find(t=>t.id===selected)||tracks[0];
const cache=new Map(),pending=new Map();
function renderTracks(){
  tracksEl.innerHTML=tracks.map(t=>'<button type="button" class="music-track" data-track="'+t.id+'" aria-pressed="false"><span class="music-track-icon" aria-hidden="true">'+t.icon+'</span><span class="music-track-info"><b>'+t.name+'</b><small>'+t.desc+'</small></span><span class="music-track-state" aria-hidden="true">▷</span></button>').join("");
}
function ui(){
  button.setAttribute("aria-pressed",String(wanted));label.textContent=loading?"Đang tải…":wanted?"Nhạc: bật":"Nhạc: tắt";
  const action=wanted?"Tắt nhạc thiền nền":"Bật nhạc thiền nền";button.setAttribute("aria-label",action);button.title=action+" · "+getTrack().name;
  now.textContent=(loading?"Đang chuẩn bị: ":wanted?"Đang phát: ":"Đã chọn: ")+getTrack().name;
  tracksEl.querySelectorAll("[data-track]").forEach(b=>{
    const active=b.dataset.track===selected;b.setAttribute("aria-pressed",String(active));
    const state=b.querySelector(".music-track-state");state.textContent=active?(loading?"…":wanted?"♪":"✓"):"▷";
  });
  volumeEl.value=volume;volumeText.textContent=volume+"%";
}
function notice(text){const el=$("toast");if(el){el.textContent=text;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}}
function openPanel(open){panel.hidden=!open;list.setAttribute("aria-expanded",String(open));list.setAttribute("aria-label",open?"Đóng danh sách nhạc thiền":"Mở danh sách nhạc thiền")}
renderTracks();ui();
list.addEventListener("click",()=>openPanel(panel.hidden));$("music-close").addEventListener("click",()=>{openPanel(false);list.focus()});
document.addEventListener("click",e=>{if(!panel.hidden&&!panel.contains(e.target)&&!list.contains(e.target)&&!button.contains(e.target))openPanel(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){openPanel(false);list.focus()}});
if(!Audio||!Offline){button.disabled=true;tracksEl.querySelectorAll("button").forEach(b=>b.disabled=true);volumeEl.disabled=true;label.textContent="Nhạc không hỗ trợ";now.textContent="Trình duyệt chưa hỗ trợ phát nhạc.";return}
const hz=note=>440*2**((note-69)/12);
async function compose(track){
  const rate=22050,duration=48,offline=new Offline(2,rate*duration,rate),output=offline.createGain();output.gain.value=.72;output.connect(offline.destination);
  function tone(note,start,length,level,attack,release,pan,kind="sine",detune=0){
    length=Math.min(length,duration-start);if(length<=0)return;
    const end=start+length,a=Math.min(attack,length*.35),r=Math.min(release,length-a),p=offline.createOscillator(),g=offline.createGain();p.type=kind;p.frequency.value=hz(note);p.detune.value=detune;
    p.connect(g);if(offline.createStereoPanner){const stereo=offline.createStereoPanner();stereo.pan.value=pan;g.connect(stereo);stereo.connect(output)}else g.connect(output);
    g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(level,start+a);g.gain.setValueAtTime(level,Math.max(start+a,end-r));g.gain.linearRampToValueAtTime(0,end);p.start(start);p.stop(end);
  }
  track.chords.forEach((ch,i)=>ch.forEach((n,j)=>{
    const pad=track.voice==="bowl"?.028:track.noise?.033:.042;
    tone(n,i*12,12,pad,3,4.1,(j-1.5)*.33);
    tone(n,i*12,12,pad*.27,3.9,4.8,(1.5-j)*.26,"sine",3);
  }));
  track.melody.forEach(([t,n],i)=>{
    const pan=i%2===0?-.32:.32;
    if(track.voice==="bowl"){
      tone(n,t,6.7,.042,.09,6.5,pan);tone(n+12,t,4.5,.012,.13,4.2,pan);tone(n+19.1,t,2.8,.005,.08,2.6,-pan);
    }else if(track.voice==="flute"){
      tone(n,t,2.9,.035,.65,1.25,pan);tone(n+12,t,2.9,.006,.7,1.25,pan);tone(n+19,t,2.9,.002,.7,1.25,-pan);
    }else if(track.voice==="pluck"){
      tone(n,t,2.5,.03,.018,2.45,pan,"triangle");tone(n+12,t,1.2,.008,.018,1.15,pan);
    }else if(track.voice==="soft"){
      tone(n,t,5.0,.019,1.1,3.8,pan);tone(n+12,t,3.8,.004,.9,2.8,-pan);
    }else{
      tone(n,t,3.5,.022,.045,3.25,pan);tone(n+12,t,1.7,.005,.04,1.5,-pan);
    }
  });
  if(track.noise){
    const water=track.noise==="stream",noise=offline.createBuffer(2,rate*duration,rate);let seed=water?24719:93489;
    for(let ch=0;ch<2;ch++){
      const samples=noise.getChannelData(ch);let smoothed=0;
      for(let i=0;i<samples.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const raw=seed/2147483648-1;smoothed=smoothed*.94+raw*.06;const sec=i/rate;const tide=water?.65+.2*Math.sin(sec*Math.PI*.17)+.12*Math.sin(sec*Math.PI*.71):.8+.08*Math.sin(sec*Math.PI*.06);samples[i]=(water?smoothed*1.4+raw*.08:raw*.55+smoothed*.65)*tide;}
    }
    const ns=offline.createBufferSource(),filter=offline.createBiquadFilter(),ng=offline.createGain();ns.buffer=noise;filter.type=water?"lowpass":"bandpass";filter.frequency.value=water?1100:1800;filter.Q.value=water?.3:.45;ns.connect(filter);filter.connect(ng);ng.connect(output);ng.gain.setValueAtTime(0,0);ng.gain.linearRampToValueAtTime(water?.22:.14,1);ng.gain.setValueAtTime(water?.22:.14,duration-1);ng.gain.linearRampToValueAtTime(0,duration);ns.start(0);
  }
  return offline.startRendering();
}
function getBuffer(track){
  if(cache.has(track.id)){const b=cache.get(track.id);cache.delete(track.id);cache.set(track.id,b);return Promise.resolve(b)}
  if(pending.has(track.id))return pending.get(track.id);
  const task=compose(track).then(b=>{cache.set(track.id,b);while(cache.size>2)cache.delete(cache.keys().next().value);return b}).finally(()=>pending.delete(track.id));pending.set(track.id,task);return task;
}
function targetVolume(){return volume/100}
function stopSource(){
  if(source&&ctx){const old=source,oldGain=gain;source=null;gain=null;playingId=null;try{oldGain.gain.cancelScheduledValues(ctx.currentTime);oldGain.gain.setTargetAtTime(0,ctx.currentTime,.06);old.onended=()=>{try{old.disconnect();oldGain.disconnect()}catch{}};old.stop(ctx.currentTime+.4)}catch{}}
}
function stop(){wanted=false;loading=false;serial++;stopSource();ui()}
async function start(){
  const track=getTrack();wanted=true;loading=true;const attempt=++serial;stopSource();ui();
  try{
    ctx??=new Audio();await ctx.resume();const buffer=await getBuffer(track);
    if(!wanted||attempt!==serial)return;
    source=ctx.createBufferSource();source.buffer=buffer;source.loop=true;gain=ctx.createGain();gain.gain.setValueAtTime(0,ctx.currentTime);gain.gain.linearRampToValueAtTime(targetVolume(),ctx.currentTime+.8);source.connect(gain);gain.connect(ctx.destination);source.start();playingId=track.id;loading=false;ui();
  }catch(err){if(attempt!==serial)return;stop();notice("Không thể phát nhạc trên trình duyệt này. Em thử lại nhé.")}
}
button.addEventListener("click",()=>{if(wanted)stop();else start()});
tracksEl.addEventListener("click",e=>{const b=e.target.closest("[data-track]");if(!b||!tracks.some(t=>t.id===b.dataset.track))return;const id=b.dataset.track;if(id===selected&&wanted&&(loading||playingId===id))return;selected=id;save();start()});
volumeEl.addEventListener("input",()=>{volume=Math.max(0,Math.min(100,Math.round(Number(volumeEl.value)||0)));save();volumeText.textContent=volume+"%";if(gain&&ctx){gain.gain.cancelScheduledValues(ctx.currentTime);gain.gain.setTargetAtTime(targetVolume(),ctx.currentTime,.08)}});
})();
