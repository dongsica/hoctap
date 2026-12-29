import { D, bang, docHieu, tuVung } from './noi-dung-chung.js';

export const tiengViet = [
  D('tv3-chinhTa', 'Chính tả', 'Viết đúng chính tả các tiếng dễ lẫn.', 'Cho con viết lại từ đúng và đặt câu.', bang(`
Từ nào viết đúng?|sạch sẽ|xạch xẽ|sạch xẽ|“Sạch sẽ” viết hai tiếng đều bằng s.
Từ nào viết đúng?|xinh xắn|sinh sắn|xinh sắn|“Xinh xắn” viết bằng x.
Từ nào viết đúng?|chăm chỉ|trăm chỉ|chăm trỉ|“Chăm chỉ” viết bằng ch.
Từ nào viết đúng?|trong trẻo|chong chẻo|trong chẻo|“Trong trẻo” viết bằng tr.
Từ nào viết đúng?|rộn ràng|dộn dàng|rộn giàng|“Rộn ràng” viết bằng r.
Từ nào viết đúng?|dịu dàng|dịu ràng|rịu dàng|“Dịu dàng” viết bằng d.
Từ nào viết đúng?|suy nghĩ|suy nghỉ|suy ngĩ|“Nghĩ” (suy nghĩ) mang dấu ngã; “nghỉ” là nghỉ ngơi.
Từ nào viết đúng?|nghỉ ngơi|nghĩ ngơi|ngỉ ngơi|“Nghỉ ngơi” mang dấu hỏi.
Từ nào viết đúng?|giữ gìn|dữ gìn|giữ dìn|“Giữ gìn” viết bằng gi và g.
Từ nào viết đúng?|lo lắng|no nắng|lo nắng|“Lo lắng” viết bằng l.`)),
  D('tv3-viet-hoa', 'Viết hoa tên riêng', 'Viết đúng tên người, tên địa lí Việt Nam.', 'Cùng con viết tên người thân và quê quán.', bang(`
Tên nào viết đúng?|Trần Quốc Toản|Trần quốc Toản|trần Quốc Toản|Tên người Việt Nam viết hoa chữ đầu của mỗi tiếng.
Tên nào viết đúng?|Hà Nội|Hà nội|hà Nội|Tên địa lí viết hoa chữ đầu mỗi tiếng.
Tên nào viết đúng?|Nguyễn Thị Minh Khai|Nguyễn thị Minh Khai|Nguyễn Thị minh khai|Mỗi tiếng trong tên riêng đều viết hoa.
Tên nào viết đúng?|sông Hồng|Sông hồng|sông hồng|“Hồng” là tên riêng nên viết hoa; “sông” là danh từ chung.
Tên nào viết đúng?|Cần Thơ|Cần thơ|cần Thơ|Tên địa lí viết hoa cả hai tiếng.
Tên nào viết đúng?|núi Ba Vì|núi ba Vì|Núi Ba vì|Tên riêng “Ba Vì” viết hoa cả hai tiếng.`)),
  D('tv3-tuLoai', 'Danh từ, động từ, tính từ', 'Nhận biết từ chỉ sự vật, hoạt động, đặc điểm (danh từ, động từ, tính từ).', 'Chỉ đồ vật, hành động quanh nhà để con gọi loại từ.', bang(`
Từ nào là danh từ?|cánh đồng|gặt|vàng óng|Danh từ chỉ người, vật, hiện tượng.
Từ nào là danh từ?|cơn mưa|ào ào|chạy|“Cơn mưa” chỉ hiện tượng nên là danh từ.
Từ nào là động từ?|gieo|hạt giống|xanh mướt|Động từ chỉ hoạt động, trạng thái.
Từ nào là động từ?|suy nghĩ|chăm chỉ|quyển vở|“Suy nghĩ” chỉ hoạt động của trí óc.
Từ nào là tính từ?|mát rượi|dòng suối|tắm|Tính từ chỉ đặc điểm, tính chất.
Từ nào là tính từ?|cao vút|ngọn tre|đung đưa|“Cao vút” tả đặc điểm.
Trong câu “Đàn chim bay về tổ.”, từ nào chỉ hoạt động?|bay|đàn chim|tổ|“Bay” là việc đàn chim làm.
Trong câu “Bầu trời xanh ngắt.”, từ nào chỉ đặc điểm?|xanh ngắt|bầu trời||“Xanh ngắt” tả bầu trời.`)),
  D('tv3-nghia', 'Từ đồng nghĩa, trái nghĩa', 'Nhận biết từ có nghĩa giống nhau, trái ngược nhau.', 'Chơi tìm từ: mỗi người nói một từ gần nghĩa.', bang(`
Từ nào đồng nghĩa với “siêng năng”?|chăm chỉ|lười nhác|nhanh nhẹn|“Siêng năng” và “chăm chỉ” cùng nghĩa.
Từ nào đồng nghĩa với “bao la”?|mênh mông|chật hẹp|sâu thẳm|Cả hai đều chỉ sự rộng lớn.
Từ nào đồng nghĩa với “nhi đồng”?|trẻ em|người lớn|cụ già|“Nhi đồng” là trẻ em.
Từ nào đồng nghĩa với “tổ quốc”?|đất nước|quê ngoại|thành phố|“Tổ quốc” là đất nước của mình.
Từ nào trái nghĩa với “đoàn kết”?|chia rẽ|gắn bó|giúp đỡ|“Chia rẽ” ngược với “đoàn kết”.
Từ nào trái nghĩa với “thật thà”?|dối trá|hiền lành|ngay thẳng|“Dối trá” ngược với “thật thà”.
Từ nào trái nghĩa với “rộng rãi”?|chật chội|thoáng đãng|mênh mông|“Chật chội” ngược với “rộng rãi”.
Từ nào trái nghĩa với “dũng cảm”?|nhút nhát|gan dạ|mạnh mẽ|“Nhút nhát” ngược với “dũng cảm”.`)),
  D('tv3-kieuCau', 'Câu kể, hỏi, khiến, cảm', 'Nhận biết câu kể, câu hỏi, câu khiến, câu cảm.', 'Cùng con nói một ý theo bốn kiểu câu.', bang(`
“Con hãy đóng cửa lại nhé!” là câu gì?|Câu khiến|Câu hỏi|Câu kể|Câu dùng để yêu cầu, đề nghị là câu khiến.
“Ôi, chiếc cầu vồng đẹp quá!” là câu gì?|Câu cảm|Câu khiến|Câu kể|Câu bộc lộ cảm xúc là câu cảm.
“Bạn đã làm bài tập chưa?” là câu gì?|Câu hỏi|Câu cảm|Câu kể|Câu dùng để hỏi, cuối có dấu chấm hỏi.
“Sáng nay, em cùng bố đi công viên.” là câu gì?|Câu kể|Câu hỏi|Câu khiến|Câu dùng để kể lại sự việc.
Câu nào là câu khiến?|Chúng mình cùng ra sân đi!|Sân trường rất rộng.|Sân trường đẹp quá!|Câu rủ, đề nghị là câu khiến.
Câu nào là câu cảm?|Chú chó này khôn thật!|Chú chó đang ngủ.|Chú chó của ai thế?|Câu khen, bộc lộ cảm xúc là câu cảm.`)),
  D('tv3-dauCau', 'Dấu câu', 'Công dụng của dấu hai chấm, ngoặc kép, gạch ngang, dấu phẩy.', 'Tìm các dấu câu trong truyện con đang đọc.', bang(`
Dấu hai chấm trong câu “Nhà em có ba người: bố, mẹ và em.” dùng để làm gì?|Liệt kê|Kết thúc câu|Hỏi|Sau dấu hai chấm là phần liệt kê.
Lời nói trực tiếp của nhân vật trong đoạn đối thoại thường bắt đầu bằng dấu gì?|Dấu gạch ngang|Dấu chấm than|Dấu chấm hỏi|Dấu gạch ngang đặt đầu dòng lời thoại.
Tên một bài thơ được trích trong câu thường đặt trong dấu gì?|Dấu ngoặc kép|Dấu phẩy|Dấu chấm|Ngoặc kép đánh dấu tên tác phẩm, lời trích.
Điền dấu vào chỗ trống: “Mẹ mua cam … táo và chuối.”|Dấu phẩy|Dấu chấm|Dấu chấm hỏi|Dấu phẩy ngăn các từ cùng loại.
Dấu hai chấm trong câu “Bà dặn: “Cháu nhớ đội mũ nhé!”” báo hiệu điều gì?|Lời nói của bà|Câu hỏi|Hết đoạn|Sau dấu hai chấm là lời nói trực tiếp.`)),
  D('tv3-soSanh', 'So sánh', 'Nhận biết biện pháp so sánh.', 'Cùng con so sánh mặt trăng, mái tóc bà với vật khác.', bang(`
Câu nào có hình ảnh so sánh?|Mặt trăng tròn như chiếc đĩa.|Mặt trăng đã lên cao.|Đêm nay trăng sáng.|Câu so sánh thường có “như”, “giống như”, “là”, “tựa”.
Trong câu “Tiếng suối trong như tiếng hát xa.”, tiếng suối được so sánh với gì?|Tiếng hát xa|Tiếng chim|Tiếng gió|Phần đứng sau “như” là sự vật dùng để so sánh.
Trong câu “Trẻ em như búp trên cành.”, từ so sánh là từ nào?|như|trên|búp|“Như” nối hai sự vật được so sánh.
Trong câu “Quả ớt đỏ như ngọn lửa.”, hai sự vật giống nhau ở điểm nào?|Màu đỏ|Vị cay|Kích thước|Câu nêu rõ đặc điểm chung là “đỏ”.
Chọn từ hợp để so sánh: “Đôi mắt bé tròn như …”|hòn bi|cái thước|sợi chỉ|Hòn bi tròn nên hợp với “tròn”.`)),
  D('tv3-docHieu', 'Đọc hiểu', 'Hiểu nội dung, chi tiết và bài học của văn bản ngắn.', 'Cho con đọc to, rồi hỏi điều con học được.', docHieu([
    ['Sáng sớm, ông Năm ra vườn tưới cây. Cu Tí xách chiếc bình nhỏ chạy theo. Tí tưới mạnh quá làm mấy cây cải non nghiêng ngả. Ông cười và chỉ cho Tí cách nghiêng bình từ từ. Một tuần sau, luống cải xanh mơn mởn.', `
Ai ra vườn tưới cây cùng ông Năm?|Cu Tí|Bà|Bố|Đoạn văn nói cu Tí chạy theo ông.
Vì sao cây cải non nghiêng ngả?|Vì Tí tưới mạnh quá|Vì gió to|Vì thiếu nước|Đọc câu thứ ba.
Câu chuyện khuyên em điều gì?|Làm việc cần nhẹ nhàng, chịu khó học hỏi|Không nên ra vườn|Tưới càng nhiều càng tốt|Tí làm theo ông và cây tốt lên.`],
    ['Giờ ra chơi, Hà thấy một chiếc ví nhỏ rơi cạnh gốc bàng. Trong ví có ít tiền và một thẻ học sinh. Hà mang ngay lên phòng cô tổng phụ trách. Buổi chiều, một em lớp 1 đến nhận lại, mừng rơm rớm nước mắt.', `
Hà nhặt được vật gì?|Một chiếc ví|Một quyển sách|Một chiếc mũ|Đọc câu đầu tiên.
Hà đã làm gì với vật nhặt được?|Mang lên nộp cô tổng phụ trách|Cất vào cặp|Để lại gốc cây|Đọc câu thứ ba.
Hà là người thế nào?|Thật thà|Nhút nhát|Vội vàng|Nhặt được của rơi đem trả là thật thà.`]
  ]))
];

export const tiengAnh = [
  tuVung(3, 'family', 'gia đình', 'father=bố; mother=mẹ; brother=anh hoặc em trai; sister=chị hoặc em gái; grandfather=ông; grandmother=bà'),
  tuVung(3, 'school', 'đồ dùng học tập', 'pen=bút mực; pencil=bút chì; ruler=thước kẻ; eraser=cục tẩy; schoolbag=cặp sách; notebook=quyển vở'),
  tuVung(3, 'house', 'ngôi nhà', 'living room=phòng khách; bedroom=phòng ngủ; kitchen=nhà bếp; bathroom=phòng tắm; garden=khu vườn; door=cửa ra vào'),
  tuVung(3, 'hobby', 'sở thích', 'drawing=vẽ; singing=ca hát; swimming=bơi lội; reading=đọc sách; cooking=nấu ăn; dancing=nhảy múa'),
  tuVung(3, 'toys', 'đồ chơi và vật nuôi', 'kite=cái diều; doll=búp bê; teddy bear=gấu bông; puppy=chó con; kitten=mèo con; parrot=con vẹt'),
  D('ta3-mauCau', 'Hỏi đáp', 'Hỏi và trả lời rất đơn giản về bản thân, gia đình, đồ vật.', 'Đóng vai phỏng vấn: bố mẹ hỏi, con đáp.', bang(`
What’s your name?|My name’s Mai.|I’m eight.|It’s a pen.|Hỏi tên thì trả lời “My name’s …”.
How old are you?|I’m eight years old.|I’m fine.|This is my mum.|“How old” là hỏi tuổi.
Who is this?|This is my father.|It’s red.|Yes, it is.|“Who” là hỏi người.
Is this your ruler?|Yes, it is.|I’m nine.|At school.|Câu hỏi “Is this …?” trả lời Yes/No.
What’s your hobby?|It’s swimming.|She’s my sister.|I’m fine.|“Hobby” là sở thích.
Where is the cat?|It’s in the kitchen.|It’s a cat.|It’s black.|“Where” là hỏi ở đâu.
What colour is your bag?|It’s blue.|It’s big.|Yes, I do.|“What colour” là hỏi màu.
Do you have any pets?|Yes, I have a dog.|I’m at home.|It’s Monday.|“Do you have …?” là hỏi con có gì.`, {})),
  D('ta3-dienTu', 'Điền từ vào câu', 'Dùng đúng mẫu câu rất đơn giản.', 'Cho con đọc to cả câu sau khi điền.', bang(`
I … a student.|am|is|are|Đi với “I” dùng “am”.
She … my sister.|is|am|are|Đi với “she” dùng “is”.
They … my friends.|are|is|am|Đi với “they” dùng “are”.
This is … umbrella.|an|a|two|Trước âm nguyên âm dùng “an”.
I have two … .|books|book|a book|Nhiều hơn một thì thêm s.
There … a table in the room.|is|are|am|Một vật thì dùng “there is”.
I like … .|drawing|draws|drew|Sau “like” dùng động từ thêm -ing.
… your name, please?|What’s|Who|Where|Hỏi tên dùng “What’s”.`))
];
