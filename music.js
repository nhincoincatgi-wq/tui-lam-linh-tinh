(()=> {
"use strict";
// An original quiet ambient loop composed with soft sine pads and bell tones.
// Generated locally in the browser; no downloads, copyrighted recordings or network requests.
const button=document.getElementById("music-toggle"),label=document.getElementById("music-label");
if(!button||!label)return;
const Audio=window.AudioContext||window.webkitAudioContext,Offline=window.OfflineAudioContext||window.webkitOfflineAudioContext;
let ctx,buffer,pending,source,gain,wanted=false,serial=0;
function ui(on,loading=false){button.setAttribute("aria-pressed",String(on));label.textContent=loading?"Đang tải…":on?"Nhạc: bật":"Nhạc: tắt";const text=on?"Tắt nhạc thiền nền":"Bật nhạc thiền nền";button.setAttribute("aria-label",text);button.title=text}
function notice(text){const el=document.getElementById("toast");if(el){el.textContent=text;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}}
if(!Audio||!Offline){button.disabled=true;label.textContent="Nhạc không hỗ trợ";return}
const hz=note=>440*2**((note-69)/12);
async function compose(){
  const rate=22050,duration=48,offline=new Offline(2,rate*duration,rate),output=offline.createGain();output.gain.value=.7;output.connect(offline.destination);
  const chords=[[50,57,64,66],[47,54,57,62],[43,50,57,59],[45,52,59,62]];
  function tone(note,start,length,level,attack,release,pan,kind="sine",detune=0){
    if(start+length>duration)length=duration-start;
    if(length<=0)return;
    const end=start+length,p=offline.createOscillator(),g=offline.createGain();p.type=kind;p.frequency.value=hz(note);p.detune.value=detune;
    p.connect(g);if(offline.createStereoPanner){const stereo=offline.createStereoPanner();stereo.pan.value=pan;g.connect(stereo);stereo.connect(output)}else g.connect(output);
    g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(level,start+Math.min(attack,length*.35));g.gain.setValueAtTime(level,Math.max(start+Math.min(attack,length*.35),end-Math.min(release,length*.5)));g.gain.linearRampToValueAtTime(0,end);
    p.start(start);p.stop(end);
  }
  chords.forEach((ch,i)=>ch.forEach((n,j)=>{tone(n,i*12,12,.048,2.8,4.1,(j-1.5)*.38);tone(n,i*12,12,.014,3.8,4.8,(1.5-j)*.28,"sine",3)}));
  const melody=[[1.6,74],[5.7,69],[9.4,76],[14.5,71],[18.6,66],[22.1,69],[26.1,74],[30.5,71],[34.2,69],[38.6,64],[42.1,69],[44.6,74]];
  melody.forEach(([t,n],i)=>{const pan=i%2===0?-.35:.35;tone(n,t,3.5,.022,.045,3.25,pan);tone(n+12,t,1.7,.005,.04,1.5,-pan)});
  return offline.startRendering();
}
function stop(){wanted=false;serial++;ui(false);if(source&&ctx){const old=source,oldGain=gain;source=null;gain=null;try{oldGain.gain.cancelScheduledValues(ctx.currentTime);oldGain.gain.setTargetAtTime(0,ctx.currentTime,.06);old.stop(ctx.currentTime+.4)}catch{}}}
async function start(){wanted=true;const attempt=++serial;ui(true,true);try{
  ctx??=new Audio();await ctx.resume();
  pending??=compose().then(b=>{buffer=b;return b}).catch(err=>{pending=null;throw err});await pending;
  if(!wanted||attempt!==serial)return;
  source=ctx.createBufferSource();source.buffer=buffer;source.loop=true;gain=ctx.createGain();gain.gain.setValueAtTime(0,ctx.currentTime);gain.gain.linearRampToValueAtTime(.5,ctx.currentTime+.8);source.connect(gain);gain.connect(ctx.destination);source.start();ui(true);
}catch(err){if(attempt!==serial)return;stop();notice("Không thể phát nhạc trên trình duyệt này. Em thử bật lại nhé.")}}
button.addEventListener("click",()=>{if(wanted)stop();else start()});
})();
