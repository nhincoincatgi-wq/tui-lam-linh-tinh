window.orderLessons=window.STUDY_DATA.orders;
function orderPage(l){
 const cases=window.orderLessons[l.id];
 const reveal=(label,body,primary=false)=>`<details style="margin:12px 0"><summary class="${primary?'btn':'secondary'}" style="cursor:pointer;display:list-item;list-style-position:inside">${label}</summary><div style="padding:8px 0;white-space:pre-line">${body}</div></details>`;
 const draft=(id,rows)=>`<textarea aria-label="${id}" rows="${rows}" style="width:100%;padding:12px;border:1px solid currentColor;border-radius:10px;font:inherit;color:inherit;background:transparent" placeholder="Viết thử tại đây (nháp tạm)…"></textarea>`;
 return `<h2>Viết y lệnh</h2><p>Chọn tiêu đề để mở hoặc thu gọn ca. Ca mô phỏng theo tài liệu từng khoa. Chỉ dùng để ôn thi, không dùng làm đơn điều trị.</p>`+
 cases.map(([title,stem,exam,dx,parts,calc,note,...links],i)=>`
 <details name="order-case" class="order-case" style="margin:10px 0;border:1px solid color-mix(in srgb,currentColor 22%,transparent);border-radius:14px;scroll-margin-top:100px">
 <summary style="cursor:pointer;display:list-item;list-style-position:inside;padding:14px;font-weight:700;line-height:1.5">Ca ${String(i+1).padStart(2,"0")} · ${title}</summary><section style="padding:0 14px 10px"><p>${stem}</p><strong>Khám ghi nhận</strong>
 <ul>${exam.map(v=>'<li>'+v+'</li>').join('')}</ul>
 <h4>Câu 1. Chẩn đoán của em là gì?</h4>
 ${draft('Chẩn đoán ca '+(i+1),2)}
 ${reveal("Xem đáp án chẩn đoán",dx,true)}
 <h4>Câu 2. Hãy viết y lệnh xử trí cho người bệnh này.</h4>
 ${draft('Y lệnh ca '+(i+1),6)}
 ${reveal("Xem đáp án y lệnh",parts.map((v,j)=>j===1?'<p><strong>2. '+v+'</strong></p>':'<p><strong>'+(j+1)+'. '+['Nơi điều trị','Bù dịch','Y lệnh thuốc','Chăm sóc và dinh dưỡng','Theo dõi và đánh giá lại'][j]+'</strong><br>'+v.split('\n').join('<br>')+'</p>').join(''),true)}
 ${reveal("Xem cách tính liều",calc)}
 ${reveal("Lưu ý khi thi",note+'<p>'+links.map(([label,url])=>`<a target="_blank" rel="noopener" href="${url}">${label}</a>`).join(" · ")+'</p>')}
 </section></details>`).join("");
}
document.addEventListener("toggle",event=>{
 const el=event.target;
 if(!el.matches?.("details.order-case")||!el.open)return;
 for(const other of el.parentElement.querySelectorAll("details.order-case[open]")){
  if(other!==el)other.open=false;
 }
 requestAnimationFrame(()=>{
  if(el.open&&el.isConnected)el.scrollIntoView({block:"start"});
 });
},true);
