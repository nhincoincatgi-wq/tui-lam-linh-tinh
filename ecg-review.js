(()=>{
const bank=[
 [
  "P đảo sát trước QRS hẹp trên dải này gợi nguồn nhịp nào?",
  [
   "Bộ nối",
   "Thất phải",
   "Thất trái",
   "Nút xoang"
  ],
  0,
  "P xoang thường dương ở DII và âm ở aVR. Nếu P đảo ở các chuyển đạo dưới, tìm vị trí P so với QRS. P ngược sát trước, nằm trong hoặc ngay sau QRS hẹp gợi nhịp bộ nối.",
  "9:02"
 ],
 [
  "Nhìn phần đầu QRS ở DII, DIII và aVF. Bất thường chính nằm ở đâu?",
  [
   "Sóng Q vùng trước",
   "Sóng Q bất thường vùng dưới",
   "Sóng F vùng dưới",
   "Sóng Q vùng bên cao"
  ],
  1,
  "Q là nhát âm đầu tiên trước R. Kiểm tra Q/QS ở các chuyển đạo liên tiếp, đặc biệt V2–V3. Nếu R tăng kém từ V1 đến V4, kiểm tra đặt điện cực và so ECG cũ trước khi nghĩ sẹo nhồi máu.",
  "35:37"
 ],
 [
  "Với biến đổi ở DII, DIII, aVF trong hình, nên kiểm tra nhóm nào để tìm ST chênh xuống đối ứng?",
  [
   "DI và aVL",
   "DII và aVF",
   "V7–V9",
   "V3R và V4R"
  ],
  0,
  "ST chênh lên ở DII, DIII, aVF kèm chênh xuống đối ứng ở DI hoặc aVL củng cố nhận định tổn thương thành dưới. Xem thêm V3R–V4R khi nghi tổn thương thất phải.",
  "1:17:26"
 ],
 [
  "Từ hình này, muốn kiểm tra tiêu chuẩn Sokolow–Lyon cho thất trái thì chọn hai biên độ nào?",
  [
   "P ở DII và P ở V1",
   "S ở V3 và R ở aVL",
   "S ở V1 và R cao hơn ở V5 hoặc V6",
   "R ở V1 và S ở V6"
  ],
  2,
  "Sokolow–Lyon dùng độ sâu S ở V1 cộng R cao hơn ở V5 hoặc V6, ngưỡng thường dùng ≥35 mm. Cornell dùng S ở V3 + R ở aVL, >28 mm ở nam hoặc >20 mm ở nữ. Kiểm chuẩn biên độ trước khi tính.",
  "42:03"
 ],
 [
  "Dạng hoạt động nhĩ nào tạo đường nền đều như răng cưa trên dải này?",
  [
   "Rung nhĩ",
   "Ngừng xoang",
   "Nhịp thoát bộ nối",
   "Cuồng nhĩ"
  ],
  3,
  "Ở mẫu này có ba chu kỳ F cho một QRS. Tìm chuỗi răng cưa rõ ở DII, DIII, aVF hoặc V1. Lần theo khoảng F–F đều qua cả QRS và T, vì một số sóng F có thể bị che.",
  "17:16"
 ],
 [
  "Trên dải này, cứ hai P có một QRS. Kết luận nào chặt chẽ nhất?",
  [
   "Block độ I",
   "Block nhĩ thất 2:1, chưa phân biệt được Mobitz I hay II",
   "Chắc chắn Mobitz I",
   "Chắc chắn Mobitz II"
  ],
  1,
  "Cứ hai P mới có một QRS thì mô tả block nhĩ thất 2:1. Chỉ một PR giữa hai lần rơi không đủ phân biệt Mobitz I và II. Có ≥2 P liên tiếp không dẫn nhưng vẫn còn nhịp dẫn gợi block cao độ.",
  "27:29"
 ],
 [
  "Sóng P ở DII nổi bật về chiều nào, gợi ý gì?",
  [
   "P đảo do nhịp bộ nối",
   "Rộng hai đỉnh, gợi lớn nhĩ trái",
   "Cao nhọn, gợi lớn nhĩ phải",
   "Mất P do rung nhĩ"
  ],
  2,
  "Đo chiều cao P ở DII. Với chuẩn 10 mm/mV, P >2,5 mm tức cao hơn 2,5 ô nhỏ. Chú ý chiều cao, đừng đếm chiều ngang.",
  "8:05"
 ],
 [
  "P đều và QRS đều nhưng hai chuỗi độc lập, nhĩ nhanh hơn thất. Hình ảnh gợi gì?",
  [
   "Nhịp xoang dẫn truyền 1:1",
   "Cuồng nhĩ dẫn truyền 2:1",
   "Block nhĩ thất hoàn toàn",
   "Block độ I"
  ],
  2,
  "Đánh dấu P–P rồi R–R riêng. P đi xuyên QRS hoặc T, không có PR cố định, tần số nhĩ thường nhanh hơn thất. Tìm bằng chứng không còn nhịp dẫn, vì phân ly nhĩ thất còn gặp trong nhịp thất.",
  "28:59"
 ],
 [
  "Các mũi tên đánh dấu điểm J. Điểm này là mốc nào?",
  [
   "Khởi đầu QRS",
   "Đỉnh sóng T",
   "Kết thúc sóng T",
   "Kết thúc QRS và bắt đầu ST"
  ],
  3,
  "Tìm nơi QRS kết thúc và ST bắt đầu. So với đường đẳng điện, ưu tiên đoạn TP. Đọc cùng nhóm chuyển đạo và kiểm tra có block nhánh hoặc dày thất gây biến đổi thứ phát không.",
  "1:09:51"
 ],
 [
  "Nhát QRS rộng được đánh dấu đến trước nhịp dự kiến, sau đó có khoảng nghỉ. Gợi ý gì?",
  [
   "Block nhánh cố định",
   "Nhát thoát thất",
   "Ngoại tâm thu thất",
   "Nhịp xoang chậm"
  ],
  2,
  "Một nhát rộng khác hẳn nhịp nền, đến trước thời điểm dự kiến, thường không có P dẫn ngay trước. ST–T thường ngược chiều QRS và hay có nghỉ bù hoàn toàn. Loại ngoại tâm thu nhĩ dẫn truyền lệch hướng.",
  "58:13"
 ],
 [
  "Đếm được 96 lần/phút, hình P thay đổi qua các nhịp trên DII dài. Nhịp nào phù hợp nhất?",
  [
   "Chủ nhịp lang thang",
   "Nhịp nhanh thất",
   "Rung nhĩ",
   "Nhịp nhanh nhĩ đa ổ"
  ],
  0,
  "Trong cùng một chuyển đạo có ≥3 hình dạng P, PR thay đổi và RR không đều. Nếu tần số nhĩ >100 lần/phút, nghĩ nhịp nhanh nhĩ đa ổ. Khác rung nhĩ ở chỗ vẫn chỉ được từng sóng P.",
  "11:12"
 ],
 [
  "ST chênh lên rõ ở DII, DIII và aVF trên mẫu này. Định khu vùng nào?",
  [
   "Vùng vách đơn thuần",
   "Thành dưới",
   "Thành bên cao",
   "Thành trước đơn thuần"
  ],
  1,
  "V1–V2 vùng vách, V3–V4 vùng trước, DI và aVL bên cao, V5–V6 bên thấp. DII, DIII, aVF là thành dưới. Ghép các vùng có biến đổi tương ứng, ví dụ trước–bên.",
  "1:14:09"
 ],
 [
  "Các mũi tên chỉ P đúng hạn không được dẫn. PR ở nhịp dẫn ổn định, không dài dần. Gợi ý gì?",
  [
   "Mobitz II",
   "Block nhĩ thất độ I",
   "Mobitz I",
   "Nhịp nhanh nhĩ"
  ],
  0,
  "P xuất hiện đúng hạn, thỉnh thoảng không dẫn. Các PR của nhịp dẫn trước và sau lần rơi bằng nhau, PP ổn định. Nếu P đến sớm và khác hình, nghĩ ngoại tâm thu nhĩ bị chặn.",
  "26:29"
 ],
 [
  "QRS rộng với R′ cuối ở V1 và S cuối rộng ở V6. Nhận diện bất thường.",
  [
   "Block nhánh phải",
   "Block nhánh trái",
   "Lớn nhĩ trái",
   "Block nhĩ thất 2:1"
  ],
  0,
  "QRS ≥120 ms. Tìm rSR′ hoặc rsR′ ở V1–V2 với R′ cuối nổi bật, kèm S cuối rộng ở DI và V6. So hai đầu V1 và V6 trước khi gọi tên block.",
  "55:17"
 ],
 [
  "QRS rộng, âm sâu ở V1 và R rộng ở V6. Kiểu dẫn truyền nào phù hợp?",
  [
   "Block nhánh trái",
   "Tiền kích thích chỉ dựa vào PR",
   "Block nhĩ thất độ I",
   "Block nhánh phải"
  ],
  0,
  "QRS ≥120 ms. V1 thường có QS hoặc rS âm sâu, V5–V6 và DI có R rộng, tù hoặc có khấc. Thường mất q vách ở các chuyển đạo bên. ST–T có thể ngược chiều QRS chính.",
  "50:04"
 ],
 [
  "Ở V6 có R cao. Hình thái ST–T nào đi kèm trên mẫu?",
  [
   "ST đẳng điện và T phẳng",
   "ST xuống dốc và T âm bất đối xứng",
   "ST chênh lên và T dương cao",
   "T dương hai đỉnh"
  ],
  1,
  "Ở chuyển đạo bên có R cao như DI, aVL, V5–V6, tìm ST chênh xuống dốc và T âm bất đối xứng. Thầy nhấn mạnh đọc thêm hình ảnh này sau khi đo điện thế. Điện thế cao đơn độc chỉ gợi ý.",
  "43:18"
 ],
 [
  "Hình bên phải ghi thêm ba chuyển đạo được khoanh số. Nhóm này giúp khảo sát vùng nào?",
  [
   "Thành dưới",
   "Thất phải",
   "Thành sau",
   "Thành bên cao"
  ],
  2,
  "ST chênh xuống ở V1–V3, nhất là kèm T dương và R trội, có thể là hình soi gương của ST chênh lên thành sau. Ghi thêm V7–V9 để tìm ST chênh lên trực tiếp.",
  "1:19:47"
 ],
 [
  "Nhịp nhanh QRS hẹp với các P bất thường giống nhau, còn đoạn đẳng điện giữa các P. Nghĩ nhiều đến gì?",
  [
   "Rung nhĩ",
   "Nhịp nhanh nhĩ đơn ổ",
   "Nhịp tự thất",
   "Nhịp nhanh nhĩ đa ổ"
  ],
  1,
  "Nếu một hình dạng P khác xoang lặp lại nhanh, đều, giữa các P còn đường đẳng điện, nghĩ nhịp nhanh nhĩ đơn ổ. Phân biệt với một nhát ngoại tâm thu đơn độc.",
  "15:13"
 ],
 [
  "Đọc dãy V1–V6. Mô tả nào phù hợp nhất với mẫu này?",
  [
   "R trội ở V1 rồi mất hoàn toàn ở V6",
   "Mất QRS ở V4–V6",
   "R nhỏ ở V1 rồi tăng về phía các chuyển đạo bên",
   "QS ở toàn bộ V1–V6"
  ],
  2,
  "Bình thường R nhỏ, S sâu ở V1. R tăng dần về phía V5, còn S giảm. Vùng chuyển tiếp R gần bằng S thường quanh V3–V4. Đọc cả dãy V1–V6 thay vì tách một chuyển đạo.",
  "40:20"
 ],
 [
  "PR ngắn và phần đầu QRS thoai thoải. Dấu hiệu nào củng cố tiền kích thích?",
  [
   "Sóng U",
   "Sóng P hai đỉnh",
   "Sóng F",
   "Sóng delta"
  ],
  3,
  "PR <120 ms, đầu QRS lên thoai thoải tạo sóng delta và QRS thường rộng. Đường phụ làm một phần thất khử cực sớm. PR ngắn đơn thuần chưa đủ gọi hình ảnh WPW.",
  "32:18"
 ],
 [
  "Khi đo ST chênh lên tại V2–V3 của nam 55 tuổi, không có dày thất trái hay block nhánh trái, ngưỡng tại J ở mỗi chuyển đạo này là bao nhiêu?",
  [
   "1 mm",
   "1,5 mm",
   "2,5 mm",
   "2 mm"
  ],
  3,
  "Khi không có dày thất trái hoặc block nhánh trái, xét ST mới chênh lên tại J ≥1 mm ở ≥2 chuyển đạo liên tiếp ngoài V2–V3. Riêng V2–V3, nam <40 tuổi ≥2,5 mm, nam ≥40 tuổi ≥2 mm, nữ ≥1,5 mm. Soi gương hỗ trợ, không bắt buộc.",
  "1:12:42"
 ],
 [
  "Nhìn DII dài và lần theo chu kỳ F qua cả QRS. Tỷ lệ dẫn truyền phù hợp nhất?",
  [
   "3:1",
   "4:1",
   "1:1",
   "2:1"
  ],
  1,
  "Bốn sóng F mới có một QRS là dẫn truyền 4:1. Nếu nhĩ khoảng 300 lần/phút, thất khoảng 75. Nhịp nhanh đều khoảng 150 lần/phút cần tìm cuồng nhĩ 2:1, không kết luận chỉ từ tần số.",
  "18:38"
 ],
 [
  "Nhìn DII và phần âm cuối của P ở V1. Gợi ý nào phù hợp nhất?",
  [
   "Ngoại tâm thu thất",
   "Block nhánh phải",
   "Lớn nhĩ trái",
   "Cuồng nhĩ"
  ],
  2,
  "Ở DII, P rộng ≥120 ms (3 ô nhỏ ở 25 mm/s), thường có hai đỉnh. Đối chiếu V1 tìm P hai pha với phần âm cuối sâu và rộng. Trong ví dụ video, P rộng 4 ô = 160 ms.",
  "8:24"
 ],
 [
  "Các nhịp đánh dấu đến sớm, có P khác nhịp nền đi trước QRS hẹp. Đây là gì?",
  [
   "Rung thất",
   "Ngoại tâm thu nhĩ",
   "Block nhĩ thất độ I",
   "Nhát thoát thất"
  ],
  1,
  "Dùng hai nhịp trước để dự đoán P kế tiếp. Nếu một P khác hình chen vào sớm, tìm QRS theo sau, thường hẹp. P sớm có thể làm méo T hoặc bị chặn nên không có QRS theo sau.",
  "13:24"
 ],
 [
  "Giữa các nhịp nền xuất hiện từng chuỗi ít nhất ba nhát thất liên tiếp trên 100 lần/phút rồi tự dừng sau vài giây. Đây là gì?",
  [
   "Rung nhĩ",
   "Nhịp thoát thất",
   "Ngoại tâm thu thất đơn độc",
   "Cơn nhanh thất không bền bỉ"
  ],
  3,
  "Theo bài giảng, ≥3 nhát nguồn gốc thất liên tiếp với tần số >100 lần/phút. Tìm phân ly nhĩ thất, nhát bắt được hoặc nhát hỗn hợp. Nhịp nhanh QRS rộng chưa rõ nguồn gốc phải nghĩ đến nhanh thất.",
  "1:05:34"
 ],
 [
  "Chi tiết thời gian nào giúp phân biệt nhát thoát thất với ngoại tâm thu thất?",
  [
   "Nhát thoát đến muộn sau khoảng nghỉ",
   "Chỉ cần T đảo",
   "Chỉ cần QRS rộng",
   "Nhát thoát đến sớm"
  ],
  0,
  "Sau khoảng nghỉ, các QRS rộng xuất hiện chậm. Riêng ví dụ trong video, PP khoảng 5 ô lớn tương ứng 60 lần/phút, RR khoảng 11 ô lớn tương ứng 27 lần/phút. Hai chuỗi độc lập. Phân biệt nhát thoát đến muộn với ngoại tâm thu đến sớm.",
  "1:03:21"
 ],
 [
  "Nhìn V5–V6 và DI, aVL trên hình. Nhận xét nào phù hợp?",
  [
   "Sóng F liên tục",
   "Mất hoạt động thất",
   "ST chênh lên ở thành dưới",
   "ST chênh xuống kèm T âm ở vùng bên"
  ],
  3,
  "ST chênh xuống ngang hoặc dốc xuống ở các chuyển đạo liên tiếp gợi thiếu máu cơ tim trong bệnh cảnh phù hợp. So với ECG cũ và ECG nối tiếp. T âm đơn độc không đủ kết luận nhồi máu.",
  "1:11:10"
 ],
 [
  "DII dài không có chuỗi P lặp lại và RR không theo chu kỳ. Nhịp nào phù hợp nhất?",
  [
   "Nhịp nhanh nhĩ đều",
   "Cuồng nhĩ dẫn truyền cố định",
   "Rung nhĩ",
   "Nhịp xoang đều"
  ],
  2,
  "Không nhận ra các P giống nhau lặp lại. Đường nền có thể gợn nhỏ, gợn lớn hoặc gần phẳng. Kiểm tra thêm DII dài và V1.",
  "19:53"
 ],
 [
  "Chỉ xét đoạn đầu bên trái trước khi xuất hiện lại QRS rõ. Dao động hỗn loạn, không tách được QRS gợi ý gì?",
  [
   "Block nhĩ thất độ I",
   "Nhịp xoang",
   "Rung thất",
   "Cuồng nhĩ 4:1"
  ],
  2,
  "Đọc phần bên trái. Đoạn bên phải đã có phức bộ riêng biệt trở lại. Dao động hỗn loạn về biên độ và tần số, không xác định được các QRS riêng biệt. Nếu gặp trên monitor thật, kiểm tra đáp ứng và mạch ngay, đánh giá nhiễu song song với xử trí cấp cứu.",
  "1:07:22"
 ],
 [
  "Chi tiết nào trên dải DII dài ủng hộ rung nhĩ hơn cuồng nhĩ có dẫn truyền thay đổi?",
  [
   "RR không đều và không tìm được chuỗi F đều",
   "Chỉ cần RR không đều",
   "Có QRS hẹp",
   "Tần số thất trên 100"
  ],
  0,
  "Khi dẫn truyền nhĩ thất còn nguyên, rung nhĩ có khoảng RR thay đổi không theo chu kỳ. Cuồng nhĩ dẫn truyền thay đổi cũng có RR không đều nhưng vẫn tìm được chuỗi F đều. Nếu còn các P riêng biệt, xét ngoại tâm thu hoặc nhịp nhĩ đa ổ.",
  "21:45"
 ],
 [
  "Mọi P đều dẫn xuống thất. Đo khoảng được đánh dấu ở 25 mm/s. Kết luận nào phù hợp?",
  [
   "Mobitz II",
   "Block nhĩ thất độ I",
   "Block nhĩ thất độ III",
   "Tiền kích thích"
  ],
  1,
  "Đo từ đầu P đến đầu QRS. PR >200 ms, tức >5 ô nhỏ ở 25 mm/s. Mọi P đều dẫn xuống thất. PR dài đơn độc không phải block độ II.",
  "23:55"
 ],
 [
  "Ở người lớn, R trội ở V1, S sâu ở V5–V6 và trục phải gợi ý điều gì?",
  [
   "Block nhĩ thất độ I",
   "Dày thất trái đơn thuần",
   "Lớn nhĩ trái đơn thuần",
   "Dày thất phải"
  ],
  3,
  "Ở người lớn, R/S >1 tại V1 cùng trục phải và S sâu ở V5–V6 gợi dày thất phải. Nếu R trội ở V1, kiểm thêm QRS rộng kiểu block nhánh phải và ST chênh xuống do tổn thương thành sau.",
  "45:56"
 ],
 [
  "Quan sát các PR trước nhịp rơi và PR sau khoảng nghỉ. Kiểu nào phù hợp?",
  [
   "Block nhĩ thất hoàn toàn",
   "Block nhĩ thất độ I",
   "Mobitz II",
   "Mobitz I"
  ],
  3,
  "So các PR liên tiếp trước khoảng nghỉ. PR thường dài dần, một P không có QRS theo sau, PR sau nghỉ ngắn lại. Nhìn cả nhóm nhịp để thấy chu kỳ Wenckebach.",
  "25:07"
 ]
];
// Keep progress scoped to the current ECG lesson and selected account.
const root=document.getElementById('app');
if(!root)return;
const all=bank.map((_,i)=>i);

const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const button=(act,label,main=false)=>'<button type="button" data-review="'+act+'" class="'+(main?'primary':'')+'">'+label+'</button>';
function install(){
 const section=root.querySelector('[data-lesson="tim/ecg"] .nt');
 if(!section||section.querySelector('.pathology-review'))return;
 const api=section.ecgReview;
 if(!api)return;
 const progress=api.progress;
 let {pos,order,answers,active,review}=progress;
 if(/\/(m[0-9]+|xem)$/.test(location.hash))active=false;
 function persist(id){
  Object.assign(progress,{pos,order,answers,active,review});
  api.persist(id,Number.isInteger(id)&&right(id),answered().filter(right).length);
 }
 const box=document.createElement('div');
 box.className='learn-box pathology-review';
 section.prepend(box);
 const answered=()=>all.filter(i=>Number.isInteger(answers[i]));
 const right=i=>answers[i]===bank[i][2];
 function show(dir=0){
 const done=answered(),score=done.filter(right).length;
 let html='<div class="learn-top"><span>LUYỆN ĐỌC ECG</span><span>'+done.length+'/33 câu · Đúng '+score+'</span></div><div class="learn-track"><i style="width:'+100*done.length/33+'%"></i></div>';
 const {balance,run}=api.wallet();
 html+='<div class="learn-top" style="margin:10px 0"><span>Chuỗi đúng '+run+'/3</span><span>'+balance+' điểm đổi lễ</span></div>';
 const id=order[pos],q=bank[id];
 if(!active){
  html+='<h2>Nhận diện ECG bệnh lý</h2><p>33 câu có hình từ 6 nhóm bất thường. Phóng to để đọc, chọn đáp án rồi xem giải thích.</p>'+button('start',done.length===33?'Xem kết quả':done.length?'Làm tiếp →':'Luyện 33 câu →',true)+'<p>Đúng 3 câu liên tiếp ở lượt đầu được 1 điểm. Hoàn thành với 27–32 câu đúng được 2 điểm thưởng, đúng cả 33 được tổng 3 điểm thưởng. Làm lại chỉ nhận phần thưởng mốc còn thiếu.</p>';
 }else if(!q){
  const wrong=all.filter(i=>!right(i));
  html+='<p>Đã nhận '+progress.earned+'/3 điểm thưởng mốc bệnh lý.</p>';
  html+='<h2>'+score+'/33 câu đúng · '+Math.round(100*score/33)+'%</h2><div class="learn-actions">'+(wrong.length?button('retry','Ôn '+wrong.length+' câu sai',true):'')+button('solutions','Xem lời giải')+button('reset','Làm lại 33 câu')+button('read','Xem bài')+'</div>';
  if(wrong.length)html+='<h3 style="margin-top:20px">Câu cần xem lại</h3>'+wrong.map(i=>'<div class="learn-step">'+escape(bank[i][0])+'</div>').join('');
 }else{
  const picked=answers[id],locked=Number.isInteger(picked);
  html+='<div class="learn-actions">'+button('read','← Xem bài')+'<b>'+(review?'Ôn lại':'Câu')+' '+(pos+1)+'/'+order.length+'</b></div><h2 style="font-size:19px">'+escape(q[0])+'</h2><div data-strip="'+q[4]+'" data-blind="'+(!locked)+'">Đang tải ECG…</div>';
  html+=q[1].map((s,i)=>'<button type="button" class="answer '+(locked&&i===q[2]?'good':i===picked?'bad':'')+'" data-review="'+i+'" '+(locked?'disabled':'')+'><b>'+'ABCD'[i]+'</b><span>'+escape(s)+(locked&&i===q[2]?' ✓':'')+(picked===i?' · Đã chọn':'')+'</span></button>').join('');
  if(locked)html+='<div class="learn-hint"><b>'+(right(id)?'Chính xác':'Đáp án '+'ABCD'[q[2]])+'</b><br>'+escape(q[3])+'</div>';
  html+='<div class="learn-actions">'+(pos?button('prev','← Trước'):'')+(locked?button('next',pos+1===order.length?'Kết quả →':'Câu tiếp →',true):'')+'</div>';
 }
 box.innerHTML='<div class="learn-card" tabindex="-1">'+html+'</div>';
 if(active&&q)window.loadECGSamples?.(box);
 if(dir){
  box.scrollIntoView({block:'start',behavior:'instant'});
  box.firstChild.focus({preventScroll:true});
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)box.animate([{opacity:.35,transform:'translateX('+dir*14+'px)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'});
 }
 }
 box.onclick=e=>{
  const el=e.target.closest('[data-review]');if(!el||el.disabled)return;
  const a=el.dataset.review,id=order[pos];
  if(/^[0-3]$/.test(a)){
   if(!bank[id]||Number.isInteger(answers[id]))return;
   if(!box.querySelector('[data-strip] img')?.naturalWidth){box.querySelector('[data-strip]')?.scrollIntoView({block:'center'});return}
   answers[id]=Number(a);persist(id);show();
   window.quizFeedback?.(right(id));
   const next=box.querySelector('[data-review=next]');next.focus({preventScroll:true});next.scrollIntoView({block:'nearest'});return;
  }
  if(a==='start')active=true;
  if(a==='read')active=false;
  if(a==='prev'&&pos>0)pos--;
  if(a==='next'&&Number.isInteger(answers[id]))pos++;
  if(a==='solutions'){order=all.slice();pos=0;review=true}
  if(a==='retry'){order=all.filter(i=>!right(i));order.forEach(i=>delete answers[i]);pos=0;review=true}
  if(a==='reset'){answers=[];pos=0;review=false;order=all.slice();for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}}
  persist();show(a==='prev'||a==='read'?-1:1);
 };
 box.onkeydown=e=>{
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||document.querySelector('dialog[open]'))return;
  const k=/^[1-4]$/.test(e.key)?String(Number(e.key)-1):e.key==='ArrowRight'?'next':e.key==='ArrowLeft'?'prev':'';
  if(!k)return;
  const b=box.querySelector('[data-review="'+k+'"]');if(b){e.preventDefault();e.stopPropagation();b.click()}
 };
 show();
}
new MutationObserver(install).observe(root,{childList:true});
install();
})();
