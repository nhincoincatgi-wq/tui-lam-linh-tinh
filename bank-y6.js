(() => {
 "use strict";
 const lessons=window.STUDY_DATA?.lessons?.filter(l=>l.source==="course")||[];
 const data=window.NHI_BANK||[];
 const expected={"tieu-chay":[13,24,15,34,22,10],"viem-phoi":[8,16,11,19,9,10],"hen":[5,23,9,21,9,10],"vtpq":[5,21,10,16,9,10],"kawasaki":[5,19,12,17,14,10],"suy-tim":[5,21,12,24,13,10],"tim-bam-sinh":[7,17,12,14,12,10],"fallot":[7,15,10,15,10,10],"vang-da":[8,18,12,18,24,10],"nks":[7,15,14,16,25,10],"hcth":[4,26,13,18,16,10],"vctc":[6,18,14,17,14,10],"ntt":[7,18,14,19,16,10],"tttc":[4,20,12,16,13,10],"tcm":[4,27,8,19,21,10],"dengue":[5,22,13,21,17,10],"vmn":[8,17,16,17,18,10]};
 const axes=["Lâm sàng","Chẩn đoán","Cận lâm sàng","Điều trị","Ca trắc nghiệm","Ca tự luận"];
 const seen=new Set(),practice=[];
 window.CQM_CASE_PRACTICE=[];
 window.NHI_ACTIVE=false;
 // Retire old question arrays before any other feature can read a partial bank.
 for(const l of lessons){
  l.previousKey=l.qs.slice(0,5).map(q=>q.answer);
  l.qs=[];l.cases=[];l.quiz=null;
 }
 try{
  if(data.length!==17||lessons.length!==17)throw Error("Thiếu bài học");
  const ready=lessons.map(l=>{
   const d=data.find(row=>row.k===l.id);
   if(!d||!expected[l.id]||d.items.length!==expected[l.id].reduce((n,x)=>n+x,0))throw Error(l.id);
   const groups=axes.map((_,a)=>d.items.filter(q=>q.a===a));
   if(groups.some((g,i)=>g.length!==expected[l.id][i])||d.items.filter(q=>q.fast).length!==24)throw Error(l.id);
   for(const q of d.items){
    if(!q.q||!q.id.startsWith(l.id+"-")||seen.has(q.id))throw Error(q.id);
    seen.add(q.id);
    if(q.a===5){
     if(!q.m?.length||q.m.some(([k,v])=>!k||!v))throw Error(q.id);
    }else if(!q.w||q.o?.length!==4||new Set(q.o.map(v=>v.trim().toLowerCase())).size!==4||!Number.isInteger(q.c)||!q.o[q.c])throw Error(q.id);
   }
   const convert=q=>({
    credit:q.id,question:q.q,options:q.o,answer:q.c,axis:q.a,group:axes[q.a],kind:q.t,
    theory:q.w,apply:q.r,reasons:q.x,explanation:[q.w,q.r].filter(Boolean).join("\n"),
    fast:!!q.fast,family:q.g.length?l.id+"#"+q.g.slice().sort().join(","):q.id
   });
   const qs=d.items.filter(q=>q.a<4).map(convert);
   const cases=groups[5].map(q=>({stem:q.q,kind:q.t,parts:q.m,draftKey:q.id}));
   practice.push(...groups[4].map(q=>({...convert(q),lesson:l.id})));
   const refs=[...new Map([...d.refs,...(l.refs||[])].map(x=>[x.url,x])).values()];
   return {l,qs,cases,refs,focus:d.focus};
  });
  for(const {l,...content} of ready)Object.assign(l,content);
  window.CQM_CASE_PRACTICE=practice;
  window.NHI_ACTIVE="y6-core-20261215";
  window.NHI_COUNTS=expected;
  window.NHI_AXES=axes;
 }catch(e){
  console.error("Kho ôn tập Y6 chưa đầy đủ",e);
 }finally{
  delete window.NHI_BANK;
 }
 // Shared by free study, the daily challenge, mock review and study breaks.
 window.explainY6=(q,selected,esc)=>{
  const reasons=q.reasons||[];
  const misses=reasons.map((detail,i)=>detail&&i!==q.answer&&i!==selected?
   `<p><b>${"ABCD"[i]}.</b> ${esc(detail)}</p>`:"").join("");
  const wrong=selected!==q.answer&&reasons[selected];
  return `<div class="y6-explain">
   <p><b>${q.apply?"Lý thuyết cần nhớ":"Giải thích"}</b> · ${esc(q.theory||q.explanation)}</p>
   ${q.apply?`<p><b>Áp dụng vào câu hỏi</b> · ${esc(q.apply)}</p>`:""}
   ${wrong?`<p><b>Vì sao ${"ABCD"[selected]} chưa đúng?</b> ${esc(wrong)}</p>`:""}
   ${misses?`<details><summary>Phân tích các phương án khác</summary>${misses}</details>`:""}
  </div>`;
 };
})();
