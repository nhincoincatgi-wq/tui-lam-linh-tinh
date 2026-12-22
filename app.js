(()=> {
"use strict";
const categories=window.STUDY_DATA.categories;
const {lessons,primary,sources}=window.STUDY_DATA; const numbered=lessons.filter(l=>l.source==="course"); const perWard=20,examSize=primary.length*perWard; const quizCache=new Map(); const allQ=numbered.reduce((n,l)=>n+l.qs.length,0);
const root=document.getElementById("app"),toastEl=document.getElementById("toast");
const noi2=root.dataset.noi2==="true";
// Never rewrite saved progress using a partial bank after a failed script load.
if(!window.NHI_ACTIVE||!window.createNhiLab||(!window.STUDY_DATA.days?.length||numbered.length!==7||!window.atlasCounts||numbered.some(l=>!l.qs?.length))){
 root.innerHTML='<div class="empty" role="alert">Chưa tải đủ kho câu hỏi. Tiến độ trên máy được giữ nguyên. <button type="button" class="secondary" id="retry-load">Tải lại trang</button></div>';
 document.getElementById("retry-load").onclick=()=>location.reload();
 return;
}
const storageBase="cqm-course-"+window.NHI_ACTIVE;
let key=storageBase,notifyAccount=()=>{};const freshState=()=>({merit:0,today:0,date:"",prayerCredits:0,earnedDay:{},earnedTotal:0,done:[],saved:[],oral:{},notes:{},quizProgress:{},caseDrafts:{},docLink:"",lectureLink:"",theme:"light",last:""});let state=freshState();
const bankVersion=window.NHI_ACTIVE;
function upgradeStudy(prev){
 if(prev?.bankVersion===bankVersion)return prev;
 const s=prev||{},previousPass={...s.previousPass};
 // The revised bank changes question order; keep stable-ID learning and rewards, not old index-based answers.
 if(s.bankVersion)return {...s,bankVersion,previousPass,quizProgress:{},training:{...(s.training||{}),daily:null,mock:null}};
 // Index-based answers must never be graded against a different edition.
 for(const l of numbered){
  const answers=s.quizProgress?.[l.id]?.answers;
  if(answers&&l.previousKey?.length===5&&l.previousKey.every((_,i)=>Number.isInteger(answers[i]))&&
     l.previousKey.filter((a,i)=>a===answers[i]).length>=4)previousPass[l.id]=true;
 }
 return {...s,bankVersion,previousPass,quizProgress:{},
  training:{last:{},days:s.training?.days,date:s.training?.date}};
}
function localStudy(prev){
 const s={...freshState(),...upgradeStudy(prev)};
 s.essayAt=s.essayAt||{};
 s.caseDrafts=s.caseDrafts||{};
 return s;
}
function readLocal(suffix=""){
 try{return localStudy(JSON.parse(localStorage.getItem(storageBase+suffix)||"{}"))}
 catch{return localStudy({})}
}
state=readLocal();
const currentLessonIds=new Set(lessons.map(l=>l.id));state.saved=(Array.isArray(state.saved)?state.saved:[]).filter(id=>currentLessonIds.has(id));state.done=(Array.isArray(state.done)?state.done:[]).filter(id=>currentLessonIds.has(id));
state.prayerCredits=Math.max(0,Math.floor(Number(state.prayerCredits)||0));state.earnedTotal=Math.max(0,Math.floor(Number(state.earnedTotal)||0));state.earnedDay=state.earnedDay&&typeof state.earnedDay==="object"?state.earnedDay:{};
const today=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
function resetDay(){if(state.date!==today()){state.today=0;state.date=today()}}
let refreshing=false;
resetDay();function save(){
 if(refreshing)return;
 try{localStorage.setItem(key,JSON.stringify(state))}
 catch{toast("Không lưu được trên máy. Kiểm tra dung lượng hoặc quyền lưu dữ liệu.")}
 notifyAccount();
}
function theme(){document.documentElement.dataset.theme=state.theme;document.getElementById("theme").textContent=state.theme==="dark"?"☀":"☾"}theme();
let toastTimer;function toast(s){toastEl.textContent=s;toastEl.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastEl.classList.remove("show"),1800)}
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const cat=id=>categories.find(c=>c.id===id)||categories[0];

const practiceWards=primary;
const practice=(Array.isArray(window.CQM_CASE_PRACTICE)?window.CQM_CASE_PRACTICE:[]).flatMap(({lesson,...q})=>{
 const l=numbered.find(x=>x.id===lesson);
 return l?[{...q,cat:l.cat,lesson:l.title,id:l.id}]:[];
});
function refsFor(ls){
 return [...new Map(ls.flatMap(l=>l.refs||[]).map(r=>[r.url,r])).values()];
}
function practiceSet(target){
 const byLesson=numbered.find(l=>l.id===target),ward=byLesson?.cat??target;
 return {
  title:"Câu tình huống · "+(byLesson?byLesson.title:cat(ward).title),
  items:practice.filter(q=>byLesson?q.id===byLesson.id:q.cat===ward),
  back:"#home",
  refs:byLesson?.refs||refsFor(numbered.filter(l=>l.cat===ward)),practice:true
 };
}
function practiceButton(scope,label="Câu tình huống",cls="secondary"){
 const n=practiceSet(scope).items.length;
 return n?'<a class="'+cls+'" href="#quiz/tinh-huong-'+scope+'">'+label+' ('+n+') ›</a>':"";
}
function practiceCards(){
 return practiceWards.map(ward=>{
  const c=cat(ward),n=practiceSet(ward).items.length;
  return n?'<a class="cat" href="#quiz/'+ward+'"><span class="cat-icon" aria-hidden="true">'+c.icon+'</span><div><h3>'+c.title+'</h3><small>'+quizSet(ward).items.length+' câu · '+n+' câu tình huống riêng</small></div><span class="arrow" aria-hidden="true">›</span></a>':"";
 }).join("");
}
const essayCount=numbered.reduce((sum,l)=>sum+l.cases.length,0);
const ready=lessons.filter(l=>!l.draft);
const doneCount=()=>ready.filter(l=>state.done.includes(l.id)).length;
const pct=()=>ready.length?Math.round(100*doneCount()/ready.length):0;
const fmt=v=>Number(v).toLocaleString("vi-VN");
// Earn a bow after every correctly graded answer, including a fresh attempt at an old question.
function grantAnswerCredit(id,value){
 const item=bank.get(id);
 if(!item||value!==item.answer)return false;
 state.rewards[id]=true;state.prayerCredits++;state.earnedTotal++;return true;
}
function rewardLesson(id){
 if(!currentLessonIds.has(id))return;
 lab.touch();if(!state.done.includes(id))state.done.push(id);
}
function quizRewardText(){return "Trả lời đúng để nhận 1 lượt lạy, kể cả khi học lại."}
function migrateCredits(){
 // Existing balances are preserved, with no retroactive re-grading or deductions.
 if(state.rewards&&typeof state.rewards==="object")return;
 state.rewards={};save();
}

let filter="all",query="",tab="theory",current="",openCase=false;
function progress(){return `<div class="progress" aria-label="${pct()}% hoàn thành"><span style="width:${pct()}%"></span></div>`}
function catCards(main=true){return categories.filter(c=>main===primary.includes(c.id)).map(c=>{const ls=lessons.filter(l=>l.cat===c.id);const n=ls.filter(l=>state.done.includes(l.id)).length;return `<a class="cat" href="#study/${c.id}"><span class="cat-icon">${c.icon}</span><div><h3>${c.title}</h3><small>${ls.length} bài · ${n} đã học</small></div><span class="arrow" aria-hidden="true">›</span></a>`}).join("")}
// Guided study reuses the same lesson bank, quiz scores, and case drafts as free study.
const pathOrder=primary;
const pathLessons=pathOrder.flatMap(id=>numbered.filter(l=>l.cat===id));
let pathKey="cqm-roadmap-"+bankVersion;const pathSteps=["theory","quiz","situations","case"],stepNames=["Lý thuyết","Trắc nghiệm","Ca trắc nghiệm","Ca tự luận"];
let journey={read:{},solved:{},last:""};
function loadJourney(){try{const r=JSON.parse(localStorage.getItem(pathKey));if(r&&r.read&&r.solved)journey=r}catch{}}
function storeJourney(){
 if(refreshing)return;
 try{localStorage.setItem(pathKey,JSON.stringify(journey))}catch{toast("Không lưu được lộ trình trên máy.")}
 notifyAccount();
}
// Mixed attempts store stable source IDs for the active edition.
const mixed="mix120";
const pools=new Map(primary.map(ward=>[ward,[
 ...quizSet(ward).items.map(q=>({...q,cat:ward})),
 ...practice.filter(q=>q.cat===ward)
]]));
const bank=new Map([...pools.values()].flat().map(q=>[q.credit,q]));
function validDraw(draw){
 if(!Array.isArray(draw)||draw.length!==examSize||new Set(draw).size!==examSize)return false;
 const counts=new Map(primary.map(id=>[id,0]));
 for(const id of draw){
  const q=bank.get(id);
  if(!q)return false;
  counts.set(q.cat,counts.get(q.cat)+1);
 }
 return primary.every(id=>counts.get(id)===perWard);
}
function shuffled(items){
 const a=items.slice();
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [a[i],a[j]]=[a[j],a[i]];
 }
 return a;
}
function newExam(){
 const previous=new Set(state.quizProgress[mixed]?.draw||[]);
 const draw=[];
 for(const pool of pools.values()){
  // Keep only one angle on each vignette, including across consecutive draws.
  const seen=new Set([...previous].map(id=>bank.get(id)?.family).filter(Boolean));
  const fresh=shuffled(pool).filter(q=>{
   if(previous.has(q.credit)||seen.has(q.family))return false;
   if(q.family)seen.add(q.family);
   return true;
  });
  if(fresh.length<perWard)return false;
  for(const q of fresh.slice(0,perWard))draw.push(q.credit);
 }
 if(!validDraw(draw))return false;
 state.quizProgress[mixed]={draw:shuffled(draw),idx:0,answers:{}};
 save();
 return true;
}
// Only graded answers advance this ledger. Old progress has no ordered
// answer history, so it starts at zero without regrading past attempts.
const gifts=[
 {id:"incense",name:"Nhang",price:3,merit:6,old:1},
 {id:"tea",name:"Trà",price:6,merit:15,old:2},
 {id:"lotus",name:"Hoa sen",price:12,merit:36,old:3},
 {id:"cake",name:"Bánh",price:20,merit:80,old:5}
];
// Keep the old quantity of each offering frozen across saves and devices.
// Only gifts bought after the upgrade use the new exchange rates.
function giftValue(book,field){
 return gifts.reduce((sum,g)=>{
  const prior=book.legacy[g.id],recent=book[g.id]-prior;
  return sum+prior*g.old*(field==="price"?1:2)+recent*g[field];
 },0);
}
const spent=book=>giftValue(book,"price");
const giftMerit=()=>giftValue(state.gifts,"merit");
function cleanGifts(raw){
 const count=x=>Number.isSafeInteger(x)&&x>=0&&x<=100000000?x:0;
 const b={earned:count(raw?.earned),run:count(raw?.run)<3?count(raw?.run):0};
 b.legacy={};
 for(const g of gifts){
  b[g.id]=count(raw?.[g.id]);
  b.legacy[g.id]=raw?.legacy?Math.min(b[g.id],count(raw.legacy[g.id])):b[g.id];
 }
 if(spent(b)>b.earned)return cleanGifts(null);
 return b;
}
state.gifts=cleanGifts(state.gifts);
const departments={tim:"Tim mạch",than:"Thận","tieu-hoa":"Tiêu Hoá","ho-hap":"Hô Hấp"};
function readPlanner(storageKey){
 try{return JSON.parse(localStorage.getItem(storageKey))}
 catch{return null}
}
if(noi2&&!state.noi2Plan){
 const previous=readPlanner("cqm-noi2-v2");
 state.noi2Plan={items:previous?.items??[],previous:previous?.previous??readPlanner("cqm-noi2-v1")??[]};
 state.merit+=previous?.strikes??0;
 state.gifts.earned+=previous?.points??0;
 for(const gift of gifts){
  const count=previous?.offerings?.[gift.id]??0;
  state.gifts[gift.id]+=count;
  state.gifts.earned+=count*gift.price;
 }
 save();
}
function giftBalance(){return state.gifts.earned-spent(state.gifts)}
// The existing ranking uses raw bows. Titles and shrine use total merit.
function totalMerit(){return state.merit+giftMerit()}
function scoreAnswer(right){
 const b=state.gifts;
 b.run=right?b.run+1:0;
 if(b.run<3)return false;
 b.run=0;b.earned++;return true;
}
function rewardToast(){}
function streakInfo(){
 return `<div class="gift-streak"><span>Đúng liên tiếp <b>${state.gifts.run}/3</b></span><span class="gift-dots" aria-hidden="true">${[0,1,2].map(i=>`<i class="${i<state.gifts.run?"filled":""}"></i>`).join("")}</span><span>${fmt(giftBalance())} điểm đổi lễ</span></div>`;
}
function giftArt(id){
 return `<span class="gift-art art-${id}" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><b></b></span>`;
}
function giftShelf(){
 const active=["lotus","tea","incense","cake"].map(id=>gifts.find(g=>g.id===id)).filter(g=>state.gifts[g.id]);
 if(!active.length)return '<span class="offering">An tâm · Chăm học</span>';
 return `<div class="gift-shelf" role="img" aria-label="Đã dâng: ${active.map(g=>g.name+" × "+fmt(state.gifts[g.id])).join(", ")}">${active.map(g=>giftArt(g.id)).join("")}</div>`;
}
function offerHint(){
 const available=giftBalance(),next=gifts.find(g=>g.price>available);
 if(!next)return "Chọn một hoặc nhiều lễ vật để dâng.";
 return "Thêm "+(next.price-available)+" điểm nữa để dâng "+next.name.toLowerCase()+".";
}
function shop(){
 return `<dialog id="gift-shop" aria-labelledby="gift-title">
  <div class="gift-top"><h2 id="gift-title">Cúng dường</h2><button type="button" data-gift="close" aria-label="Đóng">×</button></div>
  <p class="gift-sum"><strong>${fmt(giftBalance())} điểm</strong> · Đúng liên tiếp ${state.gifts.run}/3 câu</p>
  <p class="gift-intro">${noi2?"Hoàn thành mỗi bài lần đầu được 1 điểm đổi lễ.":"Đúng 3 câu liên tiếp được 1 điểm. Mỗi điểm đổi được từ 2 đến 4 công đức, tùy lễ vật."}</p>
  <div class="gift-choices">${gifts.map(g=>`<button class="gift-choice" type="button" data-gift="${g.id}" aria-pressed="false" ${giftBalance()<g.price?"disabled":""}>
   <em class="gift-rate" aria-label="${fmt(g.merit/g.price)} công đức mỗi điểm">×${fmt(g.merit/g.price)}</em>
   ${giftArt(g.id)}<strong>${g.name}</strong><span>${g.price} điểm · +${g.merit} công đức</span>
   <small>Đã dâng: ${fmt(state.gifts[g.id])}</small>
   <span class="gift-goal" aria-hidden="true"><i style="width:${Math.min(100,100*giftBalance()/g.price)}%"></i></span>
   <small class="gift-need">${giftBalance()>=g.price?"Đủ điểm":"Thiếu "+(g.price-giftBalance())+" điểm"}</small></button>`).join("")}</div>
  <div class="gift-total" id="gift-summary" role="status">${offerHint()}</div>
  <div class="gift-buttons"><a class="secondary" href="${noi2?"#khoa/tim":"#study"}">Ôn tập</a><button type="button" class="btn" id="gift-submit" data-gift="submit" disabled>Dâng lễ</button></div>
  <p class="gift-history" id="gift-history">${fmt(state.merit)} lần lạy + ${fmt(giftMerit())} công đức cúng dường = ${fmt(totalMerit())} công đức</p>
 </dialog>`;
}
let basket=new Set();
function giftAction(op){
 const modal=document.getElementById("gift-shop");
 if(!modal)return;
 const sum=field=>gifts.reduce((s,g)=>s+(basket.has(g.id)?g[field]:0),0);
 function update(){
  const pay=sum("price"),remaining=giftBalance()-pay;
  for(const button of modal.querySelectorAll("[data-gift][aria-pressed]")){
   const item=gifts.find(g=>g.id===button.dataset.gift);
   const chosen=basket.has(item.id);
   button.setAttribute("aria-pressed",String(chosen));
   button.disabled=!chosen&&remaining<item.price;
   const need=button.querySelector(".gift-need"),bar=button.querySelector(".gift-goal i");
   need.textContent=chosen?"Đã chọn":button.disabled?"Thiếu "+(item.price-remaining)+" điểm":"Đủ điểm";
   bar.style.width=(chosen?100:Math.min(100,100*remaining/item.price))+"%";
  }
  const ok=document.getElementById("gift-submit");ok.disabled=pay<=0||remaining<0;
  document.getElementById("gift-summary").textContent=pay?
   `−${pay} điểm · +${sum("merit")} công đức · Còn ${fmt(remaining)} điểm`:
   offerHint();
 }
 if(op==="open"){basket.clear();update();document.getElementById("gift-history").textContent=fmt(state.merit)+" lần lạy + "+fmt(giftMerit())+" công đức cúng dường = "+fmt(totalMerit())+" công đức";modal.showModal();return}
 if(!modal.open)return;
 if(op==="close"){modal.close();return}
 if(op==="submit"){
  const pay=sum("price"),gain=sum("merit");if(!pay||pay>giftBalance())return;
  for(const g of gifts)if(basket.has(g.id))state.gifts[g.id]++;
  basket.clear();modal.close();save();ringBell();route(false);
  const shrine=document.getElementById("shrine");
  shrine.classList.add("gift-arrive");
  shrine.scrollIntoView?.({block:"nearest"});
  document.getElementById("gift-open")?.focus?.({preventScroll:true});
  toast("Đã dâng lễ · +"+fmt(gain)+" công đức");return;
 }
 const item=gifts.find(g=>g.id===op);if(!item)return;
 if(basket.has(op))basket.delete(op);
 else if(sum("price")+item.price<=giftBalance())basket.add(op);
 update();
}


const lab=window.createNhiLab({get:()=>state,totalMerit,scoreAnswer,streakInfo,rewardToast,bank,pools,cat,esc,fmt,today,save,route,toast,grantAnswerCredit,quizSet});lab.init();
loadJourney();migrateCredits();
// Keep roadmap attempts separate from free study, with shared IDs for rewards.
const pathScope=(l,step)=>"jr-"+step+"-"+l.id;
function pathScore(l,step){
 const scope=pathScope(l,step),items=quizSet(scope).items,answers=state.quizProgress[scope]?.answers||{};
 const answered=items.filter((_,i)=>Number.isInteger(answers[i])).length,right=items.filter((q,i)=>answers[i]===q.answer).length;
 return {n:items.length,answered,right,passed:items.length>0&&answered===items.length&&right>=Math.ceil(items.length*.8)};
}
function pathMarks(l){return [!!journey.read[l.id],pathScore(l,"quiz").passed,pathScore(l,"situations").passed,!!journey.solved[l.id]]}
const completePath=l=>pathMarks(l).every(Boolean),nextStep=l=>pathSteps[pathMarks(l).indexOf(false)]||"theory";
const pathHref=(l,step=nextStep(l))=>"#path/"+l.id+"/"+step;
function targetPath(){return pathLessons.find(l=>l.id===journey.last&&!completePath(l))||pathLessons.find(l=>!completePath(l))}
function following(l){const n=pathLessons.indexOf(l);return [...pathLessons.slice(n+1),...pathLessons.slice(0,n)].find(x=>!completePath(x))}
function pathStepText(l,s){
 if(s==="quiz"||s==="situations"){const r=pathScore(l,s);return stepNames[pathSteps.indexOf(s)]+" · "+r.answered+"/"+r.n}
 return s==="case"?"Ca tự luận · "+l.cases.length+" ca":"Lý thuyết"
}
function pathSummary(){
 const n=pathLessons.filter(completePath).length,l=targetPath();
 return `<section class="jr-intro"><div><div class="jr-eyebrow">Lộ trình</div><h2>${l?esc(l.title):"Đã hoàn thành các chủ đề!"}</h2><p>${l?esc(cat(l.cat).title)+" · "+stepNames[pathSteps.indexOf(nextStep(l))]:"Ôn lại bất kỳ bài nào hoặc học lại lộ trình."}</p></div><div class="jr-next"><b>${n}/${pathLessons.length} bài hoàn thành</b><progress value="${n}" max="${pathLessons.length}"></progress><a class="btn" href="${l?pathHref(l):"#quiz/all"}">${l?(journey.last||n?"Học tiếp":"Bắt đầu học"):`Luyện đề ${examSize} câu`} ›</a></div></section>`
}
function pathPage(){
 const next=targetPath();
 return `<div class="page-head"><h1>Lộ trình các chủ đề</h1><p class="muted">Đọc lý thuyết, làm trắc nghiệm toàn bài và ca trắc nghiệm (mỗi bước đạt ít nhất 80%), rồi tự giải và đối chiếu ít nhất một ca tự luận. Có thể chọn bất kỳ chủ đề nào để học trước.</p></div>${pathSummary()}<div class="btns jr-reset-bar"><button type="button" class="secondary" data-jr-reset="all">↻ Học lại toàn bộ lộ trình</button><span class="muted small">Giữ nguyên công đức, lượt lạy, ghi chú và tiến độ ôn tự do.</span></div><div class="jr-map">${pathOrder.map((id,i)=>{
 const group=pathLessons.filter(l=>l.cat===id),n=group.filter(completePath).length,c=cat(id);
 return `<details class="jr-group" ${next?.cat===id?"open":""}><summary><span class="jr-index">${n===group.length?"✓":i+1}</span><b>${c.title}</b><span class="jr-total">${n}/${group.length} bài</span></summary><div class="jr-ward-reset"><button type="button" class="secondary" data-jr-reset="${id}">↻ Học lại chủ đề này</button></div>${group.map(l=>{
 const marks=pathMarks(l);
 return `<div class="jr-row"><div><a class="jr-title" href="${pathHref(l)}">${esc(l.title)} <span>›</span></a><button type="button" class="secondary jr-reset-lesson" data-jr-reset="${l.id}">↻ Học lại bài</button></div><div class="jr-steps">${pathSteps.map((s,j)=>`<a class="${marks[j]?"jr-done":""}" href="${pathHref(l,s)}">${marks[j]?"✓ ":""}${esc(pathStepText(l,s))}</a>`).join("")}</div></div>`
 }).join("")}</details>`
 }).join("")}</div>`
}
function pathNav(l,stage){
 const flags=pathMarks(l);
 return `<div class="jr-guide"><a class="crumb" href="#path">‹ Lộ trình · ${cat(l.cat).title}</a><div class="jr-steps">${pathSteps.map((s,j)=>`<a href="${pathHref(l,s)}" class="${flags[j]?"jr-done":""}" ${s===stage?'aria-current="step"':""}>${flags[j]?"✓ ":j+1+". "}${esc(pathStepText(l,s))}</a>`).join("")}</div></div>`
}
function pathView(l,stage){
 const marks=pathMarks(l),next=following(l);let block="",action="";
 if(stage==="theory"){
  block=theory(l)+(l.course.length?'<details class="jr-notes"><summary>Ghi chép tổng ôn</summary>'+courseNotes(l)+'</details>':"");
  action='<button class="btn" data-jr="read">Đã đọc · Làm trắc nghiệm ›</button>';
 }else if(stage==="case"){
  block=caseStudy(l);
  if(marks[3])action=marks.every(Boolean)?`<a class="btn" href="${next?pathHref(next):"#path"}">${next?"Bài tiếp theo":"Xem kết quả lộ trình"} ›</a>`:`<a class="btn" href="${pathHref(l)}">Hoàn tất bước còn thiếu ›</a>`;
  else action=openCase?'<button class="btn" data-jr="solved">Đã đối chiếu lời giải · Hoàn tất ca</button>':'<p class="muted">Ghi câu trả lời rồi mở lời giải để tự đối chiếu.</p>';
 }else{
  const r=pathScore(l,stage),nextStage=stage==="quiz"?"situations":"case",q=quizPage(pathScope(l,stage));
  const cta=r.passed?`<a class="btn" href="${pathHref(l,nextStage)}">Tiếp theo · ${stage==="quiz"?"Ca trắc nghiệm":"Ca tự luận"} ›</a>`:
   `<p class="muted">Đã trả lời ${r.answered}/${r.n} · ${r.right} đúng. Hoàn thành tất cả câu và đạt ít nhất ${Math.ceil(r.n*.8)}/${r.n} câu đúng để qua bước.${r.answered===r.n?" Chọn “Làm lại bước này” để ôn lại.":""}</p>`;
  return pathNav(l,stage)+q.replace('</article>', '<div class="jr-action">'+cta+'</div></article>');
 }
 return pathNav(l,stage)+`<div class="page-head"><h1>${esc(l.title)}</h1></div><article class="article jr-article">${block}<div class="jr-action">${action}</div></article>`
}
function pathRoute(param){
 const l=pathLessons.find(x=>x.id===param),step=location.hash.split("/")[2];
 if(!l){current="";root.innerHTML=pathPage();document.title="Lộ trình các chủ đề | Cầu qua môn";return}
 const stage=pathSteps.includes(step)?step:nextStep(l),scope=stage==="quiz"||stage==="situations"?pathScope(l,stage):l.id;
 if(current!==scope)openCase=false;
 if(journey.last!==l.id){journey.last=l.id;storeJourney()}
 current=scope;
 root.innerHTML=pathView(l,stage);document.title=l.title+" | Lộ trình Cầu qua môn"
}
function restartPath(which){
 const chosen=pathLessons.filter(l=>which==="all"||l.cat===which||l.id===which);
 if(!chosen.length)return;
 const title=which==="all"?"toàn bộ lộ trình":pathOrder.includes(which)?cat(which).title:chosen[0].title;
 if(!confirm("Học lại "+title+"? Tiến độ các bước trong lộ trình sẽ được đặt lại. Công đức, lượt lạy, ghi chú, bản nháp và tiến độ ôn tự do không bị xóa."))return;
 for(const l of chosen){delete journey.read[l.id];delete journey.solved[l.id];delete state.quizProgress[pathScope(l,"quiz")];delete state.quizProgress[pathScope(l,"situations")]}
 journey.last=chosen[0].id;openCase=false;save();storeJourney();
 const href=pathHref(chosen[0],"theory");if(location.hash===href)route();else location.hash=href;
 toast("Đã bắt đầu lại "+title);
}
function pathFinish(what){
 const l=pathLessons.find(x=>x.id===current);if(!l)return;
 if(what==="read"){journey.read[l.id]=true;rewardLesson(l.id);save();storeJourney();toast("Đã đọc xong bài");location.hash=pathHref(l,"quiz");return}
 if(what!=="solved"||!openCase)return;
 if(!Object.values(state.caseDrafts[currentEssay(l).draftKey]||{}).some(x=>String(x).trim())){
 toast("Ghi câu trả lời trước khi hoàn tất ca");document.querySelector(".case-input")?.focus();return
 }
 journey.solved[l.id]=true;storeJourney();
 if(!completePath(l)){location.hash=pathHref(l);return}
 const next=following(l);journey.last=next?.id||"";storeJourney();
 toast(next?"Hoàn thành bài · Tiếp tục nhé!":"Đã hoàn thành lộ trình!");location.hash="#path"
}

let honor=null;
function honorBanner(){
 if(!window.setupNhiAccount)return "";
 const winners=honor?.names||[];
 const title=winners.length?winners.join(" · "):honor?.notice||"Chưa có ai dẫn đầu";
 const when=honor?.next?"Lần tới "+honor.next+" (VN)":"Cập nhật mỗi 2 giờ";
 return `<button type="button" id="merit-honor" aria-haspopup="dialog">
  <span class="honor-title"><span aria-hidden="true">🏆</span> Vinh danh Top 1 lượt lạy</span>
  ${honor?`<span class="honor-name">${esc(title)}${winners.length?` <b>· ${fmt(honor.points)} lần lạy</b>`:""}</span>`:""}
  <small>${when}</small><span class="honor-more">${honor?"Bảng xếp hạng":"Đăng nhập để xem"} ›</span>
 </button>`;
}
function onHonor(data){
 honor=data;
 const old=document.getElementById("merit-honor");
 if(old)old.outerHTML=honorBanner();
}
// A short, locally synthesized temple bell. Keep it independent of study music.
const bellKey="nhi-y6-prayer-bell",BellAudio=window.AudioContext||window.webkitAudioContext;
let bellEnabled=true,bellCtx,bellVoice;
try{bellEnabled=localStorage.getItem(bellKey)!=="off"}catch{}
function bellLabel(){return bellEnabled?"🔔 Chuông: Bật":"🔕 Chuông: Tắt"}
function fadeBell(){
 if(!bellVoice)return;
 const voice=bellVoice;bellVoice=null;
 try{
  const t=bellCtx.currentTime;
  voice.gain.gain.setTargetAtTime(0,t,.014);
  for(const tone of voice.tones)tone.stop(t+.08);
 }catch{}
}
function toggleBell(button){
 bellEnabled=!bellEnabled;
 if(!bellEnabled)fadeBell();
 try{localStorage.setItem(bellKey,bellEnabled?"on":"off")}catch{}
 button.setAttribute("aria-pressed",String(bellEnabled));
 button.textContent=bellLabel();
}
function ringBell(){
 if(!bellEnabled||!BellAudio)return;
 try{
  if(!bellCtx||bellCtx.state==="closed")bellCtx=new BellAudio();
  const ctx=bellCtx;
  if(ctx.state!=="running")ctx.resume().catch(()=>{});
  fadeBell();
  const start=ctx.currentTime+.006;
  const voice=bellVoice={gain:ctx.createGain(),tones:[]};
  voice.gain.connect(ctx.destination);
  // Slightly detuned low pair with softer, faster-decaying upper partials.
  for(const [hz,level,length] of [[392,.102,3.25],[393.15,.047,2.95],[786,.034,1.8],[1063,.021,1.1],[1588,.011,.66],[2064,.006,.23]]){
   const tone=ctx.createOscillator(),env=ctx.createGain();
   voice.tones.push(tone);
   tone.type="sine";tone.frequency.value=hz;
   env.gain.setValueAtTime(0,start);
   env.gain.linearRampToValueAtTime(level,start+.006);
   env.gain.exponentialRampToValueAtTime(.00004,start+length);
   tone.connect(env);env.connect(voice.gain);
   tone.onended=()=>{
    tone.disconnect();env.disconnect();
    voice.tones.splice(voice.tones.indexOf(tone),1);
    if(!voice.tones.length){voice.gain.disconnect();if(bellVoice===voice)bellVoice=null}
   };
   tone.start(start);tone.stop(start+length+.01);
  }
 }catch{fadeBell()}
}

function shrineHome(){
 return `<section class="hero" id="shrine"><div class="hero-copy">
  <div class="shrine-head"><span class="kicker">Góc tịnh tâm trước khi học</span>${BellAudio?`<button type="button" id="prayer-bell" aria-pressed="${bellEnabled}">${bellLabel()}</button>`:""}</div>
  <h1>Cầu qua môn<br><em>Nội khoa Y6</em></h1>
  <div class="merit-row">
   <div><b id="merit-total">${fmt(totalMerit())}</b><small>Công đức tích lũy</small></div>
   <div><b id="merit-today">${fmt(state.today)}</b><small>Lạy hôm nay</small></div>
   <div><b id="prayer-credits">${fmt(state.prayerCredits)}</b><small>Lượt lạy còn lại</small></div>
  </div>
  <div class="btns">
   <button type="button" id="pray" class="btn" ${state.prayerCredits<1?"disabled":""}>🙏 Lạy Phật</button>
   <button type="button" id="mokugyo" class="secondary" ${giftBalance()<1?"disabled":""}>Gõ mõ · 1 điểm</button>
   <button type="button" id="gift-open" data-gift="open" class="secondary" aria-haspopup="dialog">Cúng dường · ${fmt(giftBalance())} điểm</button>
  </div>
  <div class="merit-rule"><a class="gift-study" href="#khoa/tim">Học để nhận lượt ›</a></div>
 </div><figure class="hero-image"><img src="./assets/phat.webp" alt="Tượng Phật mạ vàng trên đài sen">${giftShelf()}</figure></section>${shop()}`;
}
const cardiologyTopics=["ECG","Tăng huyết áp","Bệnh van tim","Suy tim cấp và mạn","Hội chứng mạch vành cấp","Hội chứng mạch vành mạn"];
function cardiologyPlan(plan={items:[],previous:[]}){
 const rest=[...plan.items];
 const items=cardiologyTopics.map(title=>{
  const i=rest.findIndex(row=>row.title.trim().normalize().toLowerCase()===title.toLowerCase());
  return i<0?{title,done:false,credited:false}:{...rest.splice(i,1)[0],title};
 });
 return {...plan,items:items.concat(rest)};
}
const lectureList={
 "tim": [
  [
   "ecg",
   "ECG",
   "vp6-GNDDU4k",
   "qPMOUO3_EYc"
  ],
  [
   "tang-huyet-ap",
   "Tăng huyết áp",
   "PWWFJxzr4lU"
  ],
  [
   "van-tim",
   "Bệnh van tim",
   "m89CG1J5Nwo"
  ],
  [
   "suy-tim",
   "Suy tim cấp và mạn",
   "QHB58h9EXwM",
   "RwC9Ud_geq4",
   "o6DTEyd9pu4",
   "N8w4XRpRVyc"
  ],
  [
   "vanh-cap",
   "Hội chứng mạch vành cấp",
   "XXUKJzarZV8",
   "D0SzyU549uk"
  ],
  [
   "vanh-man",
   "Hội chứng mạch vành mạn",
   "MlTj0w9vzOo",
   "RJfTt68iUjE",
   "pa0-TGvuYvc"
  ],
  [
   "huyet-khoi",
   "Thuyên tắc huyết khối tĩnh mạch",
   "E01FBibJJp4"
  ],
  [
   "rung-nhi",
   "Rung nhĩ",
   "KhLpnqiAorw",
   "C_QHJ0ehSIE",
   "H68_aVfkOYc"
  ],
  [
   "lipid",
   "Rối loạn lipid máu",
   "3xKcP6ZXrIA",
   "Sg5w_wRISn8"
  ]
 ],
 "ho-hap": [
  [
   "suy-ho-hap",
   "Suy hô hấp cấp",
   "NXP1FOoQvD0"
  ],
  [
   "hen",
   "Hen",
   "iTSI4CLJt78",
   "sgu7zrxHHug"
  ],
  [
   "copd",
   "COPD",
   "zL0wigQIBT4",
   "g8TKTJ6fGYs"
  ],
  [
   "ho-ra-mau",
   "Ho ra máu",
   "MoqUEZKsJrg"
  ],
  [
   "nkhhd",
   "Nhiễm khuẩn hô hấp dưới",
   "i4cViEn8THI",
   "8kCEzCMO9AU"
  ],
  [
   "tdmp",
   "Tràn dịch màng phổi",
   "wkqRXf0eQrk"
  ]
 ],
 "tieu-hoa": [
  [
   "viem-gan",
   "Viêm gan",
   "AV-UFXXH_Lg",
   "TPDgnsdKJlI"
  ],
  [
   "viem-tuy",
   "Viêm tụy cấp",
   "Wj6Nm6hL4Bo"
  ],
  [
   "xhth",
   "Xuất huyết tiêu hóa",
   "PPgvDbLmsfU"
  ],
  [
   "xo-gan",
   "Xơ gan và biến chứng",
   "S6vV-sHSPKY"
  ],
  [
   "acid",
   "Bệnh lý tiêu hóa liên quan đến acid dịch vị",
   "U0VzMpcmjg0"
  ]
 ],
 "than": [
  [
   "than-man",
   "Bệnh thận mạn",
   "PydH5K1HMqo",
   "9YV06c8LtRI"
  ],
  [
   "nktn",
   "Nhiễm khuẩn đường tiết niệu",
   "TQQEvWn5--s",
   "cfVVVQxRM1Q"
  ],
  [
   "than-cap",
   "Tổn thương thận cấp",
   "J9xoHIq6U3Y",
   "HQjfl9-6HWY",
   "3mEBmR68lZs"
  ],
  [
   "hcth",
   "Hội chứng thận hư ở người lớn",
   "u3rBm-zIMm0"
  ]
 ]
};
function lectureLink(id,[slug,title,...videos]){
 return `<a style="font-weight:700;text-decoration:underline;text-underline-offset:3px" href="#khoa/${id}/${slug}">${esc(title)}</a>`+(videos.length>1?` <small class="muted">· ${videos.length} video</small>`:"");
}
function lectureIndex(id,start=0){
 return `<article class="article"><h2>${start?"Bài giảng bổ sung":"Bài giảng"}</h2><ol>${lectureList[id].slice(start).map(row=>`<li style="padding:8px 0">${lectureLink(id,row)}</li>`).join("")}</ol></article>`;
}
// Keep existing numbered links stable while presenting diagnosis before treatment.
const lectureChoices={
 ecg:[[1,"đọc nhanh ECG"],[2,"ECG bệnh lý"]],
 "suy-tim":[[3,"Cấp · Chẩn đoán"],[1,"Cấp · Điều trị"],[4,"Mạn · Chẩn đoán"],[2,"Mạn · Điều trị"]],
 "vanh-cap":[[2,"Tổng quan"],[1,"Điều trị"]],
 "than-cap":[[3,"Tiếp cận"],[1,"Điều trị 1"],[2,"Điều trị 2"]],
 nkhhd:[[2,"Tiếp cận"],[1,"Điều trị"]],
 hen:[[2,"Chẩn đoán"],[1,"Chẩn đoán & điều trị"]],
 copd:[[2,"Chẩn đoán"],[1,"Chẩn đoán & điều trị"]],
 ...Object.fromEntries(["lipid","viem-gan","than-man"].map(key=>[key,[[2,"Chẩn đoán"],[1,"Điều trị"]]]))
};
function lecturePage(id,[slug,title,...videos],part){
 const choices=lectureChoices[slug]||videos.map((v,i)=>[i+1,"Phần "+(i+1)]);
 const [number,name]=choices.find(([n])=>String(n)===part)||choices[0];
 const video=videos[number-1];
 const tabs=videos.length>1?choices.map(([n,label])=>
  `<a class="${n===number?"btn":"secondary"}" style="width:auto;min-height:40px;display:inline-flex;align-items:center;padding:8px 14px;border-radius:12px;text-decoration:none" ${n===number?'aria-current="page"':''} href="#khoa/${id}/${slug}/${n}">${esc(label)}</a>`
 ).join(""):"";
 return `<a class="crumb" href="#khoa/${id}">‹ ${departments[id]}</a>
 <div class="page-head"><h1>${esc(title)}</h1></div>
 <article class="article" style="max-width:960px;margin-inline:auto">
 <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px">
 <h2 style="margin:0">Bài giảng</h2>
 <a style="font-size:.88rem" href="https://youtu.be/${video}" target="_blank" rel="noopener">Mở trên YouTube ↗</a></div>
 ${tabs?`<div role="group" aria-label="Chọn video" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">${tabs}</div>`:""}
 <iframe title="${esc(title)}${tabs?' · '+esc(name):''}" src="https://www.youtube.com/embed/${video}?playsinline=1" style="display:block;width:100%;aspect-ratio:16/9;height:auto;border:0;border-radius:14px;background:#111" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; fullscreen; picture-in-picture; web-share" allowfullscreen></iframe>
 </article>
 <div id="lesson-theory" data-lesson="${id}/${slug}"></div>`;
}
function departmentPage(id){
 const heading=`<div class="page-head"><h1>${departments[id]}</h1></div>`;
 if(id!=="tim")return heading+lectureIndex(id);
 state.noi2Plan=cardiologyPlan(state.noi2Plan);
 const {items,previous}=state.noi2Plan;
 return heading+`<article class="article">
  <h2>Mục tiêu Y6</h2>
  <p>Đang chờ tài liệu để điền danh sách mục tiêu học tập.</p>
  <p><a href="https://drive.google.com/drive/folders/12jdrE5ZvJv5eQIS7ckZyozKE63AgNzNk?usp=drive_link">Thư mục tài liệu Tim mạch</a></p>
  <h2>Kế hoạch ôn Tim mạch</h2>
  <p>${items.filter(item=>item.done).length} / ${items.length} bài đã học · ${fmt(giftBalance())} điểm đổi lễ</p>
  <p>Mỗi bài hoàn thành lần đầu nhận 1 điểm đổi lễ và 1 lượt lạy.</p>
  <form id="noi2-lesson"><label>Tên bài học <input name="title" required maxlength="120"></label> <button class="btn">Thêm bài</button></form>
  <ul>${items.map((item,i)=>`<li><label><input type="checkbox" aria-label="${esc(item.title)}" data-noi2-check="${i}" ${item.done?"checked":""}> ${i<cardiologyTopics.length?'</label>'+lectureLink("tim",lectureList.tim[i]):esc(item.title)+'</label>'}</li>`).join("")}</ul>
  ${previous.length?`<h2>Kế hoạch Nội 2 trước đây</h2><ul>${previous.map(item=>`<li>${esc(item.title)}${item.done?" (đã học)":""}</li>`).join("")}</ul>`:""}
 </article>${lectureIndex("tim",cardiologyTopics.length)}`;
}
function soundMokugyo(){
 if(!BellAudio||!bellEnabled)return;
 try{
  if(!bellCtx||bellCtx.state==="closed")bellCtx=new BellAudio();
  bellCtx.resume().catch(()=>{});
  const now=bellCtx.currentTime;
  for(const [hz,level] of [[385,.25],[690,.12],[1030,.06]]){
   const tone=bellCtx.createOscillator(),envelope=bellCtx.createGain();
   tone.frequency.value=hz;
   envelope.gain.setValueAtTime(level,now);
   envelope.gain.exponentialRampToValueAtTime(.001,now+.18);
   tone.connect(envelope).connect(bellCtx.destination);
   tone.start(now);tone.stop(now+.18);
  }
 }catch{}
}
if(noi2){
 document.addEventListener("submit",e=>{
  if(e.target.id!=="noi2-lesson")return;
  e.preventDefault();
  const title=e.target.elements.title.value.trim(),items=state.noi2Plan.items;
  if(!title||items.some(item=>item.title.toLowerCase()===title.toLowerCase()))return;
  items.push({title,done:false,credited:false});
  save();route(false);root.querySelector('[name="title"]').focus();
 });
 document.addEventListener("change",e=>{
  if(e.target.dataset.noi2Check===undefined)return;
  const item=state.noi2Plan.items[Number(e.target.dataset.noi2Check)];
  if(!item)return;
  item.done=e.target.checked;
  if(item.done&&!item.credited){
   item.credited=true;
   state.gifts.earned++;
   state.prayerCredits++;
   toast("Đã nhận 1 điểm đổi lễ và 1 lượt lạy");
  }
  save();route(false);
 });
 document.addEventListener("click",e=>{
  const button=e.target.closest("button");
  if(!button)return;
  if(button.dataset.gift){giftAction(button.dataset.gift);return}
  if(button.id==="prayer-bell"){toggleBell(button);return}
  if(button.id==="mokugyo"&&giftBalance()>0){
   state.gifts.earned--;state.merit++;
   save();soundMokugyo();route(false);toast("Đã gõ mõ · +1 công đức");
  }
  if(button.id==="pray"&&state.prayerCredits>0){
   resetDay();state.prayerCredits--;state.merit++;state.today++;
   save();ringBell();route(false);
   const shrine=document.getElementById("shrine");
   shrine.classList.add("praying");
   setTimeout(()=>shrine.classList.remove("praying"),300);
   toast("🙏 +1 công đức");
  }
 });
 const accountButton=document.getElementById("account-btn");
 if(accountButton&&!window.setupNhiAccount){
  const dialog=document.getElementById("nhi-account");
  accountButton.hidden=false;
  document.getElementById("acct-form").hidden=true;
  document.getElementById("acct-status").textContent="Dịch vụ tài khoản đang tạm ngắt. Tiến độ học lưu trên thiết bị này.";
  accountButton.addEventListener("click",()=>dialog.showModal());
  document.getElementById("acct-close").addEventListener("click",()=>dialog.close());
 }
}

const reviewNames=['Xương chậu, khớp háng và xương đùi','Vùng mông','Đùi trước và trong','Đùi sau, khoeo và gối','Cẳng chân','Cổ chân và bàn chân','Tổng ôn'];
function home(){
 const rows=numbered.map((lesson,i)=>{
  const {id,qs}=lesson, counts=window.atlasCounts(id);
  const done=Object.keys(state.quizProgress[id]?.answers||{}).length;
  const label=reviewNames[i];
  function link(mode,title,count){
   const href=mode==='quiz'?'#quiz/'+id:'#atlas/'+id+'/'+mode;
   return count? `<a href="${href}" aria-label="${title} · ${label} · ${count} lượt">${title}</a>`:'<span aria-label="Chưa có hình">—</span>';
  }
  return `<li><div class="rv-topic"><span>0${i+1}</span><div><b>${label}</b><small>${done}/${qs.length} câu đã làm</small></div></div>
   <div class="rv-modes">${link('photo','Ảnh',counts.photo)}${link('model','3D',counts.model)}${link('quiz','Trắc nghiệm',qs.length)}</div></li>`;
 }).join('');
 return `<section class="rv-home"><h1>Ôn tập giải phẫu chi dưới</h1>
 <ol>${rows}</ol><div class="rv-shortcuts"><a href="#practice/wrong">Sổ câu sai ›</a><a href="#practice/stars">☆ Câu đã đánh dấu</a></div></section>`;
}
function modeOptions(l){
 return [[l.id,"Toàn bài · "+l.qs.length+" câu"],["trong-tam-"+l.id,"Trọng tâm · "+l.qs.filter(q=>q.fast).length+" câu"],
  ...window.NHI_AXES.slice(0,4).map((label,a)=>["mang-"+a+"-"+l.id,label+" · "+l.qs.filter(q=>q.axis===a).length+" câu"]),
  ["tinh-huong-"+l.id,"Ca trắc nghiệm · "+practiceSet(l.id).items.length+" ca"]];
}
function modePicker(scope,id){
 if(guided()||window.STUDY_DATA.days)return "";
 const l=numbered.find(x=>x.id===id);
 if(!l)return "";
 const choices=modeOptions(l);
 if(!choices.some(([key])=>key===scope))return "";
 return `<label class="quiz-section y6-mode">Phạm vi ôn tập<select id="y6-mode">${choices.map(([key,title])=>`<option value="${key}" ${key===scope?"selected":""}>${esc(title)}</option>`).join("")}</select></label>`;
}
function quizSet(scope){
 const guidedMatch=/^jr-(quiz|situations)-(.+)$/.exec(scope);
 if(guidedMatch){
  const [,stage,id]=guidedMatch;
  const l=numbered.find(x=>x.id===id);
  if(!l)return {title:"Lộ trình",items:[],back:"#path"};
  return {...quizSet(stage==="quiz"?id:"tinh-huong-"+id),back:"#path"};
 }
 if(scope===mixed){
  const draw=state.quizProgress[mixed]?.draw;
  return {title:"Đề tổng hợp các chủ đề",back:"#study",items:validDraw(draw)?draw.map(id=>bank.get(id)):[]};
 }
 if(scope.startsWith("tinh-huong-"))return practiceSet(scope.slice("tinh-huong-".length));
 if(quizCache.has(scope))return quizCache.get(scope);
 const key=scope.replace(/^(?:trong-tam-|mang-[0-3]-)/,"");
 const byLesson=numbered.find(l=>l.id===key);
 const selected=byLesson?[byLesson]:numbered.filter(l=>l.cat===scope);
 const focus=scope.startsWith("trong-tam-"),axis=scope.startsWith("mang-")?Number(scope[5]):-1;
 const items=selected.flatMap(l=>l.qs
  .filter(q=>(!focus||q.fast)&&(axis===-1||q.axis===axis))
  .map(q=>({...q,lesson:l.title,id:l.id,cat:l.cat,
   group:byLesson?q.group:l.title+" · "+q.group})));
 const set={refs:refsFor(selected),title:byLesson?byLesson.title:cat(scope).title,items,
  back:"#home"};
 if(items.length)quizCache.set(scope,set);
 return set;
}
function quizState(scope){
 if(!state.quizProgress[scope])state.quizProgress[scope]={idx:0,answers:{}};return state.quizProgress[scope]}
function sectionPicker(items,idx){
 if(items.length<100)return "";
 const name=q=>q.group||"Ôn nhanh";
 const starts=items.map((q,i)=>({i,label:name(q)})).filter(({i,label})=>i===0||label!==name(items[i-1]));
 return '<label class="quiz-section">Chọn chủ đề<select id="quiz-section">'+starts.map(({i,label},k)=>'<option value="'+i+'" '+(i<=idx&&idx<(starts[k+1]?.i||items.length)?"selected":"")+'>'+esc(label)+' ('+(i+1)+'–'+(starts[k+1]?.i||items.length)+')</option>').join("")+'</select></label>'
}
// The roadmap owns its attempt but shares stable question IDs and feedback.
function guided(){return location.hash.startsWith("#path/")}
// A permutation of source indices changes only the view. Answers, credits,
// progress cursors, and the five guided questions keep their original IDs.
function canMix(scope){return !guided()&&scope!==mixed&&scope!=="all"}
function validOrder(order,n){
 return Array.isArray(order)&&order.length===n&&new Set(order).size===n&&order.every(i=>Number.isInteger(i)&&i>=0&&i<n);
}
function interleave(items,slots,locked,avoid=-1){
 const n=items.length,order=slots.slice(),pool=[],lessons=new Map(),types=new Map(),topics=new Map(),families=new Map();
 function bucket(map,key){
  if(!map.has(key))map.set(key,{size:0,used:0,last:-n-1});
  const b=map.get(key);b.size++;return b;
 }
 const info=items.map((q,i)=>{
  let label=q.group||"";
  if(label.startsWith(q.lesson+" · "))label=label.slice(q.lesson.length+3);
  const [kind,...parts]=label.split(" · ");
  const topic=parts.join(" · ")||"Ôn nhanh";
  return {i,l:bucket(lessons,q.id),k:bucket(types,kind||"Ôn nhanh"),t:bucket(topics,q.id+"|"+topic),f:bucket(families,q.family||q.credit)};
 });
 for(let j=0;j<n;j++)if(!locked.has(slots[j]))pool.push(info[slots[j]]);
 // Do not try to "catch up" a long block of historical answers.
 for(const i of locked){
  const {l,k,t}=info[i];l.size--;k.size--;t.size--;
 }
 const start=pool.length;
 for(let j=0;j<n;j++){
  let pick=info[slots[j]];
  if(!locked.has(slots[j])){
   // Deficit scheduling spreads scarce cases through the entire set rather
   // than exhausting them at the beginning. Penalize recent related stems.
   const next=locked.has(slots[j+1])?info[slots[j+1]]:null;
   const fraction=(start-pool.length+1)/start;
   let high=-Infinity,best=0;
   for(let a=0;a<pool.length;a++){
    const {i,l,k,t,f}=pool[a];
    let score=Math.random()*2+(fraction*l.size-l.used)*5+(fraction*k.size-k.used)*4+(fraction*t.size-t.used)*2;
    if(l.last===j-1||l===next?.l)score-=10;
    if(k.last===j-1||k===next?.k)score-=4;
    if(t.last===j-1||t===next?.t)score-=24;
    else if(j-t.last<=3)score-=3;
    if(f.size>1){
     if(j-f.last<Math.min(16,n/5)||f===next?.f)score-=80;
     score-=f.used*2;
    }
    if(start===pool.length&&i===avoid&&start>1)continue;
    if(score>high){high=score;best=a}
   }
   pick=pool[best];pool[best]=pool[pool.length-1];pool.pop();
   order[j]=pick.i;
  }
  for(const b of [pick.l,pick.k,pick.t,pick.f]){if(!locked.has(pick.i))b.used++;b.last=j}
 }
 return order;
}
function mixOrder(scope,p,mode){
 const items=quizSet(scope).items,n=items.length;
 const old=p.grouped?viewOrder(p):validOrder(p.order,n)?p.order:items.map((_,i)=>i);
 const fixed=new Set(old.filter(i=>p.answers[i]!==undefined));
 const prior=old.indexOf(p.idx);
 if(mode==="resume"&&(fixed.size||prior>0)&&prior>=0)fixed.add(p.idx);
 if(mode==="again"&&fixed.size===n)fixed.clear();
 const first=old.findIndex(i=>!fixed.has(i));
 p.order=interleave(items,old,fixed,mode==="again"?old[first]:-1);
 delete p.grouped;
 if(mode==="again"&&first>=0)p.idx=p.order[first];
 else if(!fixed.has(p.idx))p.idx=p.order[0];
}
function viewOrder(p){
 if(!canMix(current))return null;
 if(!p.grouped)return p.order;
 const set=quizSet(current);
 // Grades stay keyed by the source index when regrouping by lesson and axis.
 if(!set.groupOrder){
  const lessons=new Map([...new Set(set.items.map(q=>q.id))].map((id,i)=>[id,i]));
  set.groupOrder=set.items.map((_,i)=>i).sort((i,j)=>{
   const a=set.items[i],b=set.items[j];
   return lessons.get(a.id)-lessons.get(b.id)||a.axis-b.axis;
  });
 }
 return set.groupOrder;
}
function position(p){
 const i=p[cursorKey(p)]||0,order=viewOrder(p);
 return order?Math.max(0,order.indexOf(i)):i;
}
function orderControls(p,set,ix){
 const n=set.items.length,remaining=n-Object.keys(p.answers).length;
 const toggle=p.grouped?"Trộn xen kẽ":"Theo chủ đề";
 const again=!p.grouped&&remaining!==1?'<button type="button" data-order="again">Trộn lại</button>':"";
 return `<div class="quiz-mix"><strong>${p.grouped?"Theo chủ đề":"Trộn xen kẽ"}</strong>${again}<button type="button" data-order="toggle">${toggle}</button>${remaining>0&&remaining<n?'<button type="button" data-order="gap">Câu chưa làm ›</button>':""}</div>${p.grouped?sectionPicker(set.items,ix):""}`;
}
function changeOrder(op){
 if(!canMix(current))return;
 const p=quizState(current),n=quizSet(current).items.length;
 if(!n)return;
 if(op==="gap"){
  const start=position(p),order=viewOrder(p);
  for(let j=1;j<=n;j++){
   const pos=(start+j)%n;
   if(p.answers[order?.[pos]??pos]===undefined){moveQuiz(pos);return}
  }
  return;
 }
 if(op==="toggle"&&!p.grouped){
  p.grouped=true;delete p.order;
  if(!Object.keys(p.answers).length)p.idx=viewOrder(p)[0];
 }
 else mixOrder(current,p,"again");
 save();route(false);
 toast(p.grouped?"Đã xếp theo chủ đề.": "Đã trộn câu hỏi. Giữ nguyên đáp án đã chọn.");
}


function cursorKey(){return "idx"}
function activeSet(scope){return quizSet(scope)}
function moveQuiz(index){
 const q=quizState(current),n=activeSet(current).items.length;
 if(!n||!Number.isInteger(index))return;
 const pos=Math.max(0,Math.min(n-1,index));
 q[cursorKey(q)]=viewOrder(q)?.[pos]??pos;
 save();route(false);
 const top=root.querySelector?.(".quiz-top");
 if(top){
  const y=top.getBoundingClientRect().top;
  if(y<90||y>window.innerHeight/2)top.scrollIntoView({block:"start",behavior:"instant"});
 }
}
function quizPage(scope){
 const isExam=scope===mixed;
 if(isExam&&!validDraw(state.quizProgress[mixed]?.draw))newExam();
 let set=activeSet(scope);const n=set.items.length;
 if(isExam&&!n)return '<div class="empty">Chưa tải đủ kho câu hỏi. Hãy kết nối mạng và tải lại trang. <a href="#study">Về ôn tập</a></div>';
 if(!n)return `<div class="empty">Chưa có đề cho mục này. <a href="#study">Về ôn tập</a></div>`;
 const qstate=quizState(scope),mixable=canMix(scope);
 if(mixable&&!qstate.grouped&&!validOrder(qstate.order,n)){
  mixOrder(scope,qstate,"resume");save();
 }
 const order=viewOrder(qstate);
 if(order)set={...set,items:order.map(i=>set.items[i])};
 const answers=order?order.map(i=>qstate.answers[i]):qstate.answers;
 const ix=Math.min(Math.max(position(qstate),0),n-1),q=set.items[ix],selected=answers[ix],answered=set.items.reduce((total,item,i)=>total+Number(answers[i]!==undefined),0),score=set.items.reduce((v,x,i)=>v+(answers[i]===x.answer?1:0),0);return `<div class="topline"><a class="crumb" href="${set.back}">‹ ${guided()?"Về lộ trình":"Về ôn tập"}</a><button class="secondary" id="quiz-reset">${isExam?"Bốc đề mới":guided()?"Làm lại bước này":"Làm lại đề"}</button></div><div class="page-head"><span class="label">${set.practice?"TRẮC NGHIỆM TÌNH HUỐNG":"TRẮC NGHIỆM"}</span><h1>${esc(set.title)}</h1>${isExam?`<p class="muted">${examSize} câu ngẫu nhiên · ${perWard} câu mỗi chủ đề. Đề mới không lặp câu của đề ngay trước.</p>`:""}</div><div class="reader"><article class="article">${modePicker(scope,q.id)}${mixable?orderControls(qstate,set,ix):""}<div class="quiz-top"><span>Câu ${ix+1}/${n}</span><span class="status">${isExam?esc(cat(q.cat).title)+" · ":""}${esc(q.lesson)}</span></div><div class="progress"><span style="width:${Math.round(100*answered/n)}%"></span></div>${lab.tools(q)}<h2 class="quiz-question">${esc(q.question)}</h2><div class="quiz-options">${q.options.map((v,j)=>`<button class="quiz-option ${selected!==undefined&&j===q.answer?"correct":""} ${selected===j&&j!==q.answer?"wrong":""}" aria-keyshortcuts="${j+1}" data-choice="${j}" ${selected!==undefined?"disabled":""}><span class="choice-letter">${"ABCD"[j]}</span><span>${esc(v)}</span><b>${selected!==undefined&&j===q.answer?"✓":selected===j?"✕":""}</b></button>`).join("")}</div>${selected!==undefined?`<div class="model-answer ${selected===q.answer?"pass":"fail"}"><b>${selected===q.answer?"Chính xác!":"Chưa đúng."} Đáp án: ${"ABCD"[q.answer]}</b>${window.explainY6(q,selected,esc)}</div>`:""}<div class="btns quiz-nav"><button class="secondary" data-quiz-step="-1" aria-keyshortcuts="ArrowLeft" ${ix===0?"disabled":""}>‹ Câu trước</button><button class="btn" data-quiz-step="1" aria-keyshortcuts="ArrowRight" ${ix===n-1?"disabled":""}>Câu sau ›</button></div>${answered===n?`<div class="review-box"><h3>Kết quả: ${score}/${n} câu đúng (${Math.round(100*score/n)}%)</h3><p>Chọn các câu màu đỏ trong bảng câu hỏi để xem lại phần sai. ${score/n>=.8?"Đã đạt mức điểm ôn tập.":"Hãy ôn lại rồi làm lại đề để đạt từ 80%."}</p><a class="secondary" href="#home">Về ôn tập ›</a></div>`:""}</article><aside class="side"><h3>Kết quả</h3><div class="score">${score}<small>/${n}</small></div><p>Đã trả lời ${answered}/${n} câu</p><div class="qgrid">${set.items.map((x,j)=>`<button class="qnum ${j===ix?"current":""} ${answers[j]===undefined?"":answers[j]===x.answer?"ok":"bad"}" data-quiz-jump="${j}" aria-label="Câu ${j+1}">${j+1}</button>`).join("")}</div><p class="small muted" style="margin-top:12px">Xanh: đúng · Đỏ: sai · Trắng: chưa làm</p>${set.refs?.length?`<details><summary>Nguồn đối chiếu</summary><div class="sources">${set.refs.map(s=>`<a class="source-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name)} ↗</a>`).join("")}</div></details>`:""}</aside></div>`}
function route(scroll=true){
 const [page,param]=location.hash.slice(1).split("/");
 current="";
 let title="Ôn tập giải phẫu chi dưới";
 if(noi2&&(page==="home"||page===""||page==="cung-duong")){
  root.innerHTML=shrineHome();title="Nội 2";
 }else if(noi2&&page==="khoa"&&Object.hasOwn(departments,param)){
  const [,,slug,part]=location.hash.split("/");
  const row=lectureList[param].find(x=>x[0]===slug);
  root.innerHTML=row?lecturePage(param,row,part):departmentPage(param);
  title=row?row[1]+" · "+departments[param]:departments[param];
 }else if(page==="atlas"){
  window.openAtlas(root,param);title="Nhận diện ảnh và 3D";
 }else if(page==="quiz" && numbered.some(l=>l.id===param)){
  current=param;root.innerHTML=quizPage(param);title="Trắc nghiệm";
 }else if(page==="practice"&&["wrong","stars","retry"].includes(param)){
  const html=lab.show(param);
  root.innerHTML=html.includes("lab-primary")?home():html;
 }else{
  root.innerHTML=home();
 }
 document.title=title+" | Cầu qua môn";
 if(noi2){
  for(const link of document.querySelectorAll("[data-nav]")){
   const selected=link.dataset.nav===(page==="khoa"?param:page||"home");
   link.classList.toggle("active",selected);
   if(selected)link.setAttribute("aria-current","page");
   else link.removeAttribute("aria-current");
  }
 }
const grid=root.querySelector?.(".qgrid");if(grid){const item=grid.querySelector(".current");if(item)grid.scrollTop=item.getBoundingClientRect().top-grid.getBoundingClientRect().top-grid.clientHeight/2}if(scroll)window.scrollTo(0,0)}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.order){changeOrder(b.dataset.order);return}if(b.dataset.lab){lab.click(b);return}if(b.dataset.jrReset){restartPath(b.dataset.jrReset);return}if(b.dataset.jr){pathFinish(b.dataset.jr);return}if(b.id==="quiz-reset"){const target=quizState(current);
 if(current===mixed){
  if(Object.keys(target.answers).length&&!confirm("Bốc đề mới và thay kết quả đề hiện tại?"))return;
  if(!newExam()){toast("Chưa đủ câu mới. Hãy tải lại trang.");return}
  route();toast("Đã bốc đề mới · "+examSize+" câu");return;
 }
 if(guided()){
  if(Object.keys(target.answers).length&&!confirm("Làm lại bước này trong lộ trình?"))return;
   target.answers={};delete target.pathIdx;
 }else{
  const set=quizSet(current);
  if(Object.keys(target.answers).length&&!confirm("Làm lại "+set.items.length+" câu "+set.title+"?"))return;
  target.answers={};delete target.pathIdx;
  if(canMix(current)&&!target.grouped)mixOrder(current,target,"again");
 }
 target[cursorKey(target)]=viewOrder(target)?.[0]??0;save();route(false);toast("Đã bắt đầu lại");return}
 if(b.dataset.choice!==undefined){const set=activeSet(current),q=quizState(current),ix=q[cursorKey(q)]||0;if(q.answers[ix]===undefined&&set.items[ix]){q.answers[ix]=Number(b.dataset.choice);window.quizFeedback?.(q.answers[ix]===set.items[ix].answer);const point=lab.record(set.items[ix].credit,q.answers[ix]);const reward=grantAnswerCredit(set.items[ix].credit,q.answers[ix]);save();route(false);rewardToast(reward,point)}return}if(b.dataset.quizJump!==undefined){moveQuiz(Number(b.dataset.quizJump));return}if(b.dataset.quizStep!==undefined){const q=quizState(current);moveQuiz(position(q)+Number(b.dataset.quizStep));return}if(b.dataset.toggleCase!==undefined){openCase=!openCase;route(false);return}if(b.id==="theme"){state.theme=state.theme==="dark"?"light":"dark";save();theme();return}});
// Reuse the actual enabled buttons, so grading, deadlines and navigation
// bounds stay identical for keyboard, touch and mouse.
document.addEventListener("keydown",e=>{
 if(e.defaultPrevented||e.repeat||e.isComposing||e.keyCode===229||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 const step=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;
 if(!step&&!/^[1-4]$/.test(e.key))return;
 if(root.inert||document.hidden||e.target?.isContentEditable||
    e.target?.closest?.("input,textarea,select,[contenteditable],[role=textbox],[role=slider],#room,#official-player,#cqm-pomo,#music-panel")||
    document.querySelector("dialog[open],#pomo-panel:not([hidden]),#music-panel:not([hidden])"))return;
 const btn=step?
   root.querySelector(`.quiz-nav button[data-quiz-step="${step}"],.quiz-nav button[data-lab-step="${step}"]`):
   root.querySelector(`.quiz-options button[data-choice="${+e.key-1}"],.quiz-options button[data-lab="choose"][data-id="${+e.key-1}"]`);
 if(!btn||btn.disabled||btn.closest("[hidden],[inert]"))return;
 e.preventDefault();btn.click();
});

document.addEventListener("input",e=>{if(e.target.dataset?.case){const [id,j]=e.target.dataset.case.split(":");state.caseDrafts[id]??={};state.caseDrafts[id][j]=e.target.value;save();return}if(e.target.id==="search"){query=e.target.value;document.getElementById("lesson-list").innerHTML=cards()}});
document.addEventListener("change",e=>{if(e.target.id==="essay-picker"){moveEssay(Number(e.target.value));return}if(e.target.id==="y6-mode"){location.hash="quiz/"+e.target.value;return}if(e.target.id==="quiz-section"){moveQuiz(Number(e.target.value));return}if(e.target.dataset.check!==undefined){const i=Number(e.target.dataset.check),list=state.oral[current]||[];state.oral[current]=e.target.checked?[...new Set([...list,i])]:list.filter(x=>x!==i);save();route(false)}});
// Read the latest full record, not just the merit counters. An older tab
// must not erase another tab's quiz answers when it saves a bookmark.
window.addEventListener("storage",e=>{
 if((e.key!==key&&e.key!==pathKey)||!e.newValue)return;
 refreshing=true;
 try{
  if(e.key===pathKey){
   loadJourney();
  }else{
   const latest=JSON.parse(localStorage.getItem(key));
   if(latest?.bankVersion!==bankVersion||!latest.quizProgress||!latest.rewards)return;
   state=localStudy(latest);state.gifts=cleanGifts(state.gifts);state.training=lab.clean(state.training,state);
   theme();resetDay();
  }
  // Do not destroy active editors or write a new record while repainting.
  if(document.querySelector("#app textarea:focus,#app input:focus,#private-note,#doc-link,.case-input"))return;
  if(e.key===key||location.hash.startsWith("#path")||!location.hash||location.hash==="#home")route(false);
 }catch{toast("Không đọc được tiến độ từ tab khác.")}
 finally{refreshing=false}
});
window.addEventListener("hashchange",()=>route());route();
// Share only validated study progress. Private links, free text and drafts stay local.
function cleanProgress(p){
 if(!p||p.version!==1||!p.study||!p.path)throw Error("invalid progress");
 const s=upgradeStudy(p.study),r=p.path;
 const ids=new Set(currentLessonIds);
 const picks=list=>[...new Set(Array.isArray(list)?list.filter(x=>ids.has(x)):[])];
 const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
 const dates=d=>typeof d==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(d)?d:"";
 const marked=obj=>Object.fromEntries([...ids].filter(id=>obj?.[id]===true).map(id=>[id,true]));
 const earnedDay={},oral={},quizProgress={};
 for(const id of ids){
  if(dates(s.earnedDay?.[id]))earnedDay[id]=s.earnedDay[id];
  if(Array.isArray(s.oral?.[id]))oral[id]=[...new Set(s.oral[id].filter(i=>Number.isInteger(i)&&i>=0&&i<checks.length))];
 }
 const topics=[mixed,...ids,...categories.map(c=>c.id)];
 const scopes=new Set([...topics,...topics.map(id=>"tinh-huong-"+id),
  ...numbered.flatMap(l=>[...modeOptions(l).map(([scope])=>scope),pathScope(l,"quiz"),pathScope(l,"situations")])]);
 for(const [id,q] of Object.entries(s.quizProgress||{})){
  if(!scopes.has(id)||!q?.answers)continue;
  const isExam=id===mixed;
  if(isExam&&!validDraw(q.draw))continue;
  const answers={},n=isExam?examSize:quizSet(id).items.length;
  if(!n)continue;
  for(let i=0;i<n;i++){
   const a=q.answers[i];if(Number.isInteger(a)&&a>=0&&a<4)answers[i]=a;
  }
  quizProgress[id]={answers,idx:Math.min(count(q.idx),n-1)};
  if(isExam)quizProgress[id].draw=q.draw.slice();
  else{
   if(Number.isInteger(q.pathIdx))quizProgress[id].pathIdx=Math.min(count(q.pathIdx),4);
   if(id!=="all"&&!id.startsWith("jr-")){
    if(q.grouped===true)quizProgress[id].grouped=true;
    else if(validOrder(q.order,n))quizProgress[id].order=q.order.slice();
   }
  }
 }
 const rewards={};
 for(const id of ids)if(s.rewards?.["l:"+id]===true)rewards["l:"+id]=true;
 for(const item of bank.values())if(s.rewards?.[item.credit]===true)rewards[item.credit]=true;
 return {version:1,study:{bankVersion,previousPass:marked(s.previousPass),gifts:cleanGifts(s.gifts),training:lab.clean(s.training,{quizProgress}),rewards,merit:count(s.merit),today:count(s.today),date:dates(s.date),prayerCredits:count(s.prayerCredits),earnedTotal:count(s.earnedTotal),earnedDay,done:picks(s.done),saved:picks(s.saved),oral,quizProgress,last:ids.has(s.last)?s.last:""},path:{read:marked(r.read),solved:marked(r.solved),last:ids.has(r.last)?r.last:""}};
}
if(window.setupNhiAccount){
 let applying=false;
 const snapshot=()=>cleanProgress({version:1,study:state,path:journey});
 const select=(uid,progress)=>{
   const next=progress?cleanProgress(progress):null;
   const suffix=uid?":"+uid:"";
   key=storageBase+suffix;pathKey="cqm-roadmap-"+bankVersion+suffix;
   state={...readLocal(suffix),...next?.study};state.gifts=cleanGifts(state.gifts);lab.init();
   journey=next?.path||{read:{},solved:{},last:""};
   if(!next)loadJourney();
   applying=true;
   try{
    migrateCredits();resetDay();current="";tab="theory";query="";filter="all";openCase=false;
    theme();save();storeJourney();route(false);
   }finally{applying=false}
 };
 const changed=window.setupNhiAccount({snapshot,select,cleanProgress,toast,onHonor});
 notifyAccount=()=>{if(!applying)changed()};
}

if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js?v=noi2-3").catch(()=>{});
})();
