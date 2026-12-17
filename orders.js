(()=>{
const zinc="Kẽm 10 mg/gói · 1 gói × 2 lần/ngày, uống lúc đói trong 14 ngày.";
const zcalc="Trẻ từ 6 tháng dùng kẽm 20 mg/ngày. Chia 2 lần, mỗi lần 10 mg = 1 gói.";
const ors="Oresol giảm áp lực thẩm thấu loại pha 200 ml · Pha 1 gói với 200 ml nước đun sôi để nguội. Cho uống từng thìa, 50–100 ml sau mỗi lần tiêu lỏng.";
const home="Tiếp tục bú, ăn theo tuổi, chia nhỏ bữa. Khám lại ngay nếu trẻ uống kém, nôn nhiều, tiêu nhiều hơn, sốt cao, lừ đừ hoặc xuất hiện máu trong phân.";
const normal="Mắt không trũng, uống bình thường, véo da mất nhanh. Bụng mềm.";
const cases=[
["Tiêu lỏng sau bú","Bé gái 5 tháng, 6 kg, bệnh 2 ngày, tiêu phân lỏng nước 4 lần/ngày, không nhầy máu, không sốt, không nôn. Bé bú tốt, tiểu như thường. Mẹ có thể theo dõi tại nhà.",
["Tỉnh, môi hồng, tay chân ấm.","Mạch 126 lần/phút, nhiệt độ 37°C, nhịp thở 36 lần/phút.",normal],
"Tiêu chảy cấp ngày 2, nghĩ do siêu vi, không mất nước, chưa ghi nhận biến chứng.",
["Ngoại trú vì bé bú tốt, không mất nước, gia đình theo dõi được.","Phác đồ A. "+ors,"Kẽm 10 mg/gói · 1 gói × 1 lần/ngày, uống lúc đói trong 14 ngày. Không dùng kháng sinh.","Tiếp tục cho bú mẹ thường xuyên, không ngưng bú.",home.slice(home.indexOf("Khám"))],
"Trẻ dưới 6 tháng dùng kẽm 10 mg/ngày = 1 gói 10 mg mỗi ngày.","Phân biệt lượng nước pha cả gói với lượng cho uống sau mỗi lần đi tiêu.",391],
["Tiêu nước lượng nhiều","Bé trai 9 tháng, 12 kg, bệnh 3 ngày, tiêu phân nước không máu liên tục, lượng phân thải nhiều dù đã được bù uống. Bé vẫn uống được, nôn 1 lần.",
["Kích thích, khát, uống háo hức.","Mạch 132 lần/phút, nhiệt độ 37,6°C, nhịp thở 34 lần/phút.","Mắt trũng, véo da mất chậm. Chi ấm, mạch rõ, CRT dưới 2 giây."],
"Tiêu chảy cấp ngày 3, nghĩ do siêu vi, có mất nước, nguy cơ thất bại bù đường uống do tốc độ thải phân cao, chưa sốc.",
["Nhập viện vì có mất nước và nguy cơ thất bại bù uống. Nằm phòng cấp cứu để truyền dịch và theo dõi sát.","Phác đồ B theo tình huống chị Tiên giảng. Ringer lactat 500 ml/chai × 2 chai. Lấy 900 ml TTM 225 ml/giờ trong 4 giờ. Theo dõi lượng phân và lượng uống để điều chỉnh bù mất tiếp tục.",
zinc+" Không dùng kháng sinh. Nếu cần hỗ trợ giảm tiêu lỏng, cân nhắc Racecadotril.","Tiếp tục bú. Khi trẻ uống được, cho Oresol từng thìa theo lượng mất tiếp tục.","Khám lại sau 30–60 phút đầu, theo dõi tri giác, mạch, tưới máu, nước tiểu. Đánh giá lại mức mất nước sau 4 giờ."],
"12 × 75 = 900 ml trong 4 giờ. Tốc độ 900 ÷ 4 = 225 ml/giờ. "+zcalc,"Nêu lý do chọn đường truyền ở ca này. Không mặc định truyền dịch cho mọi trẻ có mất nước.",223],
["Tiêu lỏng, nôn và bú kém","Bé gái 10 tháng, 10 kg, bệnh 2 ngày, tiêu phân nước nhiều lần, không nhầy máu, nôn liên tục, bú rất kém, tiểu ít.",
["Trẻ lừ đừ, uống rất kém.","Mạch 142 lần/phút, nhiệt độ 37,4°C, nhịp thở 38 lần/phút.","Mắt trũng, véo da mất rất chậm. Mạch ngoại biên rõ, chi ấm, CRT dưới 2 giây."],
"Tiêu chảy cấp ngày 2, nghĩ do siêu vi, mất nước nặng, nguy cơ thất bại đường uống do nôn nhiều, chưa ghi nhận sốc.",
["Nhập viện, nằm phòng cấp cứu vì mất nước nặng, cần bù dịch tĩnh mạch ngay.","Phác đồ C. Ringer lactat 500 ml/chai × 2 chai. TTM 300 ml trong 1 giờ đầu (300 ml/giờ). Đánh giá lại, nếu đáp ứng phù hợp, tiếp tục 700 ml trong 5 giờ (140 ml/giờ).",
"Khi uống an toàn, "+zinc+" Không dùng kháng sinh. Thuốc giảm nôn nếu có chỉ định · Ondansetron.","Khi tỉnh, uống được, cho uống Oresol từng lượng nhỏ và bú lại.","Theo dõi sát tri giác, mạch, tưới máu, nước tiểu. Đánh giá lại sau giờ đầu, mỗi 1–2 giờ và cuối đợt bù dịch để chọn phác đồ tiếp theo."],
"Giờ đầu 30 × 10 = 300 ml. Sau đó 70 × 10 = 700 ml, chia 5 giờ được 140 ml/giờ. "+zcalc,"Trẻ dưới 12 tháng. Ghi riêng thể tích, thời gian và tốc độ của từng giai đoạn.",398],
["Tiêu nhầy máu, mót rặn","Bé trai 16 tháng, 10 kg, bệnh 2 ngày, sốt cao nhất 38,4°C, tiêu nhầy máu 6 lần/ngày, mỗi lần ít, mót rặn. Trẻ vẫn ăn uống được, không nôn. Gia đình theo dõi được.",
["Tỉnh, môi hồng, tay chân ấm.","Mạch 116 lần/phút, nhiệt độ 37,8°C, nhịp thở 30 lần/phút.",normal],
"Tiêu chảy cấp ngày 2 có hội chứng lỵ, nghĩ do Shigella, không mất nước, chưa ghi nhận biến chứng.",
["Ngoại trú vì trẻ tỉnh, uống được, không mất nước, không có dấu nặng và gia đình theo dõi được.","Phác đồ A. "+ors,
"Ciprofloxacin 250 mg/gói · Mỗi lần pha 1 gói với nước vừa đủ 10 ml theo ví dụ bài giảng, khuấy đều, lấy 6 ml uống, bỏ 4 ml còn lại. Uống 2 lần/ngày trong 3 ngày.\n"+zinc,
"Tiếp tục bú và ăn theo tuổi, chia nhỏ bữa.","Theo dõi số lần tiêu, lượng máu trong phân, sốt và lượng uống. Khám lại ngay nếu tăng tiêu máu, sốt cao, lừ đừ, nôn nhiều hoặc uống kém."],
"30 × 10 = 300 mg/ngày. Chia 2 được 150 mg/lần. Lấy 150 × 10 ÷ 250 = 6 ml/lần. "+zcalc,
"Phương án thay thế, không phối hợp hai thuốc · Azithromycin 200 mg/5 ml, uống 2,5 ml × 1 lần/ngày trong 5 ngày. Với 10 kg, liều 10 mg/kg/ngày tương ứng 100 mg/ngày.",681,840],
["Tiêu máu và nôn sau uống","Bé gái 15 tháng, 10 kg, bệnh 3 ngày, tiêu nhầy máu nhiều lần, mót rặn, nôn nhiều, không giữ được thuốc uống. Tiểu ít hơn hôm qua.",
["Kích thích, uống háo hức rồi nôn.","Mạch 128 lần/phút, nhiệt độ 38°C, nhịp thở 32 lần/phút.","Mắt trũng, véo da mất chậm. Chi ấm, mạch rõ, CRT dưới 2 giây. Bụng mềm."],
"Tiêu chảy cấp ngày 3 có hội chứng lỵ, nghĩ do Shigella, có mất nước, nguy cơ thất bại đường uống do nôn nhiều, chưa sốc.",
["Nhập viện vì có mất nước, nôn nhiều. Nằm phòng cấp cứu vì cần truyền dịch.","Phác đồ B. Ringer lactat 500 ml/chai × 2 chai. Lấy 750 ml TTM 187,5 ml/giờ trong 4 giờ.",
"① Ceftriaxone 1 g/lọ · 800 mg × 1 lần/ngày (TMC), dự kiến 5 ngày theo bài học.\nGiảm nôn nếu có chỉ định · Ondansetron.\nKhi dung nạp đường uống, "+zinc,
"Khi bớt nôn, cho uống Oresol từng thìa, tiếp tục bú và ăn từng ít một.","Khám lại sau 30–60 phút đầu. Theo dõi tri giác, mạch, lượng tiểu, nôn và phân máu. Đánh giá lại mất nước sau 4 giờ, đánh giá khả năng uống thuốc."],
"Dịch 75 × 10 = 750 ml, chia 4 giờ được 187,5 ml/giờ. Ceftriaxone 80 × 10 = 800 mg/ngày. "+zcalc,
"Nêu lý do chọn kháng sinh đường tĩnh mạch. TMC là tiêm mạch chậm, TTM là truyền tĩnh mạch. Đối chiếu cách ghi với ví dụ 10 kg của chị Tiên.",620]
];
window.orderLessons={"tieu-chay":cases};
})();
function orderPage(l){
 const cases=window.orderLessons[l.id];
 const reveal=(label,body,primary=false)=>`<details style="margin:12px 0"><summary class="${primary?'btn':'secondary'}" style="cursor:pointer;display:list-item;list-style-position:inside">${label}</summary><div style="padding:8px 0;white-space:pre-line">${body}</div></details>`;
 const draft=(id,rows)=>`<textarea aria-label="${id}" rows="${rows}" style="width:100%;padding:12px;border:1px solid currentColor;border-radius:10px;font:inherit;color:inherit;background:transparent" placeholder="Viết thử tại đây (nháp tạm)…"></textarea>`;
 return `<h2>Viết y lệnh</h2><p>Chọn tiêu đề để mở hoặc thu gọn ca. Ca mô phỏng theo tài liệu Y6 và bài giảng chị Tiên, chỉ dùng để ôn thi.</p>`+
 cases.map(([title,stem,exam,dx,parts,calc,note,...times],i)=>`
 <details name="order-case" class="order-case" style="margin:10px 0;border:1px solid color-mix(in srgb,currentColor 22%,transparent);border-radius:14px;scroll-margin-top:100px">
 <summary style="cursor:pointer;display:list-item;list-style-position:inside;padding:14px;font-weight:700;line-height:1.5">Ca ${String(i+1).padStart(2,"0")} · ${title}</summary><section style="padding:0 14px 10px"><p>${stem}</p><strong>Khám ghi nhận</strong>
 <ul>${exam.map(v=>'<li>'+v+'</li>').join('')}<li>Chưa ghi nhận dị ứng thuốc.</li></ul>
 <h4>Câu 1. Chẩn đoán của em là gì?</h4>
 ${draft('Chẩn đoán ca '+(i+1),2)}
 ${reveal("Xem đáp án chẩn đoán",dx,true)}
 <h4>Câu 2. Hãy viết y lệnh xử trí cho bệnh nhi này.</h4>
 ${draft('Y lệnh ca '+(i+1),6)}
 ${reveal("Xem đáp án y lệnh",parts.map((v,j)=>'<p><strong>'+(j+1)+'. '+['Nơi điều trị','Bù dịch','Thuốc','Chăm sóc và dinh dưỡng','Theo dõi và đánh giá lại'][j]+'</strong><br>'+v+'</p>').join(''),true)}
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
