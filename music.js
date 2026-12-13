(()=> {
"use strict";
// Original meditation tracks and locally synthesized Baroque arrangements. YouTube streams are loaded separately on demand.
const $=id=>document.getElementById(id),button=$("music-toggle"),label=$("music-label"),list=$("music-list"),panel=$("music-panel"),tracksEl=$("music-tracks"),now=$("music-now"),volumeEl=$("music-volume"),volumeText=$("music-volume-text");
if(!button||!list||!panel)return;
const Audio=window.AudioContext||window.webkitAudioContext,Offline=window.OfflineAudioContext||window.webkitOfflineAudioContext;
const tracks=[
{id:"tinh-tam",name:"Tĩnh tâm",desc:"Giai điệu êm · chuông ngân",icon:"🪷",chords:[[50,57,64,66],[47,54,57,62],[43,50,57,59],[45,52,59,62]],melody:[[1.6,74],[5.7,69],[9.4,76],[14.5,71],[18.6,66],[22.1,69],[26.1,74],[30.5,71],[34.2,69],[38.6,64],[42.1,69],[44.6,74]],voice:"bell"},
{id:"chuong-chua",name:"Chuông chùa",desc:"Chuông trầm · khoảng lặng",icon:"🔔",chords:[[43,50,57],[43,55,62],[41,48,55],[43,50,55]],melody:[[1.2,55],[9.3,62],[16,67],[25.3,55],[34.6,60],[42.5,55]],voice:"bowl"},
{id:"gio-truc",name:"Gió trúc",desc:"Sáo nhẹ · giai điệu chậm",icon:"🎋",chords:[[48,55,62,64],[45,52,57,60],[41,48,55,57],[43,50,55,60]],melody:[[1,72],[4.3,74],[8.7,76],[12.5,79],[16.8,76],[20.3,72],[25,69],[29.2,72],[33.6,74],[38.5,67],[42.7,72]],voice:"flute"},
{id:"suoi-an-yen",name:"Suối an yên",desc:"Tiếng nước dịu · đàn gảy",icon:"💧",chords:[[50,57,62],[47,54,57],[43,50,57],[45,52,59]],melody:[[1,69],[3,74],[7,76],[10,81],[14,66],[16,71],[20,74],[26,69],[30,74],[32,79],[38,64],[42,69],[45,74]],voice:"pluck",noise:"stream"},
{id:"mua-dem",name:"Mưa đêm",desc:"Mưa đều · nền âm trầm",icon:"🌧️",chords:[[45,52,57],[41,48,55],[48,55,60],[43,50,57]],melody:[[5,69],[17,72],[29,67],[41,74]],voice:"soft",noise:"rain"},
{id:"sen-no",name:"Sen nở",desc:"Đàn gảy ấm · tiết tấu thư giãn",icon:"🌸",chords:[[48,55,60,64],[45,52,57,60],[41,48,57,60],[43,50,55,62]],melody:[[1,60],[2.5,67],[4.6,72],[7.4,76],[10.1,72],[13,57],[15.2,64],[17.5,69],[20.7,72],[25,60],[27.4,65],[29.6,69],[33,72],[37,62],[39.7,67],[42,74],[45,72]],voice:"pluck"},
{id:"bach-prelude",group:"baroque",name:"Prelude cung Đô trưởng",desc:"J. S. Bach · BWV 846 · toàn bài",icon:"🎹",piece:"bach"},
{id:"pachelbel-canon",group:"baroque",name:"Canon in D",desc:"J. Pachelbel · phối chủ đề",icon:"🎻",piece:"canon"},
{id:"baroque-largo",group:"baroque",name:"Largo Baroque",desc:"Đàn dây & harpsichord · bản mới",icon:"🎼",piece:"largo"},
{id:"dong-co-som",group:"ambient",name:"Đồng cỏ sớm",desc:"Piano ambient · tự biên soạn",icon:"🌿",chords:[[48,55,62,67],[45,52,60,64],[53,60,67,69],[50,57,64,67]],melody:[[1.7,72],[5,79],[8.2,76],[11,74],[14.6,69],[18.9,72],[23.4,76],[26.5,77],[29.3,72],[33.9,74],[38,69],[42.1,67],[45,72]],voice:"piano"},
{id:"ho-duoi-trang",group:"ambient",name:"Hồ dưới trăng",desc:"Piano chậm · sóng nước dịu",icon:"🌙",chords:[[47,54,62,66],[43,50,57,59],[50,57,64,66],[45,52,59,64]],melody:[[2,66],[6.2,74],[11.4,71],[15.2,67],[20.4,71],[26,69],[29.7,76],[34.4,74],[40.3,71],[44.7,64]],voice:"piano",noise:"stream"},
{id:"noi-tru-chan",group:"ambient",name:"Nơi trú chân",desc:"Synth ấm · piano thưa",icon:"🏕️",chords:[[41,48,55,60],[45,52,57,64],[48,55,62,64],[43,50,57,62]],melody:[[1.2,65],[4.8,72],[8.4,69],[15.6,64],[19.1,69],[23.2,76],[27,72],[31.4,74],[34.9,67],[39.1,71],[43.8,69],[46,62]],voice:"piano"}
];
const STORAGE="cau-qua-mon-music-v2";
let selected=tracks[0].id,volume=50,ctx,source,gain,wanted=false,loading=false,serial=0,playingId=null;
try{const p=JSON.parse(localStorage.getItem(STORAGE)||"{}");if(tracks.some(t=>t.id===p.track))selected=p.track;if(Number.isFinite(p.volume))volume=Math.max(0,Math.min(100,Math.round(p.volume)))}catch{}
function save(){try{localStorage.setItem(STORAGE,JSON.stringify({track:selected,volume}))}catch{}}
const getTrack=()=>tracks.find(t=>t.id===selected)||tracks[0];
const cache=new Map(),pending=new Map();
// Selection of YouTube uploads from artists and labels; no remote playback on page load.
const catalog={"alpha":{"Sweden":"5w3rRFWzjcM","Minecraft":"2S54N2mFV_A","Wet Hands":"lq1vZxM-Iic","Mice on Venus":"eMGRt0A9Yns","Subwoofer Lullaby":"lXoVugTertI","Haggstrom":"X9oPIMxTY5w","Moog City":"oqU153M-o1k","Chris":"CF_RobqAGWk","Key":"-CKR-McWeYk","Door":"oF5MfzRJ8dg","Death":"aFm67UOJ1V8","Living Mice":"SF0SohPjmiU","Oxygène":"t1o1P0tHKTc","Équinoxe":"VkynjYWG9ac","Dry Hands":"2j8im-7KS9Y","Thirteen":"c48_L4K1wPU","Excuse":"qmFedaouEK4","Cat":"GaGfUbgLyCE","Dog":"srYRe34pg_s","Danny":"Hm7QRNlcD9Y","Beginning":"ZVwZ8-D8rII","Droopy Likes Ricochet":"f8NsSxp5vtk","Droopy Likes Your Face":"fBvwipWtHoU"},"beta":{"Aria Math":"maWHojZTnTg","Taswell":"kXPNWJtC7gs","Floating Trees":"1JsoFfSiDz4","Moog City 2":"ML0ljUFlv8k","Dreiton":"VRYs-QfdToc","Alpha":"q6o7qpPHd7g","Ki":"92nm3GdTc8E","Dead Voxel":"j1s5w6E6cT0","Blind Spots":"vFFqBW1njo0","Flake":"7FiPwdmyFps","Concrete Halls":"CU3ZqbigBoY","Biome Fest":"_SeUeOvc98U","Mutation":"U2D8YssH7EU","Haunt Muskie":"YYfBJBj3emg","Warmth":"GNsXUj7My5E","Kyoto":"skvmfuYLZqU","Ballad of the Cats":"a_ivGUneSVo","The End":"HMFlksIzpkE","Chirp":"haqAwYh5WGw","Wait":"LB_zpWQ45us","Mellohi":"12KU49sLA1U","Stal":"R6AjFn99hGY","Strad":"x6N52XRku8A","Eleven":"IVlOByjuE0c","Ward":"ARFf0mnEsV4","Blocks":"0dd5KI2LkKE","Far":"J3CD2423Aww","Intro":"J1wZma12aXY"},"initiald":{"Deja Vu":["kZTfTBZIu9A","Dave Rodgers"],"Running in the 90's":["8WEe-MmC4ag","Max Coveri"],"Gas Gas Gas":["fTFxE32onKs","Manuel"],"Night of Fire":["YdHO0R4FeyQ","Niko"],"Heartbeat":["zYtOIAblUHs","Nathalie"],"The Top":["He2auyenXA0","Ken Blast"],"Forever Young":["ERpKRoI0xk0","Symbol"],"Space Boy":["TCoZoL2RFOU","Dave Rodgers"],"Killing My Love":["PCQVVN2jCxg","Leslie Parrish"],"Takumi":["x65LYqJ0Xlk","Neo"],"No One Sleep in Tokyo":["IZ8k6iJQXXU","Edo Boys"],"Burning Desire":["k11DZAB61dI","Mega NRG Man"]}};
const collections={alpha:"Minecraft · Alpha",beta:"Minecraft · Beta",initiald:"Initial D"};
const officialBox=$("official-player"),officialTitle=$("official-title");
const picker=$("yt-pick"),input=$("yt-url"),error=$("yt-error"),customForm=$("yt-custom");
const dock=$("yt-dock"),disc=$("yt-record");
let officialAlbum=null;
function parseYouTube(value){
 try{
  let text=value.trim();if(!/^https?:\/\//i.test(text))text="https://"+text;
  const u=new URL(text),host=u.hostname.toLowerCase(),parts=u.pathname.split("/").filter(Boolean);
  if(!["youtube.com","www.youtube.com","m.youtube.com","music.youtube.com","youtu.be","youtube-nocookie.com","www.youtube-nocookie.com"].includes(host)||u.username||u.password||u.port)return null;
  let id=host==="youtu.be"?parts[0]:["shorts","live","embed"].includes(parts[0])?parts[1]:parts[0]==="watch"?u.searchParams.get("v"):null;
  const listId=u.searchParams.get("list");
  if(id&&!/^[a-zA-Z0-9_-]{11}$/.test(id))return null;
  if(listId&&!/^[a-zA-Z0-9_-]{10,128}$/.test(listId))return null;
  if(!id&&!listId)return null;
  return {id,listId}
 }catch{return null}
}
// Use YouTube's official IFrame API. The standard player works even if the optional JS API is blocked.
const previous=$("yt-prev"),next=$("yt-next"),switcher=$("yt-play"),errorText=$("yt-status");
let api=null,isReady=false,loadingApi=false,frame=null,epoch=0;
function controls(on){
 isReady=on;
 const inQueue=!!(officialAlbum?.group||officialAlbum?.listId);
 previous.disabled=next.disabled=!on||!inQueue;
 switcher.disabled=!on;
 if(!on)switcher.textContent="Phát";
}
function idlePlayer(){
 epoch++;controls(false);
 const old=api;api=null;
 try{old?.destroy?.()}catch{}
 if(frame){frame.remove();frame=null}
}
function updateName(){
 const item=officialAlbum;
 if(!isReady||!item)return;
 const queue=api.getPlaylist?.(),n=api.getPlaylistIndex?.();
 if(item.group&&Array.isArray(queue)&&Number.isInteger(n)&&n>=0){
   const entries=Object.entries(catalog[item.group]);
   const i=entries.findIndex(([,v])=>(typeof v==="string"?v:v[0])===queue[n]);
   if(i>=0){
     item.index=i;item.name=collections[item.group]+" · "+entries[i][0];
     if($("yt-collection").value===item.group)picker.value=String(i);
     officialTitle.textContent=item.name;ui();
   }
 }
}
function bindPlayer(){
 if(!officialAlbum||!frame||api||!window.YT?.Player)return;
 const stamp=epoch;
 const events={
  onReady(e){if(stamp!==epoch)return;api=e.target;controls(true);api.setVolume?.(volume);errorText.hidden=true;
    if(officialAlbum?.group)api.cuePlaylist([officialAlbum.id,...officialAlbum.queue],0,officialAlbum.resumeAt||0);
    else updateName();
    ui()},
  onStateChange(e){if(stamp!==epoch)return;switcher.textContent=e.data===1?"Tạm dừng":"Phát";if(e.data===1||e.data===5){errorText.hidden=true;updateName()}},
  onError(e){if(stamp!==epoch)return;errorText.hidden=false;errorText.textContent=[101,150].includes(e.data)?"Video không cho phát nhúng. Chọn bài khác nhé.":"Không phát được video này. Kiểm tra kết nối hoặc chọn bài khác."},
  onAutoplayBlocked(){if(stamp!==epoch)return;errorText.hidden=false;errorText.textContent="Nhấn nút phát trong khung video để bắt đầu."}
 };
 try{api=new window.YT.Player(frame,{events})}catch{controls(false)}
}
function loadPlayerApi(){
 if(window.YT?.Player){bindPlayer();return}
 if(loadingApi)return;
 loadingApi=true;const script=document.createElement("script");
 script.src="https://www.youtube.com/iframe_api";script.async=true;
 window.onYouTubeIframeAPIReady=()=>{loadingApi=false;bindPlayer()};
 script.onerror=()=>{loadingApi=false;script.remove();if(officialAlbum){errorText.hidden=false;errorText.textContent="Dùng các nút trong khung video để điều khiển."}};
 document.head.appendChild(script);
}
// Position relative to the available space, so saved corners survive resizing.
const grip=$("yt-grip"),options=$("yt-options"),settings=$("yt-settings"),clearance=$("yt-clear");
const prefKey="nhi-player-layout-v1",clamp=(n,max)=>Math.min(Math.max(0,n),max);
let pos=null,drag=null;
try{
 const p=JSON.parse(localStorage.getItem(prefKey));
 if(Number.isFinite(p?.x)&&Number.isFinite(p?.y))pos={x:clamp(p.x,1),y:clamp(p.y,1)};
 if(Number.isFinite(p?.clear))clearance.value=clamp(p.clear,100);
}catch{}
function persistLayout(){
 try{localStorage.setItem(prefKey,JSON.stringify({...pos,clear:Number(clearance.value)}))}catch{}
}
function paint(){
 const n=Number(clearance.value);
 $("yt-percent").textContent=n+"%";
 officialBox.style.setProperty("--bar-fill",(100-n)+"%");
}
function locate(x,y){
 if(officialBox.hidden)return;
 if(!pos&&x===undefined){document.body.classList.remove("yt-free");return}
 document.body.classList.add("yt-free");
 const box=officialBox.getBoundingClientRect();
 const w=Math.max(0,document.documentElement.clientWidth-box.width-8);
 const h=Math.max(0,window.innerHeight-box.height-8);
 if(x!==undefined)pos={x:w?clamp(x-4,w)/w:0,y:h?clamp(y-4,h)/h:0};
 officialBox.style.setProperty("--box-x",Math.round(4+w*pos.x)+"px");
 officialBox.style.setProperty("--box-y",Math.round(4+h*pos.y)+"px");
}
function toggleSettings(show){
 settings.hidden=!show;options.setAttribute("aria-expanded",String(show));locate();
}
function home(){pos=null;toggleSettings(false);persistLayout();grip.focus({preventScroll:true})}
function finishDrag(e){
 if(!drag||drag.id!==e.pointerId)return;
 drag=null;persistLayout();
}
grip.addEventListener("pointerdown",e=>{
 if(drag||e.button!==0)return;
 const b=officialBox.getBoundingClientRect();
 grip.setPointerCapture(e.pointerId);
 drag={id:e.pointerId,x:e.clientX-b.left,y:e.clientY-b.top};
});
grip.addEventListener("pointermove",e=>{
 if(drag&&drag.id===e.pointerId)locate(e.clientX-drag.x,e.clientY-drag.y);
});
for(const ev of ["pointerup","pointercancel","lostpointercapture"])grip.addEventListener(ev,finishDrag);
grip.addEventListener("keydown",e=>{
 const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];
 if(!dir)return;
 e.preventDefault();const b=officialBox.getBoundingClientRect(),step=e.shiftKey?40:10;
 locate(b.left+dir[0]*step,b.top+dir[1]*step);persistLayout();
});
options.addEventListener("click",()=>toggleSettings(settings.hidden));
$("yt-done").addEventListener("click",()=>{toggleSettings(false);options.focus({preventScroll:true})});
$("yt-home").addEventListener("click",home);
clearance.addEventListener("input",()=>{paint();persistLayout()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!settings.hidden)toggleSettings(false)});
window.addEventListener("resize",()=>locate());
if(window.ResizeObserver)new window.ResizeObserver(()=>locate()).observe(officialBox);
paint();
function closeOfficial(render=true){
 if(!officialAlbum)return;
 resizePlayer(false);officialAlbum=null;dock.hidden=true;idlePlayer();officialBox.hidden=true;document.body.classList.remove("yt-free");drag=null;
 document.body.classList.remove("yt-active");if(render)ui()
}
const sizeButton=$("yt-min"),parkButton=$("yt-park");
function resizePlayer(small){
 if(small)document.body.classList.add("yt-small");
 else document.body.classList.remove("yt-small");
 parkButton.hidden=!small;
 sizeButton.textContent=small?"⤢":"−";
 sizeButton.title=small?"Phóng to trình phát":"Thu nhỏ, vẫn phát nhạc";
 sizeButton.setAttribute("aria-label",sizeButton.title);toggleSettings(false);
}
sizeButton.addEventListener("click",()=>{
 if(officialAlbum&&!officialBox.hidden)resizePlayer(parkButton.hidden);
});
function parkPlayer(){
 if(!officialAlbum||officialBox.hidden)return;
 if(isReady){
  try{
   updateName();
   const item=officialAlbum;
   const id=api.getPlaylist?.()?.[api.getPlaylistIndex?.()];
   if(item.group){
    const ids=Object.values(catalog[item.group]).map(v=>typeof v==="string"?v:v[0]);
    item.id=ids[item.index];item.queue=ids.slice(item.index+1).concat(ids.slice(0,item.index));
   }else if(item.listId&&typeof id==="string"&&/^[a-zA-Z0-9_-]{11}$/.test(id))item.id=id;
   const at=api.getCurrentTime?.();
   if(Number.isFinite(at))item.resumeAt=Math.max(0,Math.floor(at));
   api.pauseVideo?.();
  }catch{}
 }
 resizePlayer(false);idlePlayer();officialBox.hidden=true;document.body.classList.remove("yt-free");drag=null;document.body.classList.remove("yt-active");
 dock.hidden=false;disc.title="Mở lại: "+officialAlbum.name;ui();disc.focus({preventScroll:true});
}
parkButton.addEventListener("click",parkPlayer);
$("yt-dismiss").addEventListener("click",()=>{closeOfficial();button.focus({preventScroll:true})});
disc.addEventListener("click",()=>{
 if(!officialAlbum||dock.hidden)return;
 playVideo(officialAlbum);$("yt-min").focus({preventScroll:true});
});
function playVideo(item){
 stop();closeOfficial(false);officialAlbum=item;
 const {id,listId,queue=[],name}=item;
 const params=new URLSearchParams({playsinline:"1",rel:"0",controls:"1",enablejsapi:"1",origin:location.origin});
 if(item.resumeAt)params.set("start",String(item.resumeAt));
 if(listId){params.set("listType","playlist");params.set("list",listId)}

 officialTitle.textContent=name;
 officialBox.hidden=false;document.body.classList.add("yt-active");controls(false);
 frame=document.createElement("iframe");frame.id="official-frame";frame.title=name+" – YouTube";
 frame.width="100%";frame.height="204";frame.allow="autoplay; encrypted-media; fullscreen; picture-in-picture";frame.allowFullscreen=true;
 frame.referrerPolicy="strict-origin-when-cross-origin";frame.src="https://www.youtube-nocookie.com/embed/"+(id||"videoseries")+"?"+params;
 $("yt-stage").replaceChildren(frame);errorText.hidden=true;openPanel(false);ui();locate();loadPlayerApi()
}
switcher.addEventListener("click",()=>{if(isReady){if(api.getPlayerState()===1)api.pauseVideo();else api.playVideo()}});
function step(direction){
 if(!isReady||!officialAlbum)return;
 const queue=api.getPlaylist?.();
 if(queue?.length>1){
  const i=Math.max(0,api.getPlaylistIndex());api.playVideoAt((i+direction+queue.length)%queue.length)
 }else if(officialAlbum.group){
  const group=officialAlbum.group,n=Object.keys(catalog[group]).length;
  openOfficial(group,(officialAlbum.index+direction+n)%n);
 }else if(direction>0)api.nextVideo();else api.previousVideo();
}
previous.addEventListener("click",()=>step(-1));next.addEventListener("click",()=>step(1));
function openOfficial(group,index=0){
 const items=Object.entries(catalog[group]||{});if(!items[index])return;
 const ids=items.map(([,v])=>typeof v==="string"?v:v[0]);
 const queue=ids.slice(index+1).concat(ids.slice(0,index));
 playVideo({group,index,id:ids[index],queue,name:collections[group]+" · "+items[index][0]});
}
function fillPicker(group){
 picker.replaceChildren();
 Object.keys(catalog[group]).forEach((name,i)=>{const opt=document.createElement("option");opt.value=String(i);opt.textContent=name;picker.appendChild(opt)});
}
function showCollection(group){$("yt-collection").value=group;fillPicker(group)}
$("yt-collection").addEventListener("change",e=>fillPicker(e.target.value));
$("yt-go").addEventListener("click",()=>openOfficial($("yt-collection").value,Number(picker.value)));
$("official-stop").addEventListener("click",()=>closeOfficial());
customForm.addEventListener("submit",e=>{
 e.preventDefault();const parsed=parseYouTube(input.value);
 error.hidden=!!parsed;if(!parsed){input.focus();return}
 playVideo({...parsed,name:parsed.listId?"Playlist YouTube":"Video YouTube"})
});
input.addEventListener("input",()=>{error.hidden=true});
showCollection("alpha");
const filters=$("music-filters"),groupNames={meditation:"Nhạc thiền",baroque:"Baroque",ambient:"Ambient · piano thư giãn",initiald:"⚡ Initial D · nhạc gốc trên YouTube"};let musicFilter="all";
function renderTracks(){
  let last="";
  const locals=tracks.filter(t=>musicFilter==="all"||(t.group||"meditation")===musicFilter).map(t=>{const group=t.group||"meditation",heading=group!==last?'<h3 class="music-group">'+groupNames[group]+'</h3>':"";last=group;return heading+'<button type="button" class="music-track" data-track="'+t.id+'" aria-pressed="false"><span class="music-track-icon" aria-hidden="true">'+t.icon+'</span><span class="music-track-info"><b>'+t.name+'</b><small>'+t.desc+'</small></span><span class="music-track-state" aria-hidden="true">▷</span></button>'}).join("");
  const external=musicFilter==="all"||musicFilter==="initiald"?'<h3 class="music-group">'+groupNames.initiald+'</h3>'+Object.entries(catalog.initiald).map(([name,[id,artist]],i)=>'<button type="button" class="music-track" data-youtube="'+i+'" aria-pressed="false"><span class="music-track-icon" aria-hidden="true">▶</span><span class="music-track-info"><b>'+name+'</b><small>'+artist+'</small></span><span class="music-track-state" aria-hidden="true">▷</span></button>').join(""):"";
  tracksEl.innerHTML=locals+external;
}
function ui(){
  button.setAttribute("aria-pressed",String(wanted||!!officialAlbum));label.textContent=officialAlbum?"YouTube":loading?"Đang tải…":wanted?"Nhạc: bật":"Nhạc: tắt";
  const action=officialAlbum?"Tắt trình phát YouTube":wanted?"Tắt nhạc nền":"Bật nhạc nền";button.setAttribute("aria-label",action);button.title=action+" · "+(officialAlbum?officialAlbum.name:getTrack().name);
  now.textContent=officialAlbum?(dock.hidden?"Mở trình phát: ":"Đã thu gọn: ")+officialAlbum.name:(loading?"Đang chuẩn bị: ":wanted?"Đang phát: ":"Đã chọn: ")+getTrack().name;
  tracksEl.querySelectorAll("[data-track]").forEach(b=>{
    const active=!officialAlbum&&b.dataset.track===selected;if(!Audio||!Offline)b.disabled=true;b.setAttribute("aria-pressed",String(active));
    const state=b.querySelector(".music-track-state");state.textContent=active?(loading?"…":wanted?"♪":"✓"):"▷";
  });
  tracksEl.querySelectorAll("[data-youtube]").forEach(b=>{
    const active=officialAlbum?.group==="initiald"&&Number(b.dataset.youtube)===officialAlbum.index;b.setAttribute("aria-pressed",String(active));b.querySelector(".music-track-state").textContent=active?"♪":"▷";
  });
  volumeEl.value=volume;volumeText.textContent=officialAlbum&&!isReady?"Trong YouTube":volume+"%";volumeEl.disabled=officialAlbum?!isReady:!Audio||!Offline;
}
function notice(text){const el=$("toast");if(el){el.textContent=text;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}}
function openPanel(open){panel.hidden=!open;list.setAttribute("aria-expanded",String(open));list.setAttribute("aria-label",open?"Đóng danh sách nhạc nền":"Mở danh sách nhạc nền")}
renderTracks();ui();
filters.addEventListener("click",e=>{const b=e.target.closest("[data-music-filter]");if(!b)return;const id=b.dataset.musicFilter;if(id!=="all"&&!groupNames[id])return;musicFilter=id;filters.querySelectorAll("[data-music-filter]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.musicFilter===id)));renderTracks();ui()});
tracksEl.addEventListener("click",e=>{const b=e.target.closest("[data-youtube]");if(b){showCollection("initiald");picker.value=b.dataset.youtube;openOfficial("initiald",Number(b.dataset.youtube))}});
list.addEventListener("click",()=>openPanel(panel.hidden));$("music-close").addEventListener("click",()=>{openPanel(false);list.focus()});
document.addEventListener("click",e=>{if(!panel.hidden&&!panel.contains(e.target)&&!list.contains(e.target)&&!button.contains(e.target))openPanel(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){openPanel(false);list.focus()}});
if(!Audio||!Offline){volumeEl.addEventListener("input",()=>{volume=Number(volumeEl.value);save();if(isReady)api.setVolume(volume);ui()});button.addEventListener("click",()=>{if(officialAlbum)closeOfficial()});tracksEl.querySelectorAll("[data-track]").forEach(b=>b.disabled=true);volumeEl.disabled=true;label.textContent="Nhạc không hỗ trợ";now.textContent="Trình duyệt chưa hỗ trợ phát nhạc.";return}
const hz=note=>440*2**((note-69)/12);
async function compose(track){
  if(track.piece)return composeBaroque(track.piece);
  const rate=22050,duration=48,offline=new Offline(2,rate*duration,rate),output=offline.createGain();output.gain.value=.72;output.connect(offline.destination);
  function tone(note,start,length,level,attack,release,pan,kind="sine",detune=0){
    length=Math.min(length,duration-start);if(length<=0)return;
    const end=start+length,a=Math.min(attack,length*.35),r=Math.min(release,length-a),p=offline.createOscillator(),g=offline.createGain();p.type=kind;p.frequency.value=hz(note);p.detune.value=detune;
    p.connect(g);if(offline.createStereoPanner){const stereo=offline.createStereoPanner();stereo.pan.value=pan;g.connect(stereo);stereo.connect(output)}else g.connect(output);
    g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(level,start+a);g.gain.setValueAtTime(level,Math.max(start+a,end-r));g.gain.linearRampToValueAtTime(0,end);p.start(start);p.stop(end);
  }
  track.chords.forEach((ch,i)=>ch.forEach((n,j)=>{
    const pad=track.voice==="bowl"?.028:track.voice==="piano"?.024:track.noise?.033:.042;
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
    }else if(track.voice==="piano"){
      tone(n,t,3.5,.027,.026,3.35,pan);
      tone(n+12,t,1.65,.007,.023,1.55,pan);
      tone(n+19,t,.7,.002,.018,.65,-pan);
      tone(n,t+.29,2.8,.004,.08,2.65,-pan);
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
// Public-domain Bach score (Mutopia CC0); chord-pattern reduction preserves
// pitch and onset for the opening 32 bars; final bars transcribed separately.
const bachScore={"measures":[[60,64,67,72,76],[60,62,69,74,77],[59,62,67,74,77],[60,64,67,72,76],[60,64,69,76,81],[60,62,66,69,74],[59,62,67,74,79],[59,60,64,67,72],[57,60,64,67,72],[50,57,62,66,72],[55,59,62,67,71],[55,58,64,67,73],[53,57,62,69,74],[53,56,62,65,71],[52,55,60,67,72],[52,53,57,60,65],[50,53,57,60,65],[43,50,55,59,65],[48,52,55,60,64],[48,55,58,60,64],[41,53,57,60,64],[42,48,57,60,63],[44,53,59,60,62],[43,53,55,59,62],[43,52,55,60,64],[43,50,55,60,65],[43,50,55,59,65],[43,51,57,60,66],[43,52,55,60,67],[43,50,55,60,65],[43,50,55,59,65],[36,48,55,58,64]],"tail":[[53,57,60,65,60,57,60,57,53,57,53,50,53,50],[67,71,74,77,74,71,74,71,67,71,62,65,64,62]],"leftTail":[[36,36],[48,47]]};
function composeBaroque(piece){
  const rate=22050,beat=piece==="bach"?60/64:piece==="canon"?60/72:60/66;
  const bars=piece==="bach"?35:piece==="canon"?16:16;
  const meter=piece==="largo"?3:4;
  const duration=bars*meter*beat+2.4,buffer=ctx.createBuffer(2,Math.ceil(rate*duration),rate);
  const l=buffer.getChannelData(0),r=buffer.getChannelData(1),SIZE=2048,MASK=SIZE-1;
  const tables={};
  for(const [v,h] of Object.entries({keys:[1,.45,.23,.15,.085,.06,.04,.028],strings:[1,.34,.23,.14,.082,.05,.03],flute:[1,.10,.035,.012]})){
    const table=new Float32Array(SIZE),sum=h.reduce((a,b)=>a+b,0);for(let i=0;i<SIZE;i++){for(let k=0;k<h.length;k++)table[i]+=h[k]*Math.sin(2*Math.PI*(k+1)*i/SIZE)/sum}
    tables[v]=table;
  }
  function add(note,start,length,level,voice="keys",pan=0){
    const begin=Math.floor(start*rate),n=Math.min(Math.ceil(length*rate),l.length-begin);if(n<=0)return;
    const table=tables[voice],inc=hz(note)*SIZE/rate,attack=Math.min(n*.3,rate*(voice==="keys"?.009:.19)),release=Math.min(n*.6,rate*(voice==="keys"?.12:.32));
    const left=level*Math.sqrt((1-pan)/2),right=level*Math.sqrt((1+pan)/2),decay=Math.exp(-1/(rate*(note<55?1.15:.48)));
    let phase=0,envDecay=1;
    for(let j=0;j<n;j++){
      let env=Math.min(1,j/Math.max(1,attack),(n-1-j)/Math.max(1,release));if(voice==="keys")env*=envDecay;
      const v=table[Math.floor(phase)&MASK]*env;l[begin+j]+=v*left;r[begin+j]+=v*right;
      phase+=inc*(voice==="keys"?1:1+.0023*Math.sin(j*2*Math.PI*4.7/rate));envDecay*=decay;
    }
  }
  if(piece==="bach"){
    const step=beat/4;
    bachScore.measures.forEach((m,i)=>{
      for(let repeat=0;repeat<2;repeat++){const t=i*4*beat+repeat*2*beat;add(m[0],t,beat*1.95,.09,"keys",-.28);add(m[1],t+step,beat*1.75,.071,"keys",-.14);
      [m[2],m[3],m[4],m[2],m[3],m[4]].forEach((n,j)=>add(n,t+(j+2)*step,beat*.73,.079,"keys",.14));}
    });
    bachScore.tail.forEach((notes,i)=>{const t=(32+i)*4*beat;add(bachScore.leftTail[0][i],t,beat*3.98,.10,"keys",-.28);add(bachScore.leftTail[1][i],t+step,beat*3.75,.077,"keys",-.14);notes.forEach((n,j)=>add(n,t+(j+2)*step,beat*.73,.079,"keys",.14));});
    [36,48,64,67,72].forEach((n,i)=>add(n,34*4*beat+i*.025,beat*4+1.9,.10,"keys",(i-2)*.12));
  }else if(piece==="canon"){
    // Public-domain ground bass and opening motif, arranged for a calm looping excerpt.
    // Score consulted: Jim Paterson / Mutopia CanonInD (CC BY 4.0). Arrangement modified.
    const root=[50,45,47,42,43,50,43,45],harm=[[62,66,69],[61,64,69],[59,62,66],[57,61,66],[59,62,67],[62,66,69],[59,62,67],[61,64,69]];
    const motif=[[74,73,71,69,67,66,67,71],[66,57,62,66,71,74,71,73],[78,76,74,73,71,69,71,73]];
    for(let bar=0;bar<16;bar++){
      const t=bar*4*beat;
      for(let j=0;j<2;j++){const idx=(bar*2+j)%8,at=t+j*2*beat;add(root[idx],at,beat*1.95,.085,"strings",-.3);harm[idx].forEach((n,k)=>add(n,at+k*beat*.5,beat*.85,.028,"keys",(k-1)*.3));}
      if(bar>=2){const pos=(bar-2)*2,m=motif[Math.floor(pos/8)%motif.length];add(m[pos%8],t,beat*1.94,.076,"strings",.26);add(m[(pos+1)%8],t+beat*2,beat*1.94,.076,"strings",.26);}
      if(bar>=4){const pos=(bar-4)*2,m=motif[Math.floor(pos/8)%motif.length];add(m[pos%8]-12,t,beat*1.94,.047,"strings",-.12);add(m[(pos+1)%8]-12,t+beat*2,beat*1.94,.047,"strings",-.12);}
    }
    [50,57,62,66,69,74].forEach((n,i)=>add(n,16*4*beat,2.0,.04,"strings",(i-2)*.11));
  }else{
    // Newly composed slow triple-meter Baroque-style Largo.
    const harmony=[[45,52,57,60],[41,48,53,57],[43,50,55,59],[48,55,60,64],[45,52,57,60],[38,45,53,57],[40,47,52,56],[45,52,57,60]];
    const melody=[[69,72,71],[69,65,67],[67,71,74],[72,71,67],[69,72,76],[74,72,69],[68,71,68],[69,64,69],[72,76,74],[72,69,65],[67,71,74],[76,74,72],[72,71,69],[69,65,62],[64,68,71],[69,64,69]];
    for(let i=0;i<16;i++){
      const t=i*3*beat,h=harmony[i%8];add(h[0],t,2.95*beat,.075,"strings",-.28);
      for(let j=0;j<3;j++){add(h[j+1],t+j*beat,beat*.9,.058,"keys",-.12+j*.12);add(melody[i][j],t+j*beat,beat*.98,.075,"flute",.27)}
      add(h[2],t,2.85*beat,.028,"strings",.03);
    }
    [45,52,57,60,69].forEach((n,i)=>add(n,16*3*beat,2.0,.045,"strings",(i-2)*.15));
  }
  // Keep a comfortable peak across tracks; a short release avoids a loop click.
  let peak=0;for(let i=0;i<l.length;i++)peak=Math.max(peak,Math.abs(l[i]),Math.abs(r[i]));
  if(peak>0){const scale=.25/peak;for(let i=0;i<l.length;i++){l[i]*=scale;r[i]*=scale}}
  return buffer;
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
  closeOfficial(false);const track=getTrack();wanted=true;loading=true;const attempt=++serial;stopSource();ui();
  try{
    ctx??=new Audio();await ctx.resume();const buffer=await getBuffer(track);
    if(!wanted||attempt!==serial)return;
    source=ctx.createBufferSource();source.buffer=buffer;source.loop=true;gain=ctx.createGain();gain.gain.setValueAtTime(0,ctx.currentTime);gain.gain.linearRampToValueAtTime(targetVolume(),ctx.currentTime+.8);source.connect(gain);gain.connect(ctx.destination);source.start();playingId=track.id;loading=false;ui();
  }catch(err){if(attempt!==serial)return;stop();notice("Không thể phát nhạc trên trình duyệt này. Em thử lại nhé.")}
}
button.addEventListener("click",()=>{if(officialAlbum)closeOfficial();else if(wanted)stop();else start()});
tracksEl.addEventListener("click",e=>{const b=e.target.closest("[data-track]");if(!b||!tracks.some(t=>t.id===b.dataset.track))return;const id=b.dataset.track;if(id===selected&&wanted&&(loading||playingId===id))return;selected=id;save();start()});
volumeEl.addEventListener("input",()=>{volume=Math.max(0,Math.min(100,Math.round(Number(volumeEl.value)||0)));save();volumeText.textContent=volume+"%";if(isReady&&officialAlbum){api.setVolume(volume);if(volume>0)api.unMute?.()}else if(gain&&ctx){gain.gain.cancelScheduledValues(ctx.currentTime);gain.gain.setTargetAtTime(targetVolume(),ctx.currentTime,.08)}});
})();
