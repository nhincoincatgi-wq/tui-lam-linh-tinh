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
    "Ở DII, P rộng ≥120 ms (3 ô nhỏ ở 25 mm/s), thường có hai đỉnh. Đối chiếu V1 tìm P hai pha với phần âm cuối sâu và rộng. Trên mẫu của thầy, P rộng 4 ô = 160 ms.",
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
    "Sau khoảng nghỉ, các QRS rộng xuất hiện chậm. Trong ví dụ, PP khoảng 5 ô lớn tương ứng 60 lần/phút, RR khoảng 11 ô lớn tương ứng 27 lần/phút. Hai chuỗi độc lập. Phân biệt nhát thoát đến muộn với ngoại tâm thu đến sớm.",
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
 return `<section id="cm-panel-${i}" style="--tone:${colors[i]}" ${i?'hidden':''}><h3><span>${i+1}</span>${esc(name)}</h3>${points.map(([label,body,time])=>time?`<div class="cm-point" style="padding-bottom:17px"><details style="margin:0;border:0;background:transparent;padding:0"><summary style="cursor:pointer;font-weight:700;color:var(--green);line-height:1.6">${esc(label)}</summary><div style="padding:7px 0">${esc(body)}</div></details><div data-strip="${esc(time)}"></div><a style="display:inline-flex;align-items:center;background:var(--soft);color:var(--green);border-radius:10px;padding:5px 10px;margin-top:6px;font-size:13px;font-weight:600" href="#khoa/tim/ecg/2/m${time.split(':').reduce((n,x)=>60*n+Number(x),0)}">▶ ${esc(time)} · Xem video</a></div>`:`<div class="cm-point">${label?"<b>"+esc(label)+"</b>":""}<div>${esc(body)}</div></div>`).join("")}</section>`;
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
const samples={"8:05":[1,8],"8:24":[2,8],"9:02":[3,9],"40:20":[18,3],"45:56":[21,10],"50:04":[22,11],"55:17":[23,11],"58:13":[24,12],"1:03:21":[25,12],"1:05:34":[26,13],"1:07:22":[27,13],"1:09:51":[28,14],"1:11:10":[29,14],"1:12:42":[30,16],"1:14:09":[31,16],"1:19:47":[33,16],"1:17:26":[31,16]};
function insertSamples(target){
 for(const el of target.querySelectorAll('[data-strip]')){
  const sample=samples[el.dataset.strip];
  if(!sample||!window.quyenECG?.[sample[0]]||el.firstChild)continue;
  const [id,page]=sample;
  const label=el.parentElement.querySelector('summary').textContent;
  const b=document.createElement('button');
  b.type='button';
  b.style.cssText='display:block;max-width:100%;padding:0;background:white;cursor:zoom-in;border:0;border-radius:9px;overflow:hidden;height:auto;margin:10px 0 4px';
  b.setAttribute('aria-label','Phóng to ECG · '+label);
  const img=new Image();
  img.alt='ECG minh họa · '+label;
  img.src='data:image/webp;base64,'+window.quyenECG[id];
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
  el.append(b,cap);
 }
}
let gallery;
function loadSamples(target){
 if(window.quyenECG)return insertSamples(target);
 if(!gallery)gallery=new Promise((resolve,reject)=>{
 const s=document.createElement('script');s.src='./ecg-quyen-slides.js';s.onload=resolve;s.onerror=reject;document.head.append(s);
 });
 gallery.then(()=>insertSamples(target)).catch(()=>{gallery=null});
}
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
