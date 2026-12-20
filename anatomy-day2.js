// Ngày 2 — nội dung tự biên soạn theo bài giảng 2026, trang 11–16.
(() => {
 const data=window.STUDY_DATA;
 const parts=[
  {title:"Cơ mông lớp nông và giữa",pages:"11–12",
   lead:"Tìm hai mốc trên xương đùi đã học ở ngày 1. Cơ mông lớn bám vào lồi củ cơ mông, còn cơ mông nhỡ bám vào mấu chuyển lớn.",
   rows:[
    ["Định hướng","Vùng mông gồm nhóm cơ mông và nhóm cơ xoay ngoài sâu. Khi chuyển xuống đùi, phân biệt ba vùng trước, trong và sau."],
    ["Cơ mông lớn","Bám tận ở dải chậu chày và lồi củ cơ mông. Động tác chính trong bài là duỗi và xoay ngoài đùi. Thần kinh mông dưới chi phối."],
    ["Cơ mông nhỡ","Từ mặt ngoài cánh chậu đến mấu chuyển lớn. Cơ dạng đùi và giữ chậu cân bằng khi đứng một chân. Thần kinh mông trên chi phối."],
    ["Cơ căng mạc đùi","Từ gai chậu trước trên và mào chậu đến dải chậu chày. Cùng nhận thần kinh mông trên với cơ mông nhỡ."],
    ["Liên hệ với đùi","Ở trước có cơ may và cơ tứ đầu đùi. Ở trong có các cơ khép, cơ thon và cơ lược. Ở sau có cơ nhị đầu đùi, cơ bán gân và cơ bán màng."]
   ],
   ask:"Hai cơ nào trong phần này cùng bám vào dải chậu chày? Chúng có chung thần kinh chi phối không?",
   answer:"Cơ mông lớn và cơ căng mạc đùi. Cơ mông lớn nhận thần kinh mông dưới, còn cơ căng mạc đùi nhận thần kinh mông trên."},
  {title:"Lớp sâu và cơ hình lê",pages:"13",
   lead:"Tìm cơ hình lê trước khi gọi tên các mạch và thần kinh. Lần từ mặt chậu của xương cùng ra phía mấu chuyển lớn, rồi xác định bờ trên và bờ dưới cơ.",
   rows:[
    ["Cơ mông bé","Đi từ cánh chậu tới mấu chuyển lớn. Cùng dạng đùi với cơ mông nhỡ và còn giúp xoay trong đùi."],
    ["Cơ hình lê","Nguyên ủy ở mặt chậu xương cùng, bám tận ở mấu chuyển lớn. Dùng cơ này làm mốc khi quan sát lỗ ngồi lớn."],
    ["Cơ bịt trong và hai cơ sinh đôi","Nhớ chung vùng bám tận ở mặt trong mấu chuyển lớn. Phân biệt hai cơ sinh đôi trên và dưới."],
    ["Cơ vuông đùi","Đi từ ụ ngồi tới mào gian mấu, giúp xoay ngoài đùi. Nhớ lại mào gian mấu nằm ở mặt sau xương đùi."],
    ["Cơ bịt ngoài","Đi từ vùng quanh lỗ bịt đến hố mấu chuyển. Khi nhận diện, phân biệt hố mấu chuyển với mào gian mấu của cơ vuông đùi."]
   ],
   ask:"Trên mô hình, một cơ đi từ ụ ngồi đến mào gian mấu. Đó là cơ nào và thực hiện động tác gì?",
   answer:"Cơ vuông đùi, giúp xoay ngoài đùi. Cơ hình lê cũng đi về phía xương đùi nhưng xuất phát từ xương cùng."},
  {title:"Mạch và thần kinh mông",pages:"14–15",
   lead:"Chia các cấu trúc theo vị trí ra khỏi chậu so với cơ hình lê. Với động mạch, nhớ ngành xuất phát. Với thần kinh, nhớ rễ và nhóm cơ đích.",
   rows:[
    ["Trên cơ hình lê","Động mạch mông trên thường tách từ ngành sau động mạch chậu trong, đi qua lỗ ngồi lớn ở phía trên cơ hình lê."],
    ["Thần kinh mông trên","Rễ L4–S1. Đi trên cơ hình lê và chi phối ba cơ gồm mông nhỡ, mông bé và căng mạc đùi."],
    ["Dưới cơ hình lê","Động mạch mông dưới thường tách từ ngành trước động mạch chậu trong. Mạch đi dưới cơ hình lê, cấp máu cho vùng mông và phần trên của đùi sau."],
    ["Thần kinh mông dưới","Rễ L5–S2. Đi dưới cơ hình lê và chi phối cơ mông lớn."],
    ["Khi đứng một chân","Các cơ dạng đùi bên chân trụ giúp giữ chậu thăng bằng. Nếu thần kinh mông trên bên trụ tổn thương, chậu có thể hạ xuống ở bên chân nhấc lên."]
   ],
   ask:"Khi đứng trên chân phải, nửa chậu trái hạ xuống. Nếu nguyên nhân là tổn thương thần kinh mông, em nghĩ đến dây nào và bên nào?",
   answer:"Thần kinh mông trên bên phải. Bên phải là bên chân trụ. Cơ mông nhỡ và mông bé bên này không giữ được nửa chậu đối diện ở ngang mức."},
  {title:"Đường đi thần kinh tọa",pages:"16",
   lead:"Khi tự chỉ trên mô hình, đi theo thứ tự từ cơ hình lê đến mặt sâu cơ mông lớn, xuống đùi sau rồi tới hố khoeo.",
   rows:[
    ["Nguồn gốc","Thần kinh tọa nhận các rễ L4–S3 từ đám rối cùng."],
    ["Vùng mông","Dây thường ra khỏi chậu ở dưới cơ hình lê, sau đó đi sâu dưới cơ mông lớn. Khi xem ảnh có nhãn “TK ngồi”, đó cũng là thần kinh tọa."],
    ["Đùi sau","Thần kinh tọa đi xuống vùng đùi sau, chi phối nhóm cơ đùi sau và phần gân kheo của cơ khép lớn."],
    ["Gần hố khoeo","Vị trí chia thường ở gần đỉnh hố khoeo. Hai nhánh tận là thần kinh chày và thần kinh mác chung."],
    ["Mốc dễ nhầm","Thần kinh tọa đi sâu dưới cơ mông lớn. Dây chi phối chính cơ mông lớn là thần kinh mông dưới."]
   ],
   ask:"Một dây đi dưới cơ hình lê rồi xuống đùi sau và chia thành hai nhánh gần đỉnh hố khoeo. Hãy gọi tên dây, rễ và hai nhánh.",
   answer:"Thần kinh tọa, rễ L4–S3. Hai nhánh là thần kinh chày và thần kinh mác chung."}
 ];
 const qs=[
  ["Cơ nào vừa bám vào dải chậu chày vừa bám vào lồi củ cơ mông?",["Cơ căng mạc đùi","Cơ mông nhỡ","Cơ mông lớn","Cơ mông bé"],2,"Cơ mông lớn có cả hai chỗ bám tận này. Cơ căng mạc đùi cũng bám vào dải chậu chày. (Tr. 12)",0],
  ["Từ mặt chậu xương cùng, em lần một cơ ra mấu chuyển lớn. Đây là cơ nào?",["Cơ hình lê","Cơ bịt ngoài","Cơ vuông đùi","Cơ mông bé"],0,"Cơ hình lê xuất phát từ mặt chậu xương cùng. Cơ mông bé cũng tới mấu chuyển lớn nhưng bắt đầu ở cánh chậu. (Tr. 13)",1],
  ["Mạch nào thường tách từ ngành sau động mạch chậu trong và ra trên cơ hình lê?",["Động mạch mông dưới","Động mạch đùi","Động mạch chậu ngoài","Động mạch mông trên"],3,"Động mạch mông trên thường xuất phát từ ngành sau. Động mạch mông dưới thường từ ngành trước và đi dưới cơ hình lê. (Tr. 14)",2],
  ["Khi đứng trên chân trái, nửa chậu phải hạ xuống. Tổn thương thần kinh nào phù hợp nhất?",["Mông trên phải","Mông trên trái","Mông dưới trái","Mông dưới phải"],1,"Chân trái chịu lực. Thần kinh mông trên trái chi phối cơ mông nhỡ và mông bé bên trụ, giúp giữ chậu bên phải không hạ xuống. (Tr. 12, 15)",2],
  ["Dây nào nhận rễ L4–S3, thường đi dưới cơ hình lê rồi chia thành thần kinh chày và mác chung?",["Thần kinh mông trên","Thần kinh mông dưới","Thần kinh tọa","Thần kinh đùi"],2,"Thần kinh tọa đi sâu dưới cơ mông lớn, xuống đùi sau và thường chia gần đỉnh hố khoeo. (Tr. 16)",3]
 ].map(([question,options,answer,explanation,axis],i)=>({credit:'gp02-'+(i+1),question,options,answer,explanation,axis,group:parts[axis].title}));
 data.days[1][3]="gp02";
 data.categories.push({id:"d2",title:"Ngày 2",icon:"02"});
 data.primary.push("d2");
 data.lessons.push({id:"gp02",cat:"d2",source:"course",title:data.days[1][0],parts,qs,cases:[],previousKey:[],refs:[]});
})();
