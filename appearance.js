(() => {
"use strict";
const KEY="cqm-appearance-v1";
const palettes=[
 ["original","Nguyên bản","#1e634d","#f8f6ef","#101c18"],
 ["ocean","Đại dương","#287bb8","#edf5fc","#111e2d"],
 ["lavender","Oải hương","#9261c5","#f4effb","#20182e"],
 ["rose","Hồng pastel","#c15b84","#fdf0f4","#2e1a26"],
 ["sand","Nâu ấm","#ad793b","#f7f0e5","#272019"],
 ["slate","Tối giản","#64748b","#f1f4f7","#151b24"]
];
const hex=s=>typeof s==="string"&&/^#[0-9a-f]{6}$/i.test(s)?s.toLowerCase():null;
const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
const mix=(a,b,w)=>"#"+rgb(a).map((n,i)=>Math.round(n*(1-w)+rgb(b)[i]*w).toString(16).padStart(2,"0")).join("");
function lum(s){return rgb(s).map(n=>n/255).reduce((a,v,i)=>a+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4),0)}
const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
const ink=s=>contrast(s,"#000000")>=contrast(s,"#ffffff")?"#000000":"#ffffff";
function legible(color,background,min=4.5){
 if(contrast(color,background)>=min)return color;
 const target=ink(background);
 for(let step=1;step<=100;step++){
  const c=mix(color,target,step/100);
  if(contrast(c,background)>=min)return c;
 }
 return target;
}
function colors(background,accent){
 const dark=lum(background)<.179;
 const base=dark?"#ffffff":"#000000";
 function surface(from,toward,amount){
  for(let n=100;n>=0;n--){
   const c=mix(from,toward,amount*n/100);
   if(contrast(base,c)>=4.5)return c;
  }
  return from;
 }
 const panel=surface(background,"#ffffff",dark ? .055 : .45);
 const soft=surface(panel,accent,.13);
 const surfaces=[background,panel,soft];
 function readable(color){
  for(let n=0;n<=100;n++){
   const c=mix(color,base,n/100);
   if(surfaces.every(s=>contrast(c,s)>=4.5))return c;
  }
  return base;
 }
 const text=readable(dark?"#f2f3f7":"#19232b");
 const muted=readable(mix(text,panel,.32));
 const greenSoft=readable(accent);
 const hero=mix("#111820",accent,.19);
 const widget=mix("#111820",accent,.23);
 return {"--bg":background,"--panel":panel,"--text":text,"--muted":muted,
  "--border":mix(panel,base,.22),"--dark":hero,"--green":greenSoft,"--soft":soft,
  "--gold":legible(accent,panel,3),"--palette-fill":accent,"--palette-ink":ink(accent),
  "--palette-hero":hero,"--palette-hero-accent":legible(accent,hero,4.5),
  "--palette-widget":widget,"--palette-widget-edge":mix(widget,"#ffffff",.37),
  "--palette-widget-accent":legible(accent,widget,4.5),"color-scheme":dark?"dark":"light"};
}
function normalize(raw){
 const validPair=x=>hex(x?.background)&&hex(x?.accent)?{background:hex(x.background),accent:hex(x.accent)}:null;
 return {id:palettes.some(p=>p[0]===raw?.id)||raw?.id==="custom"?raw.id:"original",
  custom:{light:validPair(raw?.custom?.light),dark:validPair(raw?.custom?.dark)}};
}
if(typeof module==="object"&&module.exports){module.exports={palettes,normalize,colors,contrast,hex};return}
const root=document.documentElement;
const modeButton=document.getElementById("theme");
if(!modeButton||document.getElementById("appearance-open"))return;
let prefs=normalize(null);
try{prefs=normalize(JSON.parse(localStorage.getItem(KEY)||"null"))}catch{}
const mode=()=>root.dataset.theme==="dark"?"dark":"light";
function pair(id=prefs.id){
 if(id==="custom")return prefs.custom[mode()]||pair("original");
 const p=palettes.find(x=>x[0]===id)||palettes[0];
 return {background:p[mode()==="dark"?4:3],accent:p[2]};
}
const keys=Object.keys(colors("#ffffff","#1e634d"));
const opener=document.createElement("button");
opener.id="appearance-open";opener.className="icon-btn";opener.type="button";
opener.textContent="🎨";opener.title="Tùy chỉnh giao diện, âm thanh và rung";opener.setAttribute("aria-label",opener.title);
opener.setAttribute("aria-haspopup","dialog");
modeButton.insertAdjacentElement("afterend",opener);
const dialog=document.createElement("dialog");
dialog.id="appearance-dialog";dialog.setAttribute("aria-labelledby","appearance-title");
dialog.innerHTML='<div class="appearance-head"><h2 id="appearance-title">Giao diện &amp; phản hồi</h2><button type="button" id="appearance-close" class="icon-btn" aria-label="Đóng">×</button></div>'+
 '<div class="appearance-modes" role="group" aria-label="Chế độ sáng tối"><button type="button" data-mode="light">☀ Sáng</button><button type="button" data-mode="dark">☾ Tối</button></div>'+
 '<div class="appearance-grid" role="group" aria-label="Bảng màu"></div>'+
 '<div class="appearance-custom"><h3>Tự chọn màu</h3><label>Màu nền <span><input type="color" id="appearance-bg" aria-label="Màu nền"><code id="appearance-bg-value"></code></span></label><label>Màu chủ đạo <span><input type="color" id="appearance-accent" aria-label="Màu chủ đạo"><code id="appearance-accent-value"></code></span></label></div>'+
 '<div class="appearance-custom quiz-feedback-settings"><h3>Phản hồi khi trả lời</h3><label for="quiz-feedback-sound">🔊 Âm thanh nhẹ <input id="quiz-feedback-sound" type="checkbox"></label><label for="quiz-feedback-vibration">📳 Rung nhẹ <input id="quiz-feedback-vibration" type="checkbox"></label><small id="quiz-feedback-hint" class="muted"></small></div>'+ 
 '<div class="appearance-foot"><small>Màu chữ được điều chỉnh tự động để dễ đọc. Giao diện lưu trên thiết bị này.</small><button type="button" id="appearance-reset" class="secondary">Về mặc định</button></div>';
document.body.appendChild(dialog);
const $=id=>document.getElementById(id);
const grid=dialog.querySelector(".appearance-grid");
for(const [id,name,accent,bg,night] of palettes){
 const b=document.createElement("button");b.type="button";b.dataset.paletteId=id;
 b.innerHTML='<span class="appearance-swatches"><i style="background:'+bg+'"></i><i style="background:'+accent+'"></i><i style="background:'+night+'"></i></span><span>'+name+'</span>';
 b.addEventListener("click",()=>{prefs.id=id;update(true)});grid.appendChild(b)
}
function update(save=false){
 const p=pair();
 if(prefs.id==="original"){
  delete root.dataset.palette;for(const key of keys)root.style.removeProperty(key);
 }else{
  root.dataset.palette=prefs.id;
  for(const [key,val] of Object.entries(colors(p.background,p.accent)))root.style.setProperty(key,val);
 }
 $("appearance-bg").value=p.background;$("appearance-accent").value=p.accent;
 $("appearance-bg-value").textContent=p.background.toUpperCase();$("appearance-accent-value").textContent=p.accent.toUpperCase();
 dialog.querySelectorAll("[data-palette-id]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.paletteId===prefs.id)));
 dialog.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===mode())));
 if(save){try{localStorage.setItem(KEY,JSON.stringify(prefs))}catch{}}
}
function customize(field,value){
 const v=hex(value);if(!v)return;
 const p={...pair(),[field]:v};prefs={...prefs,id:"custom",custom:{...prefs.custom,[mode()]:p}};update(true);
}
$("appearance-bg").addEventListener("input",e=>customize("background",e.target.value));
$("appearance-accent").addEventListener("input",e=>customize("accent",e.target.value));
$("appearance-reset").addEventListener("click",()=>{prefs=normalize(null);update(true)});
dialog.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.mode!==mode())modeButton.click();update()}));
opener.addEventListener("click",()=>{update();dialog.showModal()});
$("appearance-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
new MutationObserver(()=>update()).observe(root,{attributes:true,attributeFilter:["data-theme"]});
window.addEventListener("storage",e=>{if(e.key===KEY){try{prefs=normalize(JSON.parse(e.newValue))}catch{prefs=normalize(null)}update()}});
update();
})();
