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
function clinicalMerit(){return window.timCases?.count(state.timCases)||0}
function totalMerit(){return state.merit+giftMerit()+clinicalMerit()}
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
  <p class="gift-intro">${noi2?"ECG · Đúng 3 câu liên tiếp ở lượt đầu nhận 1 điểm. Đạt 80% nhận 2 điểm thưởng mỗi phần, đạt 100% nhận tổng 3 điểm thưởng.":"Đúng 3 câu liên tiếp được 1 điểm. Mỗi điểm đổi được từ 2 đến 4 công đức, tùy lễ vật."}</p>
  <div class="gift-choices">${gifts.map(g=>`<button class="gift-choice" type="button" data-gift="${g.id}" aria-pressed="false" ${giftBalance()<g.price?"disabled":""}>
   <em class="gift-rate" aria-label="${fmt(g.merit/g.price)} công đức mỗi điểm">×${fmt(g.merit/g.price)}</em>
   ${giftArt(g.id)}<strong>${g.name}</strong><span>${g.price} điểm · +${g.merit} công đức</span>
   <small>Đã dâng: ${fmt(state.gifts[g.id])}</small>
   <span class="gift-goal" aria-hidden="true"><i style="width:${Math.min(100,100*giftBalance()/g.price)}%"></i></span>
   <small class="gift-need">${giftBalance()>=g.price?"Đủ điểm":"Thiếu "+(g.price-giftBalance())+" điểm"}</small></button>`).join("")}</div>
  <div class="gift-total" id="gift-summary" role="status">${offerHint()}</div>
  <div class="gift-buttons"><a class="secondary" href="${noi2?"#khoa/tim":"#study"}">Ôn tập</a><button type="button" class="btn" id="gift-submit" data-gift="submit" disabled>Dâng lễ</button></div>
  <p class="gift-history" id="gift-history">${fmt(state.merit)} lần lạy + ${fmt(giftMerit())} công đức cúng dường + ${clinicalMerit()} từ ca Tim mạch = ${fmt(totalMerit())} công đức</p>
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
 if(op==="open"){basket.clear();update();document.getElementById("gift-history").textContent=fmt(state.merit)+" lần lạy + "+fmt(giftMerit())+" công đức cúng dường + "+clinicalMerit()+" từ ca Tim mạch = "+fmt(totalMerit())+" công đức";modal.showModal();return}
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
function lessonRows(id,selected=""){
 const rows=lectureList[id];
 return rows.map(([slug,title,...v],i)=>{
 const current=selected===slug;
 return `<div class="lx-row ${current?'lx-on':''}">
 <a href="#khoa/${id}/${slug}" ${current?'aria-current="page"':''}><span class="lx-num">${current?'▶':String(i+1).padStart(2,'0')}</span><b>${esc(title)}</b><small>${v.length} video</small></a></div>`;
 }).join("");
}
function renderTheory(id,slug,number){
 const entry=window.noi2Notes?.[slug];
 if(!entry)return '<p class="muted">Chưa tải được lý thuyết. Vui lòng tải lại trang.</p>';
 const [pages,marks,rows]=entry;
 const section=([label,body])=>`<div><dt>${esc(label)}</dt><dd>${esc(body)}</dd></div>`;
 return `<section class="nt" aria-label="Lý thuyết">
 <div class="nt-head"><h2>Lý thuyết</h2><small>Nội 2 · Y6</small></div>
 <dl>${rows.map(section).join("")}</dl>
 <h3>Xem lại bài giảng</h3>
 <div class="nt-marks">${marks.map(([time,topic],i)=>`<a href="#khoa/${id}/${slug}/${i+1}/xem" ${i+1===number?'class="nt-selected"':''}><strong>▶ ${esc(time)}</strong> ${esc(topic)}</a>`).join("")}</div>
 ${pages?`<p>Đọc thêm · <cite>Tiếp cận chẩn đoán bệnh nội khoa</cite>, YDS 2023, tr. ${esc(pages)}.</p>`:""}
 <p>Tóm tắt ôn tập người lớn. Khi thực hành, đối chiếu phác đồ hiện hành của bệnh viện.</p>
 </section>`;
}
function lecturePage(id,[slug,title,...videos],part){
 const choices=lectureChoices[slug]||videos.map((v,i)=>[i+1,"Phần "+(i+1)]);
 const [number,name]=choices.find(([n])=>String(n)===part)||choices[0];
 const mark=location.hash.split("/")[4]==="xem"&&window.noi2Notes?.[slug]?.[1]?.[number-1]?.[0];
 const start=mark?Math.max(0,mark.split(":").reduce((s,x)=>s*60+Number(x),0)-4):0;
 const video=videos[number-1],pos=lectureList[id].findIndex(r=>r[0]===slug);
 const tabs=videos.length>1?choices.map(([n,label])=>
 `<a ${n===number?'aria-current="page"':''} href="#khoa/${id}/${slug}/${n}">${n===number?'<span aria-hidden="true">▶</span> ':''}${esc(label)}</a>`).join(""):"";
 return `<section class="lx lx-grid"><div class="lx-main">
 <div class="lx-top"><a href="#khoa/${id}">←　${departments[id]}</a><a href="https://youtu.be/${video}" target="_blank" rel="noopener">YouTube ↗</a></div>
 <h1>${esc(title)}</h1>
 ${tabs?`<div class="lx-tabs" role="group" aria-label="Chọn video">${tabs}</div>`:""}
 <iframe title="${esc(title)}${tabs?' · '+esc(name):''}" src="https://www.youtube.com/embed/${video}?playsinline=1${start?`&amp;start=${start}`:""}" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; fullscreen; picture-in-picture; web-share" allowfullscreen></iframe>
 <div id="lesson-theory" data-lesson="${id}/${slug}">${renderTheory(id,slug,number)}</div>${courseFoot(id,pos)}</div>
 <details class="lx-side" ${matchMedia("(min-width: 961px)").matches?"open":""}><summary>${departments[id]} <small>Bài ${pos+1} / ${lectureList[id].length}</small></summary>${lessonRows(id,slug)}</details></section>`;
}
function departmentPage(id){
 const rows=lectureList[id];
 return `<section class="lx lx-index">
 <div class="lx-top"><a href="#home">←　Nội 2</a></div>
 <h1>${departments[id]}</h1>
 <div class="lx-stats">${rows.length} bài · ${rows.reduce((s,r)=>s+r.length-2,0)} video</div>
 <div class="lx-list">${lessonRows(id)}</div></section>`;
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
// Nội 2 · lesson navigation and ECG practice
const units=[
 {name:'Đọc giấy ECG',short:'Chuẩn giấy',mark:'0:14',lead:'Trước khi đo, xác định mỗi ô trên bản ghi này tương ứng bao nhiêu thời gian và điện thế.',steps:[
 ['Kiểm tra bản ghi','Đối chiếu người bệnh, thời điểm ghi và triệu chứng lúc ghi. Xem tốc độ giấy, độ khuếch đại, đường nền và nhiễu. Nếu DI âm và aVR dương bất thường, kiểm tra điện cực hai tay trước khi kết luận về trục.'],
 ['Đọc theo chiều ngang','Ở 25 mm/s, 1 giây đi được 25 ô nhỏ. Một ô nhỏ là 40 ms, một ô lớn gồm 5 ô nhỏ là 200 ms. Nếu giấy chạy 50 mm/s, thời gian mỗi ô giảm một nửa. Đo PR từ đầu P đến đầu QRS, đo QRS từ lúc bắt đầu đến khi kết thúc khử cực thất.'],
 ['Đọc theo chiều dọc','Với chuẩn 10 mm/mV, 1 ô nhỏ là 0,1 mV. Xung chuẩn 1 mV cao 2 ô lớn. Nếu máy đặt 5 mm/mV thì cùng điện thế ấy chỉ cao 1 ô lớn.'],
 ['Tìm đúng chuyển đạo','Ở bản ghi dưới, hai cột trái là chuyển đạo chi. Hai cột phải là V1–V6. Dòng DII cuối cùng ghi liên tục để so các nhịp. Luôn đọc nhãn vì máy có thể sắp xếp khác.']
 ],task:'Tìm DI, aVR, V1, V4 trên hàng đầu và xung chuẩn ở mép phải. Sau đó lần theo hàng DII dài.',qs:[
 ['Muốn kiểm tra nhịp trên một đoạn liên tục của hình này, em chọn đâu?',['Dòng cuối DII','Nối DI với aVR','Nối V1 với V4','Chỉ xem xung chuẩn'],0,'Dòng cuối ghi cùng một chuyển đạo. Ba hàng trên đổi chuyển đạo qua từng cột.',1],
 ['Giấy 25 mm/s. Từ đầu P đến đầu QRS dài 4 ô nhỏ. PR bằng bao nhiêu?',['40 ms','80 ms','160 ms','200 ms'],2,'4 × 40 = 160 ms. Đo từ đầu P, không lấy đỉnh P.'],
 ['Xung 1 mV cao 10 mm. Sóng cao 7 mm ứng với điện thế nào?',['0,07 mV','0,7 mV','1,4 mV','7 mV'],1,'Lấy 7 mm chia cho 10 mm/mV.'],
 ['Máy đặt 50 mm/s. QRS dài 5 ô nhỏ. Thời gian thật là bao nhiêu?',['50 ms','200 ms','250 ms','100 ms'],3,'5 mm ÷ 50 mm/s = 0,10 s. Dùng chuẩn 25 ở đây sẽ làm thời gian tăng gấp đôi.'],
 ['ECG mới có DI âm, aVR dương, khác bản cũ. Nên kiểm tra gì trước khi kết luận trục?',['Độ dài QT','Điện cực hai tay','Chiều cao T ở V5','Tần số từ V2'],1,'Đảo điện cực hai tay có thể làm đảo DI và thay đổi aVR. Kiểm tra cách mắc, ghi lại nếu cần.']
 ]},
 {name:'Nhịp xoang và tần số',short:'Nhịp và tần số',mark:'1:17',lead:'Tách hai câu hỏi khi đọc dải DII. Xung xuất phát từ đâu và có bao nhiêu nhịp thất mỗi phút?',steps:[
 ['So khoảng RR','Chọn cùng một mốc trên các QRS liên tiếp, thường là đỉnh R. So nhiều khoảng trên cùng một chuyển đạo. Nếu nhịp không đều, một khoảng RR riêng lẻ không đại diện cho cả dải.'],
 ['Lần theo sóng P','Tìm các P cùng hình dạng, dương ở DII và âm ở aVR. Với nhịp xoang dẫn truyền 1:1, mỗi P có một QRS theo sau và mỗi QRS có P đi trước, PR tương đối ổn định. Nếu P và QRS không đi cùng nhau, đánh giá riêng nhịp nhĩ và dẫn truyền nhĩ thất.'],
 ['Nhịp đều ở 25 mm/s','Một phút gồm 300 ô lớn hay 1.500 ô nhỏ. Tần số thất = 300 chia số ô lớn giữa hai R, hoặc 1.500 chia số ô nhỏ. RR 4 ô lớn cho 75 lần/phút. Ở 50 mm/s, dùng 600 hoặc 3.000 tương ứng.'],
 ['Nhịp không đều','Đếm QRS trong đoạn biết rõ thời lượng. Với 10 giây nhân 6, với 6 giây nhân 10. Đây là tần số thất trung bình ước tính. Ở người lớn nghỉ, mô tả chậm khi dưới 60, nhanh khi trên 100 lần/phút. Tần số riêng lẻ không xác định nguồn nhịp.']
 ],task:'Phóng to DII dài. So đỉnh R, tìm sóng nhỏ trước từng QRS rồi đối chiếu P ở aVR. Thử đếm số QRS trước khi xem đáp án.',qs:[
 ['Quan sát dòng DII dài. Mô tả nào phù hợp nhất?',['Không thấy QRS riêng biệt','RR không đều hoàn toàn','QRS xuất hiện khá đều, có P đi trước','Cứ hai P có một QRS'],2,'Các đỉnh R cách nhau khá đều. Tìm P nhỏ đi trước từng QRS trên dòng cuối.',1],
 ['Dấu hiệu nào ủng hộ nhịp xoang dẫn truyền 1:1 nhất?',['RR đều đơn độc','P đồng dạng, dương DII, âm aVR, mỗi P dẫn một QRS, PR ổn định','T dương ở V4','QRS hẹp đơn độc'],1,'Phải xem cả hướng P và quan hệ P–QRS. Nhịp đều hoặc QRS hẹp riêng lẻ chưa xác định nguồn nhịp.'],
 ['Giả sử dải DII cuối hình dài đúng 10 giây. Đếm QRS và ước tính tần số thất.',['48 lần/phút','60 lần/phút','72 lần/phút','84 lần/phút'],3,'Có 14 QRS trên dải DII, bỏ qua xung vuông cuối dải. 14 × 6 = 84 lần/phút.',1],
 ['Nhịp đều, RR 5 ô lớn ở 25 mm/s. Tần số thất là bao nhiêu?',['60 lần/phút','75 lần/phút','100 lần/phút','150 lần/phút'],0,'300 ÷ 5 = 60 lần/phút.'],
 ['RR đều 16 ô nhỏ ở 25 mm/s. Tần số gần nhất?',['75 lần/phút','94 lần/phút','107 lần/phút','150 lần/phút'],1,'1.500 ÷ 16 = 93,75 lần/phút. Đếm ô nhỏ khi R không trùng vạch đậm.'],
 ['RR không đều, có 18 QRS trong 10 giây. Tần số thất trung bình?',['90 lần/phút','180 lần/phút','108 lần/phút','60 lần/phút'],2,'18 × 6 = 108 lần/phút. Không chọn riêng RR ngắn nhất.'],
 ['Có 8 P và 4 QRS trong 6 giây. Tần số nhĩ và thất lần lượt là bao nhiêu?',['80 và 40','40 và 80','80 và 80','40 và 40'],0,'Đếm riêng P và QRS, mỗi số nhân 10. Cần xem quan hệ P–QRS để đánh giá dẫn truyền.'],
 ['RR thay đổi không theo chu kỳ, khó thấy P. Bước nào hữu ích nhất?',['Kết luận nhịp xoang vì QRS hẹp','Chỉ đo một RR','Chẩn đoán cuồng nhĩ từ tần số','Xem DII dài và V1, tìm P hoặc hoạt động nhĩ có tổ chức'],3,'Cần phân biệt rung nhĩ với cuồng nhĩ dẫn truyền thay đổi, ngoại tâm thu và nhiễu.']
 ]},
 {name:'Xác định trục QRS',short:'Trục QRS',mark:'2:26',lead:'Trục QRS biểu diễn hướng khử cực thất trung bình trên mặt phẳng trán. Đọc các chuyển đạo chi ở người lớn.',steps:[
 ['Xác định dấu của QRS','Ở mỗi chuyển đạo, so phần dương với tổng phần âm của QRS. Có thể ước lượng nhanh bằng R trừ độ sâu Q và S. Ví dụ R cao 3 mm, S sâu 7 mm, không có Q thì QRS thiên âm. Không tính sóng T.'],
 ['Nhìn DI và aVF','DI dương hướng về phía trái người bệnh, aVF dương hướng xuống chân. Cả hai dương gợi trục từ 0° đến +90°. DI âm và aVF dương gợi lệch phải. Cả hai âm gợi trục cực đoan.'],
 ['Khi DI dương, aVF âm','Xem thêm DII. Nếu DII dương, trục nằm giữa −30° và 0°, còn trong giới hạn bình thường ở người lớn. DII âm gợi lệch trái. DII gần đẳng điện trong nhóm này gợi trục sát −30°.'],
 ['Xử lý trường hợp sát ranh giới','QRS gần cân bằng không nên bị ép thành dương hay âm. Trục gần vuông góc với chuyển đạo đẳng điện. Dùng các chuyển đạo chi khác để chọn hướng, kiểm tra lại điện cực nếu kết quả bất ngờ.']
 ],task:'Trên hình, chỉ nhìn hai cột trái. Xác định dấu QRS ở DI, aVF rồi kiểm tra DII. Đừng dùng chiều cao sóng T để chọn trục.',qs:[
 ['Trên ECG này, dấu QRS ở DI và aVF lần lượt là gì?',['Âm và âm','Dương và dương','Âm và dương','Dương và âm'],1,'DI ở góc trái trên, aVF ở cuối cột thứ hai. Phần dương của QRS trội ở cả hai, phù hợp trục bình thường.',1],
 ['DI dương, aVF âm. Cần xem thêm chuyển đạo nào để phân biệt trục bình thường với lệch trái?',['V1','V6','DII','aVR'],2,'DII có trục +60°. Ranh giới vuông góc liên quan ở đây là −30°.'],
 ['DI dương, aVF âm, DII dương. Kết luận phù hợp?',['Trục bình thường, từ −30° đến 0°','Lệch phải','Lệch trái rõ','Trục cực đoan'],0,'DII còn dương nên chưa vượt qua ranh giới −30° về bên trái.'],
 ['DI dương, aVF âm và DII âm. Trục thuộc nhóm nào?',['Bình thường','Cực đoan','Lệch phải','Lệch trái'],3,'DII âm trong nhóm DI dương, aVF âm gợi trục dưới −30°.'],
 ['DI có R 2 mm, S 6 mm. aVF có R 8 mm, S 1 mm. Không có Q. Trục thuộc nhóm nào?',['Lệch trái','Lệch phải','Bình thường','Cực đoan'],1,'DI có tổng đại số −4 mm, aVF +7 mm. DI âm, aVF dương gợi lệch phải.'],
 ['Đã kiểm tra điện cực. QRS âm rõ ở cả DI và aVF. Mô tả phù hợp?',['Lệch phải đơn thuần','Lệch trái đơn thuần','Trục cực đoan','Trục 0°'],2,'Cả hai âm đặt hướng khử cực trung bình vào góc phần tư trên phải của người bệnh.']
 ]}
];
function cleanPathology(raw){
 const ids=Array.from({length:33},(_,i)=>i);
 const answers=ids.map(i=>[0,1,2,3].includes(raw?.answers?.[i])?raw.answers[i]:null);
 let order=Array.isArray(raw?.order)?[...new Set(raw.order.filter(i=>ids.includes(i)))]:[];
 if(!order.length)order=ids.slice();
 for(const i of ids)if(answers[i]===null&&!order.includes(i))order.push(i);
 let pos=Number.isInteger(raw?.pos)&&raw.pos>=0&&raw.pos<=order.length?raw.pos:0;
 if(pos===order.length&&answers.includes(null))pos=order.findIndex(i=>answers[i]===null);
 return {answers,order,pos,active:raw?.active===true,review:raw?.review===true,
 attempted:ids.map(i=>answers[i]!==null||raw?.attempted?.[i]===true),
 earned:[2,3].includes(raw?.earned)?raw.earned:0};
}
function ecgClean(raw){
 return {pathology:cleanPathology(raw?.pathology),unit:[0,1,2,3].includes(raw?.unit)?raw.unit:0,parts:units.map((u,i)=>{
 const r=raw?.parts?.[i],a=u.qs.map((q,j)=>[0,1,2,3].includes(r?.a?.[j])?r.a[j]:null);
 return {a,attempted:a.map((x,j)=>x!==null||r?.attempted?.[j]===true),earned:[2,3].includes(r?.earned)?r.earned:0,
 pos:Number.isInteger(r?.pos)&&r.pos>=0&&r.pos<=a.length?r.pos:0,redo:r?.redo===true,quiz:r?.quiz===true};
 })};
}
const motionStyle=document.createElement('style');
motionStyle.textContent=`
#app{overflow-wrap:anywhere;overflow-x:clip}
.lx-grid,.lx-main,.cm-panels,.cm-panels section,.cm-point{min-width:0}
.lx-main [hidden],#lesson-theory [hidden]{display:none!important}
#lesson-theory,.learn-box,.cm-panels{scroll-margin-top:100px}
.learn-box{margin:22px 0;font-size:15px;line-height:1.6;color:var(--text)}
.learn-box h2{font-size:clamp(21px,3vw,27px);line-height:1.28;margin:10px 0;letter-spacing:-.03em}
.learn-box p{margin:8px 0 15px}
.learn-box button,.learn-foot a{font:inherit;font-weight:650;border:1px solid var(--border);background:var(--panel);color:var(--green);border-radius:14px;cursor:pointer;padding:10px 15px;text-align:left;line-height:1.45;min-height:44px}
.learn-box button:not(:disabled):hover,.learn-foot a:hover{border-color:var(--accent)}
.learn-box .primary,.learn-box button[aria-pressed=true]{color:var(--panel);background:var(--accent);border-color:var(--accent)}
.learn-top,.learn-actions,.learn-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.learn-top,.learn-sub{font-weight:650;color:var(--green);font-size:13px}
.learn-foot{margin:26px 0 40px}
.learn-foot a{flex:1;font-size:14px;text-decoration:none}
.learn-foot a:last-child{text-align:right}
.learn-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:16px 0}
.learn-tabs button{font-size:13px;padding:10px;display:flex;flex-direction:column;gap:4px}
.learn-tabs small{opacity:.85;font-size:11px}
.learn-box .learn-tabs small{color:inherit}.learn-body{scroll-margin-top:30px}.learn-box{overflow-x:clip}.learn-body:focus{outline:none}.cm-point>div:empty{display:none}
.learn-track{height:6px;background:var(--border);overflow:hidden;border-radius:10px;margin-top:9px}
.learn-track i{display:block;height:100%;background:var(--accent);border-radius:inherit;transition:width .28s ease}
.learn-card{padding:clamp(14px,3vw,24px);border:1px solid var(--border);background:var(--panel);border-radius:20px}
.learn-step{padding:14px 0;border-top:1px solid var(--border)}
.learn-step b{display:block;color:var(--green);margin-bottom:4px}
.learn-hint{border-radius:13px;background:var(--soft);padding:13px 15px;margin:14px 0}
.learn-box .trace{width:100%;padding:0;overflow:hidden;margin:10px 0 0;cursor:zoom-in}
.trace img{display:block;width:100%;height:auto}
.learn-box .answer{width:100%;display:flex;align-items:baseline;gap:12px;margin:8px 0;color:var(--text);font-weight:500}
.learn-box .answer b{font-weight:750;color:var(--green)}
.learn-box .answer:disabled{opacity:1;cursor:default}
.learn-box .answer.good{background:var(--soft);border:2px solid var(--accent)}
.learn-box .answer.bad{border:2px solid #c45d42}
.learn-box button:focus-visible,.learn-foot a:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.learn-actions{margin-top:16px}
.learn-dialog{border:0;background:var(--panel);color:var(--text);width:96vw;max-width:1500px;padding:14px;border-radius:16px}
.learn-dialog::backdrop{background:#061d1fcc}
.learn-dialog img{display:block;width:100%;max-width:none;cursor:zoom-in}
.learn-dialog button{background:var(--soft);color:var(--green);border:none;border-radius:10px;font:inherit;padding:9px 15px}
.learn-dialog>div:last-child{overflow:auto;max-height:75dvh;margin-top:10px}
@media(max-width:700px){.learn-tabs{grid-template-columns:1fr 1fr}.learn-tabs button{padding:9px;font-size:13px}.learn-box{font-size:14px}.learn-actions button{font-size:13px;padding:11px}.learn-foot a{font-size:12px}}
body:has(.lx-main) #cqm-pomo:has(#pomo-panel[hidden]):has(#calc-panel[hidden]){position:static;width:fit-content;margin:12px auto 30px}
body:has(.lx-main) #app{padding-bottom:28px}
@media(prefers-reduced-motion:no-preference){dialog[open]:not(.learn-dialog){animation:flow-dialog .22s ease-out}@keyframes flow-dialog{from{opacity:.2;translate:0 12px}to{opacity:1;translate:0 0}}}
@media(prefers-reduced-motion:reduce){.learn-track i{transition:none}html{scroll-behavior:auto!important}}
`;
document.head.append(motionStyle);
let lastRoute=location.hash;
function glide(node,dir=1){
 if(!node?.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 node.getAnimations().filter(a=>a.id==='lesson-glide').forEach(a=>a.cancel());
 node.animate([{opacity:.28,transform:'translate3d('+dir*18+'px,6px,0)'},{opacity:1,transform:'none'}],{id:'lesson-glide',duration:245,easing:'cubic-bezier(.2,.72,.24,1)'});
}
function navMotion(scroll){
 const now=location.hash,old=lastRoute;lastRoute=now;
 if(!scroll||now===old)return;
 const rank=h=>h.startsWith('#khoa/')?h.split('/').length:h==='#home'?0:1;
 const dir=rank(now)<rank(old)||rank(now)===rank(old)&&now.split('/').pop()<old.split('/').pop()?-1:1;
 glide(root.querySelector('.lx')||root,dir);
}
function courseFoot(id,idx){
 return '<nav class="learn-foot" aria-label="Chuyển bài">'+[-1,1].map(step=>{
 const item=lectureList[id][idx+step];
 return item?'<a href="#khoa/'+id+'/'+item[0]+'">'+(step<0?'← Bài trước':'Bài tiếp →')+'<br>'+esc(item[1])+'</a>':'<a href="#khoa/'+id+'">Mục lục<br>'+departments[id]+'</a>';
 }).join('')+'</nav>';
}
function startECG(){
 const target=root.querySelector('[data-lesson="tim/ecg"]');
 if(!target)return;
 const lesson=target.querySelector('.nt');
 if(!lesson)return;
 const data=state.ecgStudy=ecgClean(state.ecgStudy);
 let index=location.hash.includes('/m')||location.hash.endsWith('/xem')?3:data.unit;
 // Use the same wallet, streak and account snapshot as the foundation units.
 const pathology=data.pathology;
 lesson.ecgReview={
  progress:pathology,
  wallet:()=>({balance:giftBalance(),run:state.gifts.run}),
  persist(id,correct,score){
   if(!lesson.isConnected||state.ecgStudy!==data)return;
   const old=giftBalance();
   if(Number.isInteger(id)&&id>=0&&id<33&&Number.isInteger(pathology.answers[id])){
    if(!pathology.attempted[id])scoreAnswer(correct);
    pathology.attempted[id]=true;
    if(!pathology.answers.includes(null)){
     const bonus=score===33?3:score>=27?2:0;
     state.gifts.earned+=Math.max(0,bonus-pathology.earned);
     pathology.earned=Math.max(pathology.earned,bonus);
    }
   }
   data.unit=3;save();draw();
   if(giftBalance()>old)toast('+'+(giftBalance()-old)+' điểm đổi lễ');
  }
 };
 const box=document.createElement('div');box.className='learn-box';
 box.innerHTML='<div class="learn-top"><span>ECG · Tiến độ</span><span data-progress></span></div><div class="learn-track"><i></i></div><div class="learn-tabs" role="group" aria-label="Phần học"></div><div class="learn-body" aria-live="polite" tabindex="-1"></div>';
 target.prepend(box);
 const body=box.querySelector('.learn-body'),tabs=box.querySelector('.learn-tabs');
 const btn=(action,label,cls='')=>'<button type="button" class="'+cls+'" data-act="'+action+'">'+label+'</button>';
 const trace='<button class="trace" type="button" data-act="zoom" aria-label="Phóng to ECG 12 chuyển đạo"><img width="1520" height="686" src="./ecg-paper.svg" alt="ECG 12 chuyển đạo kèm dải DII dài"></button><small>ThS. Nguyễn Thế Quyền · Điện tâm đồ bệnh lý, tr. 3 · Chạm để phóng to</small>';
 const score=(p,i)=>p.a.filter((x,j)=>x===units[i].qs[j][2]).length;
 function draw(dir=0){
 const extra=pathology.attempted.filter(Boolean).length;
 const done=extra+data.parts.reduce((n,p)=>n+p.attempted.filter(Boolean).length,0);
 box.querySelector('[data-progress]').textContent=done+'/52';
 box.querySelector('.learn-track i').style.width=done/52*100+'%';
 tabs.innerHTML=[...units.map(x=>x.short),'ECG bệnh lý'].map((name,i)=>'<button type="button" data-act="unit'+i+'" aria-pressed="'+(i===index)+'"><small>'+(i===3?'04 · '+extra+'/33':'0'+(i+1)+' · '+data.parts[i].attempted.filter(Boolean).length+'/'+units[i].qs.length)+'</small>'+name+'</button>').join('');
 lesson.hidden=index!==3;body.hidden=index===3;
 if(index===3){if(dir)glide(lesson,dir);return}
 const u=units[index],p=data.parts[index],j=p.pos,q=u.qs[j],n=u.qs.length;
 let html='';
 if(!p.quiz){
 html='<div class="learn-top"><span>PHẦN 0'+(index+1)+' / 03</span>'+btn('video','▶ '+u.mark+' · Đọc nhanh ECG')+'</div><h2>'+u.name+'</h2><p>'+u.lead+'</p>'+u.steps.map(([h,t],i)=>'<div class="learn-step"><b>'+(i+1)+'. '+h+'</b>'+t+'</div>').join('')+'<div class="learn-hint">'+u.task+'</div>'+trace+'<div class="learn-actions">'+btn('unit'+(index+1),index===2?'ECG bệnh lý →':'Phần tiếp →')+btn('begin',p.a.every(x=>x!==null)?'Xem kết quả':p.attempted.some(Boolean)?'Tiếp tục luyện tập →':'Luyện tập · '+n+' câu →','primary')+'</div>';
 }else if(!q){
 const right=score(p,index);
 html='<div class="learn-sub">KẾT QUẢ · '+u.name+'</div><h2>'+right+'/'+n+' câu đúng · '+Math.round(100*right/n)+'%</h2><p>Thưởng mốc đã nhận cho phần này: '+p.earned+' điểm. Ví hiện có '+giftBalance()+' điểm đổi lễ.</p>';
 if(index===2&&data.parts.every(x=>x.a.every(a=>a!==null)))html+='<div class="learn-hint"><b>Thử kết luận ba bước trên ECG mẫu</b><br>Nhịp phù hợp nhịp xoang, tần số thất khoảng 84 lần/phút nếu DII dài 10 giây, trục QRS bình thường. Tiếp tục đánh giá khoảng dẫn truyền, QRS và ST–T trước khi kết luận toàn bộ ECG.</div>'+trace;
 if(right<n)html+='<b>Cần ôn lại</b>'+u.qs.map((a,k)=>p.a[k]===a[2]?'':'<div class="learn-step">'+esc(a[0])+'</div>').join('');
 html+='<div class="learn-actions">'+btn('read','Xem bài')+btn('review','Xem lời giải')+(right<n?btn('retry','Ôn '+(n-right)+' câu sai'):'')+btn('unit'+(index+1),index===2?'ECG bệnh lý →':'Học phần tiếp →','primary')+'</div>';
 }else{
 const selected=p.a[j],answered=selected!==null,ok=selected===q[2];
 html='<div class="learn-top"><span>'+u.short+' · Câu '+(j+1)+'/'+n+'</span><span>Chuỗi đúng '+state.gifts.run+'/3</span></div><h2 style="font-size:19px">'+esc(q[0])+'</h2>'+(q[4]?trace:'')+q[1].map((opt,k)=>'<button type="button" data-act="pick'+k+'" class="answer '+(answered&&k===q[2]?'good':selected===k?'bad':'')+'" '+(answered?'disabled':'')+'><b>'+('ABCD'[k])+'</b><span>'+esc(opt)+(answered&&k===q[2]?' ✓':'')+(selected===k?' · Đã chọn':'')+'</span></button>').join('');
 if(answered)html+='<div class="learn-hint"><b>'+(ok?'Chính xác':'Đáp án '+ 'ABCD'[q[2]])+'</b><br>'+esc(q[3])+'</div>';
 html+='<div class="learn-actions">'+btn('read','Xem bài')+(j?btn('back','← Trước'):'')+(answered?btn('next',j===n-1?'Kết quả →':'Câu tiếp →','primary'):'')+'</div>';
 }
 body.innerHTML='<div class="learn-card">'+html+'<div class="learn-hint" style="font-size:13px">Mỗi 3 câu đúng liên tiếp ở lượt đầu được 1 điểm đổi lễ. Mỗi phần đạt 80% được 2 điểm, đạt 100% được tổng 3 điểm thưởng. Ôn lại chỉ nhận phần thưởng mốc còn thiếu.</div>';
 if(dir)glide(body,dir);
 }
 function move(dir){
 data.unit=index;save();draw(dir);
 const node=index===3||!data.parts[index].quiz?target:body;
 node.scrollIntoView({block:'start',behavior:'instant'});
 if(index!==3&&data.parts[index].quiz)body.focus({preventScroll:true});
 }
 function zoom(){
 const d=document.createElement('dialog');d.className='learn-dialog';
 d.innerHTML='<div class="learn-top">ECG 12 chuyển đạo · Chạm để đổi cỡ<button type="button">Đóng</button></div><div><img src="./ecg-paper.svg" alt="ECG mẫu"></div>';
 const img=d.querySelector('img');
 img.onclick=()=>img.style.width=img.style.width?'':'max(200%,1100px)';
 d.querySelector('button').onclick=()=>d.close();d.onclose=()=>d.remove();document.body.append(d);d.showModal();glide(d);
 }
 box.onclick=e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled||!box.isConnected)return;
 const act=b.dataset.act;
 if(act==='zoom')return zoom();
 if(act.startsWith('unit')){const next=Number(act.slice(4)),dir=next<index?-1:1;index=next;move(dir);return}
 const p=data.parts[index],u=units[index],j=p.pos;
 if(act==='video'){
 const frame=root.querySelector('.lx-main iframe'),url=new URL(frame.src);
 url.pathname='/embed/'+lectureList.tim.find(r=>r[0]==='ecg')[2];url.searchParams.set('start',u.mark.split(':').reduce((a,x)=>60*a+Number(x),0));
 frame.src=url.href;frame.title='ECG · đọc nhanh ECG';
 root.querySelectorAll('.lx-tabs a').forEach((a,i)=>{if(i===0)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');a.textContent=a.textContent.replace(/^▶\s*/,'')});
 root.querySelector('.lx-top a[target]').href='https://youtu.be/'+url.pathname.split('/').pop()+'?t='+url.searchParams.get('start');
 history.replaceState(null,'','#khoa/tim/ecg/1');frame.scrollIntoView({block:'center'});return;
 }
 if(act.startsWith('pick')){
 if(!p.quiz||p.a[j]!==null)return;
 const choice=Number(act.slice(4)),right=choice===u.qs[j][2],old=giftBalance();
 p.a[j]=choice;
 if(!p.attempted[j])scoreAnswer(right);
 p.attempted[j]=true;
 if(!p.a.includes(null)){
 const ratio=score(p,index)/p.a.length,bonus=ratio===1?3:ratio>=.8?2:0;
 state.gifts.earned+=Math.max(0,bonus-p.earned);p.earned=Math.max(p.earned,bonus);
 }
 save();draw();window.quizFeedback?.(right);
 if(giftBalance()>old)toast('+'+(giftBalance()-old)+' điểm đổi lễ');
 const next=body.querySelector('[data-act=next]');next?.focus({preventScroll:true});
 if(next?.getBoundingClientRect().bottom>innerHeight-20)next.scrollIntoView({block:'nearest'});
 return;
 }
 if(act==='read')p.quiz=false;
 if(act==='begin'){p.quiz=true;if(!p.a.includes(null))p.pos=p.a.length}
 if(act==='retry'){p.redo=true;p.a=p.a.map((x,k)=>x===u.qs[k][2]?x:null);p.pos=p.a.indexOf(null)}
 if(act==='review'){p.redo=false;p.pos=0;}
 if(act==='back')p.pos=Math.max(0,j-1);
 if(act==='next'){p.pos=p.redo?p.a.length:j+1;if(p.pos===p.a.length&&p.a.includes(null))p.pos=p.a.indexOf(null)}
 move(act==='back'||act==='read'?-1:1);
 };
 draw();
}
document.addEventListener('click',event=>{
 if(event.target.closest('[data-cm]'))glide(root.querySelector('.cm-panels'));
 
});


function route(scroll=true){
 const [page,param]=location.hash.slice(1).split("/");
 current="";
 let title="Ôn tập giải phẫu chi dưới";
 if(noi2&&(page==="home"||page===""||page==="cung-duong")){
  root.innerHTML=shrineHome();title="Nội 2";
 }else if(noi2&&page==="khoa"&&Object.hasOwn(departments,param)){
  const [,,slug,part]=location.hash.split("/");
  const row=lectureList[param].find(x=>x[0]===slug);
  if(param==='tim'&&slug==='ca'&&window.timCases){
   window.timCases.open(root,part,state.timCases,(progress,right)=>{
    state.timCases=progress;
    if(typeof right==='boolean')scoreAnswer(right);
    save();
   },toast);
   title='Thực hành lâm sàng · Tim mạch';
  }else{
   root.innerHTML=row?lecturePage(param,row,part):departmentPage(param);
   title=row?row[1]+" · "+departments[param]:departments[param];
   if(param==='tim'&&!row&&window.timCases)root.querySelector('.lx-list').insertAdjacentHTML('beforebegin',window.timCases.entry(state.timCases));
  }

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
 if(noi2){startECG();navMotion(scroll)}
 document.title=title+" | Cầu qua môn";
 if(noi2){
  for(const link of document.querySelectorAll("[data-nav]")){
   const selected=link.dataset.nav===(page==="khoa"?param:page||"home");
   link.classList.toggle("active",selected);
   if(selected)link.setAttribute("aria-current","page");
   else link.removeAttribute("aria-current");
  }
 }
const grid=root.querySelector?.(".qgrid");if(grid){const item=grid.querySelector(".current");if(item)grid.scrollTop=item.getBoundingClientRect().top-grid.getBoundingClientRect().top-grid.clientHeight/2}if(scroll)window.scrollTo({top:0,behavior:"instant"})}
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
 const action=step?(step===1?"next":"back"):"pick"+(+e.key-1);
 const eb=root.querySelector('.learn-body:not([hidden]) [data-act="'+action+'"]');
 if(eb&&!eb.disabled){e.preventDefault();eb.click();return}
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
 return {version:1,study:{bankVersion,timCases:window.timCases?.clean(s.timCases)??s.timCases,ecgStudy:ecgClean(s.ecgStudy),previousPass:marked(s.previousPass),gifts:cleanGifts(s.gifts),training:lab.clean(s.training,{quizProgress}),rewards,merit:count(s.merit),today:count(s.today),date:dates(s.date),prayerCredits:count(s.prayerCredits),earnedTotal:count(s.earnedTotal),earnedDay,done:picks(s.done),saved:picks(s.saved),oral,quizProgress,last:ids.has(s.last)?s.last:""},path:{read:marked(r.read),solved:marked(r.solved),last:ids.has(r.last)?r.last:""}};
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


