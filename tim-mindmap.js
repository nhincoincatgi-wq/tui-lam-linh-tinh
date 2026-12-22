(() => {
const maps={
 "ecg": [
  [
   "Giấy & tần số",
   "25 mm/s · 10 mm/mV",
   [
    0,
    1
   ],
   [
    [
     "Kiểm chất lượng",
     "Tìm rung đường nền, đảo điện cực chi, mất chuyển đạo. Nếu tốc độ 50 mm/s, mỗi ô nhỏ chỉ còn 0,02 giây."
    ],
    [
     "Tính nhanh",
     "Hai R cách nhau 4 ô lớn ở 25 mm/s tương ứng 75 lần/phút. Đừng dùng một khoảng RR duy nhất khi nhịp không đều."
    ]
   ]
  ],
  [
   "Nhịp & trục",
   "P → QRS · DI, aVF",
   [
    2
   ],
   [
    [
     "Nhịp",
     "Đánh dấu từng P, so PP và RR, kiểm tra mọi P có dẫn xuống thất và mỗi QRS có P đi trước hay không."
    ],
    [
     "Trục nhanh",
     "DI dương, aVF âm và DII âm gợi lệch trái. DI âm, aVF dương gợi lệch phải. Nếu cả hai âm, kiểm tra điện cực rồi xét trục vô định."
    ]
   ]
  ],
  [
   "Khoảng dẫn truyền",
   "PR · QRS · QTc",
   [
    3
   ],
   [
    [
     "Đo đúng",
     "PR từ đầu P đến đầu QRS. QT từ đầu QRS đến cuối T. Chọn chuyển đạo nhìn rõ điểm kết thúc sóng."
    ],
    [
     "Hiệu chỉnh",
     "Công thức Bazett dùng QT chia căn bậc hai RR khi cả hai tính bằng giây. Cẩn trọng khi nhịp quá nhanh hoặc quá chậm."
    ]
   ]
  ],
  [
   "Nhĩ & block AV",
   "RR · P · nhịp rơi",
   [
    4
   ],
   [
    [
     "Block độ I",
     "PR trên 200 ms, mọi P đều dẫn xuống thất. Độ III có phân ly nhĩ thất với nhịp thoát, cần đánh giá huyết động ngay."
    ],
    [
     "Đừng nhầm",
     "Nhịp không đều vẫn có thể do ngoại tâm thu. Tìm nhát đến sớm và sóng P trước khi kết luận rung nhĩ."
    ]
   ]
  ],
  [
   "Dẫn truyền thất",
   "V1 đối chiếu V6",
   [],
   [
    [
     "Block nhánh phải",
     "QRS rộng, dạng rsR′ hoặc rSR′ ở V1–V2 và S cuối rộng ở DI, V6. Đánh giá cả hình dạng lẫn thời gian QRS."
    ],
    [
     "Block nhánh trái",
     "QRS rộng, R rộng hoặc có khấc ở DI, aVL, V5–V6 và phức bộ âm trội ở V1. Biến đổi ST–T thứ phát gây khó đánh giá thiếu máu."
    ],
    [
     "Nhịp nhanh QRS rộng",
     "Ưu tiên loại trừ nhịp nhanh thất, nhất là khi có bệnh tim cấu trúc. Kiểm tra mạch và tình trạng tưới máu ngay."
    ]
   ]
  ],
  [
   "ST–T & kết luận",
   "Vùng tổn thương",
   [
    5
   ],
   [
    [
     "Ghi bổ sung",
     "ST chênh xuống V1–V3 kèm R nổi bật gợi tổn thương thành sau. Ghi V7–V9. Khi nhồi máu dưới, xem thêm V3R–V4R."
    ],
    [
     "Trả kết quả",
     "Nêu nhịp, tần số, trục, khoảng dẫn truyền, bất thường QRS, ST–T và kết luận. Đau ngực còn tiếp diễn cần ECG nối tiếp dù bản đầu bình thường."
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
 const nodes=maps[slug];
 if(!nodes)return "";
 const lines=nodes.map((_,i)=>{
 const x=i<3?30:70,y=15+(i%3)*35,m=i<3?34:66;
 return `<path d="M50 50 C${m} 50 ${m+(i<3?4:-4)} ${y} ${x} ${y}" stroke="${colors[i]}" vector-effect="non-scaling-stroke"/>`;
 }).join("");
 const buttons=nodes.map(([name,hint],i)=>`<button type="button" class="cm-branch" style="--tone:${colors[i]};--r:${i%3+1};--c:${i<3?1:3}" data-cm="${i}" aria-pressed="${i===0}" aria-controls="cm-panel-${i}"><span>${i+1}</span><b>${esc(name)}</b><small>${esc(hint)}</small></button>`).join("");
 const sections=nodes.map(([name,hint,refs,extra],i)=>{
 const points=[...refs.map(n=>rows[n]),...extra];
 return `<section id="cm-panel-${i}" style="--tone:${colors[i]}" ${i?'hidden':''}><h3><span>${i+1}</span>${esc(name)}</h3>${points.map(([label,body])=>`<div class="cm-point"><b>${esc(label)}</b><div>${esc(body)}</div></div>`).join("")}</section>`;
 }).join("");
 return `<div class="cm-wrap"><div class="cm-head"><h2>Sơ đồ tư duy</h2><button type="button" data-cm="all" aria-pressed="false">Mở tất cả</button></div>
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
 const panel=wrap.querySelector('.cm-panels');
 if(panel.getBoundingClientRect().top>innerHeight-120)wrap.querySelector('.cm-tree').scrollIntoView({block:'start'});
});
})();
(() => {
 const root=document.getElementById("app");
 const escapeText=value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 function displayMap(){
  const target=root.querySelector('#lesson-theory[data-lesson^="tim/"]');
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
 }
 if(root){
  new MutationObserver(displayMap).observe(root,{childList:true});
  displayMap();
 }
})();