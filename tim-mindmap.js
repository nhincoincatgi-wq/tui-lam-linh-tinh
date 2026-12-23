(() => {
const maps={
 "ecg": [
 [
  "P bất thường",
  "Nhìn DII và V1",
  [],
  [
   [
    "P cao nhọn → gợi lớn nhĩ phải",
    "Đo chiều cao P ở DII. Với chuẩn 10 mm/mV, P >2,5 mm tức cao hơn 2,5 ô nhỏ. Chú ý chiều cao, đừng đếm chiều ngang.",
    "8:05"
   ],
   [
    "P rộng, hai đỉnh → gợi lớn nhĩ trái",
    "Ở DII, P rộng ≥120 ms (3 ô nhỏ ở 25 mm/s), thường có hai đỉnh. Đối chiếu V1 tìm P hai pha với phần âm cuối sâu và rộng. Trong ví dụ video, P rộng 4 ô = 160 ms.",
    "8:24"
   ],
   [
    "Có P nhưng không giống P xoang",
    "P xoang thường dương ở DII và âm ở aVR. Nếu P đảo ở các chuyển đạo dưới, tìm vị trí P so với QRS. P ngược sát trước, nằm trong hoặc ngay sau QRS hẹp gợi nhịp bộ nối.",
    "9:02"
   ],
   [
    "P đổi hình → chủ nhịp lang thang",
    "Trong cùng một chuyển đạo có ≥3 hình dạng P, PR thay đổi và RR không đều. Nếu tần số nhĩ >100 lần/phút, nghĩ nhịp nhanh nhĩ đa ổ. Khác rung nhĩ ở chỗ vẫn chỉ được từng sóng P.",
    "11:12"
   ],
   [
    "P lạ đến sớm → ngoại tâm thu nhĩ",
    "Dùng hai nhịp trước để dự đoán P kế tiếp. Nếu một P khác hình chen vào sớm, tìm QRS theo sau, thường hẹp. P sớm có thể làm méo T hoặc bị chặn nên không có QRS theo sau.",
    "13:24"
   ],
   [
    "Nhiều P lạ giống nhau, nhịp nhanh",
    "Nếu một hình dạng P khác xoang lặp lại nhanh, đều, giữa các P còn đường đẳng điện, nghĩ nhịp nhanh nhĩ đơn ổ. Phân biệt với một nhát ngoại tâm thu đơn độc.",
    "15:13"
   ]
  ]
 ],
 [
  "Không thấy P rõ",
  "Răng cưa hay nền rung?",
  [],
  [
   [
    "Sóng F liên tục → cuồng nhĩ",
    "Tìm chuỗi răng cưa rõ ở DII, DIII, aVF hoặc V1. Lần theo khoảng F–F đều qua cả QRS và T, vì một số sóng F có thể bị che.",
    "17:16"
   ],
   [
    "Đếm số F cho mỗi QRS",
    "Bốn sóng F mới có một QRS là dẫn truyền 4:1. Nếu nhĩ khoảng 300 lần/phút, thất khoảng 75. Nhịp nhanh đều khoảng 150 lần/phút cần tìm cuồng nhĩ 2:1, không kết luận chỉ từ tần số.",
    "18:38"
   ],
   [
    "Mất P có tổ chức → nghĩ rung nhĩ",
    "Không nhận ra các P giống nhau lặp lại. Đường nền có thể gợn nhỏ, gợn lớn hoặc gần phẳng. Kiểm tra thêm DII dài và V1.",
    "19:53"
   ],
   [
    "RR không đều hoàn toàn",
    "Khi dẫn truyền nhĩ thất còn nguyên, rung nhĩ có khoảng RR thay đổi không theo chu kỳ. Cuồng nhĩ dẫn truyền thay đổi cũng có RR không đều nhưng vẫn tìm được chuỗi F đều. Nếu còn các P riêng biệt, xét ngoại tâm thu hoặc nhịp nhĩ đa ổ.",
    "21:45"
   ]
  ]
 ],
 [
  "PR & nhịp rơi",
  "Block AV · kích thích sớm",
  [],
  [
   [
    "Độ I → PR dài, không rơi nhịp",
    "Đo từ đầu P đến đầu QRS. PR >200 ms, tức >5 ô nhỏ ở 25 mm/s. Mọi P đều dẫn xuống thất. PR dài đơn độc không phải block độ II.",
    "23:55"
   ],
   [
    "Mobitz I → dài dần rồi rơi",
    "So các PR liên tiếp trước khoảng nghỉ. PR thường dài dần, một P không có QRS theo sau, PR sau nghỉ ngắn lại. Nhìn cả nhóm nhịp để thấy chu kỳ Wenckebach.",
    "25:07"
   ],
   [
    "Mobitz II → PR cố định rồi rơi",
    "P xuất hiện đúng hạn, thỉnh thoảng không dẫn. Các PR của nhịp dẫn trước và sau lần rơi bằng nhau, PP ổn định. Nếu P đến sớm và khác hình, nghĩ ngoại tâm thu nhĩ bị chặn.",
    "26:29"
   ],
   [
    "Block 2:1 và block cao độ",
    "Cứ hai P mới có một QRS thì mô tả block nhĩ thất 2:1. Chỉ một PR giữa hai lần rơi không đủ phân biệt Mobitz I và II. Có ≥2 P liên tiếp không dẫn nhưng vẫn còn nhịp dẫn gợi block cao độ.",
    "27:29"
   ],
   [
    "Độ III → P và QRS độc lập",
    "Đánh dấu P–P rồi R–R riêng. P đi xuyên QRS hoặc T, không có PR cố định, tần số nhĩ thường nhanh hơn thất. Tìm bằng chứng không còn nhịp dẫn, vì phân ly nhĩ thất còn gặp trong nhịp thất.",
    "28:59"
   ],
   [
    "PR ngắn + sóng delta → tiền kích thích",
    "PR <120 ms, đầu QRS lên thoai thoải tạo sóng delta và QRS thường rộng. Đường phụ làm một phần thất khử cực sớm. PR ngắn đơn thuần chưa đủ gọi hình ảnh WPW.",
    "32:18"
   ]
  ]
 ],
 [
  "QRS & điện thế",
  "Sóng Q · dày thất",
  [],
  [
   [
    "Q bất thường hoặc R tăng kém",
    "Q là nhát âm đầu tiên trước R. Kiểm tra Q/QS ở các chuyển đạo liên tiếp, đặc biệt V2–V3. Nếu R tăng kém từ V1 đến V4, kiểm tra đặt điện cực và so ECG cũ trước khi nghĩ sẹo nhồi máu.",
    "35:37"
   ],
   [
    "Đọc tiến triển R/S",
    "Bình thường R nhỏ, S sâu ở V1. R tăng dần về phía V5, còn S giảm. Vùng chuyển tiếp R gần bằng S thường quanh V3–V4. Đọc cả dãy V1–V6 thay vì tách một chuyển đạo.",
    "40:20"
   ],
   [
    "Dày thất trái → đo S sâu và R cao",
    "Sokolow–Lyon dùng độ sâu S ở V1 cộng R cao hơn ở V5 hoặc V6, ngưỡng thường dùng ≥35 mm. Cornell dùng S ở V3 + R ở aVL, >28 mm ở nam hoặc >20 mm ở nữ. Kiểm chuẩn biên độ trước khi tính.",
    "42:03"
   ],
   [
    "Tìm biến đổi ST–T thứ phát",
    "Ở chuyển đạo bên có R cao như DI, aVL, V5–V6, tìm ST chênh xuống dốc và T âm bất đối xứng. Thầy nhấn mạnh đọc thêm hình ảnh này sau khi đo điện thế. Điện thế cao đơn độc chỉ gợi ý.",
    "43:18"
   ],
   [
    "Dày thất phải → R trội ở V1",
    "Ở người lớn, R/S >1 tại V1 cùng trục phải và S sâu ở V5–V6 gợi dày thất phải. Nếu R trội ở V1, kiểm thêm QRS rộng kiểu block nhánh phải và ST chênh xuống do tổn thương thành sau.",
    "45:56"
   ]
  ]
 ],
 [
  "QRS rộng",
  "Block nhánh · nhịp thất",
  [],
  [
   [
    "Block nhánh trái hoàn toàn",
    "QRS ≥120 ms. V1 thường có QS hoặc rS âm sâu, V5–V6 và DI có R rộng, tù hoặc có khấc. Thường mất q vách ở các chuyển đạo bên. ST–T có thể ngược chiều QRS chính.",
    "50:04"
   ],
   [
    "Block nhánh phải hoàn toàn",
    "QRS ≥120 ms. Tìm rSR′ hoặc rsR′ ở V1–V2 với R′ cuối nổi bật, kèm S cuối rộng ở DI và V6. So hai đầu V1 và V6 trước khi gọi tên block.",
    "55:17"
   ],
   [
    "QRS rộng đến sớm → ngoại tâm thu thất",
    "Một nhát rộng khác hẳn nhịp nền, đến trước thời điểm dự kiến, thường không có P dẫn ngay trước. ST–T thường ngược chiều QRS và hay có nghỉ bù hoàn toàn. Loại ngoại tâm thu nhĩ dẫn truyền lệch hướng.",
    "58:13"
   ],
   [
    "Nhịp thoát thất → đến muộn, chậm",
    "Sau khoảng nghỉ, các QRS rộng xuất hiện chậm. Riêng ví dụ trong video, PP khoảng 5 ô lớn tương ứng 60 lần/phút, RR khoảng 11 ô lớn tương ứng 27 lần/phút. Hai chuỗi độc lập. Phân biệt nhát thoát đến muộn với ngoại tâm thu đến sớm.",
    "1:03:21"
   ],
   [
    "Nhanh thất → chuỗi nhịp thất nhanh",
    "Theo bài giảng, ≥3 nhát nguồn gốc thất liên tiếp với tần số >100 lần/phút. Tìm phân ly nhĩ thất, nhát bắt được hoặc nhát hỗn hợp. Nhịp nhanh QRS rộng chưa rõ nguồn gốc phải nghĩ đến nhanh thất.",
    "1:05:34"
   ],
   [
    "Rung thất → mất QRS có tổ chức",
    "Dao động hỗn loạn về biên độ và tần số, không xác định được các QRS riêng biệt. Nếu gặp trên monitor thật, kiểm tra đáp ứng và mạch ngay, đánh giá nhiễu song song với xử trí cấp cứu.",
    "1:07:22"
   ]
  ]
 ],
 [
  "ST–T & định khu",
  "Điểm J · soi gương",
  [],
  [
   [
    "Xác định điểm J trước khi đo",
    "Tìm nơi QRS kết thúc và ST bắt đầu. So với đường đẳng điện, ưu tiên đoạn TP. Đọc cùng nhóm chuyển đạo và kiểm tra có block nhánh hoặc dày thất gây biến đổi thứ phát không.",
    "1:09:51"
   ],
   [
    "ST chênh xuống và T đảo",
    "ST chênh xuống ngang hoặc dốc xuống ở các chuyển đạo liên tiếp gợi thiếu máu cơ tim trong bệnh cảnh phù hợp. So với ECG cũ và ECG nối tiếp. T âm đơn độc không đủ kết luận nhồi máu.",
    "1:11:10"
   ],
   [
    "ST chênh lên → kiểm hai chuyển đạo liên tiếp",
    "Khi không có dày thất trái hoặc block nhánh trái, xét ST mới chênh lên tại J ≥1 mm ở ≥2 chuyển đạo liên tiếp ngoài V2–V3. Riêng V2–V3, nam <40 tuổi ≥2,5 mm, nam ≥40 tuổi ≥2 mm, nữ ≥1,5 mm. Soi gương hỗ trợ, không bắt buộc.",
    "1:12:42"
   ],
   [
    "Định khu nhanh",
    "V1–V2 vùng vách, V3–V4 vùng trước, DI và aVL bên cao, V5–V6 bên thấp. DII, DIII, aVF là thành dưới. Ghép các vùng có biến đổi tương ứng, ví dụ trước–bên.",
    "1:14:09"
   ],
   [
    "Thành dưới → xem DI và aVL",
    "ST chênh lên ở DII, DIII, aVF kèm chênh xuống đối ứng ở DI hoặc aVL củng cố nhận định tổn thương thành dưới. Xem thêm V3R–V4R khi nghi tổn thương thất phải.",
    "1:17:26"
   ],
   [
    "Thành sau → đừng bỏ qua V1–V3",
    "ST chênh xuống ở V1–V3, nhất là kèm T dương và R trội, có thể là hình soi gương của ST chênh lên thành sau. Ghi thêm V7–V9 để tìm ST chênh lên trực tiếp.",
    "1:19:47"
   ]
  ]
 ]
],
 "tang-huyet-ap": [
  [
   "Đo & xác nhận",
   "Phòng khám · tại nhà",
   [
    0,
    1
   ],
   [
    [
     "Sai số thường gặp",
     "Băng quấn quá nhỏ, nói chuyện, tay không được đỡ hoặc vừa vận động có thể làm HA cao giả. Đo lại sau nghỉ và lấy trung bình các lần đo phù hợp."
    ]
   ]
  ],
  [
   "Phân độ",
   "Chọn độ cao hơn",
   [
    2
   ],
   [
    [
     "Tâm thu đơn độc",
     "Tâm thu ≥140 và tâm trương <90 mmHg. Phân độ theo tâm thu. Ví dụ 172/82 mmHg thuộc độ 2 theo hệ của giáo trình."
    ],
    [
     "Phân biệt",
     "Ngưỡng xác định bệnh, phân độ ban đầu và mục tiêu sau điều trị là ba quyết định khác nhau."
    ]
   ]
  ],
  [
   "Kiểu hình & căn nguyên",
   "Áo choàng trắng · ẩn giấu",
   [
    3
   ],
   [
    [
     "Gợi ý thứ phát",
     "Khởi phát trẻ, đột ngột nặng lên hoặc kháng trị. Hạ kali gợi cường aldosterone. Ngáy và buồn ngủ ban ngày gợi ngưng thở khi ngủ."
    ],
    [
     "Rà thuốc",
     "Hỏi NSAID, corticoid, thuốc co mạch, chất kích thích và tuân thủ. Loại đo sai hoặc hiệu ứng áo choàng trắng trước khi gọi kháng trị."
    ]
   ]
  ],
  [
   "Nguy cơ & cơ quan đích",
   "Tim · não · thận · mắt",
   [
    4
   ],
   [
    [
     "Đánh giá thêm",
     "Khám thần kinh, đáy mắt khi HA nặng, bắt mạch ngoại biên. Siêu âm tim khi nghi phì đại thất trái hoặc suy tim."
    ],
    [
     "Ghi chẩn đoán",
     "Nêu mức HA, căn nguyên nếu biết, nguy cơ tim mạch, tổn thương cơ quan đích và bệnh đồng mắc."
    ]
   ]
  ],
  [
   "Tăng HA cấp cứu",
   "Tìm tổn thương cấp",
   [
    5
   ],
   [
    [
     "Có tổn thương cấp",
     "Đau ngực, phù phổi, thiếu sót thần kinh, thiểu niệu hoặc đau ngực xuyên lưng cần đánh giá cấp cứu theo cơ quan. Đột quỵ và bóc tách động mạch chủ có chiến lược hạ áp riêng."
    ],
    [
     "Chưa có tổn thương cấp",
     "Đo lại, xử lý đau hoặc lo âu, hỏi bỏ thuốc. Chỉnh điều trị uống và đánh giá sớm. Tránh cố hạ HA thật nhanh."
    ]
   ]
  ],
  [
   "Điều trị lâu dài",
   "Phối hợp · theo dõi",
   [],
   [
    [
     "Nền tảng",
     "Giảm muối, kiểm soát cân nặng, vận động phù hợp, hạn chế rượu và bỏ thuốc lá. Dùng nhật ký HA tại nhà để đánh giá đáp ứng."
    ],
    [
     "Phối hợp thuốc",
     "Thường chọn ACEi hoặc ARB cùng chẹn kênh calci dihydropyridine hoặc lợi tiểu thiazide/thiazide-like. Nếu cần phối hợp ba nhóm, chỉ dùng một thuốc ức chế hệ renin–angiotensin."
    ],
    [
     "Theo dõi",
     "Kiểm tra HA tư thế, creatinin và kali sau thay đổi thuốc phù hợp. Tránh ACEi/ARB khi mang thai."
    ]
   ]
  ]
 ],
 "van-tim": [
  [
   "Khám âm thổi",
   "Thì · ổ nghe · hướng lan",
   [
    0
   ],
   [
    [
     "Cách nghe",
     "Dùng chuông áp nhẹ ở mỏm khi nghi rung tâm trương. Dùng màng nghe dọc bờ trái xương ức khi tìm hở chủ."
    ],
    [
     "Liên hệ huyết động",
     "Hẹp cản trở dòng đi tới, hở gây dòng phụt ngược. Cường độ âm thổi không đủ để xếp mức độ bệnh."
    ]
   ]
  ],
  [
   "Hẹp hai lá",
   "Tâm trương · mỏm",
   [
    1
   ],
   [
    [
     "Siêu âm",
     "Hẹp do thấp có diện tích van ≤1,5 cm² có ý nghĩa lâm sàng. Đánh giá hình thái van, chênh áp theo nhịp tim, áp lực phổi, huyết khối và mức hở đi kèm."
    ],
    [
     "Điều trị",
     "Giảm sung huyết, kiểm soát tần số. Nếu rung nhĩ kèm hẹp vừa–nặng, ưu tiên kháng vitamin K. Đánh giá nong van khi có triệu chứng và giải phẫu phù hợp."
    ]
   ]
  ],
  [
   "Hở hai lá",
   "Toàn tâm thu · lan nách",
   [
    2
   ],
   [
    [
     "Cơ chế",
     "Nguyên phát do lá van, dây chằng hoặc cơ nhú. Thứ phát do tái cấu trúc thất hoặc nhĩ gây mất áp lá van."
    ],
    [
     "Quyết định",
     "Xem mức hở, triệu chứng, EF và kích thước thất trái. Hở thứ phát cần tối ưu điều trị suy tim. Đau ngực rồi phù phổi đột ngột gợi biến chứng cơ nhú."
    ]
   ]
  ],
  [
   "Hẹp động mạch chủ",
   "Tống máu · lan cảnh",
   [
    3
   ],
   [
    [
     "Nặng chênh áp cao",
     "Bộ chỉ số điển hình gồm Vmax ≥4 m/s, chênh áp trung bình ≥40 mmHg, diện tích van ≤1 cm²."
    ],
    [
     "Nếu bất tương hợp",
     "Kiểm tra sai số đo, lưu lượng và chức năng thất trái. Chênh áp thấp ở người cung lượng thấp chưa loại trừ hẹp nặng."
    ]
   ]
  ],
  [
   "Hở động mạch chủ",
   "Đầu tâm trương · giảm dần",
   [
    4
   ],
   [
    [
     "Cấp và mạn",
     "Thể mạn gây quá tải thể tích và giãn thất trái. Hở cấp có thể gây tụt HA, phù phổi khi thất trái chưa kịp giãn."
    ],
    [
     "Tìm nguyên nhân",
     "Đánh giá lá van, gốc và động mạch chủ lên. Hỏi sốt, đau ngực đột ngột và dấu thuyên tắc để định hướng viêm nội tâm mạc hoặc bóc tách."
    ]
   ]
  ],
  [
   "Chỉ định can thiệp",
   "Siêu âm · biến chứng",
   [
    5,
    6
   ],
   [
    [
     "Theo dõi",
     "So diễn tiến triệu chứng và siêu âm qua các lần khám. Hỏi giảm khả năng gắng sức, khó thở về đêm, ngất, hồi hộp và tiền sử thuyên tắc."
    ]
   ]
  ]
 ],
 "suy-tim": [
  [
   "Bệnh cảnh & căn nguyên",
   "Nền · yếu tố thúc đẩy",
   [
    0
   ],
   [
    [
     "Nguyên nhân nền",
     "Bệnh mạch vành, tăng HA, bệnh van tim và bệnh cơ tim. Tìm riêng bệnh thận, đái tháo đường, thiếu máu, thiếu sắt vì có thể làm triệu chứng nặng thêm."
    ],
    [
     "Khởi phát cấp",
     "Đánh giá ngay hội chứng vành cấp, tăng HA cấp cứu, loạn nhịp, biến chứng cơ học, thuyên tắc phổi, nhiễm trùng và chèn ép tim."
    ]
   ]
  ],
  [
   "Framingham",
   "2 chính hoặc 1 + 2",
   [
    1
   ],
   [
    [
     "Bổ sung tiêu chuẩn chính",
     "Tim to trên X-quang, phù phổi cấp, áp lực tĩnh mạch tăng >16 cmH₂O, phản hồi gan–tĩnh mạch cổ dương tính. Khó thở khi nằm và kịch phát về đêm chỉ tính chung một tiêu chuẩn."
    ],
    [
     "Bổ sung tiêu chuẩn phụ",
     "Gan to, dung tích sống giảm 1/3 so với tối đa, nhịp tim >120 lần/phút. Theo sách, giảm >4,5 kg trong 5 ngày nhờ điều trị có thể tính chính hoặc phụ, không tính hai lần."
    ]
   ]
  ],
  [
   "Cận lâm sàng",
   "Peptide lợi niệu · siêu âm",
   [
    2
   ],
   [
    [
     "Bối cảnh cấp",
     "BNP <100 pg/mL hoặc NT-proBNP <300 pg/mL làm suy tim cấp ít khả năng hơn. Béo phì có thể làm giảm nồng độ, rung nhĩ và suy thận có thể làm tăng."
    ],
    [
     "Đánh giá biến chứng",
     "Xem men gan, chức năng thận, kali, natri. Định lượng lactate khi nghi giảm tưới máu. Siêu âm tìm nguyên nhân van tim, rối loạn vận động vùng và chức năng thất phải."
    ]
   ]
  ],
  [
   "Phân loại",
   "EF khác NYHA",
   [
    3,
    4
   ],
   [
    [
     "Áp dụng",
     "EF 35% với khó thở khi đi quãng ngắn nhưng dễ chịu lúc nghỉ phù hợp HFrEF, có thể NYHA III. EF mô tả chức năng thất, NYHA mô tả hạn chế vận động."
    ]
   ]
  ],
  [
   "Mất bù cấp",
   "Ấm/lạnh · khô/ướt",
   [
    5
   ],
   [
    [
     "Ấm – ướt",
     "Sung huyết nhưng còn tưới máu. Đánh giá lợi tiểu và cân nhắc giãn mạch khi HA cho phép. Theo dõi nước tiểu, khó thở và điện giải."
    ],
    [
     "Lạnh – ướt hoặc khô",
     "Lạnh – ướt có cả ứ dịch và giảm tưới máu, cần tìm sốc. Lạnh – khô cần đánh giá tiền tải và nguyên nhân cung lượng thấp trước khi quyết định bù dịch."
    ]
   ]
  ],
  [
   "Điều trị mạn",
   "Bốn nhóm HFrEF",
   [
    6
   ],
   [
    [
     "Thời điểm",
     "Khởi trị hoặc tăng liều chẹn beta khi đã ổn định huyết động, kiểm soát sung huyết. Không phối hợp ARNI với ACEi."
    ],
    [
     "Tái khám",
     "Ghi cân nặng, khó thở khi nằm, phù, HA, mạch và khả năng dung nạp. Tăng cân nhanh hoặc khó thở tăng là lý do đánh giá sớm."
    ]
   ]
  ]
 ],
 "vanh-cap": [
  [
   "Nhận diện",
   "Đau mới · đau lúc nghỉ",
   [
    0
   ],
   [
    [
     "Nguy cơ nền",
     "Hỏi tiền sử nhồi máu, đặt stent, bắc cầu, bệnh mạch sớm trong gia đình, hút thuốc, tăng HA, đái tháo đường và lipid."
    ],
    [
     "Mốc cần hỏi",
     "Giờ khởi phát cơn hiện tại, cơn kéo dài bao lâu, còn đau hay không, thuốc chống huyết khối đã dùng và tiền sử chảy máu."
    ]
   ]
  ],
  [
   "ECG trong 10 phút",
   "Điểm J · vùng cơ tim",
   [
    1,
    2
   ],
   [
    [
     "Định khu",
     "DII, DIII, aVF gợi thành dưới. DI, aVL, V5–V6 gợi thành bên. V1–V4 gợi vùng trước vách. So với ECG cũ và tìm biến đổi đối ứng."
    ]
   ]
  ],
  [
   "Chẩn đoán nhồi máu",
   "Động học hs-troponin",
   [
    3
   ],
   [
    [
     "Bằng chứng thiếu máu",
     "Triệu chứng điển hình, thay đổi ECG thiếu máu mới, Q bệnh lý mới, mất cơ tim sống hoặc giảm vận động vùng mới phù hợp. Huyết khối vành hỗ trợ type 1."
    ],
    [
     "Phân biệt",
     "NSTEMI thỏa tiêu chuẩn nhồi máu nhưng không có ST chênh lên dai dẳng. Đau thắt ngực không ổn định không có tổn thương cơ tim cấp trên xét nghiệm nối tiếp."
    ]
   ]
  ],
  [
   "Killip & GRACE",
   "Suy tim · nguy cơ tử vong",
   [],
   [
    [
     "Killip I–II",
     "I chưa có dấu suy tim. II có ran ẩm dưới nửa phế trường, T3 hoặc tĩnh mạch cổ nổi."
    ],
    [
     "Killip III–IV",
     "III phù phổi cấp. IV sốc tim với giảm tưới máu ngoại vi. Phải đánh giá lại khi huyết động thay đổi."
    ],
    [
     "GRACE",
     "Tuổi, mạch, HA tâm thu, creatinin, Killip, ngừng tim khi nhập viện, biến đổi ST và dấu ấn tim. Dùng công cụ tính điểm đã chuẩn hóa."
    ]
   ]
  ],
  [
   "STEMI",
   "Tái tưới máu · 120 phút",
   [
    4,
    5
   ],
   [
    [
     "Sau tiêu sợi huyết",
     "Chuyển tới trung tâm PCI. Đau tiếp diễn, bất ổn hoặc ST giảm không đủ gợi tái tưới máu thất bại, cần đánh giá PCI cứu vãn."
    ]
   ]
  ],
  [
   "Không ST chênh lên",
   "Nguy cơ cao · rất cao",
   [
    6
   ],
   [
    [
     "Nguy cơ cao",
     "NSTEMI xác định, biến đổi ST–T động hoặc GRACE >140 là căn cứ cân nhắc chụp vành sớm trong 24 giờ. Đánh giá nguy cơ chảy máu đồng thời."
    ],
    [
     "Biến chứng",
     "Tiếng thổi mới kèm tụt HA hoặc phù phổi sau nhồi máu cần siêu âm khẩn để tìm hở hai lá cấp, thủng vách liên thất hoặc tràn máu màng tim."
    ]
   ]
  ]
 ],
 "vanh-man": [
  [
   "Tính chất đau",
   "Ba đặc điểm theo sách",
   [
    0,
    1
   ],
   [
    [
     "Đổi hướng khi nào",
     "Nếu đau tăng tần suất, kéo dài hơn hoặc xuất hiện ở mức gắng sức thấp hơn trước, đánh giá lại như bệnh cảnh cấp."
    ]
   ]
  ],
  [
   "Mức hạn chế",
   "CCS I–IV",
   [
    2
   ],
   [
    [
     "Hỏi cụ thể",
     "Đi bộ được mấy dãy nhà, phải dừng ở tầng lầu nào, đi nhanh hay chậm, sau ăn hay lúc lạnh. So với khả năng trước đây."
    ]
   ]
  ],
  [
   "Xác suất mắc bệnh",
   "Triệu chứng · yếu tố nguy cơ",
   [],
   [
    [
     "Bước đầu",
     "Loại trừ cấp cứu. Khám tìm suy tim, hẹp chủ, bệnh mạch ngoại biên và nguyên nhân khác như thiếu máu, bệnh phổi, trào ngược."
    ],
    [
     "Ước lượng",
     "Kết hợp tuổi, giới, kiểu đau với hút thuốc, HA, lipid, đái tháo đường và tiền sử gia đình. ECG nghỉ bình thường không loại trừ bệnh vành."
    ]
   ]
  ],
  [
   "Chọn xét nghiệm",
   "Giải phẫu hay chức năng",
   [
    3
   ],
   [
    [
     "Giải phẫu",
     "CT mạch vành giúp nhận diện mảng xơ vữa và loại trừ hẹp đáng kể ở người phù hợp. Cân nhắc nhịp tim, vôi hóa và chức năng thận."
    ],
    [
     "Chức năng",
     "Siêu âm tim gắng sức hoặc hình ảnh tưới máu giúp xác định thiếu máu khi gắng sức. Chụp xâm lấn nếu nguy cơ cao hoặc triệu chứng nặng dai dẳng."
    ]
   ]
  ],
  [
   "Kiểm soát cơn",
   "HA · nhịp · chức năng thất",
   [],
   [
    [
     "Cắt cơn",
     "Ngừng gắng sức, nghỉ và dùng nitrate nhanh nếu đã được chỉ định, huyết động cho phép. Đau kéo dài hoặc khác thường cần cấp cứu."
    ],
    [
     "Dự phòng đau",
     "Chọn chẹn beta hoặc chẹn kênh calci theo HA, nhịp và EF. Tránh verapamil, diltiazem trong HFrEF. Xem lại nhịp chậm và block trước thuốc làm chậm nhịp."
    ]
   ]
  ],
  [
   "Ngừa biến cố",
   "Lipid · huyết khối · tái thông",
   [
    4
   ],
   [
    [
     "Dự phòng thứ phát",
     "Ở bệnh xơ vữa xác định, kiểm soát LDL-C tích cực. Sau nhồi máu hoặc PCI, kế hoạch kháng tiểu cầu phụ thuộc thời gian từ biến cố, nguy cơ chảy máu và chỉ định kháng đông."
    ],
    [
     "Tái thông",
     "Cân nhắc PCI hoặc bắc cầu theo vị trí hẹp, số nhánh, chức năng thất trái và triệu chứng dù đã tối ưu thuốc."
    ]
   ]
  ]
 ],
 "huyet-khoi": [
  [
   "Biểu hiện",
   "Chân một bên · khó thở",
   [
    0
   ],
   [
    [
     "Phân biệt",
     "Sưng chân một bên còn gặp trong viêm mô tế bào hoặc vỡ nang khoeo. Đau ngực, khó thở đột ngột cần phân biệt hội chứng vành cấp và tràn khí màng phổi."
    ]
   ]
  ],
  [
   "Xác suất lâm sàng",
   "Wells · D-dimer",
   [
    2
   ],
   [
    [
     "Dùng đúng thang",
     "Wells cho huyết khối tĩnh mạch sâu và Wells cho thuyên tắc phổi là hai bảng khác nhau. Ước tính trước khi yêu cầu D-dimer."
    ],
    [
     "Đọc kết quả",
     "D-dimer có thể tăng do tuổi, viêm, ung thư hoặc thai kỳ. Dương tính không đủ xác nhận có huyết khối."
    ]
   ]
  ],
  [
   "Hình ảnh & độ nặng",
   "Siêu âm ép · CT phổi",
   [
    3
   ],
   [
    [
     "Nếu huyết động ổn",
     "Khi thuyên tắc phổi đã xác định, đánh giá PESI hoặc sPESI, hình ảnh thất phải và troponin để định hướng nơi theo dõi."
    ],
    [
     "Nếu huyết động xấu",
     "Sốc hoặc tụt HA kéo dài là tín hiệu nguy cơ cao. Chọn phương tiện chẩn đoán khả thi tại giường nếu không an toàn để chuyển đi CT."
    ]
   ]
  ],
  [
   "Điều trị",
   "Kháng đông · tái tưới máu",
   [
    4
   ],
   [
    [
     "Trước kháng đông",
     "Kiểm tra chảy máu đang hoạt động, tiểu cầu, chức năng thận, gan, thai kỳ, tương tác thuốc và tiền sử giảm tiểu cầu do heparin."
    ],
    [
     "Theo dõi",
     "Đánh giá khó thở, đau ngực, dấu mất máu, huyết động và khả năng dùng thuốc đều. Diễn tiến xấu cần phân tầng lại."
    ]
   ]
  ],
  [
   "Dự phòng nội trú",
   "Padua ≥4 điểm",
   [],
   [
    [
     "3 điểm mỗi yếu tố",
     "Giảm vận động, ung thư hoạt động, tiền sử huyết khối tĩnh mạch sâu hoặc thuyên tắc phổi, tình trạng tăng đông đã biết."
    ],
    [
     "2 điểm",
     "Chấn thương hoặc phẫu thuật trong tháng qua."
    ],
    [
     "1 điểm mỗi nhóm",
     "Tuổi ≥70, suy tim hoặc suy hô hấp, nhồi máu cơ tim cấp hoặc đột quỵ thiếu máu, nhiễm trùng cấp hoặc bệnh khớp viêm, béo phì, điều trị nội tiết."
    ],
    [
     "Diễn giải",
     "Từ 4 điểm là nguy cơ cao ở người bệnh nội khoa nhập viện. Đánh giá nguy cơ chảy máu trước dự phòng. Padua không dùng chẩn đoán huyết khối."
    ]
   ]
  ],
  [
   "Dự phòng tái phát",
   "Tạm thời hay kéo dài",
   [
    1
   ],
   [
    [
     "Đánh giá lại",
     "Sau giai đoạn điều trị ban đầu, cân nhắc yếu tố khởi phát đã hết hay còn, tiền sử tái phát, ung thư đang hoạt động và nguy cơ xuất huyết. Không tự ngưng thuốc chỉ vì chân đã hết sưng."
    ]
   ]
  ]
 ],
 "rung-nhi": [
  [
   "Xác nhận trên ECG",
   "RR không đều · mất P",
   [
    0
   ],
   [
    [
     "Phân loại diễn tiến",
     "Hỏi lần phát hiện đầu, thời gian mỗi cơn, cơn tự hết hay phải chuyển nhịp. Phân biệt rung nhĩ cơn, dai dẳng và rung nhĩ vĩnh viễn khi đã chấp nhận duy trì rung nhĩ."
    ]
   ]
  ],
  [
   "Độ ổn định",
   "Sốc · phù phổi · thiếu máu",
   [
    1
   ],
   [
    [
     "Câu hỏi đầu tiên",
     "Nhịp nhanh là nguyên nhân gây mất ổn định hay phản ứng với nhiễm trùng, giảm thể tích, thiếu oxy? Đánh giá và xử trí song song."
    ]
   ]
  ],
  [
   "Bệnh nền",
   "Van tim · EF · tuyến giáp",
   [
    2
   ],
   [
    [
     "Đánh giá thêm",
     "Ghi HA, cân nặng, ngưng thở khi ngủ, sử dụng rượu, tiền sử đột quỵ và thuốc đã dùng. Kiểm tra gan thận trước chọn kháng đông."
    ]
   ]
  ],
  [
   "Nguy cơ đột quỵ",
   "CHA₂DS₂-VASc trong video",
   [
    3
   ],
   [
    [
     "Ca cuối bài",
     "Người 78 tuổi đã có 2 điểm riêng từ tuổi. Không cộng thêm điểm tuổi 65–74. Rà lại các bệnh đi kèm trước khi chốt tổng."
    ],
    [
     "Phân biệt phiên bản",
     "ESC 2024 dùng CHA₂DS₂-VA bỏ điểm giới tính. Với người đủ điều kiện, cân nhắc kháng đông khi 1 điểm, khuyến cáo khi ≥2 điểm. Ghi rõ thang đang sử dụng."
    ]
   ]
  ],
  [
   "An toàn kháng đông",
   "Van cơ học · nguy cơ chảy máu",
   [
    4
   ],
   [
    [
     "HAS-BLED",
     "Rà HA chưa kiểm soát, gan thận, đột quỵ, tiền sử chảy máu, INR dao động, tuổi, thuốc và rượu. Điểm cao nhắc sửa yếu tố nguy cơ và theo dõi sát, không tự động loại kháng đông."
    ]
   ]
  ],
  [
   "Tần số hay nhịp",
   "Triệu chứng · thời điểm khởi phát",
   [],
   [
    [
     "Kiểm soát tần số",
     "Xem HA, EF và mất bù suy tim trước khi chọn thuốc. Tránh verapamil hoặc diltiazem khi chức năng tâm thu thất trái giảm đáng kể."
    ],
    [
     "Kiểm soát nhịp",
     "Cân nhắc chuyển nhịp, thuốc duy trì nhịp xoang hoặc triệt đốt theo triệu chứng và bệnh nền. Khi thời điểm khởi phát không rõ, cần chiến lược loại huyết khối hoặc kháng đông thích hợp trước chuyển nhịp chủ động."
    ]
   ]
  ]
 ],
 "lipid": [
  [
   "Đọc bộ lipid",
   "LDL-C · TG · non-HDL-C",
   [
    0
   ],
   [
    [
     "Công thức",
     "Khi phù hợp và cùng đơn vị mg/dL, LDL-C ước tính = cholesterol toàn phần − HDL-C − TG/5. Không dùng Friedewald khi TG ≥400 mg/dL."
    ],
    [
     "Kiểu rối loạn",
     "Phân biệt tăng LDL-C đơn thuần, tăng TG trội và tăng hỗn hợp. Xem thời điểm lấy máu và thuốc đang dùng."
    ]
   ]
  ],
  [
   "Nguyên nhân",
   "Gia đình · thứ phát",
   [
    1
   ],
   [
    [
     "Khảo sát",
     "Đường huyết hoặc HbA1c, TSH, chức năng gan thận và protein niệu khi nghi ngờ. Hỏi chế độ ăn, rượu, corticoid và tiền sử mạch vành sớm của người thân."
    ]
   ]
  ],
  [
   "Nguy cơ tim mạch",
   "Đã có biến cố hay chưa",
   [
    2
   ],
   [
    [
     "Dự phòng tiên phát",
     "Đánh giá nguy cơ toàn thể khi chưa có xơ vữa xác định. Đái tháo đường có tổn thương cơ quan, bệnh thận nặng hoặc LDL-C rất cao cần xem xét riêng."
    ],
    [
     "Dự phòng thứ phát",
     "Hỏi nhồi máu, tái thông mạch, đột quỵ do xơ vữa và bệnh động mạch ngoại biên. Đừng chỉ nhìn mức LDL-C hiện tại sau điều trị."
    ]
   ]
  ],
  [
   "Đích LDL-C",
   "Mức tuyệt đối và % giảm",
   [
    3
   ],
   [
    [
     "Tính nhanh",
     "Tỷ lệ giảm = (LDL-C ban đầu − LDL-C hiện tại) / LDL-C ban đầu × 100%. Từ 160 xuống 72 mg/dL là giảm 55%, nhưng vẫn trên đích 55 mg/dL của nhóm rất cao."
    ]
   ]
  ],
  [
   "Điều trị",
   "Lối sống · thuốc hạ lipid",
   [
    4
   ],
   [
    [
     "Chưa đạt đích",
     "Xác minh tuân thủ, liều tối đa dung nạp và nguyên nhân thứ phát. Nếu vẫn cao dù statin và ezetimibe, đánh giá chỉ định thuốc ức chế PCSK9 ở người nguy cơ phù hợp."
    ]
   ]
  ],
  [
   "Theo dõi",
   "Đáp ứng · dung nạp",
   [],
   [
    [
     "Sau chỉnh thuốc",
     "Đo lại lipid để so cả trị số tuyệt đối và phần trăm giảm. Kiểm tra tương tác thuốc, triệu chứng cơ và xét nghiệm men gan theo chỉ định."
    ],
    [
     "Triệu chứng cơ",
     "Hỏi thời điểm xuất hiện, mức độ yếu đau, vận động và nước tiểu sẫm. Đánh giá CK và chức năng thận khi nghi tổn thương cơ đáng kể."
    ]
   ]
  ]
 ]
};
const colors=['#147863','#385abc','#92521a','#a23868','#6e48aa','#166b87'];
const criteriaStyle=document.createElement('style');
criteriaStyle.textContent=`
.cm-panels .cm-criteria{margin:8px 0 18px;line-height:1.55;font-size:15px}
.cm-criteria table{width:100%;table-layout:fixed;border-spacing:0;border:1px solid var(--border);border-radius:12px;overflow:hidden;margin:8px 0 12px;font-size:inherit}
.cm-criteria :is(td,th){text-align:left;vertical-align:top;padding:9px 10px;overflow-wrap:anywhere}
.cm-criteria thead th,.cm-criteria .cm-rule{color:var(--green);background:var(--soft);font-weight:700}
.cm-criteria tbody :is(td,th){border-top:1px solid var(--border)}
.cm-criteria tbody th{color:var(--green);font-weight:650}
.cm-criteria tr>*+*{border-left:1px solid var(--border)}
.cm-criteria ul{margin:0;padding-left:1.15em;list-style:disc}
.cm-criteria li+li{margin-top:6px}
.cm-criteria li::marker{color:var(--tone)}
.cm-criteria .cm-rule{padding:11px 12px;border-radius:11px;margin-bottom:12px}
.cm-criteria .cm-rule span{display:block}
@media(max-width:480px){.cm-criteria :is(td,th){padding:8px 6px}.cm-criteria td ul{padding-left:1em}}
`;
document.head.append(criteriaStyle);
function criteria(slug,idx,points,esc){
 const list=xs=>'<ul>'+xs.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
 const rule=(...xs)=>'<div class="cm-rule">'+xs.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>';
 const table=(a,b,rows,width=30)=>'<table><colgroup><col style="width:'+width+'%"><col></colgroup><thead><tr><th scope="col">'+esc(a)+'</th><th scope="col">'+esc(b)+'</th></tr></thead><tbody>'+rows.map(([k,v])=>'<tr><th scope="row">'+esc(k)+'</th><td>'+(Array.isArray(v)?list(v):esc(v))+'</td></tr>').join('')+'</tbody></table>';
 const box=x=>'<div class="cm-criteria">'+x+'</div>';
 let top='';
 function replace(label,html,n=1){
  const pos=points.findIndex(p=>p[0]===label);
  if(pos>=0)points.splice(pos,n,[label,'',null,box(html)]);
 }
 const key=slug+'/'+idx;
 if(key==='suy-tim/1'){
  points.length=0;
  top=box(rule('≥ 2 tiêu chuẩn chính','hoặc 1 chính + ≥ 2 phụ')+
   table('Nhóm','Tiêu chuẩn',[
    ['Chính',['Khó thở khi nằm hoặc khó thở kịch phát về đêm','Tĩnh mạch cổ nổi','Ran phổi','Tim to trên X-quang','Phù phổi cấp','Tiếng tim T3','Áp lực tĩnh mạch tăng >16 cmH₂O','Phản hồi gan–tĩnh mạch cổ dương tính']],
    ['Phụ',['Phù mắt cá hai bên','Ho về đêm','Khó thở khi gắng sức','Gan to','Tràn dịch màng phổi','Dung tích sống giảm 1/3 so với mức tối đa','Nhịp tim >120 lần/phút']],
    ['Chính hoặc phụ','Giảm >4,5 kg trong 5 ngày nhờ điều trị (theo giáo trình).']
   ],24)+'<b>Cách đếm</b>'+list(['Khó thở khi nằm và khó thở kịch phát về đêm chỉ tính chung một tiêu chuẩn.','Chỉ tính tiêu chuẩn phụ khi không giải thích được bằng bệnh khác.','Giảm cân sau điều trị chỉ tính một lần.']));
 }
 if(key==='suy-tim/2')replace('Bối cảnh cấp',table('Dấu ấn','Ít gợi suy tim cấp',[['BNP','<100 pg/mL'],['NT-proBNP','<300 pg/mL']],40)+list(['Béo phì có thể làm giảm nồng độ.','Rung nhĩ và suy thận có thể làm tăng nồng độ.']));
 if(key==='suy-tim/3'){
  replace('Phân nhóm EF',table('Phân suất tống máu','EF',[['Giảm','≤40%'],['Giảm nhẹ','41–49%'],['Bảo tồn','≥50%']],62)+'EF bảo tồn cần bằng chứng khách quan phù hợp tăng áp lực đổ đầy hoặc bất thường cấu trúc, chức năng tim.');
  replace('NYHA khi ổn định',table('Độ','Mức hoạt động gây triệu chứng',[['I','Không hạn chế hoạt động.'],['II','Hoạt động thông thường.'],['III','Gắng sức nhẹ hơn bình thường.'],['IV','Có thể có triệu chứng ngay khi nghỉ.']],19));
 }
 if(key==='tang-huyet-ap/0')replace('Ngưỡng chẩn đoán',table('Nơi đo','HA (mmHg)',[['Phòng khám','≥140/90'],['Tại nhà','≥135/85'],['Trung bình 24 giờ','≥130/80']],53)+'Theo bảng châu Âu trong giáo trình, chỉ cần tâm thu hoặc tâm trương đạt ngưỡng.');
 if(key==='tang-huyet-ap/1')replace('Phân độ tại phòng khám',table('Độ','Tâm thu hoặc tâm trương (mmHg)',[['1','140–159 hoặc 90–99'],['2','160–179 hoặc 100–109'],['3','≥180 hoặc ≥110']],18)+rule('Nếu hai trị số khác độ, chọn độ cao hơn.')+'Ví dụ 168/96 mmHg thuộc độ 2.');
 if(key==='tang-huyet-ap/2')replace('Kiểu hình',table('Chỉ tăng HA','Gợi ý khi chưa điều trị',[['Tại phòng khám','Áo choàng trắng'],['Ngoài phòng khám','Tăng HA ẩn giấu']],45));
 if(key==='van-tim/3')replace('Nặng chênh áp cao',table('Chỉ số điển hình','Ngưỡng',[['Vmax','≥4 m/s'],['Chênh áp trung bình','≥40 mmHg'],['Diện tích van','≤1 cm²']],58));
 if(key==='vanh-cap/1'){
  replace('Phân nhóm',rule('ST mới chênh lên ở ≥2 chuyển đạo liên tiếp')+table('Chuyển đạo','Ngưỡng ST',[['Ngoài V2–V3','Thường ≥1 mm'],['V2–V3','Nam <40 tuổi ≥2,5 mm'],['V2–V3','Nam ≥40 tuổi ≥2 mm'],['V2–V3','Nữ ≥1,5 mm']],38)+'Áp dụng khi không có phì đại thất trái hoặc block nhánh trái.');
  replace('Định khu',table('Vùng','Chuyển đạo gợi ý',[['Dưới','DII, DIII, aVF'],['Bên','DI, aVL, V5–V6'],['Trước vách','V1–V4']],36)+'So với ECG cũ và tìm biến đổi đối ứng.');
 }
 if(key==='vanh-cap/3'){
  replace('Killip I–II',table('Killip','Dấu hiệu',[['I','Chưa có dấu suy tim.'],['II','Ran ẩm dưới nửa phế trường, T3 hoặc tĩnh mạch cổ nổi.'],['III','Phù phổi cấp.'],['IV','Sốc tim với giảm tưới máu ngoại vi.']],24)+'Đánh giá lại khi huyết động thay đổi.',2);
  if(points[0]?.[3])points[0][0]='Phân độ Killip';
 }
 if(key==='vanh-man/0'){
  replace('Ba đặc điểm',list(['Khó chịu sau xương ức phù hợp về tính chất và thời gian.','Khởi phát khi gắng sức hoặc xúc động.','Giảm trong vài phút sau nghỉ hoặc dùng nitrate tác dụng nhanh.']));
  replace('Phân loại theo sách',table('Số ý','Đau thắt ngực',[['3/3','Điển hình'],['2/3','Không điển hình'],['0–1/3','Ít gợi ý']])+list(['Vẫn đánh giá nguy cơ nền.','Đau mới khi nghỉ hoặc tăng dần phải loại trừ hội chứng vành cấp.']));
 }
 if(key==='vanh-man/1')replace('Phân độ CCS',table('CCS','Mức hoạt động gây đau',[['I','Chỉ khi gắng sức mạnh.'],['II','Hạn chế nhẹ khi đi nhanh, leo dốc.'],['III','Đi 1–2 dãy nhà hoặc lên một tầng lầu.'],['IV','Hoạt động tối thiểu hoặc lúc nghỉ.']],20));
 if(key==='huyet-khoi/4'){
  points.splice(0,3);
  top=box(table('Điểm','Yếu tố nguy cơ Padua',[
   ['3 mỗi ý',['Giảm vận động','Ung thư hoạt động','Tiền sử huyết khối tĩnh mạch sâu hoặc thuyên tắc phổi','Tình trạng tăng đông đã biết']],
   ['2','Chấn thương hoặc phẫu thuật trong tháng qua'],
   ['1 mỗi ý',['Tuổi ≥70','Suy tim hoặc suy hô hấp','Nhồi máu cơ tim cấp hoặc đột quỵ thiếu máu','Nhiễm trùng cấp hoặc bệnh khớp viêm','Béo phì','Điều trị nội tiết']]],25));
 }
 if(key==='rung-nhi/3')replace('Nguy cơ theo bài giảng',table('Điểm','CHA₂DS₂-VASc',[['2 mỗi ý',['Tuổi ≥75','Tiền sử đột quỵ, TIA hoặc thuyên tắc hệ thống']],['1 mỗi ý',['Suy tim','Tăng huyết áp','Đái tháo đường','Bệnh mạch','Tuổi 65–74','Giới nữ']]],25)+rule('Chỉ chọn một nhóm tuổi.'));
 if(key==='lipid/3')replace('Mục tiêu LDL-C',table('Nguy cơ','Đích LDL-C theo châu Âu',[['Rất cao','<55 mg/dL'],['Cao','<70 mg/dL']],34)+rule('Cả hai nhóm đều cần giảm ≥50% so với trước điều trị.'));
 return top;
}
window.timMindMap=(slug,title,rows,esc)=>{
 const nodes=maps[slug]||rows.map(([heading,body])=>[heading,"",[],[["",body]]]);
 if(!nodes)return "";
 const lines=nodes.map((_,i)=>{
 const x=i<3?30:70,y=15+(i%3)*35,m=i<3?34:66;
 return `<path d="M50 50 C${m} 50 ${m+(i<3?4:-4)} ${y} ${x} ${y}" stroke="${colors[i]}" vector-effect="non-scaling-stroke"/>`;
 }).join("");
 const buttons=nodes.map(([name,hint],i)=>`<button type="button" class="cm-branch" style="--tone:${colors[i]};--r:${i%3+1};--c:${i<3?1:3}" data-cm="${i}" aria-pressed="${i===0}" aria-controls="cm-panel-${i}"><span>${i+1}</span><b>${esc(name)}</b><small>${esc(hint)}</small></button>`).join("");
 const sections=nodes.map(([name,hint,refs,extra],i)=>{
 const points=[...refs.map(n=>rows[n]),...extra];
 return `<section id="cm-panel-${i}" style="--tone:${colors[i]}" ${i?'hidden':''}><h3><span>${i+1}</span>${esc(name)}</h3>${criteria(slug,i,points,esc)}${points.map(([label,body,time,formatted])=>time?`<div class="cm-point" style="padding-bottom:17px"><details style="margin:0;border:0;background:transparent;padding:0"><summary style="cursor:pointer;font-weight:700;color:var(--green);line-height:1.6">${esc(label)}</summary><div style="padding:7px 0">${esc(body)}</div></details><div data-strip="${esc(time)}"></div><a style="display:inline-flex;align-items:center;background:var(--soft);color:var(--green);border-radius:10px;padding:5px 10px;margin-top:6px;font-size:13px;font-weight:600" href="#khoa/tim/ecg/2/m${time.split(':').reduce((n,x)=>60*n+Number(x),0)}">▶ ${esc(time)} · Xem video</a></div>`:`<div class="cm-point">${label?"<b>"+esc(label)+"</b>":""}${formatted||"<div>"+esc(body)+"</div>"}</div>`).join("")}</section>`;
 }).join("");
 return `<div class="cm-wrap"><div class="cm-head"><h2>${slug==="ecg"?"Nhận diện ECG":"Sơ đồ tư duy"}</h2><button type="button" data-cm="all" aria-pressed="false">Mở tất cả</button></div>
 ${slug==="ecg"?'<p style="font-size:14px;color:var(--text)">ECG bệnh lý · ThS.BS Nguyễn Thế Quyền</p><div style="padding:14px 16px;background:var(--soft);border-radius:14px;font-size:14px"><b>Nhìn DII dài → V1 và V6 → nhóm ST–T.</b><br>RR đều không? Có P và P có dẫn xuống thất không? QRS rộng hay hẹp? ST thay đổi ở vùng nào?<br><small>25 mm/s · 10 mm/mV. Ngang 1 ô nhỏ = 40 ms, dọc 1 ô nhỏ = 0,1 mV.</small></div>':""}
 <div class="cm-tree" role="group" aria-label="Các nhánh ${esc(title)}"><svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke-width="2.5">${lines}</svg>
 <div class="cm-root"><svg width="46" height="19" viewBox="0 0 46 19" aria-hidden="true"><path d="M1 10h12l4-5 5 13 5-17 4 9h14" fill="none" stroke="#a7efd2" stroke-linejoin="round" stroke-width="2"/></svg>${esc(title)}</div>
 ${buttons}</div><div class="cm-panels" aria-live="polite">${sections}</div></div>`;
};
document.addEventListener("click",e=>{
 const b=e.target.closest("button[data-cm]");if(!b)return;
 const wrap=b.closest(".cm-wrap"),all=wrap.querySelector('[data-cm="all"]');
 const open=b===all&&all.getAttribute('aria-pressed')!=='true';
 if(b!==all)wrap.dataset.selected=b.dataset.cm;
 const index=Number(wrap.dataset.selected||0);
 all.setAttribute('aria-pressed',String(open));all.textContent=open?'Thu gọn':'Mở tất cả';
 wrap.querySelectorAll('.cm-branch').forEach((el,i)=>el.setAttribute('aria-pressed',String(open||i===index)));
 wrap.querySelectorAll('.cm-panels section').forEach((el,i)=>el.hidden=!open&&i!==index);
 if(wrap.closest('[data-lesson="tim/ecg"]'))wrap.querySelectorAll('.cm-point details').forEach(el=>el.open=open);
 const panel=wrap.querySelector('.cm-panels');
 if(panel.getBoundingClientRect().top>innerHeight-120)wrap.querySelector('.cm-tree').scrollIntoView({block:'start'});
});
})();
(() => {
 const root=document.getElementById("app");
 const escapeText=value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const samples={"8:05": [1, 8], "8:24": [2, 8], "9:02": [3, 9], "40:20": [18, 3], "45:56": [21, 10], "50:04": [22, 11], "55:17": [23, 11], "58:13": [24, 12], "1:03:21": [25, 12], "1:05:34": [26, 13], "1:07:22": [27, 13], "1:09:51": [28, 14], "1:11:10": [29, 14], "1:12:42": [30, 16], "1:14:09": [31, 16], "1:19:47": [33, 16], "1:17:26": [31, 16], "11:12": [4, 0], "13:24": [5, 0], "15:13": [6, 0], "17:16": [7, 0], "18:38": [8, 0], "19:53": [9, 0], "21:45": [10, 0], "23:55": [11, 0], "25:07": [12, 0], "26:29": [13, 0], "27:29": [14, 0], "28:59": [15, 0], "32:18": [16, 0], "35:37": [17, 0], "42:03": [19, 0], "43:18": [20, 0]};
function insertSamples(target){
 for(const el of target.querySelectorAll('[data-strip]')){
  const sample=samples[el.dataset.strip];
  if(!sample||el.querySelector('img'))continue;
  const src=sample[0]===3&&el.dataset.blind==="true"?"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":window.quyenECG?.[sample[0]]||window.ecgExtra?.[sample[0]];
  if(!src)continue;
  el.replaceChildren();
  const [id,page]=sample;
  const label=el.parentElement.querySelector('summary')?.textContent||'ECG thực hành';
  const b=document.createElement('button');
  b.type='button';
  b.style.cssText='display:block;max-width:100%;padding:0;background:white;cursor:zoom-in;border:0;border-radius:9px;overflow:hidden;height:auto;margin:10px 0 4px';
  b.setAttribute('aria-label','Phóng to ECG · '+label);
  const img=new Image();
  img.alt='ECG minh họa · '+label;
  img.src='data:image/webp;base64,'+src;
  img.style.cssText='display:block;width:auto;max-width:100%;height:auto;max-height:340px;object-fit:contain';
  b.append(img);
  b.onclick=()=>{
   const d=document.createElement('dialog');
   d.style.cssText='width:94vw;max-width:1500px;border:none;border-radius:14px;padding:12px;background:white;color:#18372e';
   d.innerHTML='<div style="display:flex;align-items:center;gap:12px;justify-content:space-between;margin-bottom:10px"><strong></strong><button type="button" style="cursor:pointer;padding:8px 14px">Đóng</button></div><div style="overflow:auto;max-height:75dvh"></div>';
   d.querySelector('strong').textContent=label;
   const big=img.cloneNode();
   big.style.cssText='display:block;width:100%;height:auto;max-width:none;cursor:zoom-in';
   big.onclick=()=>{const zoom=big.style.width==='100%';big.style.width=zoom?'200%':'100%';big.style.cursor=zoom?'zoom-out':'zoom-in'};
   d.lastElementChild.append(big);
   d.querySelector('button').onclick=()=>d.close();
   d.onclose=()=>d.remove();
   document.body.append(d);d.showModal();
  };
  const cap=document.createElement('small');
  cap.textContent='Slide thầy Quyền · tr. '+page+' · Chạm hình để phóng to';
  cap.style.cssText='font-size:12px;color:var(--muted)';
  if(!page){
   const [author,url]=window.ecgExtraSources[id],lic=id===4?'by-sa':'by-nc-sa';
   const credit=(name,href)=>{const a=document.createElement('a');a.href=href;a.textContent=name;a.target='_blank';a.rel='noopener';return a};
   cap.replaceChildren(credit(author,url),' · ',credit('CC '+lic.toUpperCase()+' 4.0','https://creativecommons.org/licenses/'+lic+'/4.0/'),' · Chuyển sang WebP');
  }
  if(el.dataset.blind==='true')cap.textContent='Chạm hình để phóng to';
  el.append(b,cap);
 }
}
const galleries=new Map();
function loadSamples(target){
 insertSamples(target);
 const files=['ecg-quyen-slides','ecg-strips-0','ecg-strips-1','ecg-strips-2'];
 for(const file of files){
  if(!galleries.has(file))galleries.set(file,new Promise((resolve,reject)=>{
    const script=document.createElement('script');script.src='./'+file+'.js';script.onload=resolve;script.onerror=reject;document.head.append(script);
  }));
  galleries.get(file).then(()=>insertSamples(target)).catch(()=>galleries.delete(file));
 }
 Promise.allSettled([...galleries.values()]).then(()=>{
  if(!target.isConnected)return;
  insertSamples(target);
  for(const el of target.querySelectorAll('[data-strip]'))if(!el.querySelector('img')){
   const retry=document.createElement('button');retry.textContent='Tải lại ảnh ECG';retry.type='button';retry.onclick=()=>loadSamples(target);el.replaceChildren(retry);
  }
 });
}
window.loadECGSamples=loadSamples;
if(root?.querySelector('[data-strip]'))loadSamples(root);
 function displayMap(){
  const target=root.querySelector('#lesson-theory[data-lesson]');
  const list=target?.querySelector('.nt > dl');
  if(!list)return;
  const slug=target.dataset.lesson.split('/')[1];
  const title=root.querySelector('.lx-main h1')?.textContent;
  const rows=window.noi2Notes?.[slug]?.[2];
  if(!title||!rows)return;
  const html=window.timMindMap(slug,title,rows,escapeText);
  if(!html)return;
  const template=document.createElement("template");
  template.innerHTML=html;
  target.querySelector('.nt-head')?.remove();
  list.replaceWith(template.content);
  if(slug==="ecg"){
   loadSamples(target);
   const m=location.hash.match(/^#khoa\/tim\/ecg\/2\/m(\d{1,4})$/);
   const player=root.querySelector('.lx-main iframe');
   if(m&&player&&Number(m[1])<=4843){
    const u=new URL(player.src);
    if(u.pathname==="/embed/qPMOUO3_EYc"){
     u.searchParams.set("start",m[1]);
     player.src=u.href;
     const link=root.querySelector('.lx-top a[target="_blank"]');
     if(link)link.href="https://youtu.be/qPMOUO3_EYc?t="+m[1];
     const item=target.querySelector('a[href="'+location.hash+'"]');
     const section=item?.closest('section[id^="cm-panel-"]');
     if(section){
      const wrap=target.querySelector(".cm-wrap");
      const idx=section.id.split("-").pop();
      wrap.dataset.selected=idx;
      wrap.querySelectorAll('.cm-branch').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.cm===idx)));
      wrap.querySelectorAll('.cm-panels section').forEach(el=>el.hidden=el!==section);
      item.parentElement.querySelector('details').open=true;
     }
    }
   }
  }
 }
 if(root){
  new MutationObserver(displayMap).observe(root,{childList:true});
  displayMap();
 }
})();
