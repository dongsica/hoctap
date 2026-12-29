import { D, bang, docHieu, tuVung } from './noi-dung-chung.js';

export const tiengViet = [
  D('tv4-danhTu', 'Danh từ chung, danh từ riêng', 'Phân biệt danh từ chung và danh từ riêng.', 'Cùng con tìm tên riêng trên biển hiệu.', bang(`
Từ nào là danh từ riêng?|Đà Lạt|thành phố|cao nguyên|Danh từ riêng là tên của một người, một nơi cụ thể.
Từ nào là danh từ riêng?|Lê Lợi|vị vua|anh hùng|“Lê Lợi” là tên một người cụ thể.
Từ nào là danh từ chung?|dòng sông|Cửu Long|Bạch Đằng|Danh từ chung gọi tên một loại sự vật.
Từ nào là danh từ chung?|học sinh|Nguyễn Du|Phú Quốc|“Học sinh” gọi chung mọi người đi học.
Trong câu “Bạn Lan đến thư viện.”, danh từ riêng là từ nào?|Lan|bạn|thư viện|“Lan” là tên riêng.
Tên tổ chức nào viết đúng?|Trường Tiểu học Kim Đồng|trường tiểu học kim đồng|Trường tiểu học kim Đồng|Viết hoa chữ đầu các bộ phận tạo thành tên.`)),
  D('tv4-thanhPhan', 'Chủ ngữ, vị ngữ', 'Nhận biết thành phần chính của câu.', 'Hỏi con: ai (cái gì)? làm gì, thế nào?', bang(`
Chủ ngữ trong câu “Đàn bò gặm cỏ trên đồi.” là gì?|Đàn bò|gặm cỏ|trên đồi|Chủ ngữ trả lời câu hỏi Ai? Con gì? Cái gì?
Vị ngữ trong câu “Mẹ em là giáo viên.” là gì?|là giáo viên|Mẹ em|giáo viên em|Vị ngữ nói về chủ ngữ.
Chủ ngữ trong câu “Những bông hoa phượng nở đỏ rực.” là gì?|Những bông hoa phượng|nở đỏ rực|đỏ rực|Cái gì nở đỏ rực?
Vị ngữ trong câu “Chú mèo mướp nằm sưởi nắng.” là gì?|nằm sưởi nắng|Chú mèo mướp|mèo mướp|Chú mèo làm gì?
Chủ ngữ trong câu “Ngoài vườn, chim hót líu lo.” là gì?|chim|Ngoài vườn|hót líu lo|“Ngoài vườn” là trạng ngữ, “chim” là chủ ngữ.
Câu nào đủ chủ ngữ và vị ngữ?|Gió thổi mạnh.|Trên cành cây.|Những chiếc lá vàng.|Câu đủ phải cho biết ai, cái gì và làm gì, thế nào.`)),
  D('tv4-trangNgu', 'Trạng ngữ', 'Nhận biết trạng ngữ chỉ thời gian, nơi chốn, nguyên nhân, mục đích.', 'Cùng con thêm trạng ngữ vào một câu ngắn.', bang(`
Trạng ngữ trong câu “Sáng nay, em đi học sớm.” là gì?|Sáng nay|em|đi học sớm|Trạng ngữ cho biết khi nào.
“Trên cành cây, chim hót.” Trạng ngữ chỉ gì?|Nơi chốn|Thời gian|Nguyên nhân|“Trên cành cây” trả lời câu hỏi Ở đâu?
“Vì trời mưa, lớp em hoãn đi tham quan.” Trạng ngữ chỉ gì?|Nguyên nhân|Mục đích|Nơi chốn|Bắt đầu bằng “vì”, nêu lí do.
“Để khỏe mạnh, em tập thể dục.” Trạng ngữ chỉ gì?|Mục đích|Nguyên nhân|Thời gian|Bắt đầu bằng “để”, nêu mục đích.
“Mùa hè, ve kêu râm ran.” Trạng ngữ chỉ gì?|Thời gian|Nơi chốn|Mục đích|“Mùa hè” trả lời câu hỏi Khi nào?
Chọn trạng ngữ hợp: “…, hoa đào nở rộ.”|Mùa xuân|Vì em ngủ|Để đi học|Hoa đào nở vào mùa xuân.`)),
  D('tv4-nhanHoa', 'Nhân hóa', 'Nhận biết và hiểu tác dụng của nhân hóa.', 'Cho con tả một đồ vật như một người bạn.', bang(`
Câu nào dùng nhân hóa?|Ông mặt trời mỉm cười.|Mặt trời tròn như quả bóng.|Mặt trời mọc ở đằng đông.|Nhân hóa là gọi hoặc tả sự vật như con người.
Câu nào dùng nhân hóa?|Chị gió dạo chơi trên đồng.|Gió thổi rất mạnh.|Gió mùa đông bắc lạnh.|Gió được gọi là “chị” và biết “dạo chơi”.
Trong câu “Bác trống nằm im trên giá.”, từ nào thể hiện nhân hóa?|Bác|giá|trên|Gọi cái trống là “bác” như gọi người.
Trong câu “Hàng cây thầm thì trò chuyện.”, cây được tả bằng gì?|Hoạt động của người|Màu sắc|Kích thước|“Thầm thì trò chuyện” là việc của người.
Nhân hóa làm cho sự vật thế nào?|Gần gũi, sinh động hơn|Khó hiểu hơn|Nhỏ bé hơn|Sự vật như có suy nghĩ, tình cảm.`)),
  D('tv4-thanhNgu', 'Thành ngữ, tục ngữ', 'Hiểu một số thành ngữ, tục ngữ thông dụng.', 'Kể một tình huống trong nhà rồi tìm câu phù hợp.', bang(`
“Uống nước nhớ nguồn” khuyên ta điều gì?|Biết ơn người đi trước|Tiết kiệm nước|Đi tìm nguồn nước|Được hưởng thành quả thì nhớ người tạo ra.
“Lá lành đùm lá rách” nói về điều gì?|Giúp đỡ người khó khăn|Chăm sóc cây|Gói bánh|Người đủ đầy che chở người thiếu thốn.
“Có công mài sắt, có ngày nên kim” khuyên ta điều gì?|Kiên trì|Khéo tay|Tiết kiệm|Chịu khó lâu dài sẽ thành công.
“Ăn quả nhớ kẻ trồng cây” gần nghĩa với câu nào?|Uống nước nhớ nguồn|Đói cho sạch, rách cho thơm|Gần mực thì đen|Cả hai đều dạy lòng biết ơn.
“Gần mực thì đen, gần đèn thì sáng” nói về điều gì?|Ảnh hưởng của bạn bè, môi trường|Cách viết chữ|Cách thắp đèn|Sống gần người tốt sẽ học được điều tốt.
“Thương người như thể thương thân” khuyên ta điều gì?|Yêu thương người khác|Chỉ lo cho mình|Giữ gìn sức khỏe|Coi nỗi đau người khác như của mình.
“Đi một ngày đàng, học một sàng khôn” nói về điều gì?|Đi nhiều biết thêm nhiều|Đi bộ tốt cho sức khỏe|Cách sàng gạo|Ra ngoài giúp mở mang hiểu biết.`)),
  D('tv4-hanViet', 'Từ Hán Việt', 'Hiểu nghĩa một số yếu tố Hán Việt thông dụng.', 'Tìm thêm từ có cùng tiếng Hán Việt.', bang(`
Tiếng “thiên” trong “thiên nhiên” có nghĩa là gì?|Trời|Nghìn|Nghiêng|“Thiên” là trời, như trong “thiên văn”.
Tiếng “quốc” trong “quốc kì” có nghĩa là gì?|Nước|Cờ|Vua|“Quốc” là nước, “kì” là cờ.
Tiếng “hải” trong “hải sản” có nghĩa là gì?|Biển|Cá|Sông|“Hải” là biển.
Tiếng “sơn” trong “sơn cước” có nghĩa là gì?|Núi|Màu sơn|Rừng|“Sơn” ở đây là núi.
Tiếng “gia” trong “gia đình” có nghĩa là gì?|Nhà|Thêm|Già|“Gia” là nhà.
Từ nào có tiếng “nhân” nghĩa là người?|nhân loại|nhân hậu|nguyên nhân|“Nhân loại” là loài người.`)),
  D('tv4-dauCau', 'Dấu gạch ngang, ngoặc đơn, ngoặc kép', 'Công dụng của gạch ngang, gạch nối, ngoặc đơn, ngoặc kép.', 'Tìm ví dụ trong sách báo.', bang(`
Phần trong ngoặc đơn ở câu “Phong Nha (Quảng Bình) rất đẹp.” dùng để làm gì?|Giải thích thêm|Trích lời nói|Liệt kê|Ngoặc đơn đánh dấu phần chú thích.
Trường hợp nào dùng dấu gạch nối?|Ga-li-lê|Nam – Bắc|Bạn ơi – đợi tớ|Gạch nối nối các tiếng trong tên nước ngoài phiên âm.
Dấu ngoặc kép trong câu “Bé tự nhận mình là “bác sĩ” của búp bê.” dùng để làm gì?|Đánh dấu từ dùng với nghĩa đặc biệt|Kết thúc câu|Liệt kê|Bé không phải bác sĩ thật.
Dấu gạch ngang trong câu “Lan – lớp trưởng lớp em – hát rất hay.” dùng để làm gì?|Đánh dấu phần giải thích|Nối số|Hỏi|Phần giữa hai gạch ngang giải thích về Lan.
Dấu gạch ngang đầu dòng thường dùng để làm gì?|Đánh dấu lời thoại hoặc ý liệt kê|Kết thúc đoạn|Nhấn giọng|Đây là công dụng hay gặp trong truyện.`)),
  D('tv4-docHieu', 'Đọc hiểu', 'Hiểu nội dung chính, câu chủ đề và bài học của văn bản.', 'Hỏi con ý chính của đoạn bằng một câu.', docHieu([
    ['Tre gắn bó với làng quê Việt Nam từ bao đời. Tre làm nhà, đan rổ rá, làm chiếc nôi cho em bé nằm. Dưới bóng tre, người già hóng mát, trẻ con nô đùa. Tre còn giúp người chắn gió, giữ đất bờ sông.', `
Câu nào nêu ý chính của đoạn?|Tre gắn bó với làng quê Việt Nam|Trẻ con thích nô đùa|Sông cần giữ đất|Câu đầu là câu chủ đề.
Theo đoạn văn, tre được dùng để làm gì?|Làm nhà, đan rổ rá, làm nôi|Làm giấy viết|Làm thuốc|Đọc câu thứ hai.
Tre giúp gì cho bờ sông?|Giữ đất|Làm cầu|Lọc nước|Đọc câu cuối.`],
    ['Năm lên bảy, Khoa được bố cho một chiếc hộp đựng hạt giống. Khoa gieo mỗi ngày một hạt và ghi vào sổ xem hạt nào nảy mầm. Có hạt ba ngày đã nhú, có hạt hai tuần vẫn im lìm. Khoa không vứt đi mà kiên nhẫn tưới tiếp. Đến ngày thứ hai mươi, một mầm xanh bé xíu đội đất chui lên.', `
Khoa ghi điều gì vào sổ?|Hạt nào nảy mầm|Giá mỗi hạt|Bài tập về nhà|Đọc câu thứ hai.
Khi hạt lâu chưa mọc, Khoa làm gì?|Kiên nhẫn tưới tiếp|Vứt đi|Đào lên xem|Đọc câu thứ tư.
Câu chuyện ca ngợi đức tính nào?|Kiên nhẫn|Nhanh nhẹn|Tiết kiệm|Nhờ kiên nhẫn, mầm cuối cùng đã mọc.`]
  ]))
];

export const tiengAnh = [
  tuVung(4, 'daily', 'hoạt động hằng ngày', 'get up=thức dậy; have breakfast=ăn sáng; go to school=đi học; do homework=làm bài tập; watch TV=xem ti vi; go to bed=đi ngủ'),
  tuVung(4, 'jobs', 'nghề nghiệp', 'doctor=bác sĩ; nurse=y tá; teacher=giáo viên; farmer=nông dân; driver=tài xế; worker=công nhân'),
  tuVung(4, 'weather', 'thời tiết', 'sunny=trời nắng; rainy=trời mưa; cloudy=nhiều mây; windy=nhiều gió; hot=nóng; cold=lạnh'),
  tuVung(4, 'looks', 'ngoại hình', 'tall=cao; short=thấp; slim=mảnh khảnh; young=trẻ; old=già; strong=khỏe mạnh'),
  tuVung(4, 'places', 'địa điểm và chỉ đường', 'library=thư viện; bookshop=hiệu sách; hospital=bệnh viện; park=công viên; turn left=rẽ trái; turn right=rẽ phải'),
  D('ta4-mauCau', 'Hỏi đáp', 'Hỏi đáp về hoạt động, khả năng, nghề nghiệp, thời tiết, chỉ đường.', 'Mỗi tối hỏi con một câu bằng tiếng Anh.', bang(`
What time do you get up?|I get up at six o’clock.|I get up in the park.|I’m a pupil.|“What time” là hỏi giờ.
What’s the weather like today?|It’s rainy.|It’s Tuesday.|I like it.|Hỏi thời tiết dùng “What’s the weather like?”.
What does your mother do?|She’s a nurse.|She’s tall.|She’s cooking.|Câu này hỏi nghề nghiệp.
Can you play the piano?|No, I can’t.|No, I don’t.|No, I’m not.|Hỏi bằng “Can” thì đáp bằng “can”.
What does he look like?|He’s tall and slim.|He likes music.|He’s a driver.|“Look like” là hỏi ngoại hình.
Where’s the bookshop?|Turn left and go straight.|It’s five thousand dong.|Yes, there is.|Hỏi đường thì chỉ đường.
What did you do yesterday?|I visited my grandparents.|I will visit them.|I visit them tomorrow.|“Yesterday” nên dùng quá khứ.
Would you like some milk?|Yes, please.|Yes, I am.|Yes, he does.|Được mời thì đáp “Yes, please.”.`)),
  D('ta4-dienTu', 'Điền từ vào câu', 'Dùng đúng thì hiện tại đơn, quá khứ đơn với mẫu câu quen thuộc.', 'Cho con giải thích vì sao chọn từ đó.', bang(`
She … to school by bike every day.|goes|go|going|Với “she” ở hiện tại đơn, thêm -es.
They … football yesterday.|played|play|plays|“Yesterday” dùng quá khứ.
I can … very fast.|run|runs|running|Sau “can” dùng động từ nguyên mẫu.
My brother … like fish.|doesn’t|don’t|isn’t|Với “my brother” dùng “doesn’t”.
We have English … Monday.|on|in|at|Trước thứ trong tuần dùng “on”.
I get up … six o’clock.|at|on|in|Trước giờ dùng “at”.
There … some books on the desk.|are|is|am|Nhiều vật dùng “there are”.
Look! He … a picture.|is drawing|draws|drew|“Look!” cho thấy việc đang diễn ra.`)),
  D('ta4-docHieu', 'Đọc hiểu', 'Hiểu đoạn văn ngắn về chủ đề quen thuộc.', 'Cho con đọc to rồi nói lại bằng tiếng Việt.', docHieu([
    ['My name is Linh. I am nine years old. I get up at six o’clock. I go to school by bike with my brother. After school, I do my homework and help my mum in the kitchen.', `
How old is Linh?|Nine|Six|Ten|Câu thứ hai: “I am nine years old.”
How does Linh go to school?|By bike|By bus|On foot|Câu: “I go to school by bike”.
Who does Linh help in the kitchen?|Her mum|Her brother|Her teacher|Câu cuối: “help my mum in the kitchen”.`],
    ['It is Sunday today. The weather is sunny and warm. Nam and his father are in the park. Nam is flying a kite. His father is reading a newspaper under a big tree.', `
What is the weather like?|Sunny and warm|Rainy and cold|Cloudy|Câu thứ hai.
What is Nam doing?|Flying a kite|Reading a book|Swimming|“Nam is flying a kite.”
Where is Nam’s father reading?|Under a big tree|In the house|At the library|Câu cuối.`]
  ]))
];
