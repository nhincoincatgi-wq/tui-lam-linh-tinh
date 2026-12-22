(()=>{
const bank=[
 {
  "time": "5:51",
  "title": "Đọc số đo đầu tiên",
  "blocks": [
   "Bệnh nhân vừa leo cầu thang, HA 158/94 mmHg. Chưa vội phân độ. Hỏi về vận động, cà phê và hút thuốc trong 30 phút qua. Để người bệnh nghỉ yên, không nói chuyện, chân không bắt chéo. Chọn băng quấn theo chu vi cánh tay.",
   "Đo ít nhất hai lần cách nhau 1–2 phút. Nếu kết quả chênh nhiều, đo thêm. Khi chênh lệch hai tay tồn tại qua các lần đo, dùng tay có HA cao hơn để theo dõi và đánh giá nguyên nhân.",
   "Với máy đo tại nhà, chọn máy bắp tay đã kiểm định. Đo hai lần mỗi buổi sáng và tối, cách nhau 1–2 phút, ít nhất 3 ngày và lý tưởng 7 ngày. Lấy trung bình các số đo hợp lệ. Với máy lưu động, đọc riêng trung bình ban ngày, ban đêm và 24 giờ.",
   [
    [
     "Phương pháp",
     "Tâm thu",
     "Tâm trương"
    ],
    [
     "Phòng khám",
     "≥140",
     "≥90"
    ],
    [
     "Tại nhà hoặc ban ngày",
     "≥135",
     "≥85"
    ],
    [
     "Ban đêm",
     "≥120",
     "≥70"
    ],
    [
     "Cả 24 giờ",
     "≥130",
     "≥80"
    ]
   ],
   "Bảng tính bằng mmHg. Chỉ cần tâm thu hoặc tâm trương đạt ngưỡng. Phụ đề video ở 9:44–10:29 ghi các mốc 24 giờ không nhất quán. Bài tập dùng ngưỡng trung bình 24 giờ 130/80 mmHg theo ESC 2024."
  ],
  "questions": [
   [
    "Người bệnh vừa đi nhanh đến phòng khám, HA 158/94, tỉnh, không triệu chứng cấp. Bước đầu phù hợp?",
    [
     "Kết luận ngay tăng HA độ 1",
     "Chỉ đo ở cổ tay",
     "Dùng luôn kết quả để chỉnh thuốc",
     "Nghỉ và đo lại đúng kỹ thuật"
    ],
    3,
    "Vận động gần thời điểm đo có thể làm HA tăng tạm thời. Cần số đo tin cậy trước khi phân loại."
   ],
   [
    "Đo bằng băng quấn quá nhỏ so với cánh tay thường gây sai lệch gì?",
    [
     "HA thấp giả",
     "Chỉ làm tăng nhịp tim",
     "HA cao giả",
     "Không ảnh hưởng"
    ],
    2,
    "Băng quấn nhỏ cần áp lực lớn hơn để ép động mạch."
   ],
   [
    "Nhiều lần đo đúng cho thấy tay phải 152/86, trái 136/82. Theo dõi bằng cách nào?",
    [
     "Dùng tay phải và đánh giá chênh lệch",
     "Luôn dùng tay trái",
     "Lấy trung bình hai tay mỗi lần",
     "Luân phiên ngẫu nhiên hai tay"
    ],
    0,
    "Dùng tay có HA cao hơn khi chênh lệch còn tồn tại để tránh đánh giá thấp HA."
   ],
   [
    "Trung bình HA tại nhà 134/87 mmHg. Nhận xét nào đúng?",
    [
     "Bình thường vì tâm thu dưới 135",
     "Đạt ngưỡng do tâm trương",
     "Chỉ cao nếu cả hai cùng vượt",
     "Độ 1 theo bảng phòng khám"
    ],
    1,
    "Tâm trương 87 vượt ngưỡng 85 tại nhà. Chỉ cần một thành phần đạt ngưỡng."
   ],
   [
    "Máy lưu động ghi trung bình 24 giờ 128/81, ban ngày 133/83, ban đêm 117/69. Khoảng nào đạt ngưỡng?",
    [
     "Chỉ ban ngày",
     "Trung bình 24 giờ",
     "Chỉ ban đêm",
     "Không khoảng nào"
    ],
    1,
    "Tâm trương trung bình 24 giờ là 81, vượt 80 mmHg. Hai khoảng còn lại dưới ngưỡng riêng."
   ]
  ]
 },
 {
  "time": "17:24",
  "title": "Phân độ từ hai con số",
  "blocks": [
   "Dùng phân độ phòng khám ở người lớn chưa điều trị theo hệ ba độ của giáo trình. Đọc riêng từng trị số, chọn mức cao hơn. Không áp bảng này cho trung bình HA tại nhà hoặc HA lưu động.",
   [
    [
     "Phân độ",
     "Tâm thu",
     "Tâm trương"
    ],
    [
     "Độ 1",
     "140–159",
     "90–99"
    ],
    [
     "Độ 2",
     "160–179",
     "100–109"
    ],
    [
     "Độ 3",
     "≥180",
     "≥110"
    ]
   ],
   "Ví dụ 154/106 mmHg. Tâm thu thuộc độ 1, tâm trương thuộc độ 2. Ghi tăng huyết áp độ 2 sau khi xác nhận. Khi người bệnh đã dùng thuốc, cần mô tả mức kiểm soát hiện tại và xem lại HA trước điều trị."
  ],
  "questions": [
   [
    "HA phòng khám đã xác nhận 168/96 mmHg ở người chưa dùng thuốc. Phân độ?",
    [
     "Độ 2",
     "Độ 1",
     "Độ 3",
     "Tâm thu đơn độc"
    ],
    0,
    "Tâm thu 168 thuộc độ 2, còn tâm trương 96 thuộc độ 1. Chọn độ 2."
   ],
   [
    "HA 148/112 mmHg qua nhiều lần đo. Xếp độ nào?",
    [
     "Độ 3",
     "Độ 1",
     "Độ 2",
     "Chưa đạt ngưỡng"
    ],
    0,
    "Tâm trương từ 110 đã thuộc độ 3. Cần đánh giá tổn thương cơ quan cấp."
   ],
   [
    "HA phòng khám 174/78 mmHg. Mô tả chính xác nhất?",
    [
     "Tăng HA tâm trương đơn độc",
     "Tăng HA tâm thu đơn độc độ 2",
     "Tăng HA cả hai thành phần",
     "HA bình thường"
    ],
    1,
    "Tâm trương dưới 90, tâm thu nằm trong khoảng 160–179."
   ],
   [
    "HA tại phòng khám 132/94 mmHg, đã xác nhận. Thành phần nào quyết định?",
    [
     "Tâm thu, độ 1",
     "Tâm trương, độ 1",
     "Cả hai, độ 2",
     "Không có tăng HA"
    ],
    1,
    "Tâm thu dưới 140 nhưng tâm trương từ 90 đến 99."
   ],
   [
    "Người đang điều trị có HA 128/76. Có thể suy ra độ tăng HA trước điều trị không?",
    [
     "Cần xem HA nền trước điều trị",
     "Chắc chắn độ 1",
     "Chắc chắn chưa từng tăng HA",
     "Xếp độ 2 vì đang dùng thuốc"
    ],
    0,
    "Số đo khi dùng thuốc phản ánh đáp ứng hiện tại. Không dùng nó để suy ngược phân độ ban đầu."
   ]
  ]
 },
 {
  "time": "7:46",
  "title": "Ghép phòng khám với số đo tại nhà",
  "blocks": [
   "Dùng các giá trị trung bình đo đúng kỹ thuật ở người chưa dùng thuốc. Nếu hai nơi cho kết quả trái ngược, kiểm tra nhật ký và cân nhắc đo HA lưu động để xác nhận.",
   [
    [
     "Phòng khám",
     "Ngoài phòng khám",
     "Kiểu hình"
    ],
    [
     "Dưới ngưỡng",
     "Dưới ngưỡng",
     "Không tăng HA"
    ],
    [
     "Cao",
     "Dưới ngưỡng",
     "Áo choàng trắng"
    ],
    [
     "Dưới ngưỡng",
     "Cao",
     "Ẩn giấu"
    ],
    [
     "Cao",
     "Cao",
     "Tăng HA bền bỉ"
    ]
   ],
   "Nghi nguyên nhân thứ phát khi khởi phát sớm, tăng nhanh, khó kiểm soát hoặc có dấu gợi ý. Khai thác thuốc, bệnh thận, giấc ngủ và triệu chứng nội tiết. Chọn xét nghiệm theo nghi ngờ, tránh chỉ định một loạt không định hướng."
  ],
  "questions": [
   [
    "Chưa dùng thuốc, HA phòng khám 150/92, tại nhà 126/76. Kiểu hình gợi ý?",
    [
     "Ẩn giấu",
     "Áo choàng trắng",
     "Bền bỉ",
     "Kháng trị"
    ],
    1,
    "Chỉ trung bình phòng khám vượt ngưỡng."
   ],
   [
    "HA phòng khám 128/78 nhưng tại nhà trung bình 142/88 ở người chưa điều trị. Nghĩ đến gì?",
    [
     "Áo choàng trắng",
     "HA bình thường ở cả hai nơi",
     "Tăng HA ẩn giấu",
     "Kháng trị"
    ],
    2,
    "Ngoài phòng khám cao dù số đo tại phòng khám dưới ngưỡng."
   ],
   [
    "Chưa điều trị, trung bình phòng khám 146/88 và tại nhà 139/83. Nhận định?",
    [
     "Áo choàng trắng",
     "Ẩn giấu",
     "Không tăng HA vì tâm trương bình thường",
     "Tăng HA bền bỉ"
    ],
    3,
    "Tâm thu vượt ngưỡng ở cả hai nơi."
   ],
   [
    "Người trẻ tăng HA kèm hạ kali tự phát. Nên ưu tiên tầm soát gì?",
    [
     "Suy giáp đơn thuần",
     "Hẹp van hai lá",
     "Cường aldosterone nguyên phát",
     "Thiếu sắt"
    ],
    2,
    "Aldosterone làm tăng giữ natri và thải kali. Cân nhắc định lượng aldosterone và renin theo điều kiện chuẩn."
   ],
   [
    "Người bệnh béo phì, ngáy to, có cơn ngừng thở khi ngủ, buồn ngủ ban ngày. Hướng tìm nguyên nhân?",
    [
     "Áo choàng trắng",
     "Hở van động mạch chủ",
     "Ngưng thở tắc nghẽn khi ngủ",
     "Viêm màng ngoài tim"
    ],
    2,
    "Triệu chứng khi ngủ gợi ý rối loạn hô hấp lúc ngủ, cần đánh giá chuyên biệt."
   ]
  ]
 },
 {
  "time": "12:28",
  "title": "Tách yếu tố nguy cơ khỏi tổn thương đã có",
  "blocks": [
   "Hỏi tiền sử đột quỵ, bệnh mạch vành, suy tim, bệnh động mạch ngoại biên và bệnh thận mạn. Người đã có bệnh tim mạch rõ cần được nhận diện ngay khi phân tầng nguy cơ.",
   "Khi phân tầng, tách ba nhóm dữ kiện. Thứ nhất là mức HA. Thứ hai là các yếu tố nguy cơ đi kèm. Thứ ba là bệnh tim mạch đã xác lập, tổn thương cơ quan đích, đái tháo đường hoặc bệnh thận mạn. Cùng HA 148/92, người đã đột quỵ cần dự phòng thứ phát, khác với người chưa có biến cố hay tổn thương cơ quan.",
   [
    [
     "Vị trí",
     "Cần tìm",
     "Cách đánh giá"
    ],
    [
     "Tim",
     "Dày thất trái, suy tim",
     "ECG, siêu âm khi có chỉ định"
    ],
    [
     "Thận",
     "Albumin niệu, giảm lọc",
     "ACR niệu, creatinin và eGFR"
    ],
    [
     "Não",
     "Đột quỵ, cơn thiếu máu thoáng qua",
     "Bệnh sử, khám thần kinh"
    ],
    [
     "Mắt",
     "Xuất huyết, xuất tiết, phù gai",
     "Soi đáy mắt khi nghi ngờ"
    ]
   ],
   "ACR là tỷ số albumin/creatinin niệu. ACR tăng có thể xuất hiện trước khi mức lọc giảm. Xác nhận bất thường kéo dài trước khi kết luận bệnh thận mạn. Đánh giá thêm đường huyết, lipid và điện giải để định hướng nguy cơ và lựa chọn thuốc."
  ],
  "questions": [
   [
    "Dữ kiện nào là tổn thương cơ quan đích thay vì yếu tố nguy cơ đơn thuần?",
    [
     "Đang hút thuốc",
     "Cha mắc bệnh mạch vành sớm",
     "Ít vận động",
     "Dày thất trái trên siêu âm"
    ],
    3,
    "Dày thất trái là thay đổi cấu trúc tim. Ba dữ kiện kia là yếu tố nguy cơ."
   ],
   [
    "Creatinin chưa tăng. Xét nghiệm nào tìm tổn thương thận sớm do tăng HA?",
    [
     "ACR nước tiểu",
     "Troponin",
     "Bilirubin",
     "CK toàn phần"
    ],
    0,
    "Albumin niệu có thể tăng khi eGFR còn bảo tồn."
   ],
   [
    "ACR lần đầu tăng trong lúc nhiễm trùng tiểu. Bước tiếp theo?",
    [
     "Kết luận bệnh thận mạn ngay",
     "Kiểm tra lại khi hết nhiễm trùng",
     "Bỏ qua vì creatinin bình thường",
     "Chỉ đo đường máu"
    ],
    1,
    "Albumin niệu có thể tăng thoáng qua. Cần xác nhận lại và đánh giá tính mạn."
   ],
   [
    "Người tăng HA khó thở gắng sức, ECG gợi dày thất trái. Thăm dò nào đánh giá cấu trúc và chức năng tim?",
    [
     "Đo HA tại nhà",
     "Siêu âm tim",
     "Định lượng renin",
     "Đo hô hấp ký đơn độc"
    ],
    1,
    "Siêu âm giúp đánh giá khối cơ thất, chức năng tim và bệnh van phối hợp."
   ],
   [
    "Dữ kiện nào thể hiện bệnh tim mạch đã xác lập?",
    [
     "Thừa cân",
     "Ăn mặn",
     "Đã từng nhồi máu cơ tim",
     "Rối loạn lipid đơn độc"
    ],
    2,
    "Nhồi máu cơ tim trước đây là biến cố đã xảy ra, ảnh hưởng trực tiếp đến đánh giá nguy cơ."
   ]
  ]
 },
 {
  "time": "22:57",
  "title": "Phân biệt tăng HA nặng với cấp cứu",
  "blocks": [
   "Đánh giá ngay ý thức, hô hấp, tuần hoàn, SpO₂ và triệu chứng khởi phát mới. Tăng HA cấp cứu đòi hỏi có tổn thương cơ quan cấp. Các triệu chứng dưới đây là tín hiệu cần tìm tổn thương, chưa tự xác định được nguyên nhân.",
   [
    [
     "Bệnh cảnh",
     "Ưu tiên loại trừ",
     "Đánh giá ban đầu"
    ],
    [
     "Khó thở, ran ẩm",
     "Phù phổi cấp",
     "SpO₂, ECG, siêu âm tại giường"
    ],
    [
     "Đau ngực kéo dài",
     "Hội chứng vành cấp",
     "ECG và troponin"
    ],
    [
     "Yếu nửa người mới",
     "Đột quỵ",
     "Đường máu, hình ảnh não khẩn"
    ],
    [
     "Đau ngực xuyên lưng đột ngột",
     "Hội chứng động mạch chủ cấp",
     "Mạch, HA hai tay, hình ảnh khẩn"
    ]
   ],
   "Nếu xác nhận tổn thương cấp, theo dõi sát tại đơn vị thích hợp và hạ áp có kiểm soát theo bệnh cảnh, thường bằng thuốc tĩnh mạch điều chỉnh được. Không dùng một đích hạ áp chung cho đột quỵ, phù phổi và bóc tách động mạch chủ."
  ],
  "questions": [
   [
    "Hai người cùng HA 200/115. Dữ kiện nào quyết định tình trạng tăng HA cấp cứu?",
    [
     "Tuổi trên 60",
     "Từng tăng HA 10 năm",
     "Chỉ riêng tâm thu trên 180",
     "Tổn thương cơ quan cấp liên quan tăng HA"
    ],
    3,
    "Phải tìm tổn thương mới hoặc tiến triển cấp ở cơ quan đích."
   ],
   [
    "HA 212/120, khó thở mới xuất hiện, SpO₂ 84%, ran ẩm hai phổi. Ưu tiên gì?",
    [
     "Hẹn đo lại sau một tuần",
     "Chỉ cho nghỉ rồi về",
     "Chờ nhật ký HA tại nhà",
     "Hỗ trợ hô hấp và đánh giá phù phổi cấp ngay"
    ],
    3,
    "Giảm oxy máu và ran ẩm gợi suy hô hấp do phù phổi. Đánh giá và ổn định hô hấp song song với xử trí huyết động."
   ],
   [
    "HA 198/108, yếu nửa người khởi phát 40 phút. Hướng tiếp cận?",
    [
     "Đưa ngay HA về 120/80 cho mọi trường hợp",
     "Kích hoạt quy trình đột quỵ và chụp não khẩn",
     "Chờ đo HA lưu động",
     "Chỉ điều trị đau đầu"
    ],
    1,
    "Mục tiêu HA phụ thuộc loại đột quỵ và chỉ định tái tưới máu. Cần đánh giá thời gian khởi phát và hình ảnh não."
   ],
   [
    "Đau ngực xé xuyên lưng đột ngột kèm mạch hai tay không đều. Cần loại trừ ngay gì?",
    [
     "Cơn lo âu đơn thuần",
     "Tăng HA áo choàng trắng",
     "Trào ngược không biến chứng",
     "Bóc tách động mạch chủ"
    ],
    3,
    "Đau khởi phát đột ngột kèm bất đối xứng mạch là dấu cảnh báo hội chứng động mạch chủ cấp."
   ],
   [
    "HA 188/112 sau bỏ thuốc, đã đánh giá không có tổn thương cơ quan cấp. Hướng xử trí?",
    [
     "Hạ ngay về bình thường bằng thuốc tĩnh mạch",
     "Ngừng toàn bộ thuốc",
     "Rà thuốc, chỉnh điều trị uống và theo dõi sớm",
     "Chờ có triệu chứng mới xử trí"
    ],
    2,
    "Đo lại đúng cách, tìm yếu tố thúc đẩy và bảo đảm tái khám sớm. Tránh hạ áp đột ngột."
   ]
  ]
 },
 {
  "time": "28:10",
  "title": "Lập kế hoạch điều trị và tái khám",
  "blocks": [
   "Thống nhất thay đổi khả thi. Giảm tổng lượng muối xuống dưới 5 g/ngày, tính cả nước chấm và thức ăn chế biến sẵn. Nếu phù hợp, vận động aerobic mức vừa khoảng 150 phút/tuần. Hỏi hút thuốc, rượu và mục tiêu cân nặng. Không tự bổ sung kali khi có bệnh thận hoặc nguy cơ tăng kali.",
   "Với đa số người lớn có tăng HA xác nhận, phối hợp hai thuốc liều thấp thường được ưu tiên. Cân nhắc khởi trị nhẹ hơn ở người rất cao tuổi, dễ tổn thương hoặc có hạ HA tư thế có triệu chứng. Chọn thuốc theo bệnh đồng mắc, chức năng thận, kali và khả năng mang thai.",
   [
    [
     "Khi đánh giá",
     "Điều cần rà"
    ],
    [
     "Hai thuốc",
     "ACEi hoặc ARB phối hợp chẹn kênh calci hay lợi tiểu thiazide hoặc tương tự"
    ],
    [
     "Ba thuốc",
     "ACEi hoặc ARB cùng chẹn kênh calci và lợi tiểu phù hợp"
    ],
    [
     "Vẫn chưa đạt",
     "Đo ngoài phòng khám, liều, tuân thủ, thuốc làm tăng HA, nguyên nhân thứ phát"
    ]
   ],
   "Tách đích điều trị khỏi ngưỡng chẩn đoán. Đối chiếu ESC 2024, ở đa số người lớn đang điều trị, hướng tới HA tâm thu 120–129 mmHg nếu dung nạp. Cá thể hóa khi chóng mặt tư thế, dễ tổn thương hoặc tuổi rất cao. Tái khám kiểm tra nhật ký HA, tác dụng phụ, creatinin và kali khi dùng thuốc tác động hệ renin–angiotensin."
  ],
  "questions": [
   [
    "Người bệnh không thêm muối khi ăn nhưng dùng nhiều nước mắm và thực phẩm chế biến sẵn. Tư vấn nào phù hợp?",
    [
     "Tính cả muối trong nước chấm và thực phẩm",
     "Chỉ tính phần muối rắc thêm",
     "Thay muối bằng nước mắm không giới hạn",
     "Bổ sung kali cho mọi người"
    ],
    0,
    "Mục tiêu giảm tổng lượng muối từ mọi nguồn, kể cả gia vị."
   ],
   [
    "Phối hợp hai nhóm nào phù hợp ở người lớn không có chống chỉ định?",
    [
     "ACEi và ARB",
     "Hai ACEi",
     "ARB và chẹn kênh calci dihydropyridine",
     "Hai ARB"
    ],
    2,
    "Phối hợp hai cơ chế bổ sung. Tránh phối hợp ACEi và ARB do nguy cơ tăng kali và tổn thương thận."
   ],
   [
    "Sau khởi trị ACEi, ngoài theo dõi HA, cần chú ý cặp xét nghiệm nào?",
    [
     "Bilirubin và amylase",
     "Calci và phosphatase kiềm",
     "Kali và creatinin",
     "Troponin và CK"
    ],
    2,
    "ACEi có thể làm tăng kali và thay đổi chức năng lọc cầu thận."
   ],
   [
    "Dùng ba nhóm thuốc, HA phòng khám còn cao. Cần làm gì trước khi kết luận kháng trị thật?",
    [
     "Kiểm tra kỹ thuật đo, liều, tuân thủ và HA ngoài phòng khám",
     "Chỉ dựa vào số nhóm thuốc",
     "Ngừng lợi tiểu ngay",
     "Kết luận nguyên nhân nội tiết"
    ],
    0,
    "Cần loại trừ giả kháng trị, gồm đo sai, bỏ thuốc và hiệu ứng áo choàng trắng."
   ],
   [
    "Người cao tuổi đang điều trị, chóng mặt khi đứng lên. Cần đánh giá thêm gì trước khi tăng liều?",
    [
     "Chỉ dùng HA cao nhất tại nhà",
     "Chỉ đo mạch lúc nằm",
     "Bỏ qua triệu chứng nếu HA ngồi cao",
     "HA nằm và sau đứng 1 và 3 phút"
    ],
    3,
    "Đánh giá hạ HA tư thế và nguy cơ té ngã trước khi quyết định đích và liều thuốc."
   ]
  ]
 }
];
const root=document.getElementById('app');
if(!root)return;
const style=document.createElement('style');
style.textContent=`
.bp-unit{font-size:15px;line-height:1.7;margin:12px 0}
.bp-unit table{border-collapse:collapse;width:100%;font-size:14px;margin:14px 0;table-layout:fixed}
.bp-unit th,.bp-unit td{text-align:left;padding:9px 7px;border-bottom:1px solid var(--border);vertical-align:top;overflow-wrap:anywhere}
.bp-unit th{color:var(--green);background:var(--soft)}
.bp-unit .learn-top,.bp-unit .learn-actions{margin:12px 0}
.bp-unit .learn-hint{font-size:14px}
.bp-unit [data-stage]{scroll-margin-top:45px}
.bp-unit [data-stage]:focus{outline:none}
.bp-unit .bp-reading{margin:12px 0}
.bp-unit .bp-source{font-size:13px}
.bp-unit [data-play]{font-size:13px;padding:6px 10px}
.bp-unit .prompt{font-size:17px;font-weight:700;line-height:1.45;margin:14px 0}
@media(max-width:480px){.bp-unit th,.bp-unit td{font-size:13px;padding:8px 4px}}
`;
document.head.append(style);
const btn=(a,t,main=false)=>'<button type="button" data-bp="'+a+'" class="'+(main?'primary':'')+'">'+t+'</button>';
function mount(){
 const target=root.querySelector('[data-lesson="tim/tang-huyet-ap"]');
 const wrap=target?.querySelector('.cm-wrap');
 if(!target||!wrap||wrap.dataset.bpReady)return;
 const panels=[...wrap.querySelectorAll('.cm-panels section')];
 if(panels.length!==6)return;
 wrap.dataset.bpReady='1';
 const storage='noi2-bp-practice-tab-v1';
 let previous;
 try{previous=JSON.parse(sessionStorage.getItem(storage))}catch{}
 const data={section:bank[previous?.section]&&Number.isInteger(previous.section)?previous.section:0,
 parts:bank.map((u,i)=>{
  const old=previous?.parts?.[i];
  const a=u.questions.map((_,j)=>[0,1,2,3].includes(old?.a?.[j])?old.a[j]:null);
  return {a,attempted:a.map((v,j)=>v!==null||old?.attempted?.[j]===true),pos:[0,1,2,3,4,5].includes(old?.pos)?old.pos:0,quiz:old?.quiz===true};
 })};
 function commit(i,j){
  data.section=i;
  if(Number.isInteger(j))data.parts[i].attempted[j]=true;
  try{sessionStorage.setItem(storage,JSON.stringify(data))}catch{}
 }
 function glide(node,dir){
  if(node.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)node.animate([{opacity:.35,transform:'translateX('+dir*14+'px)'},{opacity:1,transform:'none'}],{duration:230,easing:'ease-out'});
 }
 const branches=[...wrap.querySelectorAll('.cm-branch')];
 const header=document.createElement('div');
 header.className='learn-box';
 header.innerHTML='<div class="learn-top"><span>Tăng huyết áp · Tiến độ</span><span data-bp-count></span></div><div class="learn-track"><i></i></div>';
 wrap.prepend(header);
 function progress(){
  const n=data.parts.reduce((s,p)=>s+p.attempted.filter(Boolean).length,0);
  header.querySelector('[data-bp-count]').textContent=n+'/30';
  header.querySelector('i').style.width=n/30*100+'%';
 }
 progress();
 const activate=i=>{
  wrap.dataset.selected=i;
  panels.forEach((panel,k)=>{panel.hidden=k!==i;branches[k].setAttribute('aria-pressed',String(i===k))});
 };
 activate(data.section);
 wrap.addEventListener('click',e=>{
  const b=e.target.closest('.cm-branch');if(!b)return;
  const i=Number(b.dataset.cm);
  commit(i);
  requestAnimationFrame(()=>panels[i].scrollIntoView({block:'start',behavior:'instant'}));
 });
 panels.forEach((panel,i)=>{
  const unit=bank[i],p=data.parts[i],qs=unit.questions;
  const box=document.createElement('div');box.className='learn-box bp-unit';
  const blocks=unit.blocks.map(b=>typeof b==='string'?'<div class="bp-reading">'+b+'</div>':'<table>'+b.map((row,k)=>'<tr>'+row.map(value=>k?'<td>'+value+'</td>':'<th scope="col">'+value+'</th>').join('')+'</tr>').join('')+'</table>').join('');
  box.innerHTML='<div class="learn-top"><b>'+unit.title+'</b><button type="button" data-play>▶ '+unit.time+' · Video</button></div>'+blocks+((i===0||i===5)?'<a class="bp-source" target="_blank" rel="noopener" href="https://doi.org/10.1093/eurheartj/ehae178">Đối chiếu hướng dẫn · ESC 2024 ↗</a>':'')+'<div data-stage tabindex="-1" aria-live="polite"></div>';
  panel.append(box);
  const stage=box.querySelector('[data-stage]');
  const score=()=>p.a.filter((v,j)=>v===qs[j][2]).length;
  function draw(dir=0){
   progress();
   const j=p.pos,q=qs[j],count=p.a.filter(x=>x!==null).length;
   let html='';
   if(!p.quiz){
    html='<div class="learn-actions"><b>Thực hành · '+count+'/5</b>'+btn('start',count===5?'Xem kết quả':count?'Làm tiếp →':'Luyện 5 câu →',true)+'</div><small>Tiến độ lưu trong tab này. Bài tập chưa tích điểm đổi lễ.</small>';
   }else if(!q){
    html='<div class="prompt">Đúng '+score()+'/5 · '+score()*20+'%</div>'+qs.map((x,k)=>p.a[k]===x[2]?'':'<div class="learn-step">'+x[0]+'</div>').join('')+'<div class="learn-actions">'+btn('solutions','Xem lời giải')+(score()<5?btn('retry','Ôn câu sai'):'')+btn('forward',i<5?'Phần tiếp →':'Về sơ đồ ↑',true)+'</div>';
   }else{
    const v=p.a[j],locked=v!==null;
    html='<div class="learn-top"><span>Câu '+(j+1)+'/5</span><span>Đúng '+score()+'/5</span></div><div class="prompt">'+q[0]+'</div>'+q[1].map((s,k)=>'<button type="button" class="answer '+(locked&&k===q[2]?'good':v===k?'bad':'')+'" data-bp="'+k+'" '+(locked?'disabled':'')+'><b>'+'ABCD'[k]+'</b><span>'+s+(locked&&q[2]===k?' ✓':'')+(v===k?' · Đã chọn':'')+'</span></button>').join('');
    if(locked)html+='<div class="learn-hint"><b>'+(v===q[2]?'Chính xác':'Đáp án '+'ABCD'[q[2]])+'</b><br>'+q[3]+'</div>';
    html+='<div class="learn-actions">'+btn('read','Xem bài')+(j?btn('back','← Trước'):'')+(locked?btn('next',j===4?'Kết quả →':'Câu tiếp →',true):'')+'</div>';
   }
   stage.innerHTML='<div class="learn-step">'+html+'</div>';
   if(dir){stage.scrollIntoView({block:'start',behavior:'instant'});stage.focus({preventScroll:true});glide(stage,dir)}
  }
  box.querySelector('[data-play]').onclick=()=>{
   const frame=root.querySelector('.lx-main iframe'),u=new URL(frame.src);
   const secs=unit.time.split(':').reduce((a,x)=>a*60+Number(x),0);
   u.searchParams.set('start',secs);frame.src=u.href;
   frame.scrollIntoView({block:'center'});
   root.querySelector('.lx-top a[target]').href='https://youtu.be/PWWFJxzr4lU?t='+secs;
  };
  stage.onclick=e=>{
   const b=e.target.closest('[data-bp]');if(!b||b.disabled)return;
   const a=b.dataset.bp,j=p.pos;
   if(/^[0-3]$/.test(a)){
    if(p.a[j]!==null)return;
    const right=Number(a)===qs[j][2];p.a[j]=Number(a);
    commit(i,j);draw();window.quizFeedback?.(right);
    const next=stage.querySelector('[data-bp=next]');next.focus({preventScroll:true});next.scrollIntoView({block:'nearest'});return;
   }
   if(a==='forward'){
    if(i<5)branches[i+1].click();else header.scrollIntoView({block:'start'});
    return;
   }
   if(a==='read'){p.quiz=false;commit(i);draw();panel.scrollIntoView({block:'start'});return}
   if(a==='start'){p.quiz=true;if(!p.a.includes(null))p.pos=5}
   if(a==='solutions')p.pos=0;
   if(a==='back')p.pos=Math.max(0,j-1);
   if(a==='retry'){p.a=p.a.map((x,k)=>x===qs[k][2]?x:null);p.pos=p.a.indexOf(null)}
   if(a==='next')p.pos=p.a.includes(null)?p.a.indexOf(null):j+1;
   commit(i);draw(a==='back'?-1:1);
  };
  stage.onkeydown=e=>{
   if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
   const key=/^[1-4]$/.test(e.key)?String(Number(e.key)-1):e.key==='ArrowRight'?'next':e.key==='ArrowLeft'?'back':'';
   if(!key)return;
   const b=stage.querySelector('[data-bp="'+key+'"]');
   if(b&&!b.disabled){e.preventDefault();e.stopPropagation();b.click()}
  };
  draw();
 });
}
new MutationObserver(mount).observe(root,{childList:true,subtree:true});
mount();

})();