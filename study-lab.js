// Study tools use the original credit IDs. No PIN, notes or feedback in progress.
window.createNhiLab=({bank,pools,cat,esc,fmt,today,save,route,toast,grantAnswerCredit,get,quizSet,totalMerit,scoreAnswer,streakInfo,rewardToast})=>{
 const $=id=>document.getElementById(id),dayMs=86400000,wards=[...pools.keys()];
 const validDay=d=>typeof d==="string"&&/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d));
 const lab=()=>get().training;
 const unique=xs=>[...new Set(xs)];
 const codeOK=c=>typeof c==="string"&&/^[A-Z0-9]{6}$/.test(c);
 const counts=a=>Object.keys(a.ans).length;
 const correct=(q,v)=>q.answer===v;
 const answers=(obj,n)=>Object.fromEntries(Object.entries(obj||{}).filter(([i,v])=>String(+i)===i&&Number.isInteger(+i)&&+i>=0&&+i<n&&Number.isInteger(v)&&v>=0&&v<4));
 // Stable draw for a code/day across devices, without sharing the learner's identity.
 function draw(seed,n){
  let x=2166136261;
  for(const c of seed)x=Math.imul(x^c.charCodeAt(0),16777619);
  function mix(items){
   const a=items.slice();
   for(let i=a.length-1;i>0;i--){
    x^=x<<13;x^=x>>>17;x^=x<<5;
    const j=(x>>>0)%(i+1);
    [a[i],a[j]]=[a[j],a[i]];
   }
   return a;
  }
  const ids=[];
  for(const pool of pools.values()){
   const seen=new Set();
   for(const q of mix(pool)){
    const id=q.family||q.credit;
    if(seen.has(id))continue;
    seen.add(id);ids.push(q.credit);
    if(seen.size===n)break;
   }
  }
  return mix(ids);
 }
 function validateAttempt(a,mode){
  const mock=mode==="mock",n=mock?120:60;
  if(!a||!Array.isArray(a.ids)||a.ids.length!==n||unique(a.ids).length!==n||a.ids.some(id=>!bank.has(id)))return null;
  if(wards.some(w=>a.ids.filter(id=>bank.get(id).cat===w).length!==n/6))return null;
  if(mock?(!codeOK(a.code)||![30,60,90,120].includes(a.minutes)||!Number.isSafeInteger(a.end)||a.end<1||a.end>9e15):!validDay(a.code))return null;
  return {ids:a.ids.slice(),code:a.code,ix:Number.isInteger(a.ix)&&a.ix>=0&&a.ix<n?a.ix:0,ans:answers(a.ans,n),done:a.done===true,...(mock?{end:a.end,minutes:a.minutes,...(a.done===true&&Number.isInteger(a.giftPoints)&&a.giftPoints>=0&&a.giftPoints<=40?{giftPoints:a.giftPoints}:{})}:{})};
 }
 function clean(data,study){
  const last={};
  if(!data?.last){
   // Import saved attempts once; old records have no timestamps.
   for(const [scope,q] of Object.entries(study.quizProgress||{})){
    if(!q?.answers)continue;
    const ids=scope==="mix120"?q.draw:quizSet(scope).items.map(x=>x.credit);
    if(!Array.isArray(ids))continue;
    for(const [i,v] of Object.entries(answers(q.answers,ids.length)))if(bank.has(ids[i]))last[ids[i]]=v;
   }
  }else for(const [id,v] of Object.entries(data.last))if(bank.has(id)&&Number.isInteger(v)&&v>=0&&v<4)last[id]=v;
  const examDate=typeof data?.date==="string"&&/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(data.date)&&Number.isFinite(Date.parse(data.date+"+07:00"))?data.date:"";
  return {last,stars:unique((Array.isArray(data?.stars)?data.stars:[]).filter(id=>bank.has(id))),
   days:unique((Array.isArray(data?.days)?data.days:[]).filter(validDay)).sort().slice(-366),date:examDate,
   daily:validateAttempt(data?.daily,"daily"),mock:validateAttempt(data?.mock,"mock")};
 }
 let review=null;
 function init(){get().training=clean(get().training,get());review=null}
 function touch(){
  const t=lab(),d=today();
  if(!t.days.includes(d))t.days=[...t.days,d].sort().slice(-366);
 }
 function record(id,v){if(bank.has(id)){lab().last[id]=v;touch();return scoreAnswer(correct(bank.get(id),v))}}
 function streak(){
  const days=new Set(lab().days);
  let stamp=Date.parse(today()),n=0;
  const iso=()=>new Date(stamp).toISOString().slice(0,10);
  if(!days.has(iso()))stamp-=dayMs;
  while(days.has(iso())){n++;stamp-=dayMs}
  return n;
 }
 function title(){
  const m=totalMerit();
  return m>=1000?"Phật tổ":m>=500?"Cao tăng":m>=250?"Đại đức":m>=100?"Sa di":"Phật tử";
 }
 function countdown(){
  if(!lab().date)return "";
  const ms=Date.parse(lab().date+"+07:00")-Date.now();
  if(ms<=0)return "Đã đến giờ thi";
  const mins=Math.ceil(ms/60000);
  return "Còn "+(mins>=1440?Math.floor(mins/1440)+" ngày ":"")+Math.floor(mins%1440/60)+" giờ "+mins%60+" phút";
 }
 function wrong(){return Object.keys(lab().last).filter(id=>!correct(bank.get(id),lab().last[id]))}
 function grade(a){return a.ids.reduce((s,id,i)=>s+Number(correct(bank.get(id),a.ans[i])),0)}
 function tools(q,report=true){
  const star=lab().stars.includes(q.credit);
  return `${report?streakInfo():""}<div class="lab-actions"><button type="button" data-lab="star" data-id="${q.credit}" aria-pressed="${star}">${star?"★ Đã đánh dấu":"☆ Đánh dấu câu"}</button>${report?`<button type="button" data-lab="report" data-id="${q.credit}">Báo lỗi câu hỏi</button>`:""}<span class="quiz-keys"><kbd>1–4</kbd> Chọn A–D · <kbd>←</kbd> <kbd>→</kbd> Chuyển câu</span></div>`;
 }
 function stats(a){
  const t=lab();
  const rows=wards.map(w=>{
   const ids=(a?a.ids:pools.get(w).map(q=>q.credit)).filter(id=>bank.get(id).cat===w);
   const pick=id=>a?a.ans[a.ids.indexOf(id)]:t.last[id];
   const done=ids.filter(id=>pick(id)!==undefined),right=done.filter(id=>correct(bank.get(id),pick(id))).length;
   const total=a?ids.length:done.length,pct=total?Math.round(100*right/total):0;
   return `<div class="lab-row"><span>${cat(w).title}</span><div class="lab-meter"><i style="width:${pct}%"></i></div><small>${total?right+"/"+total:"Chưa làm"}</small><b>${total?pct+"%":"—"}</b></div>`;
  });
  return `<section class="lab-stats"><h2>${a?"Kết quả từng khoa":"Tỷ lệ đúng theo khoa"}</h2>${a?"":'<p class="muted">Tính lần trả lời gần nhất của từng câu, không tính trùng.</p>'}${rows.join("")}</section>`;
 }
 function dashboard(){
  const t=lab(),m=t.mock,d=t.daily?.code===today()?t.daily:null,miss=wrong().length;
  return `<div class="lab-head"><h1>Luyện thi</h1><span>${title()} · ${fmt(totalMerit())} công đức · Chuỗi ${streak()} ngày</span></div>
  <div class="lab-layout"><section class="lab-primary"><div class="lab-box">
  <div class="kicker">Thi thử · 6 khoa</div><h2>120 câu trắc nghiệm</h2>
  <p>20 câu mỗi khoa. Có thể đổi đáp án trước khi nộp. Hết giờ, bài tự chấm. Khi nộp: +1 lượt lạy mỗi câu đúng, kể cả câu đã làm, +1 điểm mỗi 3 câu đúng liên tiếp theo thứ tự đề. Câu sai hoặc bỏ trống ngắt chuỗi.</p>
  ${m?`<a class="lab-resume" href="#practice/mock">${m.done?"Xem kết quả · "+grade(m)+"/120":"Thi tiếp · "+counts(m)+"/120 · "+"<b id=lab-resume>"+timeText(m)+"</b>"} <span>${m.code} ›</span></a>`:""}
  ${!m||m.done?`<div class="lab-config"><label>Thời gian<select id="lab-minutes">${[30,60,90,120].map(v=>`<option value="${v}" ${v===90?"selected":""}>${v} phút</option>`).join("")}</select></label>
  <label>Nhập mã đề thi cùng bạn<input id="lab-code" maxlength="6" placeholder="Để trống để bốc đề" autocomplete="off"></label></div>
  <button class="btn" data-lab="start">${m?"Bắt đầu đề mới":"Bắt đầu thi"} ›</button>`:'<p class="small">Đồng hồ vẫn chạy khi rời trang.</p>'}
  </div>
  <div class="lab-tiles">
  <a href="#practice/wrong"><b>Sổ câu sai</b><strong>${miss}</strong><small>Ôn lại câu sai ›</small></a>
  <a href="#practice/stars"><b>Câu đã đánh dấu</b><strong>${t.stars.length}</strong><small>Xem câu khó ›</small></a>
  <a href="#practice/daily"><b>Thử thách hôm nay</b><strong>${d?counts(d):0}/60</strong><small>10 câu mỗi khoa ›</small></a></div>
  <a class="lab-free" href="#quiz/all">Luyện 120 câu, xem giải thích ngay ›</a>
  </section>
  <aside>${stats()}<details class="lab-date" ${t.date?"":"open"}><summary>${t.date?`<span id="lab-until">${countdown()}</span>`:"Đặt ngày thi"}</summary>
  <label for="lab-date">Giờ thi tại Việt Nam</label><input type="datetime-local" id="lab-date" value="${esc(t.date)}"><div class="btns"><button class="secondary" data-lab="date">Lưu ngày thi</button>${t.date?'<button class="lab-link" data-lab="clear">Xóa mốc</button>':""}</div></details>
  <details class="lab-date"><summary>Danh hiệu công đức</summary><p>Phật tử từ 0 · Sa di từ 100 · Đại đức từ 250 · Cao tăng từ 500 · Phật tổ từ 1.000 công đức.</p><p>Trả lời câu hỏi hoặc hoàn thành bài học để duy trì chuỗi ngày học.</p></details></aside></div>`;
 }
 function back(){return '<a class="crumb" href="#practice">‹ Luyện thi</a>'}
 function timeText(a){
  const n=Math.max(0,Math.ceil((a.end-Date.now())/1000));
  return Math.floor(n/60)+":"+String(n%60).padStart(2,"0");
 }
 function reviewPage(mode){
  const missed=mode==="wrong",ids=missed?wrong():lab().stars;
  const heading=missed?"Sổ câu sai":"Câu đã đánh dấu";
  return `${back()}<div class="page-head"><h1>${heading}</h1><p class="muted">${missed?"Trả lời đúng khi ôn lại để đưa câu ra khỏi sổ.":"Bỏ dấu sao nếu không muốn giữ câu trong danh sách."}</p></div>
  ${!ids.length?`<div class="empty">${missed?"Không còn câu nào cần sửa.":"Em chưa đánh dấu câu hỏi nào."} <a href="#study">Vào ôn tập ›</a></div>`:
  `<button class="btn" data-lab="review" data-id="all">Ôn tất cả · ${ids.length} câu ›</button><div class="lab-list">${wards.map(w=>{
   const n=ids.filter(id=>bank.get(id).cat===w).length;
   return n?`<button class="secondary" data-lab="review" data-id="${w}">${cat(w).title}<span>${n} câu ›</span></button>`:"";
  }).join("")}</div>`}`;
 }
 function finish(a){
  if(!a||a.done)return;
  a.done=true;
  let earned=0,bows=0;
  a.ids.forEach((id,i)=>{
   const v=a.ans[i];
   if(v===undefined){scoreAnswer(false);return}
   if(record(id,v))earned++;
   if(grantAnswerCredit(id,v))bows++;
  });
  a.giftPoints=earned;save();
  if(bows||earned)toast("Thi thử · +"+bows+" lượt lạy · +"+earned+" điểm đổi lễ");
 }
 function expire(){
  const a=lab().mock;
  if(a&&!a.done&&Date.now()>=a.end){finish(a);return true}
  return false;
 }
 function scoreCode(a){
  return a.code+"-"+a.minutes+"-"+grade(a);
 }
 function summary(a){
  return `<div class="lab-results"><div class="lab-box"><div class="kicker">Đã nộp · Mã ${a.code}</div>
  <h2>${grade(a)}/120 câu đúng</h2><p>${counts(a)-grade(a)} câu sai · ${120-counts(a)} câu bỏ trống · ${a.minutes} phút</p>
  ${Number.isInteger(a.giftPoints)?`<p>+${a.giftPoints} điểm đổi lễ từ đề này</p>`:""}<button class="btn" data-lab="inspect">Xem lại từng câu ›</button></div>
  <div class="lab-stats"><h2>So điểm cùng bạn</h2><p>Gửi cho bạn mã kết quả của em: <b>${scoreCode(a)}</b></p><div class="btns"><button class="secondary" data-lab="copy-result">Sao chép mã</button></div>
  <label>Mã kết quả của bạn<input id="lab-other" placeholder="Ví dụ: ABC123-90-87" maxlength="16"></label><button class="secondary" data-lab="compare">So điểm</button><p id="lab-diff" role="status"></p></div></div>${stats(a)}`;
 }
 function show(mode){
  expire();
  const t=lab();
  if(mode==="wrong"||mode==="stars")return reviewPage(mode);
  if(mode==="daily"&&t.daily?.code!==today()){
   t.daily={ids:draw("day:"+today(),10),code:today(),ix:0,ans:{},done:false};save();
  }
  if(mode!=="retry")review=null;
  const a=mode==="retry"?review:mode==="mock"?t.mock:mode==="daily"?t.daily:null;
  if(!a)return dashboard();
  const mock=mode==="mock",blind=mock&&!a.done;
  if(mock&&a.done&&location.hash.split("/")[2]!=="review")return back()+summary(a);
  const ix=a.ix,id=a.ids[ix],q=bank.get(id),sel=a.ans[ix],answered=sel!==undefined,n=a.ids.length;
  const name=mock?"Thi thử":mode==="daily"?"Thử thách hôm nay":"Ôn lại";
  const showAnswer=!blind&&(answered||a.done),complete=counts(a)===n;
  const grid=a.ids.map((k,i)=>{
   const v=a.ans[i];
   const style=v===undefined?"":blind?"lab-filled":correct(bank.get(k),v)?"ok":"bad";
   return `<button data-lab="jump" data-id="${i}" class="qnum ${style} ${i===ix?"current":""}" aria-label="Câu ${i+1}">${i+1}</button>`;
  }).join("");
  return `<div class="topline">${back()}${mock?`<button class="lab-link" data-lab="copy-code">Mã ${a.code} · Sao chép</button>`:""}</div>
  <div class="lab-bar"><b>${name} · ${counts(a)}/${n}</b>
   ${blind?`<strong id="lab-clock" role="timer">${timeText(a)}</strong><button class="btn" data-lab="submit">Nộp bài</button>`:mock?'<a class="secondary" href="#practice/mock">Kết quả ›</a>':`<span>${grade(a)} đúng</span>`}</div>
  ${blind?`<p class="muted small">Gửi mã ${a.code} và chọn cùng thời lượng ${a.minutes} phút để thi cùng bạn. Đồng hồ vẫn chạy khi rời trang.</p>`:""}
  <div class="reader"><article class="article"><div class="quiz-top"><span>Câu ${ix+1}/${n}</span><span class="status">${esc(cat(q.cat).title)} · ${esc(q.lesson)}</span></div>
  ${tools(q,!blind)}<h2 class="quiz-question">${esc(q.question)}</h2>
  <div class="quiz-options">${q.options.map((v,i)=>`<button class="quiz-option ${blind&&sel===i?"lab-selected":""} ${showAnswer&&i===q.answer?"correct":showAnswer&&i===sel?"wrong":""}" data-lab="choose" data-id="${i}" aria-keyshortcuts="${i+1}" aria-pressed="${i===sel}" ${showAnswer?"disabled":""}><span class="choice-letter">${"ABCD"[i]}</span><span>${esc(v)}</span><b>${blind&&sel===i?"●":showAnswer&&i===q.answer?"✓":showAnswer&&sel===i?"✕":""}</b></button>`).join("")}</div>
  ${showAnswer?`<div class="model-answer ${sel===q.answer?"pass":"fail"}"><b>${!answered?"Bỏ trống · ":""}Đáp án ${"ABCD"[q.answer]}</b>${window.explainY6(q,sel,esc)}</div>`:""}
  <div class="btns quiz-nav"><button class="secondary" data-lab="jump" data-id="${ix-1}" data-lab-step="-1" aria-keyshortcuts="ArrowLeft" ${ix?"":"disabled"}>‹ Câu trước</button>
  ${ix<n-1?`<button class="btn" data-lab="jump" data-id="${ix+1}" data-lab-step="1" aria-keyshortcuts="ArrowRight">Câu sau ›</button>`:!complete?'<button class="btn" data-lab="gap">Câu bỏ trống ›</button>':""}</div>
  ${complete&&!mock?`<div class="review-box"><b>Hoàn thành · ${grade(a)}/${n} câu đúng</b><p><a href="#practice">Về luyện thi ›</a></p></div>`:""}
  </article><aside class="side"><h3>Bảng câu hỏi</h3><div class="qgrid">${grid}</div></aside></div>`;
 }


 async function copy(s){
  try{await navigator.clipboard.writeText(s);toast("Đã sao chép.")}
  catch{prompt("Sao chép nội dung này:",s)}
 }
 function report(id){
  const q=bank.get(id);if(!q)return;
  const body=cat(q.cat).title+" · "+q.lesson+" ["+id+"]\n"+q.question+"\n\nĐiểm cần kiểm tra: ";
  const url="https://github.com/nhincoincatgi-wq/tui-lam-linh-tinh/issues/new?title="+encodeURIComponent("Kiểm tra câu "+id)+"&body="+encodeURIComponent(body);
  const dlg=$("lab-report");
  dlg.innerHTML=`<h2>Báo lỗi câu hỏi</h2><p>${esc(q.question)}</p><p>Sao chép câu hỏi để gửi nhóm kèm chỗ cần sửa. Hoặc mở GitHub, đăng nhập và gửi báo cáo công khai. Không ghi thông tin cá nhân.</p>
   <div class="btns"><button class="btn" data-lab="copy-report">Sao chép câu hỏi</button><a class="secondary" href="${esc(url)}" target="_blank" rel="noopener noreferrer">Mở GitHub ↗</a><button class="lab-link" data-lab="close">Đóng</button></div>`;
  dlg.querySelector("button").onclick=()=>copy(body);dlg.showModal();
 }
 function click(b){
  const {lab:op,id}=b.dataset,t=lab(),mode=location.hash.split("/")[1];
  if(op==="close"){$("lab-report").close();return}
  if(op==="copy-report")return;
  if(expire()&&mode==="mock"){route();return}
  if(op==="star"&&bank.has(id)){
   const on=!t.stars.includes(id);
   if(on)t.stars.push(id);else t.stars=t.stars.filter(k=>k!==id);
   b.setAttribute("aria-pressed",String(on));b.textContent=on?"★ Đã đánh dấu":"☆ Đánh dấu câu";save();return;
  }
  if(op==="report"){report(id);return}
  if(op==="date"||op==="clear"){
   const v=$("lab-date").value;
   if(op==="date"&&!(/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(v)&&Date.parse(v+"+07:00")>Date.now()))return toast("Chọn ngày và giờ thi trong tương lai.");
   t.date=op==="date"?v:"";save();route(false);return;
  }
  if(op==="start"){
   if(t.mock&&!t.mock.done)return;
   const code=$("lab-code").value.trim().toUpperCase()||Math.random().toString(36).slice(2,8).padEnd(6,"0").toUpperCase();
   if(!codeOK(code))return toast("Mã đề gồm 6 chữ cái không dấu hoặc số.");
   if(t.mock&&!confirm("Thay kết quả đề vừa thi bằng đề mới? Sổ câu sai và lượt lạy vẫn được giữ."))return;
   const mins=Number($("lab-minutes").value),minutes=[30,60,90,120].includes(mins)?mins:90;
   t.mock={code,minutes,end:Date.now()+minutes*60000,ids:draw("mock:"+code,20),ix:0,ans:{},done:false};
   save();location.hash="#practice/mock";return;
  }
  if(op==="review"){
   const ids=(mode==="wrong"?wrong():t.stars).filter(k=>id==="all"||bank.get(k).cat===id);
   if(!ids.length)return;
   review={ids,ix:0,ans:{},done:false};location.hash="#practice/retry";return;
  }
  const mock=mode==="mock",a=mock?t.mock:mode==="daily"?t.daily:mode==="retry"?review:null;
  if(!a)return;
  if(mode==="daily"&&a.code!==today()){route();toast("Đã sang thử thách ngày mới.");return}
  if(mock){
   if(op==="copy-code")return copy(a.code);
   if(op==="submit"&&!a.done){
    const left=a.ids.length-counts(a);
    if(confirm((left?"Còn "+left+" câu bỏ trống. ":"")+"Nộp bài và xem kết quả?")){finish(a);route()}
    return;
   }
   if(a.done){
    if(op==="inspect"){location.hash="#practice/mock/review";return}
    if(op==="copy-result")return copy(scoreCode(a));
    if(op==="compare"){
     const parts=$("lab-other").value.trim().toUpperCase().match(/^([A-Z0-9]{6})-(\d+)-(\d{1,3})$/);
     const delta=parts?grade(a)-Number(parts[3]):0;
     $("lab-diff").textContent=!parts||Number(parts[3])>120?"Mã kết quả chưa đúng.":parts[1]!==a.code||Number(parts[2])!==a.minutes?"Hãy dùng cùng mã đề và thời lượng.":delta===0?"Hai bạn bằng điểm!":"Em "+(delta>0?"hơn":"kém")+" bạn "+Math.abs(delta)+" câu đúng.";return;
    }
   }
  }
  if(op==="choose"){
   const i=a.ix,k=a.ids[i],v=Number(id);
   if(a.done||(!mock&&a.ans[i]!==undefined)||![0,1,2,3].includes(v))return;
   a.ans[i]=v;
   let gain=false,point=false;
   if(!mock){window.quizFeedback?.(correct(bank.get(k),v));point=record(k,v);gain=grantAnswerCredit(k,v)}
   save();route(false);rewardToast(gain,point);return;
  }
  if(op==="jump"||op==="gap"){
   const i=op==="gap"?a.ids.findIndex((_,j)=>a.ans[j]===undefined):Number(id);
   if(!Number.isInteger(i)||i<0||i>=a.ids.length)return;
   a.ix=i;if(a!==review)save();route(false);
   document.querySelector(".lab-bar")?.scrollIntoView({block:"start"});
  }
 }
 if(typeof setInterval==="function")setInterval(()=>{
  if(!lab()||document.hidden)return;
  const ended=expire();
  if(!location.hash.startsWith("#practice"))return;
  if(ended){route(false);return}
  for(const id of ["lab-clock","lab-resume"]){
   const el=$(id);if(el&&lab().mock)el.textContent=timeText(lab().mock);
  }
  const el=$("lab-until");if(el)el.textContent=countdown();
 },1000);
 return {init,clean,show,record,touch,tools,click};
};

