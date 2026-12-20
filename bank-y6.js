(() => {
 "use strict";
 const course=window.STUDY_DATA;
 window.NHI_ACTIVE=course.version;
 window.NHI_AXES=course.axes;
 window.CQM_CASE_PRACTICE=course.practice;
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
