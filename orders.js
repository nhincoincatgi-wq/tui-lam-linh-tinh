(()=>{
const zinc="Zin C 10 mg 1 viên × 2 uống";
const zcalc="Trẻ từ 6 tháng dùng kẽm 20 mg/ngày. Chia 2 lần, mỗi lần 10 mg = 1 viên. Uống lúc đói trong 14 ngày.";
const ors="ORS loại pha 200 ml × 5 gói\n1 gói pha với 200 ml nước chín, uống dần.";
const home="Tiếp tục bú, ăn theo tuổi, chia nhỏ bữa. Khám lại ngay nếu trẻ uống kém, nôn nhiều, tiêu nhiều hơn, sốt cao, lừ đừ hoặc xuất hiện máu trong phân.";
const normal="Mắt không trũng, uống bình thường, véo da mất nhanh. Bụng mềm.";
const cases=[
["Tiêu lỏng sau bú","Bé gái 5 tháng, 6 kg, bệnh 2 ngày, tiêu phân lỏng nước 4 lần/ngày, nhiều hơn thường ngày, không nhầy máu, không sốt, không nôn. Bé bú tốt, tiểu như thường. Mẹ có thể theo dõi tại nhà.",
["Tỉnh, môi hồng, tay chân ấm.","Mạch 126 lần/phút, nhiệt độ 37°C, nhịp thở 36 lần/phút.",normal],
"Tiêu chảy cấp ngày 2, nghĩ do siêu vi, không mất nước, chưa ghi nhận biến chứng.",
["Ngoại trú vì bé bú tốt, không mất nước, gia đình theo dõi được.","Bù dịch theo phác đồ A",ors+"\n\n"+"Zin C 10 mg 1 viên × 1 uống\nKhông dùng kháng sinh.","Cho uống ORS từng thìa, 50–100 ml sau mỗi lần tiêu lỏng. Tiếp tục cho bú mẹ thường xuyên, không ngưng bú.",home.slice(home.indexOf("Khám"))],
"Trẻ dưới 6 tháng dùng kẽm 10 mg/ngày = 1 viên 10 mg mỗi ngày. Uống lúc đói trong 14 ngày.","Phân biệt lượng nước pha cả gói với lượng cho uống sau mỗi lần đi tiêu.",391],
["Tiêu nước lượng nhiều","Bé trai 9 tháng, 12 kg, bệnh 3 ngày, tiêu phân nước không máu liên tục, lượng phân thải nhiều dù đã được bù uống. Bé vẫn uống được, nôn 1 lần.",
["Kích thích, khát, uống háo hức.","Mạch 132 lần/phút, nhiệt độ 37,6°C, nhịp thở 34 lần/phút.","Mắt trũng, véo da mất chậm. Chi ấm, mạch rõ, CRT dưới 2 giây."],
"Tiêu chảy cấp ngày 3, nghĩ do siêu vi, có mất nước, nguy cơ thất bại bù đường uống do tốc độ thải phân cao, chưa sốc.",
["Nhập viện vì có mất nước và nguy cơ thất bại bù uống. Nằm phòng cấp cứu để truyền dịch và theo dõi sát.","Bù dịch theo phác đồ B","Lactate Ringer 500 ml/chai × 2 chai\nLấy 900 ml TTM 225 ml/giờ × 4 giờ.\n\nKhi trẻ uống được\n"+ors+"\n\n"+zinc+"\nKhông dùng kháng sinh.\nGiảm tiêu lỏng (nếu cần) · Racecadotril.","Tiếp tục bú, cho uống ORS từng thìa khi dung nạp. Theo dõi lượng phân và lượng uống để điều chỉnh bù mất tiếp tục.","Khám lại sau 30–60 phút đầu, theo dõi tri giác, mạch, tưới máu, nước tiểu. Đánh giá lại mức mất nước sau 4 giờ."],
"12 × 75 = 900 ml trong 4 giờ. Tốc độ 900 ÷ 4 = 225 ml/giờ. "+zcalc,"Nêu lý do chọn đường truyền ở ca này. Không mặc định truyền dịch cho mọi trẻ có mất nước.",223],
["Tiêu lỏng, nôn và bú kém","Bé gái 10 tháng, 10 kg, bệnh 2 ngày, tiêu phân nước nhiều lần, không nhầy máu, nôn liên tục, bú rất kém, tiểu ít.",
["Trẻ lừ đừ, uống rất kém.","Mạch 142 lần/phút, nhiệt độ 37,4°C, nhịp thở 38 lần/phút.","Mắt trũng, véo da mất rất chậm. Mạch ngoại biên rõ, chi ấm, CRT dưới 2 giây."],
"Tiêu chảy cấp ngày 2, nghĩ do siêu vi, mất nước nặng, nguy cơ thất bại đường uống do nôn nhiều, chưa ghi nhận sốc.",
["Nhập viện vì mất nước nặng, nôn nhiều, uống rất kém.\nNằm phòng cấp cứu vì mất nước nặng, cần truyền dịch ngay.","Bù dịch theo phác đồ C","Lactate Ringer 500 ml/chai × 2 chai\nLấy 300 ml TTM 300 ml/giờ × 1 giờ đầu.\nSau khám lại, nếu đáp ứng phù hợp\nLấy 700 ml TTM 140 ml/giờ × 5 giờ tiếp theo.\n\nKhi trẻ tỉnh, uống được\nZin C 10 mg 1 viên × 2 uống\n\n"+ors,"Chăm sóc cấp 2. Khi trẻ tỉnh và uống được, cho uống ORS từng thìa và bú lại.","Theo dõi tri giác, mạch, tưới máu, nước tiểu. Khám lại sau 1 giờ, đánh giá lại mỗi 1–2 giờ và cuối đợt bù dịch."],
"Giờ đầu 30 × 10 = 300 ml. Sau đó 70 × 10 = 700 ml, chia 5 giờ được 140 ml/giờ. "+zcalc,"Không dùng kháng sinh vì nghĩ do siêu vi. Theo slide Y6, trẻ đang mất nước nên không ghi Ondansetron. Trẻ dưới 2 tuổi nên không ghi Diosmectite. Trẻ dưới 12 tháng. Ghi riêng thể tích, thời gian và tốc độ của từng giai đoạn.",398],
["Tiêu nhầy máu, mót rặn","Bé trai 16 tháng, 10 kg, bệnh 2 ngày, sốt cao nhất 38,4°C, tiêu nhầy máu 6 lần/ngày, mỗi lần ít, mót rặn. Trẻ vẫn ăn uống được, không nôn. Gia đình theo dõi được.",
["Tỉnh, môi hồng, tay chân ấm.","Mạch 116 lần/phút, nhiệt độ 37,8°C, nhịp thở 30 lần/phút.",normal],
"Tiêu chảy cấp ngày 2 có hội chứng lỵ, nghĩ do Shigella, không mất nước, chưa ghi nhận biến chứng.",
["Ngoại trú vì trẻ tỉnh, uống được, không mất nước, không có dấu nặng và gia đình theo dõi được.","Bù dịch theo phác đồ A",ors+"\n\n"+
"① Ciprofloxacin 250 mg/gói\n3/5 gói × 2 lần/ngày (uống) × 3 ngày.\n\n"+zinc,
"Cho uống ORS từng thìa, 50–100 ml sau mỗi lần tiêu lỏng. Tiếp tục bú và ăn theo tuổi, chia nhỏ bữa.","Theo dõi số lần tiêu, lượng máu trong phân, sốt và lượng uống. Khám lại ngay nếu tăng tiêu máu, sốt cao, lừ đừ, nôn nhiều hoặc uống kém."],
"30 × 10 = 300 mg/ngày. Chia 2 được 150 mg/lần. 150 ÷ 250 = 3/5 gói/lần.\nCách lấy liều theo ví dụ chị Tiên: pha 1 gói với nước vừa đủ 10 ml, khuấy đều, lấy 6 ml uống, bỏ 4 ml còn lại.\nNếu chọn azithromycin thay thế, 10 × 10 = 100 mg/ngày. Với 200 mg/5 ml, lấy 100 × 5 ÷ 200 = 2,5 ml/lần.\n"+zcalc,
"Phương án thay thế ciprofloxacin (chỉ chọn một thuốc)\n① Azithromycin 200 mg/5 ml\n2,5 ml × 1 lần/ngày (uống) × 5 ngày.",681,840],
["Tiêu máu và nôn sau uống","Bé gái 15 tháng, 10 kg, bệnh 3 ngày, tiêu nhầy máu nhiều lần, mót rặn, nôn nhiều, không giữ được thuốc uống. Tiểu ít hơn hôm qua.",
["Kích thích, uống háo hức rồi nôn.","Mạch 128 lần/phút, nhiệt độ 38°C, nhịp thở 32 lần/phút.","Mắt trũng, véo da mất chậm. Chi ấm, mạch rõ, CRT dưới 2 giây. Bụng mềm."],
"Tiêu chảy cấp ngày 3 có hội chứng lỵ, nghĩ do Shigella, có mất nước, nguy cơ thất bại đường uống do nôn nhiều, chưa sốc.",
["Nhập viện vì có mất nước, nôn nhiều. Nằm phòng cấp cứu vì cần truyền dịch.","Bù dịch theo phác đồ B","Lactate Ringer 500 ml/chai × 2 chai\nLấy 750 ml TTM 187,5 ml/giờ × 4 giờ.\n\n① Ceftriaxone 1 g/lọ\n800 mg × 1 lần/ngày (TMC) × 5 ngày.\n\nKhi trẻ uống được\n"+zinc+"\n\n"+ors,
"Khi bớt nôn, cho uống Oresol từng thìa, tiếp tục bú và ăn từng ít một.","Khám lại sau 30–60 phút đầu. Theo dõi tri giác, mạch, lượng tiểu, nôn và phân máu. Đánh giá lại mất nước sau 4 giờ, đánh giá khả năng uống thuốc."],
"Dịch 75 × 10 = 750 ml, chia 4 giờ được 187,5 ml/giờ. Ceftriaxone 80 × 10 = 800 mg/ngày. "+zcalc,
"Trẻ nôn nhiều, không giữ được thuốc uống nên chọn đường tĩnh mạch. TMC là tiêm mạch chậm, TTM là truyền tĩnh mạch. Đối chiếu cách ghi với ví dụ 10 kg của chị Tiên.",620]
];
window.orderLessons={"tieu-chay":cases};
})();
function orderPage(l){
 const cases=window.orderLessons[l.id];
 const reveal=(label,body,primary=false)=>`<details style="margin:12px 0"><summary class="${primary?'btn':'secondary'}" style="cursor:pointer;display:list-item;list-style-position:inside">${label}</summary><div style="padding:8px 0;white-space:pre-line">${body}</div></details>`;
 const draft=(id,rows)=>`<textarea aria-label="${id}" rows="${rows}" style="width:100%;padding:12px;border:1px solid currentColor;border-radius:10px;font:inherit;color:inherit;background:transparent" placeholder="Viết thử tại đây (nháp tạm)…"></textarea>`;
 return `<h2>Viết y lệnh</h2><p>Chọn tiêu đề để mở hoặc thu gọn ca. Ca mô phỏng theo tài liệu từng khoa, trình bày theo mẫu chị Tiên. Chỉ dùng để ôn thi, không dùng làm đơn điều trị.</p>`+
 cases.map(([title,stem,exam,dx,parts,calc,note,...times],i)=>`
 <details name="order-case" class="order-case" style="margin:10px 0;border:1px solid color-mix(in srgb,currentColor 22%,transparent);border-radius:14px;scroll-margin-top:100px">
 <summary style="cursor:pointer;display:list-item;list-style-position:inside;padding:14px;font-weight:700;line-height:1.5">Ca ${String(i+1).padStart(2,"0")} · ${title}</summary><section style="padding:0 14px 10px"><p>${stem}</p><strong>Khám ghi nhận</strong>
 <ul>${exam.map(v=>'<li>'+v+'</li>').join('')}<li>Chưa ghi nhận dị ứng thuốc.</li></ul>
 <h4>Câu 1. Chẩn đoán của em là gì?</h4>
 ${draft('Chẩn đoán ca '+(i+1),2)}
 ${reveal("Xem đáp án chẩn đoán",dx,true)}
 <h4>Câu 2. Hãy viết y lệnh xử trí cho bệnh nhi này.</h4>
 ${draft('Y lệnh ca '+(i+1),6)}
 ${reveal("Xem đáp án y lệnh",parts.map((v,j)=>j===1?'<p><strong>2. '+v+'</strong></p>':'<p><strong>'+(j+1)+'. '+['Nơi điều trị','Bù dịch','Y lệnh thuốc','Chăm sóc và dinh dưỡng','Theo dõi và đánh giá lại'][j]+'</strong><br>'+v.split('\n').join('<br>')+'</p>').join(''),true)}
 ${reveal("Xem cách tính liều",calc)}
 ${reveal("Lưu ý khi thi",note+'<p>'+times.map(t=>`<a target="_blank" rel="noopener" href="https://youtu.be/3hFGM81sqTI?t=${t}">Bài giảng · ${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}</a>`).join(" · ")+'</p>')}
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
