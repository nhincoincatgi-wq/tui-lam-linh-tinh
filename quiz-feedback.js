// Local, optional answer feedback. No audio downloads or study-state changes.
(()=>{
 "use strict";
 const KEY="cqm-quiz-feedback-v1";
 const host=window,nav=navigator;
 const defaults={sound:true,vibration:true};
 const normalize=v=>({sound:v?.sound!==false,vibration:v?.vibration!==false});
 let prefs=defaults,context=null;
 try{prefs=normalize(JSON.parse(localStorage.getItem(KEY)||"null"))}catch{}
 const supported={sound:!!(host.AudioContext||host.webkitAudioContext),vibration:typeof nav.vibrate==="function"};
 function tone(right){
  if(!prefs.sound||!supported.sound)return;
  try{
   const Audio=host.AudioContext||host.webkitAudioContext;
   if(!context||context.state==="closed")context=new Audio();
   const ctx=context;
   const play=()=>{
    if(ctx.state!=="running"||!prefs.sound)return;
    const start=ctx.currentTime+.012;
    const notes=right?[[523.25,0,.09],[659.25,.085,.13]]:[[330,0,.11],[247,.095,.14]];
    for(const [freq,delay,duration] of notes){
     const osc=ctx.createOscillator(),gain=ctx.createGain(),t=start+delay;
     osc.type="sine";osc.frequency.value=freq;
     gain.gain.setValueAtTime(.0001,t);
     gain.gain.exponentialRampToValueAtTime(.045,t+.018);
     gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
     osc.connect(gain);gain.connect(ctx.destination);
     osc.onended=()=>{osc.disconnect();gain.disconnect()};
     osc.start(t);osc.stop(t+duration+.01);
    }
   };
   if(ctx.state==="running")play();else ctx.resume().then(play).catch(()=>{});
  }catch{}
 }
 function feedback(right){
  if(typeof right!=="boolean")return;
  tone(right);
  if(prefs.vibration&&supported.vibration){try{nav.vibrate(right?18:[22,45,22])}catch{}}
 }
 function set(setting,on){
  if(!Object.prototype.hasOwnProperty.call(defaults,setting))return;
  prefs={...prefs,[setting]:!!on};
  try{localStorage.setItem(KEY,JSON.stringify(prefs))}catch{}
  if(setting==="vibration"&&!on&&supported.vibration){try{nav.vibrate(0)}catch{}}
  sync();
 }
 function sync(){
  for(const setting of Object.keys(defaults)){
   const el=document.getElementById("quiz-feedback-"+setting);
   if(el){el.checked=prefs[setting]&&supported[setting];el.disabled=!supported[setting]}
  }
  const hint=document.getElementById("quiz-feedback-hint");
  if(hint){
   const unavailable=[!supported.sound?"âm thanh":"",!supported.vibration?"rung":""].filter(Boolean);
   hint.textContent=unavailable.length?"Trình duyệt này không hỗ trợ "+unavailable.join(" và ")+".":"Âm và rung nhẹ khi câu được chấm ngay.";
  }
 }
 function bind(){
  for(const setting of Object.keys(defaults)){
   const el=document.getElementById("quiz-feedback-"+setting);
   el?.addEventListener("change",()=>set(setting,el.checked));
  }
  sync();
 }
 host.addEventListener("storage",e=>{if(e.key===KEY){try{prefs=normalize(JSON.parse(e.newValue))}catch{prefs=defaults}sync()}});
 if(document.readyState==="complete")bind();else document.addEventListener("DOMContentLoaded",bind,{once:true});
 host.quizFeedback=feedback;
})();
