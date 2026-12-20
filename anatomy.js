// Course material is authored here. No external document IDs or private assets.
(() => {
 const data=window.STUDY_DATA;
 const days=[
  ["Xương chậu, khớp háng và xương đùi","5–10","Phân biệt mốc xương, diện khớp và dây chằng.","gp01"],
  ["Vùng mông","11–16","Các lớp cơ, cơ hình lê, mạch mông và thần kinh tọa."],
  ["Đùi trước và đùi trong","17–29","Cơ, tam giác đùi, ống cơ khép và bó mạch đùi."],
  ["Đùi sau, trám khoeo và gối","30–36","Nhóm cơ sau đùi, thần kinh chày, mác chung và khớp gối."],
  ["Cẳng chân","37–53","Xương chày, xương mác và cơ các khoang trước, sau, ngoài."],
  ["Cổ chân và bàn chân","54–60","Ống cổ chân, mu chân, các lớp gan chân, mạch và thần kinh."],
  ["Ôn tập toàn chi dưới","","Tự chỉ mốc trên mô hình, lần theo mạch và thần kinh, ôn lại câu sai."]
 ];
 const parts=[
  {title:"Xương chậu và đai hông",pages:"5–7",lead:"Tìm ổ cối trước. Đây là nơi ba phần của xương chậu gặp nhau. Nhìn xuống dưới ổ cối để tìm lỗ bịt.",
   rows:[
    ["Phần chậu","Lần dọc mào chậu đến các gai chậu. Phân biệt hố chậu ở mặt trong với diện mông ở mặt ngoài."],
    ["Phần ngồi","Tìm gai ngồi, ụ ngồi và ngành ngồi. Khi gọi tên, phân biệt mỏm nhọn của gai với vùng gồ rộng của ụ."],
    ["Phần mu","Từ thân xương mu, xác định ngành trên, ngành dưới và diện khớp mu."],
    ["Đai hông và khung chậu","Hai xương chậu tạo đai hông. Tính thêm xương cùng và xương cụt sẽ có khung chậu, vừa chịu tải vừa che chở các tạng chậu."],
    ["Khớp cùng chậu","Hai diện tai của xương cùng và xương chậu tiếp nhau. Phần trước là khớp hoạt dịch, phần sau có dây chằng giữ vững. Tải trọng từ cột sống truyền qua đây xuống chi dưới."],
    ["Khớp mu","Hai xương mu nối nhau ở phía trước qua đĩa sụn sợi. Đây là khớp sụn thứ phát, cử động ít để chịu lực."]
   ],ask:"Chỉ vào ổ cối. Ba phần nào cùng tạo nên ổ này?",answer:"Phần chậu, phần ngồi và phần mu. Lỗ bịt là mốc khác, nằm thấp hơn ổ cối."},
  {title:"Khớp háng",pages:"8–9",lead:"Đặt chỏm đùi vào ổ cối trên mô hình. Diện nguyệt tiếp với chỏm, còn sụn viền bao quanh bờ ổ giúp ổ sâu và vững hơn.",
   rows:[
    ["Kiểu khớp","Khớp hoạt dịch hình chỏm. Thử gọi tên từng cặp động tác theo ba trục gồm gấp – duỗi, dạng – khép và xoay trong – xoay ngoài."],
    ["Bao khớp","Ở xương chậu, bao khớp bám quanh ổ cối. Ở mặt trước xương đùi, lần tới đường gian mấu."],
    ["Dây chằng chậu đùi","Rất chắc, giúp hãm động tác duỗi háng quá mức."],
    ["Dây chằng mu đùi","Hạn chế dạng háng quá mức, đồng thời góp phần hạn chế duỗi."],
    ["Dây chằng ngồi đùi","Gia cố mặt sau khớp và căng lên khi duỗi háng."],
    ["Dây chằng chỏm đùi","Có nhánh mạch nhỏ đi theo dây chằng tới chỏm xương đùi."]
   ],ask:"Khi dạng háng quá mức, dây chằng nào giúp hãm động tác?",answer:"Dây chằng mu đùi. Nếu câu hỏi đổi thành quá duỗi, nhớ vai trò của dây chằng chậu đùi."},
  {title:"Xương đùi",pages:"10",lead:"Định hướng từ thân xương. Tìm đường ráp để xác định mặt sau, rồi kiểm tra lại bằng mào gian mấu ở đầu trên.",
   rows:[
    ["Đầu trên","Nhận diện chỏm, cổ và hai mấu chuyển lớn, bé. Chỏm hướng về ổ cối."],
    ["Giữa hai mấu chuyển","Mặt trước có đường gian mấu, cũng là nơi bao khớp háng bám phía trước. Mặt sau có mào gian mấu."],
    ["Thân xương","Đường ráp chạy ở mặt sau. Tìm thêm lồi củ cơ mông ở phần trên thân xương."],
    ["Đầu dưới","Xác định lồi cầu trong và ngoài. Nhìn từ trước tìm diện bánh chè, nhìn từ sau tìm hố gian lồi cầu."],
    ["Củ cơ khép","Tìm mỏm trên lồi cầu trong trước, rồi tìm củ cơ khép ngay phía trên mốc đó."]
   ],ask:"Nhìn thấy đường ráp và hố gian lồi cầu thì em đang nhìn mặt nào?",answer:"Mặt sau. Ở đầu trên cùng mặt này, em sẽ thấy mào gian mấu."}
 ];
 const qs=[
  ["Ổ cối được tạo thành tại chỗ hợp nhất của những phần nào?",["Chậu, cùng, mu","Chậu, ngồi, mu","Ngồi, cùng, cụt","Chậu, mu, cụt"],1,"Ba phần của một xương chậu gặp nhau tại ổ cối. Xương cùng và cụt tham gia khung chậu.",0],
  ["Khi lần đường truyền tải từ cột sống sang hai xương chậu, cần xác định khớp nào?",["Khớp mu","Khớp háng","Khớp cùng chậu","Khớp gối"],2,"Khớp cùng chậu nối hai diện tai và truyền tải từ cột sống xuống chi dưới.",0],
  ["Ở khớp háng, cấu trúc nào làm ổ cối sâu thêm?",["Sụn viền","Diện nguyệt","Dây chằng chỏm đùi","Đĩa sụn sợi khớp mu"],0,"Sụn viền làm sâu ổ cối và góp phần giữ vững chỏm đùi.",1],
  ["Dây chằng nào vừa hạn chế dạng háng quá mức vừa hỗ trợ hạn chế duỗi?",["Chậu đùi","Ngồi đùi","Chỏm đùi","Mu đùi"],3,"Mu đùi hãm dạng quá mức. Chậu đùi đặc biệt quan trọng khi hạn chế quá duỗi.",1],
  ["Ở mặt trước xương đùi, bao khớp háng bám tới mốc nào?",["Mào gian mấu","Đường gian mấu","Đường ráp","Củ cơ khép"],1,"Đường gian mấu ở trước, mào gian mấu ở sau.",2],
  ["Từ củ cơ khép đi ngay xuống dưới, em gặp mốc nào?",["Mấu chuyển bé","Mỏm trên lồi cầu ngoài","Mỏm trên lồi cầu trong","Lồi củ cơ mông"],2,"Củ cơ khép nằm ngay trên mỏm trên lồi cầu trong ở đầu dưới xương đùi.",2]
 ].map(([question,options,answer,explanation,axis],i)=>({credit:'gp01-'+(i+1),question,options,answer,explanation,axis,group:parts[axis].title}));
 data.days=days;
 data.categories=[{id:"d1",title:"Ngày 1",icon:"01"}];
 data.primary=["d1"];
 data.lessons=[{id:"gp01",cat:"d1",source:"course",title:days[0][0],parts,qs,cases:[],previousKey:[],refs:[]}];
})();
