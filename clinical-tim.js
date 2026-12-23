(()=>{
const cases=[
 [
  "Hồi hộp khi nghỉ",
  "Nữ 72 tuổi, tăng huyết áp, đái tháo đường. Hồi hộp từng lúc từ tuần trước, không rõ lúc khởi phát đợt này.",
  "Tỉnh, HA 128/76, SpO₂ 97%, mạch quay 104 không đều, tim 126/phút, phổi trong.",
  [
   [
    "Nhịp chậm có triệu chứng",
    "Nhịp nhanh không đều còn ổn định",
    "Sốc do nhịp nhanh"
   ],
   1
  ],
  "Mạch hụt gợi rung nhĩ. Phân biệt cuồng nhĩ dẫn truyền biến đổi và ngoại tâm thu dày. Chưa có giảm tưới máu.",
  "ECG 12 chuyển đạo và DII dài. Điện giải, TSH, CTM, creatinin, siêu âm tim để tìm yếu tố thúc đẩy và bệnh van.",
  "Không có P nhất quán, RR không theo quy luật, QRS 90 ms, tần số thất 126, trục bình thường. EF 58%, không hẹp hai lá, không van cơ học. TSH và kali bình thường.",
  [
   [
    "Cuồng nhĩ dẫn truyền 2:1 cố định",
    "Rung nhĩ đáp ứng thất nhanh",
    "Nhịp nhanh xoang"
   ],
   1
  ],
  [
   [
    "Chỉ dùng aspirin phòng đột quỵ",
    "Chuyển nhịp ngay không đánh giá huyết khối",
    "Kiểm soát tần số và đánh giá kháng đông"
   ],
   2
  ],
  "Theo dõi ECG, HA. Cân nhắc chẹn beta nếu dung nạp. CHA₂DS₂-VA = 3, đánh giá chảy máu và chức năng thận để khởi kháng đông uống. Trước chuyển nhịp chương trình cần chiến lược phòng thuyên tắc vì không rõ thời gian khởi phát.",
  "Đánh giá lại tần số, hồi hộp, dấu suy tim và chảy máu. Tụt HA do loạn nhịp làm thay đổi ưu tiên sang chuyển nhịp đồng bộ cấp cứu.",
  "RR không có quy luật và không nhận ra P nhất quán. Cuồng nhĩ dẫn 2:1 cố định thường có nhịp thất đều."
 ],
 [
  "Choáng sau bữa tối",
  "Nam 74 tuổi ngất hai lần, tỉnh nhanh. Không dùng thuốc làm chậm nhịp.",
  "Lơ mơ, HA 78/44, mạch đều 32/phút, đầu chi lạnh, còn mạch cảnh.",
  [
   [
    "Ngất phản xạ đã hồi phục",
    "Chóng mặt tiền đình đơn thuần",
    "Nhịp chậm gây giảm tưới máu"
   ],
   2
  ],
  "Nghi block nhĩ thất cao độ. Phân biệt suy nút xoang, tăng kali hoặc nhồi máu dưới. Phải hỗ trợ tuần hoàn ngay trong lúc ghi ECG.",
  "Gắn điện cực tạo nhịp, monitor, ghi ECG, đường huyết, kali, creatinin, troponin. Không chờ xét nghiệm mới xử trí.",
  "P đều 88, QRS đều 32/phút, PR thay đổi không theo chu kỳ, không nhát dẫn, QRS 156 ms, trục trái. Kali 4,2 mmol/L.",
  [
   [
    "Block độ I",
    "Nhịp chậm xoang",
    "Block nhĩ thất hoàn toàn có nhịp thoát rộng"
   ],
   2
  ],
  [
   [
    "Chuyển nhịp đồng bộ",
    "Tạo nhịp qua da ngay và chuẩn bị điện cực tĩnh mạch",
    "Chỉ truyền dịch rồi hẹn Holter"
   ],
   1
  ],
  "Kích hoạt hồi sức, thiết lập đường truyền, tạo nhịp qua da ngay. Kiểm tra bắt điện và mạch tương ứng, giảm đau nếu huyết động cho phép. Chuẩn bị tạo nhịp tạm thời qua tĩnh mạch.",
  "Theo dõi tri giác, HA và bắt nhịp cơ học liên tục. Tìm nguyên nhân hồi phục. Đánh giá máy vĩnh viễn nếu block mắc phải tồn tại không do nguyên nhân hồi phục.",
  "P và QRS đều nhưng hoàn toàn độc lập. Tần số thất 32 và QRS rộng gợi ổ thoát thấp, phù hợp với ngất và tụt HA."
 ],
 [
  "Đánh trống ngực và vã mồ hôi",
  "Nam 65 tuổi từng nhồi máu cơ tim, đột ngột hồi hộp, nặng ngực và gần ngất.",
  "HA 74/48, da lạnh, lú lẫn, mạch cảnh nhanh đều 182/phút.",
  [
   [
    "Ngừng tuần hoàn vô mạch",
    "Nhịp nhanh có mạch, huyết động không ổn",
    "Nhịp nhanh ổn định"
   ],
   1
  ],
  "Sẹo sau nhồi máu là nền cho vòng vào lại thất. Phân biệt nhịp nhanh trên thất dẫn truyền lệch hướng. Đừng trì hoãn sốc để hoàn tất phân tích.",
  "Gắn máy sốc và xác nhận mạch. Ghi dải nhịp ngay. Sau ổn định kiểm tra ECG 12 chuyển đạo, kali, magnesi, troponin, siêu âm tim.",
  "Nhịp đều 182, QRS 168 ms đơn dạng, trục cực đoan, có phân ly nhĩ thất và nhát bắt được thất.",
  [
   [
    "Rung thất",
    "Nhịp nhanh thất đơn dạng còn mạch",
    "Rung nhĩ đáp ứng thất nhanh"
   ],
   1
  ],
  [
   [
    "Chờ troponin trước chuyển nhịp",
    "Sốc điện đồng bộ ngay",
    "Thử verapamil tĩnh mạch trước"
   ],
   1
  ],
  "Hỗ trợ đường thở, monitor, đường truyền. Kiểm tra dấu đồng bộ trên từng R rồi sốc theo máy và phác đồ. An thần nếu khả thi mà không trì hoãn. Mất mạch thì ép tim và khử rung theo thuật toán.",
  "Kiểm tra mạch, HA và nhịp sau sốc. Tìm thiếu máu cơ tim, rối loạn điện giải và đánh giá dự phòng đột tử sau khi loại nguyên nhân đảo ngược.",
  "Phân ly nhĩ thất và nhát bắt được thất ủng hộ nguồn gốc thất. Mạch cảnh còn rõ nên đây chưa phải ngừng tuần hoàn."
 ],
 [
  "Cảm giác hụt một nhịp",
  "Nữ 29 tuổi thấy tim hẫng rồi đập mạnh sau nhiều đêm trực và uống cà phê. Không ngất, không tiền sử gia đình đột tử.",
  "HA 116/72, tim nền đều 76/phút đôi khi có nhát đến sớm, không âm thổi.",
  [
   [
    "Nhịp nhanh liên tục",
    "Suy tuần hoàn cấp",
    "Nhịp sớm xen kẽ trên nền ổn định"
   ],
   2
  ],
  "Cảm giác đập mạnh có thể đến sau khoảng nghỉ. Phân biệt ngoại tâm thu nhĩ dẫn lệch hướng với ngoại tâm thu thất qua P đi trước và hình dạng QRS.",
  "ECG 12 chuyển đạo, Holter định lượng gánh nặng, đối chiếu nhật ký triệu chứng. Siêu âm tim, điện giải.",
  "Nền xoang 76, trục bình thường. Nhát sớm rộng 150 ms không P trước, nghỉ bù hoàn toàn. Holter 0,8% đơn dạng, không chuỗi. EF 64%, cấu trúc bình thường.",
  [
   [
    "Nhịp thoát thất",
    "Nhanh thất kéo dài",
    "Ngoại tâm thu thất đơn dạng thưa"
   ],
   2
  ],
  [
   [
    "Điều chỉnh yếu tố khởi phát và theo dõi",
    "Dùng amiodarone dài hạn thường quy",
    "Đặt máy tạo nhịp cấp"
   ],
   0
  ],
  "Ghi nhật ký nhịp và triệu chứng, ngủ đủ, giảm cà phê nếu liên quan. Chưa cần thuốc chống loạn nhịp thường quy khi gánh nặng thấp và tim cấu trúc bình thường.",
  "Đánh giá lại nếu tăng khi gắng sức, xuất hiện ngất, cơn kéo dài hoặc tăng gánh nặng. Nhịp thoát đến muộn, trái với nhát sớm ở đây.",
  "Nhát rộng đến sớm, không có P dẫn và nghỉ bù. Một nhịp thoát sẽ đến muộn sau khoảng nghỉ."
 ],
 [
  "Mạch chậm khi ngủ",
  "Nam 23 tuổi chạy bền, đồng hồ báo mạch chậm về đêm. Không ngất, gắng sức tốt, không dùng thuốc.",
  "HA 112/68, mạch nghỉ 52, ấm, không dấu suy tim.",
  [
   [
    "Sốc do nhịp chậm",
    "Chậm nhịp không triệu chứng",
    "Cơn nhịp nhanh kịch phát"
   ],
   1
  ],
  "Tăng trương lực phế vị khi ngủ có thể làm chậm dẫn truyền tại nút nhĩ thất. Phân biệt Mobitz II và ngoại tâm thu nhĩ bị block.",
  "ECG, Holter ghi thời điểm ngủ và vận động. Tìm rối loạn điện giải, thuốc và triệu chứng ngưng thở khi ngủ.",
  "Dải đêm có P đều, PR 160 → 210 → 260 ms rồi P không dẫn. PR ngắn lại sau nhịp rơi. QRS hẹp, trục bình thường, ban ngày dẫn 1:1, không triệu chứng.",
  [
   [
    "Block nhĩ thất độ II Mobitz I về đêm",
    "Block nhĩ thất hoàn toàn",
    "Mobitz II"
   ],
   0
  ],
  [
   [
    "Theo dõi và tìm yếu tố hồi phục",
    "Đặt máy vĩnh viễn ngay vì có một nhịp rơi",
    "Chuyển nhịp điện"
   ],
   0
  ],
  "Đối chiếu Holter với triệu chứng, rà thuốc, sàng lọc ngưng thở khi ngủ nếu gợi ý. Không chỉ định máy chỉ dựa vào mẫu ban đêm không triệu chứng này.",
  "Tiên lượng thường thuận lợi nếu block tại nút. Ngất, QRS rộng hoặc block tăng khi vận động cần đánh giá vị trí dẫn truyền chuyên sâu.",
  "PR dài dần đến khi rơi QRS rồi ngắn lại là chu kỳ Wenckebach. Mobitz II có PR của các nhịp dẫn ổn định."
 ],
 [
  "Huyết áp cao mỗi lần đi khám",
  "Nữ 43 tuổi chưa dùng thuốc, lo lắng khi đến viện, nhiều lần tự đo ở nhà khoảng 120/75.",
  "Hai lần khám đúng kỹ thuật trung bình 152/92, hai tay tương đương. BMI 22, khám tim phổi bình thường.",
  [
   [
    "Tụt HA tư thế",
    "Tăng HA kháng trị",
    "Bất tương hợp HA phòng khám và tại nhà"
   ],
   2
  ],
  "Nghĩ hiệu ứng áo choàng trắng. Cần loại sai kích thước băng và máy tại nhà không chuẩn trước khi kết luận.",
  "Đối chiếu máy đo. Đo HA lưu động 24 giờ, creatinin, kali, albumin/creatinin niệu, ECG và nguy cơ chuyển hóa.",
  "HA lưu động trung bình 24 giờ 121/73, ban ngày 125/77, ban đêm 108/62. Không tổn thương cơ quan, nguy cơ thấp.",
  [
   [
    "Tăng HA áo choàng trắng",
    "Tăng HA ẩn giấu",
    "Tăng HA kéo dài cả ngày"
   ],
   0
  ],
  [
   [
    "Ngừng theo dõi vì HA tại nhà bình thường",
    "Điều chỉnh lối sống và theo dõi ngoài viện",
    "Khởi trị ba thuốc ngay"
   ],
   1
  ],
  "Hướng dẫn ngồi nghỉ 5 phút, tay ngang tim, đo hai lần cách nhau 1–2 phút sáng và tối trong 7 ngày. Ghi trung bình và duy trì vận động.",
  "Hẹn kiểm tra định kỳ vì có thể chuyển thành tăng HA bền vững. Theo ESC, trung bình 24 giờ từ 130/80 trở lên đã đạt ngưỡng tăng HA.",
  "HA phòng khám vượt 140/90 trong khi cả trung bình ngày và 24 giờ đều dưới ngưỡng."
 ],
 [
  "Sổ đo tại nhà bất thường",
  "Nam 58 tuổi đái tháo đường, chưa điều trị HA, nhiều lần đo sau nghỉ tại nhà 148/91.",
  "HA phòng khám 134/82, mạch 78, không phù. Máy tại nhà đã kiểm chuẩn.",
  [
   [
    "HA chỉ tăng tại bệnh viện",
    "HA ngoài viện cao hơn phòng khám",
    "Cơn tăng HA kèm sốc"
   ],
   1
  ],
  "Nghĩ tăng HA ẩn giấu. Đái tháo đường và albumin niệu làm tăng nguy cơ tim thận dù HA tại phòng khám chưa đến 140/90.",
  "Đo HA 24 giờ, eGFR, kali và tỉ số albumin/creatinin niệu lặp lại. ECG tìm dày thất trái.",
  "Trung bình 24 giờ 141/86. UACR 130 và 142 mg/g cách nhau 4 tháng, eGFR 76, kali 4,3 mmol/L.",
  [
   [
    "Tăng HA ẩn giấu kèm bệnh thận mạn G2A2",
    "HA bình thường cả trong và ngoài viện",
    "Áo choàng trắng"
   ],
   0
  ],
  [
   [
    "Phối hợp ACEi và ARB",
    "Chỉ dựa vào HA phòng khám để trì hoãn",
    "Chọn ACEi hoặc ARB làm nền nếu dung nạp"
   ],
   2
  ],
  "Khởi một thuốc ức chế hệ renin–angiotensin nếu không chống chỉ định, cân nhắc phối hợp chẹn kênh calci theo HA. Giảm muối, lập nhật ký HA.",
  "Kiểm tra creatinin và kali trong 2–4 tuần sau bắt đầu hoặc tăng liều. Đánh giá lại UACR, HA và tụt HA tư thế.",
  "Phòng khám dưới 140/90 nhưng HA 24 giờ tăng. Albumin niệu mức A2 kéo dài trên ba tháng xác lập bệnh thận dù eGFR còn trên 60."
 ],
 [
  "Đau đầu sau khi hết thuốc",
  "Nam 61 tuổi tự ngưng thuốc 10 ngày, đau đầu nhẹ tăng từ từ, không đau ngực, không khó thở hay yếu liệt.",
  "Sau nghỉ HA 204/112, tỉnh, không dấu thần kinh khu trú, đáy mắt không phù gai, phổi trong, mạch hai tay đều.",
  [
   [
    "Đã chắc chắn bệnh não tăng HA",
    "HA tăng nặng cần tìm tổn thương cấp",
    "Sốc tim"
   ],
   1
  ],
  "Con số HA đơn độc không xác định cấp cứu. Hỏi đau đầu sét đánh, giảm thị lực, co giật, thiểu niệu và thuốc làm tăng HA.",
  "Khám lại thần kinh và đáy mắt, ECG, creatinin, điện giải, nước tiểu. Chụp não nếu xuất hiện dấu cảnh báo.",
  "ECG dày thất trái giống cũ, creatinin ổn định, không tiểu máu. Đau đầu hết sau nghỉ, HA còn 192/106, không dấu tổn thương cấp.",
  [
   [
    "Bệnh não tăng HA",
    "Tăng HA nặng chưa có tổn thương cơ quan cấp",
    "Phù phổi do tăng HA"
   ],
   1
  ],
  [
   [
    "Đưa HA về 120 ngay trong giờ đầu",
    "Nifedipine tác dụng nhanh ngậm dưới lưỡi",
    "Khôi phục điều trị uống và hạ từ từ"
   ],
   2
  ],
  "Xác minh đơn cũ, lý do gián đoạn và chống chỉ định. Dùng lại phác đồ uống đã dung nạp, theo dõi đáp ứng trước quyết định ngoại trú.",
  "Tái kiểm sớm trong vài ngày, bảo đảm có thuốc liên tục. Đau ngực, khó thở, lú lẫn hoặc dấu khu trú cần đánh giá cấp ngay.",
  "Dày thất trái có từ trước là tổn thương mạn. Không thấy tổn thương cấp ở não, tim, võng mạc hay thận trong lần đánh giá này."
 ],
 [
  "Đau xuyên ra sau lưng",
  "Nam 64 tuổi tăng HA lâu năm, đau ngực đạt cực đại ngay lúc bắt đầu, lan giữa hai bả vai.",
  "HA phải 216/116, trái 174/96, mạch trái yếu, tim 108, âm thổi tâm trương mới cạnh ức.",
  [
   [
    "Đau ngực ổn định",
    "Đau cơ đơn thuần",
    "Đau ngực cấp kèm bất đối xứng tưới máu"
   ],
   2
  ],
  "Ưu tiên hội chứng động mạch chủ cấp vì đau tối đa ngay đầu, lệch mạch và hở chủ mới. Vẫn phân biệt hội chứng vành cấp.",
  "Kích hoạt ngoại tim mạch, CTA toàn động mạch chủ nếu ổn định để di chuyển. ECG, siêu âm tại giường, nhóm máu và đông máu.",
  "CTA có vạt nội mạc từ động mạch chủ lên tới quai, siêu âm hở chủ nhẹ, chưa chèn ép tim.",
  [
   [
    "Bóc tách động mạch chủ Stanford A",
    "Đau thắt ngực ổn định",
    "Stanford B đơn thuần"
   ],
   0
  ],
  [
   [
    "Giảm lực xé và phẫu thuật cấp cứu",
    "Tiêu sợi huyết ngay",
    "Chỉ dùng giãn mạch đơn độc"
   ],
   0
  ],
  "Monitor động mạch, giảm đau, chẹn beta tĩnh mạch chỉnh liều nếu không chống chỉ định, thêm giãn mạch nếu còn cao. Mục tiêu mạch 60–80, HA tâm thu dưới 120 hoặc thấp nhất vẫn đủ tưới máu. Không trì hoãn mổ.",
  "Theo dõi mạch chi, tri giác, nước tiểu và dấu chèn ép. Tổn thương đoạn lên quyết định phân loại A dù kéo dài xuống dưới.",
  "Chỉ cần có tổn thương động mạch chủ lên đã xếp Stanford A. Chênh mạch gợi ảnh hưởng các nhánh động mạch."
 ],
 [
  "Khó kiểm soát dù dùng ba thuốc",
  "Nữ 39 tuổi dùng đều amlodipine, valsartan và indapamide liều tối đa dung nạp. Có yếu cơ, trước dùng lợi tiểu từng hạ kali.",
  "HA 166/102, BMI 24, không dấu quá tải. Kỹ thuật đo đúng, nhật ký cấp thuốc phù hợp.",
  [
   [
    "Cơn phù phổi cấp",
    "Áo choàng trắng đã xác định",
    "Nghi tăng HA kháng trị có căn nguyên thứ phát"
   ],
   2
  ],
  "Hạ kali tự phát trước điều trị gợi cường aldosterone nguyên phát. Rà thuốc, cam thảo, bệnh thận và ngưng thở khi ngủ.",
  "Đo HA 24 giờ, điện giải, ECG. Sửa hạ kali và xử lý thuốc gây nhiễu an toàn trước đo aldosterone và renin.",
  "HA 24 giờ 152/96. Kali ban đầu 3,0 mmol/L. Sau hiệu chỉnh, renin bị ức chế, aldosterone cao, nghiệm pháp xác nhận dương tính.",
  [
   [
    "Tăng HA nguyên phát đơn thuần",
    "Hạ kali chỉ do lợi tiểu",
    "Tăng HA do cường aldosterone nguyên phát"
   ],
   2
  ],
  [
   [
    "Đánh giá khả năng tiết một bên trước mổ",
    "Mổ theo bên có nốt trên CT bất kỳ",
    "Chỉ bổ sung kali dài hạn"
   ],
   0
  ],
  "Theo dõi ECG và bù kali theo mức thiếu. CT thượng thận và lấy máu tĩnh mạch thượng thận nếu dự kiến mổ. Cân nhắc kháng aldosterone nếu tiết hai bên hoặc không mổ.",
  "Theo dõi HA, kali và creatinin sau chỉnh thuốc. Hình ảnh nốt đơn độc không xác định chắc bên tiết hormon.",
  "Renin bị ức chế trong khi aldosterone cao không thích hợp sau sửa kali. Nghiệm pháp xác nhận củng cố căn nguyên nội tiết."
 ],
 [
  "Khó thở và hồi hộp",
  "Nữ 46 tuổi từng thấp khớp lúc nhỏ, khó thở khi đi một đoạn ngắn, gần đây hồi hộp liên tục.",
  "Mạch không đều 118, HA 114/70, T1 đanh, clắc mở van sau T2 và rung tâm trương ở mỏm khi nghiêng trái.",
  [
   [
    "Hở van động mạch phổi đơn độc",
    "Tắc đường ra thất trái",
    "Cản trở đổ đầy thất trái kèm loạn nhịp"
   ],
   2
  ],
  "Nghi hẹp hai lá hậu thấp. Phân biệt u nhầy nhĩ trái. Tần số nhanh rút ngắn tâm trương làm tăng áp nhĩ trái.",
  "ECG, siêu âm qua thành ngực đo diện tích van và áp lực phổi, siêu âm qua thực quản tìm huyết khối trước nong.",
  "Rung nhĩ. Dính mép van, diện tích 1,0 cm², hở hai lá nhẹ, hình thái thuận lợi, không huyết khối nhĩ trái.",
  [
   [
    "Hở hai lá nguyên phát nặng",
    "Hẹp chủ nặng",
    "Hẹp hai lá hậu thấp có triệu chứng kèm rung nhĩ"
   ],
   2
  ],
  [
   [
    "Dùng DOAC thay kháng vitamin K thường quy",
    "Chỉ theo dõi mỗi năm",
    "Kháng vitamin K và đánh giá nong van bằng bóng"
   ],
   2
  ],
  "Kiểm soát tần số nếu huyết động cho phép, lợi tiểu nếu ứ dịch. Kháng vitamin K chỉnh theo INR 2–3. Hội chẩn nong vì dính mép, không huyết khối và hở van chỉ ở mức nhẹ.",
  "Kiểm tra INR, xuất huyết, khó thở và mức hở sau nong. Nguy cơ thuyên tắc cao ngay cả khi triệu chứng giảm.",
  "Diện tích van dưới 1,5 cm² với dính mép phù hợp hẹp hai lá hậu thấp có ý nghĩa. Rung nhĩ nhanh làm giảm thêm thời gian đổ đầy."
 ],
 [
  "Ngất trên cầu thang",
  "Nam 77 tuổi đau ngực và ngất khi leo cầu thang, gần đây giảm khả năng gắng sức.",
  "HA 108/74, mạch cảnh nhỏ lên chậm, thổi tống máu liên sườn II phải lan hai động mạch cảnh.",
  [
   [
    "Tắc đường ra thất trái có triệu chứng",
    "Trào ngược dạ dày",
    "Hẹp van hai lá đơn thuần"
   ],
   0
  ],
  "Nghi hẹp chủ. Phân biệt bệnh cơ tim phì đại tắc nghẽn và bệnh vành đồng mắc. Không thử gắng sức ở ca đang có triệu chứng này.",
  "Siêu âm Doppler đo vận tốc tối đa, chênh áp trung bình, diện tích van và EF. ECG, khảo sát bệnh vành trước can thiệp.",
  "Van chủ vôi hóa, Vmax 4,6 m/s, chênh áp trung bình 51 mmHg, diện tích 0,72 cm², EF 60%.",
  [
   [
    "Hẹp chủ nhẹ vì EF bảo tồn",
    "Hẹp chủ nặng chênh áp cao có triệu chứng",
    "Hở chủ mạn đơn thuần"
   ],
   1
  ],
  [
   [
    "Đánh giá thay van sớm qua Heart Team",
    "Đợi EF dưới 35%",
    "Nghiệm pháp gắng sức để tái tạo ngất"
   ],
   0
  ],
  "Theo dõi nhịp, tránh tụt HA và giảm tiền tải quá mức. Đánh giá giải phẫu, nguy cơ phẫu thuật và nguyện vọng để chọn thay van qua catheter hoặc mổ.",
  "Ngất khi gắng sức là dấu tiên lượng xấu. EF còn bảo tồn không loại chỉ định can thiệp khi hẹp nặng có triệu chứng.",
  "Vận tốc trên 4 m/s, chênh áp trung bình trên 40 mmHg và diện tích dưới 1 cm² cùng xác nhận hẹp nặng."
 ],
 [
  "Tiếng thổi lan ra nách",
  "Nữ 56 tuổi giảm sức đi bộ trong 6 tháng, khó thở về đêm, không tiền sử nhồi máu.",
  "Mỏm tim lệch trái, thổi toàn tâm thu ở mỏm lan nách, T3, ran đáy phổi.",
  [
   [
    "Hội chứng màng ngoài tim",
    "Cản trở van ba lá",
    "Quá tải thể tích buồng tim trái"
   ],
   2
  ],
  "Nghi hở hai lá mạn. Phân biệt hở cơ năng do giãn thất với tổn thương lá van nguyên phát.",
  "Siêu âm đánh giá lá van, dây chằng, thể tích phụt ngược, đường kính cuối tâm thu và EF. Siêu âm thực quản để lập kế hoạch sửa.",
  "Sa P2, dòng hở lệch tâm, EROA 45 mm², thể tích hở 68 mL, LVESD 43 mm, EF 57%, nguy cơ mổ thấp.",
  [
   [
    "Hở hai lá nguyên phát nặng do sa lá sau",
    "Hẹp hai lá hậu thấp",
    "Hở hai lá nhẹ chức năng"
   ],
   0
  ],
  [
   [
    "Nong van hai lá",
    "Đánh giá phẫu thuật sửa van nếu dự kiến bền",
    "Chờ EF dưới 40% mới can thiệp"
   ],
   1
  ],
  "Lợi tiểu giảm sung huyết, chuyển nhóm van tim đánh giá sửa van. EF 57% đã đáng lo trong hở hai lá nặng do thất tống một phần máu vào nhĩ áp thấp.",
  "Theo dõi EF, LVESD, rung nhĩ và áp lực động mạch phổi. Trì hoãn có thể làm rối loạn chức năng thất không hồi phục.",
  "Sa lá van là tổn thương nguyên phát. Diện tích lỗ hở hiệu dụng và thể tích hở đều trong vùng nặng, kèm giãn thất."
 ],
 [
  "Cảm giác mạch đập mạnh",
  "Nam 49 tuổi biết van chủ hai mảnh, gần đây khó thở khi đi nhanh và thấy mạch đập mạnh ở cổ.",
  "HA 158/52, mạch nảy mạnh chìm nhanh, thổi đầu tâm trương giảm dần cạnh ức trái rõ khi cúi ra trước cuối thì thở ra.",
  [
   [
    "Hẹp chủ lưu lượng thấp",
    "Chèn ép tim",
    "Hiệu áp rộng kèm dòng phụt ngược tâm trương"
   ],
   2
  ],
  "Nghĩ hở chủ mạn. Phân biệt hở van phổi. Hiệu áp rộng do thể tích tống máu tăng và dòng ngược trong tâm trương.",
  "Siêu âm Doppler van, kích thước thất trái và gốc chủ. Đo động mạch chủ lên bằng CT hoặc MRI nếu cần.",
  "Dòng ngược toàn tâm trương ở chủ xuống, vena contracta 7 mm, thất trái giãn, EF 49%, van chủ hai mảnh.",
  [
   [
    "Hẹp chủ nhẹ",
    "Hở ba lá đơn thuần",
    "Hở chủ mạn nặng có triệu chứng"
   ],
   2
  ],
  [
   [
    "Hội chẩn phẫu thuật van và đánh giá động mạch chủ",
    "Chỉ điều trị HA rồi hẹn sau hai năm",
    "Nong van bằng bóng"
   ],
   0
  ],
  "Kiểm soát HA nếu dung nạp, lợi tiểu nếu sung huyết. Chuyển phẫu thuật đánh giá thay hoặc sửa van và nhu cầu xử trí động mạch chủ kèm theo.",
  "Theo dõi kích thước chủ lên, EF và triệu chứng. Khuyến nghị khảo sát van và động mạch chủ ở thân nhân bậc một.",
  "Dòng đảo chiều toàn tâm trương và bề rộng dòng hở trên 6 mm cùng ủng hộ hở nặng. Thất giãn phù hợp quá trình mạn."
 ],
 [
  "Khó thở đột ngột ngày thứ tư",
  "Nam 67 tuổi ngày thứ tư sau nhồi máu thành dưới, đột ngột khó thở dữ dội, khạc bọt hồng.",
  "HA 80/56, SpO₂ 82%, ran lan tỏa, thổi tâm thu mới nhưng nhỏ tại mỏm, chi lạnh.",
  [
   [
    "Khó thở ổn định sau nằm lâu",
    "Tăng HA đơn thuần",
    "Phù phổi và sốc sau nhồi máu"
   ],
   2
  ],
  "Nghi biến chứng cơ học. Phân biệt đứt cơ nhú, thủng vách liên thất và vỡ thành tự do. Âm thổi nhỏ không loại hở cấp nặng.",
  "Hồi sức song song siêu âm Doppler tại giường. Siêu âm thực quản khẩn nếu hình ảnh chưa rõ. Khí máu, lactate, nhóm máu.",
  "Lá hai lá lật, đầu cơ nhú sau trong di động, dòng hở lớn lệch tâm vào nhĩ trái chưa giãn, không luồng qua vách hay dịch màng tim.",
  [
   [
    "Hở hai lá cấp nặng do đứt cơ nhú",
    "Thủng vách liên thất",
    "Chèn ép tim do vỡ thành tự do"
   ],
   0
  ],
  [
   [
    "Chỉ dùng lợi tiểu uống",
    "Giãn mạch liều cao dù đang sốc",
    "Hồi sức và phẫu thuật cấp cứu"
   ],
   2
  ],
  "Hỗ trợ oxy và đường thở, monitor động mạch, vận mạch theo tưới máu tại hồi sức. Kích hoạt ngoại tim mạch ngay, cân nhắc hỗ trợ tuần hoàn làm cầu nối.",
  "Theo dõi lactate, nước tiểu và oxy hóa liên tục. Nhĩ trái chưa kịp giãn nên áp lực phổi tăng rất nhanh.",
  "Đầu cơ nhú di động, lá van lật và dòng phụt vào nhĩ trái xác định cơ chế. Không thấy luồng thông qua vách."
 ],
 [
  "Thức giấc vì ngạt thở",
  "Nam 66 tuổi tăng HA bỏ thuốc, đột ngột khó thở phải ngồi dậy. Chưa dùng lợi tiểu quai.",
  "HA 210/116, thở 34, SpO₂ 83%, vã mồ hôi, còn tỉnh, ran ẩm hai phổi, chi ấm.",
  [
   [
    "Sốc giảm thể tích",
    "Tăng HA không tổn thương cấp",
    "Suy hô hấp cấp kèm sung huyết phổi"
   ],
   2
  ],
  "Nghĩ phù phổi cấp do tăng hậu tải. Tìm thiếu máu cơ tim và hở van cấp. Không chờ X-quang mới hỗ trợ thở.",
  "Monitor, khí máu, ECG, troponin nối tiếp, siêu âm tim phổi, creatinin và điện giải.",
  "B-lines lan tỏa hai bên, thất trái phì đại, EF 55%, áp lực đổ đầy tăng, không hở van cấp, troponin không tăng động học.",
  [
   [
    "Viêm phổi thùy đơn thuần",
    "Phù phổi cấp do tăng HA cấp cứu",
    "Tràn khí màng phổi áp lực"
   ],
   1
  ],
  [
   [
    "Chỉ cho thuốc uống và theo dõi tại nhà",
    "Truyền nhanh 2 lít dịch",
    "Hỗ trợ thở áp lực dương và giảm hậu tải có kiểm soát"
   ],
   2
  ],
  "Tư thế ngồi, oxy và CPAP nếu bảo vệ được đường thở. Nitroglycerin truyền tĩnh mạch chỉnh theo HA nếu không chống chỉ định. Nếu quá tải dịch, có thể khởi furosemide 20–40 mg tĩnh mạch ở người chưa dùng lợi tiểu quai.",
  "Theo dõi HA sát, SpO₂, công thở, nước tiểu và kali. Mệt cơ hoặc giảm tri giác cần đánh giá đặt nội khí quản ngay.",
  "Thiếu oxy và sung huyết phổi là tổn thương cơ quan cấp. EF bảo tồn không loại trừ tăng áp lực đổ đầy cấp tính."
 ],
 [
  "Tăng bốn ký trong một tuần",
  "Nam 70 tuổi suy tim EF giảm, dùng furosemide 40 mg uống mỗi sáng. Ăn mặn, bỏ thuốc vài ngày, phù chân và khó thở khi nằm.",
  "HA 126/78, SpO₂ 95%, tĩnh mạch cổ nổi, ran đáy, phù hai chân, chi ấm, tỉnh.",
  [
   [
    "Sung huyết còn tưới máu tốt",
    "Sốc tắc nghẽn",
    "Giảm tưới máu không sung huyết"
   ],
   0
  ],
  "Nghĩ đợt mất bù do gián đoạn điều trị. Tìm thêm nhiễm trùng, loạn nhịp, thiếu máu cơ tim và suy thận.",
  "ECG, X-quang, siêu âm tim, natri, kali, creatinin, CTM, troponin, định lượng peptide lợi niệu nếu cần.",
  "EF 32%, sung huyết phổi, nhịp xoang, kali 4,1 mmol/L, eGFR 61, không bằng chứng vành cấp.",
  [
   [
    "Sốc tim",
    "Suy tim thể lạnh khô",
    "Suy tim EF giảm mất bù thể ấm ướt"
   ],
   2
  ],
  [
   [
    "Lợi tiểu quai tĩnh mạch rồi đánh giá đáp ứng",
    "Khởi thuốc tăng co bóp thường quy",
    "Truyền dịch nhanh thường quy"
   ],
   0
  ],
  "Ví dụ ban đầu furosemide 40 mg tĩnh mạch một lần, đo nước tiểu theo giờ. Điều chỉnh theo đáp ứng và chức năng thận. Ghi cân nặng và cân bằng dịch hằng ngày.",
  "Đánh giá lợi niệu trong những giờ đầu, kiểm tra Na, K và creatinin. Trước ra viện chuyển đường uống, xử lý nguyên nhân bỏ thuốc và hẹn tái khám sớm.",
  "Tĩnh mạch cổ nổi và phù cho thấy ứ dịch. Chi ấm, HA và tri giác bảo tồn gợi tưới máu còn tốt."
 ],
 [
  "Lạnh đầu chi và tiểu ít",
  "Nữ 64 tuổi bệnh cơ tim giãn, khó thở tăng và tiểu rất ít từ sáng.",
  "HA 76/48, mạch 122, lơ mơ, chi lạnh, tĩnh mạch cổ nổi và ran hai đáy.",
  [
   [
    "Mất nước không sung huyết",
    "Giảm tưới máu kèm sung huyết",
    "Ứ dịch đơn thuần còn bù"
   ],
   1
  ],
  "Nghi sốc tim thể lạnh ướt. Cần loại chèn ép tim, thuyên tắc phổi lớn, thiếu máu cơ tim và nhiễm trùng.",
  "Hồi sức đồng thời ECG, khí máu, lactate, siêu âm tại giường, troponin, chức năng gan thận, điện giải.",
  "Lactate 5,1 mmol/L, EF 18%, giảm động toàn bộ, thất phải không giãn, không dịch màng tim, phổi nhiều B-lines.",
  [
   [
    "Cơn tăng HA biến chứng",
    "Sốc giảm thể tích đơn thuần",
    "Sốc tim do suy bơm thất trái nặng"
   ],
   2
  ],
  [
   [
    "Nitrate liều cao ngay",
    "Hồi sức duy trì tưới máu và tìm nguyên nhân đảo ngược",
    "Tăng liều chẹn beta trong sốc"
   ],
   1
  ],
  "Kích hoạt nhóm sốc tim, hỗ trợ hô hấp, theo dõi động mạch. Cân nhắc norepinephrine truyền chỉnh theo tưới máu, thêm tăng co bóp nếu cung lượng còn thấp sau phục hồi HA. Tránh bù dịch lớn.",
  "Đánh giá lại tri giác, lactate, nước tiểu, huyết động và nhu cầu hỗ trợ tuần hoàn nếu không cải thiện.",
  "Lạnh chi, thiểu niệu, lơ mơ và lactate cao xác nhận giảm tưới máu. Siêu âm cho thấy suy bơm trái nặng."
 ],
 [
  "Khó thở khi đi chợ",
  "Nữ 73 tuổi béo phì, tăng HA và đái tháo đường, nhiều tháng hụt hơi khi đi bộ, đôi khi khó thở lúc nằm.",
  "HA 146/84, mạch 82 đều, SpO₂ 96%, phù nhẹ, tĩnh mạch cổ tăng.",
  [
   [
    "Đau ngực cấp điển hình",
    "Sốc tim",
    "Khó thở gắng sức kèm dấu ứ dịch"
   ],
   2
  ],
  "Nghĩ suy tim nhưng phải phân biệt thiếu máu, bệnh phổi và ít vận động. EF bình thường đơn độc không đủ chẩn đoán.",
  "CTM, ECG, NT-proBNP, siêu âm tim đánh giá nhĩ trái, phì đại thất, E/e′ và bệnh van. Kiểm tra thận.",
  "Hb bình thường, nhịp xoang, NT-proBNP 680 pg/mL, EF 62%, nhĩ trái giãn, E/e′ trung bình 17, thất trái phì đại, không bệnh van đáng kể.",
  [
   [
    "Suy tim EF bảo tồn có bằng chứng tăng áp lực đổ đầy",
    "Suy tim EF giảm",
    "Loại trừ suy tim vì EF trên 50%"
   ],
   0
  ],
  [
   [
    "Đặt máy tái đồng bộ vì khó thở",
    "Giảm ứ dịch, cân nhắc SGLT2i và kiểm soát bệnh kèm",
    "Chỉ theo dõi EF"
   ],
   1
  ],
  "Điều chỉnh lợi tiểu theo ứ dịch, đánh giá eGFR và chống chỉ định trước SGLT2i. Kiểm soát HA, đường huyết, cân nặng và phục hồi vận động.",
  "Theo dõi cân nặng, HA tư thế và chức năng thận. Nếu khó thở không tương xứng, đánh giá thêm bệnh phổi và thiếu máu cơ tim.",
  "Triệu chứng kèm EF từ 50% trở lên, nhĩ trái giãn, E/e′ tăng và peptide lợi niệu cao cùng hỗ trợ chẩn đoán."
 ],
 [
  "Tái khám sau xuất viện",
  "Nam 55 tuổi bệnh cơ tim giãn, nay ổn định, khó thở khi leo hai tầng. Đang dùng enalapril và furosemide, không phù.",
  "HA 118/72, mạch xoang 76, phổi trong, chi ấm, không tĩnh mạch cổ nổi.",
  [
   [
    "Phù phổi cấp",
    "Sốc tim tiềm ẩn đã xác định",
    "Suy tim mạn còn triệu chứng, hiện không sung huyết"
   ],
   2
  ],
  "Ưu tiên tối ưu điều trị cải thiện tiên lượng thay vì tăng lợi tiểu khi đã hết ứ dịch. Rà thuốc, tuân thủ và chống chỉ định.",
  "Siêu âm tim, ECG đo QRS, kali, creatinin, eGFR, ferritin và độ bão hòa transferrin.",
  "EF 30%, QRS 98 ms, eGFR 72, kali 4,2 mmol/L, không tiền sử phù mạch.",
  [
   [
    "Suy tim EF bảo tồn",
    "Suy tim NYHA IV",
    "Suy tim EF giảm mạn ổn định NYHA II"
   ],
   2
  ],
  [
   [
    "Phối hợp enalapril đồng thời sacubitril/valsartan",
    "Tăng lợi tiểu đến khi tụt HA",
    "Triển khai bốn nhóm nền theo dung nạp"
   ],
   2
  ],
  "Nếu chuyển ARNI, ngừng enalapril ít nhất 36 giờ trước liều đầu. Bổ sung chẹn beta có bằng chứng khi ổn định, MRA và SGLT2i theo chức năng thận, kali và HA. Lợi tiểu theo sung huyết.",
  "Theo dõi HA, mạch, kali và creatinin sớm sau chỉnh thuốc. Đánh giá lại EF sau ít nhất 3 tháng điều trị tối ưu để xem xét dự phòng đột tử.",
  "EF dưới 40% thuộc nhóm giảm. Triệu chứng khi hoạt động thường ngày nhưng dễ chịu lúc nghỉ gợi NYHA II."
 ],
 [
  "Đau ngực trong giờ đầu",
  "Nam 54 tuổi hút thuốc, đau ép sau xương ức lan tay trái liên tục 50 phút, buồn nôn. Không dị ứng aspirin hay xuất huyết.",
  "HA 138/84, mạch 92, SpO₂ 97%, hai mạch đều, không ran, không âm thổi mới.",
  [
   [
    "Đau ổn định khi gắng sức",
    "Đau ngực cấp nghi thiếu máu cơ tim",
    "Đau thành ngực điển hình"
   ],
   1
  ],
  "Ưu tiên hội chứng vành cấp. Sàng lọc bóc tách và thuyên tắc phổi trước thuốc chống huyết khối. Không chờ men tim để ghi ECG.",
  "ECG trong 10 phút, monitor, đường truyền, lấy hs-cTn, CTM, creatinin, điện giải và đông máu song song.",
  "ST mới chênh lên 3 mm V2–V4, chênh xuống đối ứng DIII, aVF. hs-cTn đầu chưa tăng. Dự kiến tới lúc dây dẫn qua tổn thương 65 phút.",
  [
   [
    "Đau thắt ngực ổn định",
    "STEMI thành trước giờ đầu Killip I",
    "Loại trừ nhồi máu vì troponin âm"
   ],
   1
  ],
  [
   [
    "Kích hoạt PCI tiên phát ngay",
    "Chờ troponin lần hai",
    "Chọn tiêu sợi huyết dù PCI kịp thời"
   ],
   0
  ],
  "Kích hoạt phòng can thiệp. Aspirin 300 mg nhai một lần nếu không chống chỉ định. Kháng P2Y12 và kháng đông theo chiến lược PCI và nguy cơ chảy máu. Không cần oxy thường quy khi SpO₂ 97%.",
  "Theo dõi nhịp thất, tái đau, ST sau tái tưới máu, dấu suy tim và chảy máu. Siêu âm đánh giá EF trước xuất viện.",
  "ST lên ở các chuyển đạo trước liên tiếp kèm hình ảnh đối ứng và cơn đau điển hình. Không có dấu suy tim trên khám nên Killip I."
 ],
 [
  "Đau thượng vị và choáng",
  "Nam 63 tuổi đái tháo đường, đau vùng thượng vị kèm vã mồ hôi hai giờ, không nôn máu.",
  "HA 84/56, mạch 48, tĩnh mạch cổ nổi, phổi trong, da lạnh.",
  [
   [
    "Khó tiêu đơn thuần",
    "Tụt HA với áp lực tĩnh mạch tăng và phổi trong",
    "Sung huyết phổi nặng"
   ],
   1
  ],
  "Nghĩ suy thất phải cấp do nhồi máu dưới. Phân biệt thuyên tắc phổi và chèn ép. Không dùng nitrate lúc tụt HA.",
  "ECG 12 chuyển đạo kèm V3R–V4R ngay. Siêu âm tại giường, troponin, điện giải và lactate không làm chậm tái tưới máu.",
  "ST lên DII, DIII, aVF, DIII cao hơn DII, ST xuống aVL. V4R lên 2 mm, thất phải giảm động, không tràn dịch màng tim.",
  [
   [
    "Viêm màng ngoài tim lan tỏa",
    "STEMI thành dưới có tổn thương thất phải",
    "STEMI trước đơn độc"
   ],
   1
  ],
  [
   [
    "Lợi tiểu mạnh thường quy",
    "Nitrate dưới lưỡi ngay",
    "PCI khẩn và bảo toàn tiền tải phù hợp"
   ],
   2
  ],
  "Kích hoạt PCI, kháng huyết khối theo quy trình. Theo dõi block. Đánh giá thể tích bằng siêu âm, chỉ thử lượng dịch nhỏ khi có bằng chứng thiếu tiền tải, đánh giá lại ngay. Hỗ trợ vận mạch nếu cần.",
  "Theo dõi HA, sung huyết, nhịp chậm và nước tiểu. Tụt HA có thể nặng thêm khi giảm tiền tải đột ngột.",
  "ST lên ở nhóm dưới kèm V4R gợi tổn thương thất phải. Phổi trong dù cổ nổi và HA thấp phù hợp giảm đổ đầy thất trái."
 ],
 [
  "Đau ngực đã dịu khi đến viện",
  "Nữ 69 tuổi đái tháo đường, đau ngực khi nghỉ 40 phút rồi giảm dần. Không sốt, không xuất huyết.",
  "HA 132/76, mạch 82, SpO₂ 98%, không dấu suy tim, hiện hết đau.",
  [
   [
    "Đau ngực khi nghỉ nghi hội chứng vành cấp",
    "Đau thành ngực do ấn",
    "Đau gắng sức ổn định nhiều năm"
   ],
   0
  ],
  "Phân biệt NSTEMI với đau thắt ngực không ổn định bằng động học troponin và dấu thiếu máu. Tìm thiếu máu, nhiễm trùng hay nhịp nhanh gây mất cân bằng cung cầu.",
  "ECG nối tiếp, hs-cTn theo bộ xét nghiệm, CTM, creatinin, siêu âm tim và phân tầng GRACE.",
  "ST chênh xuống mới V4–V6 khi đau rồi hồi phục. hs-cTn 19 → 146 ng/L sau 2 giờ, bách phân vị 99 là 14. Không yếu tố mất cân bằng rõ.",
  [
   [
    "Đau thắt ngực không ổn định",
    "NSTEMI nguy cơ cao nghi type 1",
    "Tăng troponin mạn ổn định"
   ],
   1
  ],
  [
   [
    "Điều trị kháng huyết khối và chiến lược xâm lấn nội viện",
    "Cho về vì đã hết đau",
    "Tiêu sợi huyết thường quy"
   ],
   0
  ],
  "Monitor, aspirin nếu phù hợp và kháng đông theo chức năng thận, kế hoạch can thiệp. Cân nhắc chụp sớm trong 24 giờ. Không nạp P2Y12 thường quy trước biết giải phẫu nếu dự kiến xâm lấn sớm.",
  "Tái đau kháng trị, sốc, loạn nhịp đe dọa tính mạng hoặc suy tim do thiếu máu tiếp diễn chuyển sang chiến lược tức thì.",
  "Troponin tăng động học vượt bách phân vị 99 kèm ST xuống mới và đau kiểu thiếu máu. Không có ST lên dai dẳng."
 ],
 [
  "Hình ảnh soi gương",
  "Nam 58 tuổi đau ngực lan vai trái liên tục 90 phút, buồn nôn, ECG ban đầu không thấy ST lên ở các chuyển đạo chuẩn.",
  "HA 122/80, mạch 88, SpO₂ 96%, còn đau, không ran.",
  [
   [
    "Thiếu máu cơ tim đang tiếp diễn",
    "Đã loại trừ tắc vành",
    "Đau màng phổi điển hình"
   ],
   0
  ],
  "Chuyển đạo trước có thể phản chiếu tổn thương thành sau. Phân biệt thiếu máu dưới nội tâm mạc và hình thái block nhánh phải.",
  "Xem kỹ ST, R, T ở V1–V3. Ghi V7–V9 cùng mặt phẳng ngang V6, ECG nối tiếp, hs-cTn và siêu âm.",
  "V1–V3 ST xuống ngang, R cao và T dương. V7–V9 ST lên 1 mm ở ba chuyển đạo liên tiếp.",
  [
   [
    "Block nhánh phải đơn thuần",
    "ECG bình thường",
    "Nhồi máu cơ tim thành sau cấp có ST chênh lên ở chuyển đạo sau"
   ],
   2
  ],
  [
   [
    "Chờ xuất hiện sóng Q",
    "Chờ nghiệm pháp gắng sức",
    "Kích hoạt tái tưới máu khẩn"
   ],
   2
  ],
  "Kích hoạt PCI tiên phát nếu kịp thời, monitor và kháng huyết khối theo phác đồ. Gửi kèm bản ECG chuyển đạo sau, không chờ troponin.",
  "Đánh giá giảm đau và ST, theo dõi loạn nhịp và hở hai lá cấp nếu xuất hiện phù phổi hoặc âm thổi mới.",
  "ST xuống V1–V3 là hình ảnh gương. ST lên ở V7–V9 ghi trực tiếp vùng thành sau xác nhận hướng chẩn đoán."
 ],
 [
  "Cơn đau ngày càng dày",
  "Nữ 64 tuổi từng đau khi đi xa, nay đau cả lúc nằm. Trong viện tái đau kéo dài dù đã điều trị chống thiếu máu phù hợp.",
  "HA 112/70, mạch 98, SpO₂ 96%, còn đau 8/10 và vã mồ hôi.",
  [
   [
    "Triệu chứng tiêu hóa đơn thuần",
    "Đau khi nghỉ kháng trị",
    "Đau ổn định mức nhẹ"
   ],
   1
  ],
  "Tần suất tăng và ngưỡng gắng sức giảm là dấu bất ổn. Đau dai dẳng có thể đòi hỏi can thiệp ngay cả trước khi troponin tăng.",
  "ECG trong cơn và so với lúc hết đau, hs-cTn nối tiếp, monitor, siêu âm và xét nghiệm chuẩn bị can thiệp.",
  "ST xuống động học DI, aVL, V4–V6, không ST lên dai dẳng. hs-cTn lúc đầu dưới ngưỡng, mẫu sau đang chờ. Vẫn đau.",
  [
   [
    "Hội chứng vành cấp không ST lên nguy cơ rất cao",
    "NSTEMI đã xác nhận bằng men tim",
    "Hội chứng vành mạn ổn định"
   ],
   0
  ],
  [
   [
    "Chụp động mạch vành ngay",
    "Chờ đủ hai mẫu mới quyết định",
    "Hẹn CT vành ngoại trú"
   ],
   0
  ],
  "Kích hoạt can thiệp tức thì do đau kháng trị. Monitor, đường truyền, aspirin và kháng đông nếu không chống chỉ định. Không trì hoãn vì chờ phân loại NSTEMI hay đau thắt ngực không ổn định.",
  "Theo dõi biến động ST, huyết động, loạn nhịp và troponin. Phân loại chẩn đoán cuối cùng bằng diễn tiến, dấu tổn thương cơ tim và kết quả chụp.",
  "Đau dai dẳng dù điều trị là tiêu chí nguy cơ rất cao. Chưa thể gọi NSTEMI khi chưa chứng minh tổn thương cơ tim cấp."
 ],
 [
  "Đau khi đi lên dốc",
  "Nam 55 tuổi hút thuốc, 4 tháng nay đau ép ngực khi đi nhanh lên dốc, hết sau nghỉ 3 phút, không thay đổi ngưỡng đau.",
  "HA 134/78, mạch 68 đều, khám tim phổi bình thường, không đau khi ấn.",
  [
   [
    "Đau khi nghỉ tiến triển",
    "Đau kiểu màng phổi",
    "Đau ngực gắng sức ổn định"
   ],
   2
  ],
  "Đau sau ức, khởi khi gắng sức và giảm khi nghỉ gợi thiếu máu cơ tim. Hỏi khó thở, thiếu máu và yếu tố nguy cơ trước ước tính khả năng bệnh vành.",
  "ECG nghỉ, CTM, lipid, HbA1c, eGFR, siêu âm tim. Khả năng lâm sàng thấp đến trung bình, chọn CT mạch vành nếu chất lượng dự kiến tốt.",
  "ECG nghỉ bình thường, EF 61%, eGFR 85. CT thấy hẹp 60% đoạn giữa LAD, không tổn thương thân chung.",
  [
   [
    "Không có bệnh vì ECG nghỉ bình thường",
    "Đã chắc chắn cần stent ngay",
    "Bệnh vành mạn có hẹp trung gian chưa rõ ý nghĩa chức năng"
   ],
   2
  ],
  [
   [
    "Đặt stent chỉ dựa vào con số 60%",
    "Đánh giá thiếu máu chức năng nếu ảnh hưởng quyết định tái thông",
    "Tiêu sợi huyết"
   ],
   1
  ],
  "Kiểm soát yếu tố nguy cơ, statin và thuốc chống đau phù hợp. Chọn siêu âm tim gắng sức hoặc hình ảnh tưới máu. Nếu chụp xâm lấn, cân nhắc FFR hoặc iFR trước can thiệp.",
  "Ghi ngưỡng gắng sức và tần suất cơn. Đau lúc nghỉ hoặc tăng nhanh cần đánh giá theo hướng cấp.",
  "CT mô tả giải phẫu. Hẹp 60% chưa cho biết mức giảm lưu lượng khi gắng sức."
 ],
 [
  "Cơn đau và mạch chậm",
  "Nam 68 tuổi bệnh vành đã xác lập, còn đau khi leo hai tầng, hết khi nghỉ. Đang dùng bisoprolol, gần đây mệt.",
  "HA 148/82, mạch 49 đều, không ngất, không phù. Không đau lúc khám.",
  [
   [
    "Phù phổi cấp",
    "Nhịp nhanh mất kiểm soát",
    "Đau gắng sức kèm giới hạn do nhịp chậm"
   ],
   2
  ],
  "Phân biệt tác dụng chẹn beta với bệnh nút xoang. Xác định chỉ định khác của chẹn beta trước khi thay đổi.",
  "ECG kiểm tra PR và block, siêu âm EF, rà thuốc phối hợp. Holter nếu triệu chứng không tương ứng.",
  "Xoang 48, PR 220 ms, EF 60%. Không nhồi máu gần đây, không chỉ định bắt buộc khác của chẹn beta.",
  [
   [
    "Đau thắt ngực ổn định kèm chậm xoang có thể do thuốc",
    "Nhịp nhanh trên thất",
    "Block nhĩ thất hoàn toàn"
   ],
   0
  ],
  [
   [
    "Xem lại liều chẹn beta và cân nhắc amlodipine",
    "Tăng gấp đôi chẹn beta",
    "Thêm verapamil vào bisoprolol"
   ],
   0
  ],
  "Giảm chẹn beta có kế hoạch theo mạch và triệu chứng, tránh ngưng đột ngột. Cân nhắc amlodipine 5 mg uống mỗi ngày nếu phù hợp. Duy trì dự phòng biến cố.",
  "Kiểm tra HA, mạch, mệt, phù mắt cá và số cơn. Nhịp chậm vẫn có triệu chứng sau chỉnh thuốc cần khảo sát thêm.",
  "P xoang vẫn dẫn xuống thất theo tỉ lệ 1:1. PR dài và nhịp thấp phù hợp tác dụng chậm dẫn truyền của thuốc."
 ],
 [
  "Thức giấc lúc gần sáng",
  "Nam 48 tuổi hút thuốc, nhiều tuần đau ngực lúc 4 giờ sáng, giữa các cơn vận động bình thường. Đã được đánh giá cấp khi đau.",
  "Hiện hết đau, HA 126/74, mạch 70, khám tim bình thường.",
  [
   [
    "Đau ngực lúc nghỉ theo chu kỳ",
    "Đau cơ chỉ khi vận động tay",
    "Đau gắng sức ngưỡng cố định"
   ],
   0
  ],
  "Phải loại hội chứng vành cấp trước. Đau gần sáng và ngưỡng gắng sức thay đổi gợi cơ chế co thắt hơn hẹp cố định.",
  "ECG trong cơn, hs-cTn nối tiếp, chụp vành. Khi ổn định và có chỉ định, làm nghiệm pháp kích thích tại trung tâm có kinh nghiệm.",
  "ST lên thoáng qua lúc đau rồi hết sau nitrate, troponin không tăng. Không hẹp cố định đáng kể. Acetylcholine gây co thắt trên 90% kèm đau và biến đổi ECG.",
  [
   [
    "Đau thắt ngực do co thắt vành thượng tâm mạc",
    "Đau không do tim đã xác định",
    "Hẹp cố định thân chung"
   ],
   0
  ],
  [
   [
    "Chẹn kênh calci và cai thuốc lá",
    "Đặt stent khi không có hẹp cố định",
    "Chẹn beta không chọn lọc đơn trị"
   ],
   0
  ],
  "Chọn chẹn kênh calci nếu dung nạp, lập kế hoạch nitrate tác dụng ngắn cắt cơn khi HA cho phép và không dùng thuốc ức chế PDE5 gần đây. Tránh chất kích thích.",
  "Theo dõi cơn đêm và ngất. Đau kéo dài hoặc khác thường cần đánh giá cấp, không tự quy mọi cơn cho co thắt.",
  "Đau tái hiện đồng thời co thắt trên 90% và biến đổi ECG là ba dữ kiện then chốt."
 ],
 [
  "Vẫn đau sau chụp vành",
  "Nữ 59 tuổi tăng HA và đái tháo đường, đau ép khi đi nhanh 8 tháng, triệu chứng ảnh hưởng sinh hoạt dù đang điều trị.",
  "HA 132/78, mạch 80, không dấu suy tim, không đau khi nghỉ.",
  [
   [
    "Đau ngoài tim đã chứng minh",
    "Đau gắng sức dai dẳng cần làm rõ cơ chế",
    "Đau cấp kèm sốc"
   ],
   1
  ],
  "Chụp không thấy hẹp lớn vẫn có thể có thiếu máu do rối loạn vi mạch. Phân biệt co thắt và nguyên nhân ngoài tim.",
  "Hình ảnh tưới máu gắng sức, xem lại giải phẫu vành. Nếu dai dẳng, đánh giá chức năng vành xâm lấn gồm FFR, CFR, IMR và nghiệm pháp co thắt.",
  "Có thiếu máu khi gắng sức, hẹp dưới 30%, FFR 0,91, CFR 1,6, IMR 34. Không gây được co thắt khi thử.",
  [
   [
    "Loại trừ thiếu máu vì FFR bình thường",
    "Hẹp nặng động mạch vành lớn",
    "Đau thắt ngực vi mạch với dự trữ vành giảm"
   ],
   2
  ],
  [
   [
    "Điều trị theo cơ chế vi mạch và yếu tố nguy cơ",
    "Đặt stent đoạn hẹp dưới 30%",
    "Ngưng mọi điều trị vì chụp vành gần bình thường"
   ],
   0
  ],
  "Kiểm soát HA, đường huyết và lipid. Cân nhắc chẹn beta nếu không co thắt và mạch cho phép, phục hồi chức năng tim. FFR bình thường không đánh giá hết vi tuần hoàn.",
  "Theo dõi khả năng vận động và số cơn. CFR thấp kèm IMR tăng gợi rối loạn chức năng vi mạch, giúp giải thích triệu chứng.",
  "FFR trên 0,80 không gợi hẹp thượng tâm mạc có ý nghĩa. CFR thấp và IMR cao chỉ ra bất thường vi tuần hoàn."
 ],
 [
  "Tái khám sau đặt stent",
  "Nam 60 tuổi nhồi máu cơ tim đặt stent 18 tháng trước, hoàn tất kháng tiểu cầu kép theo kế hoạch. Hết đau, vẫn hút thuốc, dùng đều statin tối đa dung nạp.",
  "HA 130/78, mạch 68, không suy tim. Không rung nhĩ, không tiền sử chảy máu, không biến cố tái phát.",
  [
   [
    "Dự phòng tiên phát nguy cơ thấp",
    "Nghi tắc stent cấp",
    "Dự phòng thứ phát sau biến cố vành"
   ],
   2
  ],
  "Hết triệu chứng không xóa nguy cơ tái phát. Rà tuân thủ, dung nạp statin, nguy cơ chảy máu, chỉ định kháng đông và lối sống.",
  "Lipid, HbA1c, creatinin, kiểm tra đơn thuốc. Không cần tự động chụp lại vành khi ổn định không triệu chứng.",
  "LDL-C từ 168 xuống 82 mg/dL, EF 57%, chức năng thận bình thường. Đang dùng aspirin đơn trị.",
  [
   [
    "Cần kháng đông vì mọi stent đều gây huyết khối",
    "Đã đạt cả hai đích lipid ESC",
    "Bệnh vành mạn nguy cơ rất cao, LDL-C còn trên đích ESC"
   ],
   2
  ],
  [
   [
    "Dừng statin vì giảm hơn 50%",
    "Phối hợp ezetimibe và duy trì dự phòng phù hợp",
    "Tự khởi lại kháng tiểu cầu kép vô thời hạn"
   ],
   1
  ],
  "Tiếp tục statin tối đa dung nạp, thêm ezetimibe 10 mg uống mỗi ngày nếu phù hợp. Duy trì một thuốc kháng tiểu cầu theo đánh giá cá thể. Hỗ trợ cai thuốc và phục hồi vận động.",
  "Kiểm tra lipid sau 4–12 tuần. Giảm 51% nhưng vẫn trên đích dưới 55 mg/dL. Nếu còn cao, rà tuân thủ và cân nhắc thuốc ức chế PCSK9.",
  "Tiền sử nhồi máu đặt người bệnh vào nhóm nguy cơ rất cao. Đã giảm trên 50% nhưng LDL-C 82 vẫn cao hơn đích 55 mg/dL."
 ]
];
const groups=['ECG','Tăng huyết áp','Bệnh van tim','Suy tim','Mạch vành cấp','Mạch vành mạn'];
const marks=['21:45','28:59','1:05:34','58:13','25:07'];
const sources=[
['AHA · Hồi sức người lớn','https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support'],
['ESC · Tăng huyết áp','https://doi.org/10.1093/eurheartj/ehae178'],
['ESC/EACTS · Bệnh van tim','https://doi.org/10.1093/eurheartj/ehaf194'],
['ESC · Suy tim','https://doi.org/10.1093/eurheartj/ehab368'],
['ESC · Hội chứng vành cấp','https://doi.org/10.1093/eurheartj/ehad191'],
['ESC · Hội chứng vành mạn','https://doi.org/10.1093/eurheartj/ehae177']];
const labels=['Bệnh sử','Khám lâm sàng','Đặt vấn đề','Chẩn đoán sơ bộ và phân biệt','Đề nghị cận lâm sàng','Đọc kết quả','Chẩn đoán','Xử trí và y lệnh','Theo dõi và tiên lượng'];
const base='#khoa/tim/ca',steps=[2,6,7],keys=[3,7,8],num=n=>String(n).padStart(2,'0');
function clean(raw){
 const out={};
 cases.forEach((c,i)=>{
  const r=raw?.[i];
  if(!r||!Array.isArray(r.a))return;
  const a=[];
  for(const v of r.a.slice(0,3)){if(![0,1,2].includes(v))break;a.push(v)}
  const pos=Math.min(steps[a.length]??8,Number.isInteger(r.pos)&&r.pos>=0?r.pos:0);
  out[i]={pos,a,done:a.length===3&&r.done===true};
 });
 return out;
}
const count=r=>Object.values(clean(r)).filter(p=>p.done).length;
const score=(i,p)=>p.a.filter((v,j)=>v===cases[i][keys[j]][1]).length;
const style=document.createElement('style');
style.textContent=`
.tc-entry,.tc-list a,.tc-links{display:flex;align-items:center;justify-content:space-between;gap:12px}
.tc-entry{padding:17px 20px;background:var(--soft);border:1px solid var(--border);border-radius:16px;margin:16px 0 24px;color:var(--accent)}
.tc-entry span,.tc-list small{white-space:nowrap}
.tc{max-width:800px;margin:auto;line-height:1.65;overflow-wrap:anywhere}
.tc h1{font-size:clamp(25px,4vw,37px);line-height:1.2;margin:18px 0}
.tc h2{font-size:20px;margin:18px 0 10px}
.tc a{color:var(--accent)}
.tc small,.tc summary{font-size:14px;color:var(--muted)}
.tc-list,.tc-card{border:1px solid var(--border);border-radius:18px;background:var(--panel);overflow:hidden}
.tc-list a{padding:14px 16px}
.tc-list a+a{border-top:1px solid var(--border)}
.tc-list a:hover,.tc-list a:focus,.tc button:not(:disabled):hover{background:var(--soft)}
.tc-card{padding:clamp(14px,3vw,26px);margin:14px 0}
.tc-card h2{margin-top:0}
.tc button{height:auto;text-align:left;white-space:normal;font:inherit;line-height:1.5;padding:11px 14px;min-height:44px;border-radius:12px;color:inherit;border:1px solid var(--border);background:transparent;cursor:pointer}
.tc button[data-pick]{display:block;width:100%;margin:9px 0}
.tc [data-strip] img{max-width:100%}.tc button:disabled{opacity:1;cursor:default}
.tc .tc-next,.tc button.tc-next:hover{background:var(--accent);color:white}
.tc button.tc-good,.tc .tc-note{background:var(--soft);border-color:var(--accent)}
.tc button.tc-bad{border-color:#d16a53}
.tc-note{padding:12px 15px;border-radius:12px;margin:12px 0}
.tc summary{cursor:pointer;padding:8px 0}
.tc details p{margin:6px 0 14px}
.tc progress{width:100%;height:8px;accent-color:var(--accent)}
.tc .tc-links{flex-wrap:wrap;margin:12px 0}
.tc a:focus-visible,.tc button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
@media(prefers-reduced-motion:no-preference){.tc-card{animation:tcIn .2s ease-out}@keyframes tcIn{from{opacity:.2;transform:translateY(6px)}}}
`;
document.head.append(style);
function entry(r){return '<a class="tc-entry" href="'+base+'"><b>Thực hành lâm sàng</b><span>'+count(r)+'/30 ca →</span></a>'}
function open(root,part,raw,save,toast){
 const data=clean(raw),i=Number(part)-1,c=cases[i];
 const app=document.createElement('section');app.className='lx tc';root.replaceChildren(app);
 const home='<a href="#khoa/tim">← Tim mạch</a>';
 if(!Number.isInteger(i)||!c){
  app.innerHTML=home+'<h1>Thực hành lâm sàng</h1><div class="tc-links"><b>Tiến độ</b><b>'+count(data)+'/30</b></div><progress value="'+count(data)+'" max="30"></progress><p>30 ca mô phỏng · Mỗi ca có 9 bước và 3 câu chấm điểm. Hoàn thành lần đầu được 1 công đức. Ba câu đúng liên tiếp nhận 1 điểm đổi lễ. Chỉ lượt trả lời đầu được tính.</p><small>Học trên tình huống giả định. Y lệnh minh họa cần đối chiếu phác đồ cơ sở và tình trạng người bệnh.</small>'+groups.map((g,k)=>'<h2>'+g+'</h2><div class="tc-list">'+cases.slice(k*5,k*5+5).map(([name],j)=>{
   const n=k*5+j,p=data[n];return '<a href="'+base+'/'+(n+1)+'"><b>'+num(n+1)+'　'+name+'</b><small>'+(p?.done?'✓ '+score(n,p)+'/3':p?'Bước '+(p.pos+1)+'/9':'Bắt đầu →')+'</small></a>'
  }).join('')+'</div>').join('');
  return;
 }
 const p=data[i]??={a:[],pos:0,done:false},group=Math.floor(i/5),source=sources[group];
 const list='<a href="'+base+'">← Tất cả ca</a>';
 let reveal=false;
 function draw(move=false){
  const s=p.pos,j=steps.indexOf(s),q=j<0?null:c[keys[j]],answer=p.a[j],locked=answer!==undefined;
  const text=[c[1],c[2],'Vấn đề nào cần ưu tiên?',c[4],c[5],c[6],'Chẩn đoán phù hợp nhất là gì?','Hướng xử trí nào phù hợp nhất?',c[10]];
  const prev=Array.from({length:s},(_,k)=>[0,1,5].includes(k)?'<p><b>'+labels[k]+'</b> · '+text[k]+'</p>':'').join('');
  let html='<div class="tc-links">'+list+'<small>'+groups[group]+' · Ca '+num(i+1)+'</small></div><h1>'+c[0]+'</h1><div class="tc-links"><b>Bước '+(s+1)+'/9</b><small>'+score(i,p)+'/3 đúng</small></div><progress max="9" value="'+(s+1)+'"></progress>';
  if(prev)html+='<details '+(s===2||s===6?'open':'')+'><summary>Dữ kiện đã có</summary>'+prev+'</details>';
  html+='<div class="tc-card"><h2 tabindex="-1">'+labels[s]+'</h2>';
  if(s===5&&marks[i])html+='<div data-strip="'+marks[i]+'"></div><small>Ảnh minh họa hình thái từ bài ECG. Số đo của ca là giả định.</small><p>Tự đọc nhịp, tần số, trục, bất thường và dấu nguy hiểm trước khi mở kết quả.</p>';
  const hidden=[3,4,5,8].includes(s);
  if(hidden&&!reveal){
   html+='<p>'+({3:'Em nghĩ đến bệnh gì? Dữ kiện nào giúp loại trừ nguyên nhân nguy hiểm?',4:'Cần làm gì ngay để chẩn đoán, tìm nguyên nhân và đánh giá biến chứng?',5:'Em dự đoán kết quả nào sẽ thay đổi xử trí?',8:'Cần theo dõi gì và dấu hiệu nào buộc phải đổi chiến lược?'})[s]+'</p><button data-show>Xem '+(s===5?'kết quả':'gợi ý')+'</button>';
  }else html+='<p>'+text[s]+'</p>';
  if(q){
   html+=q[0].map((o,k)=>'<button data-pick="'+k+'" '+(locked?'disabled class="'+(k===q[1]?'tc-good':answer===k?'tc-bad':'')+'"':'')+'>'+'ABC'[k]+'. '+o+(locked?(k===q[1]?' ✓ Đúng':answer===k?' · Em đã chọn':''):'')+'</button>').join('');
   if(locked)html+='<div class="tc-note" role="status"><b>'+(answer===q[1]?'Chính xác':'Đáp án '+ 'ABC'[q[1]])+'</b><br>'+(j===0?c[4]:j===1?c[11]:'Y lệnh minh họa · '+c[9])+'</div>';
  }
  if(s===8&&reveal)html+='<p><a target="_blank" rel="noopener" href="'+source[1]+'">'+source[0]+' ↗</a></p>'+(p.done?'<div class="tc-note">Đã hoàn thành · '+score(i,p)+'/3 đúng · Đã nhận 1 công đức</div>':'');
  html+='</div><div class="tc-links">'+(s?'<button data-back>← Trước</button>':'<span></span>');
  if((!q||locked)&&(!hidden||reveal))html+=s===8&&p.done?'<a href="'+(i===29?base:base+'/'+(i+2))+'">'+(i===29?'Về danh sách':'Ca tiếp →')+'</a>':'<button class="tc-next" data-next>'+(s===8?'Hoàn thành ca':'Tiếp theo →')+'</button>';
  app.innerHTML=html+'</div><small>Ca mô phỏng phục vụ học tập · Đối chiếu phác đồ cơ sở trước khi áp dụng.</small>';
  if(s===5&&marks[i])window.loadECGSamples?.(app);
  if(move){app.querySelector('h2').focus({preventScroll:true});app.scrollIntoView({block:'start',behavior:'instant'})}
 }
 app.onclick=e=>{
  const b=e.target.closest('button');if(!b||b.disabled||!app.contains(b)||!app.isConnected)return;
  const s=p.pos,j=steps.indexOf(s);
  if(b.hasAttribute('data-show')){reveal=true;draw();return}
  if(b.hasAttribute('data-pick')&&j===p.a.length){
   const v=Number(b.dataset.pick);if(![0,1,2].includes(v))return;
   p.a.push(v);const right=v===c[keys[j]][1];save(data,right);draw();window.quizFeedback?.(right);
   app.querySelector('.tc-note').scrollIntoView({block:'nearest'});return
  }
  if(b.hasAttribute('data-back')&&s)p.pos--;
  else if(b.hasAttribute('data-next')&&(j<0||p.a.length>j)){
   if(s<8)p.pos++;
   else if(!p.done&&p.a.length===3&&reveal){p.done=true;save(data);draw();toast('+1 công đức');return}
   else return
  }else return;
  reveal=false;save(data);draw(true)
 };
 draw()
}
window.timCases={entry,open,clean,count};
})();
