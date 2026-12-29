import { D, bang, docHieu, tuVung } from './noi-dung-chung.js';

export const tiengViet = [
  D('tv5-daiTu', 'Đại từ, kết từ', 'Nhận biết đại từ và quan hệ từ (kết từ).', 'Gạch chân từ nối trong một đoạn truyện.', bang(`
Trong câu “Lan học giỏi, bạn ấy lại rất khiêm tốn.”, từ ngữ nào dùng để thay cho “Lan”?|bạn ấy|khiêm tốn|học giỏi|Đại từ, cụm đại từ dùng để thay thế, tránh lặp.
Từ nào là đại từ xưng hô?|chúng tôi|bàn ghế|chạy nhảy|Đại từ xưng hô dùng để tự xưng hoặc gọi người khác.
Điền kết từ: “Trời mưa to … đường ngập nước.”|nên|nhưng|hoặc|Quan hệ nguyên nhân – kết quả.
Điền kết từ: “Nhà xa … Minh vẫn đi học đúng giờ.”|nhưng|nên|vì|Hai ý trái ngược.
Điền cặp kết từ: “… chăm tập thể dục … em khỏe mạnh.”|Nhờ … mà|Tuy … nhưng|Hễ … lại|Nêu nguyên nhân dẫn đến kết quả tốt.
“Nếu … thì …” biểu thị quan hệ gì?|Điều kiện – kết quả|Tương phản|Tăng tiến|Có điều kiện thì có kết quả.
“Không những … mà còn …” biểu thị quan hệ gì?|Tăng tiến|Tương phản|Nguyên nhân|Ý sau được tăng thêm so với ý trước.
“Tuy … nhưng …” biểu thị quan hệ gì?|Tương phản|Điều kiện|Lựa chọn|Hai vế trái ngược nhau.`)),
  D('tv5-dongAm', 'Từ đồng âm, từ nhiều nghĩa', 'Phân biệt từ đồng âm và từ nhiều nghĩa.', 'Đố con đặt hai câu với “đường”, “đậu”.', bang(`
Trong “Ruồi đậu mâm xôi đậu.”, hai tiếng “đậu” là gì?|Từ đồng âm|Từ đồng nghĩa|Từ trái nghĩa|Một tiếng là “đỗ lại”, một tiếng là hạt đậu.
“Bàn chân” và “chân núi”: từ “chân” là gì?|Từ nhiều nghĩa|Từ đồng âm|Từ trái nghĩa|Các nghĩa cùng chỉ phần dưới cùng.
“Đường ăn” và “đường đi”: hai từ “đường” là gì?|Từ đồng âm|Từ nhiều nghĩa|Từ đồng nghĩa|Hai nghĩa không liên quan.
Câu nào dùng từ “mũi” theo nghĩa gốc?|Bé bị ngạt mũi.|Mũi thuyền rẽ sóng.|Mũi kim rất nhọn.|Nghĩa gốc là bộ phận trên mặt người.
Câu nào dùng từ “ăn” theo nghĩa gốc?|Bé ăn cơm.|Xe ăn xăng nhiều.|Da cô ấy ăn nắng.|Nghĩa gốc là đưa thức ăn vào miệng.
Từ “lá” trong “lá phổi” mang nghĩa gì?|Nghĩa chuyển|Nghĩa gốc||Nghĩa gốc là lá cây.`)),
  D('tv5-dongNghia', 'Từ đồng nghĩa', 'Chọn từ đồng nghĩa hợp ngữ cảnh.', 'Thay một từ trong câu bằng từ gần nghĩa.', bang(`
Từ nào đồng nghĩa với “hòa bình”?|thanh bình|chiến tranh|xung đột|Đều chỉ trạng thái yên ổn.
Từ nào đồng nghĩa với “hữu nghị”?|bè bạn thân thiết|thù địch|cạnh tranh|“Hữu nghị” là tình bạn bè.
Chọn từ hợp: “Cánh đồng lúa chín … dưới nắng.”|vàng óng|vàng vọt|vàng bủng|“Vàng óng” tả màu đẹp, bóng của lúa.
Chọn từ hợp: “Bộ đội … để bảo vệ Tổ quốc.” |hi sinh|toi mạng|bỏ xác|“Hi sinh” thể hiện sự kính trọng.
Từ nào không cùng nhóm nghĩa?|chật hẹp|bao la|bát ngát|Hai từ còn lại chỉ sự rộng lớn.
Từ nào đồng nghĩa với “kiến thiết”?|xây dựng|phá bỏ|quan sát|“Kiến thiết” là xây dựng.`)),
  D('tv5-cauGhep', 'Câu đơn, câu ghép', 'Phân biệt câu đơn và câu ghép.', 'Nối hai câu ngắn thành một câu ghép.', bang(`
Câu nào là câu ghép?|Trời nổi gió, mây đen kéo đến.|Buổi sáng, em đi học.|Đàn chim bay về tổ.|Câu ghép có từ hai cụm chủ – vị trở lên.
Câu nào là câu ghép?|Vì mưa to nên chúng em nghỉ đá bóng.|Trên sân, các bạn đá bóng.|Chiếc áo mới của em rất đẹp.|Có hai vế nối bằng “vì … nên”.
Câu nào là câu đơn?|Những bông hoa hồng nở đỏ thắm.|Mẹ nấu cơm, bố rửa bát.|Gió thổi và lá rụng.|Chỉ có một cụm chủ – vị.
Câu “Bố đi làm còn em đi học.” có mấy vế?|Hai vế|Một vế|Ba vế|Mỗi vế có chủ ngữ và vị ngữ riêng.
Hai vế của câu “Lan hát, Mai múa.” được nối bằng gì?|Dấu phẩy|Kết từ “và”|Cặp từ hô ứng|Các vế nối trực tiếp bằng dấu phẩy.
Điền cặp từ hô ứng: “Trời … tối, gió … lạnh.”|càng … càng|vừa … đã|đâu … đấy|Hai việc cùng tăng lên.`)),
  D('tv5-dieptu', 'Điệp từ, điệp ngữ, liên kết câu', 'Nhận biết điệp từ, điệp ngữ và cách liên kết câu.', 'Đọc một bài thơ, tìm từ được lặp lại.', bang(`
“Học, học nữa, học mãi.” dùng biện pháp gì?|Điệp từ|So sánh|Nhân hóa|Từ “học” được lặp để nhấn mạnh.
Điệp ngữ có tác dụng gì?|Nhấn mạnh ý, tạo nhịp điệu|Làm câu ngắn đi|Thay thế từ khác|Lặp lại có chủ ý để gây ấn tượng.
“Trông trời, trông đất, trông mây” lặp từ nào?|trông|trời|mây|“Trông” xuất hiện ba lần.
“Bé có con mèo. Nó rất ngoan.” Hai câu liên kết bằng cách nào?|Thay thế từ ngữ|Lặp từ ngữ|Dùng từ nối|“Nó” thay cho “con mèo”.
“Trời đã khuya. Tuy vậy, mẹ vẫn chưa ngủ.” Hai câu liên kết bằng gì?|Từ ngữ nối|Lặp từ|Thay thế|“Tuy vậy” nối hai câu.
“Em yêu trường em. Trường có nhiều cây.” Hai câu liên kết bằng cách nào?|Lặp từ ngữ|Thay thế|Dùng từ nối|Từ “trường” được lặp lại.`)),
  D('tv5-thanhNgu', 'Thành ngữ, tục ngữ', 'Hiểu thành ngữ, tục ngữ theo chủ điểm.', 'Giải thích rồi cho con lấy ví dụ từ đời sống.', bang(`
“Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao” nói về điều gì?|Sức mạnh đoàn kết|Cách trồng cây|Vẻ đẹp núi non|Nhiều người hợp sức làm được việc lớn.
“Công cha như núi Thái Sơn” nói về điều gì?|Công ơn cha mẹ to lớn|Độ cao của núi|Chuyến đi chơi núi|So công cha với ngọn núi lớn.
“Chị ngã em nâng” khuyên điều gì?|Anh chị em đùm bọc nhau|Đi đứng cẩn thận|Chơi thể thao|Người thân giúp đỡ nhau lúc khó.
“Tốt gỗ hơn tốt nước sơn” đề cao điều gì?|Phẩm chất bên trong|Vẻ ngoài|Đồ gỗ đắt tiền|Chất lượng thật quan trọng hơn bề ngoài.
“Tiên học lễ, hậu học văn” nghĩa là gì?|Học lễ phép trước, học chữ sau|Chỉ cần học văn|Học thật nhanh|“Tiên” là trước, “hậu” là sau.
“Muôn người như một” nói về điều gì?|Sự đồng lòng|Sự giống mặt|Đông đúc|Mọi người cùng một ý chí.`)),
  D('tv5-vietHoa', 'Viết hoa tên nước ngoài, từ tôn kính', 'Viết đúng tên người, tên địa lí nước ngoài; viết hoa thể hiện tôn kính.', 'Tìm tên nước ngoài trong sách của con.', bang(`
Tên nước ngoài nào viết đúng?|Lu-i Pa-xtơ|Lu-I Pa-Xtơ|lu-i pa-xtơ|Viết hoa chữ đầu mỗi bộ phận, các tiếng nối bằng gạch nối.
Tên địa lí nào viết đúng?|Hi Mã Lạp Sơn|Hi mã lạp sơn|hi Mã Lạp Sơn|Tên phiên âm Hán Việt viết hoa như tên Việt Nam.
Tên địa lí nước ngoài nào viết đúng?|Niu Di-lân|Niu di-lân|niu Di-lân|Mỗi bộ phận viết hoa chữ cái đầu.
Câu nào viết hoa thể hiện sự kính trọng đúng?|Chúng em nhớ ơn Bác Hồ.|Chúng em nhớ ơn bác hồ.|Chúng em nhớ ơn bác Hồ kính yêu của Chúng em.|“Bác” được viết hoa để tỏ lòng kính yêu.`)),
  D('tv5-docHieu', 'Đọc hiểu', 'Hiểu nội dung, chủ đề, chi tiết tiêu biểu của văn bản.', 'Hỏi con: tác giả muốn nói điều gì?', docHieu([
    ['Rừng ngập mặn mọc ở vùng cửa sông, ven biển. Rễ cây đan vào nhau giữ đất, chắn sóng, giúp đê bớt bị xói lở. Đây cũng là nơi tôm, cua, cá sinh sống và nhiều loài chim làm tổ. Khi rừng bị chặt phá, bờ biển mất lá chắn, người dân khó kiếm sống. Vì thế nhiều nơi đang trồng lại rừng.', `
Rừng ngập mặn mọc ở đâu?|Vùng cửa sông, ven biển|Trên núi cao|Trong thành phố|Đọc câu đầu.
Rễ cây rừng ngập mặn có tác dụng gì?|Giữ đất, chắn sóng|Làm thức ăn cho người|Lọc không khí trong nhà|Đọc câu thứ hai.
Vì sao nhiều nơi trồng lại rừng?|Vì mất rừng gây hại cho bờ biển và đời sống|Vì cần thêm gỗ quý|Để làm công viên|Câu cuối nối với câu trước bằng “vì thế”.
Chủ đề của đoạn văn là gì?|Lợi ích và việc bảo vệ rừng ngập mặn|Cách nuôi tôm|Đời sống loài chim|Cả đoạn nói về vai trò của rừng.`],
    ['Ngày còn nhỏ, chị Hạnh bị ngã nên đi lại khó khăn. Chị không nghỉ học mà ngày ngày chống nạng đến lớp. Tối đến, chị kiên trì tập đi trong sân. Sau này chị trở thành cô giáo, mở lớp học miễn phí cho trẻ em trong xóm.', `
Chị Hạnh gặp khó khăn gì?|Đi lại khó khăn|Không có sách|Nhà xa trường|Đọc câu đầu.
Chi tiết nào cho thấy chị có nghị lực?|Chống nạng đến lớp và kiên trì tập đi|Ở nhà nghỉ ngơi|Chỉ đọc truyện|Đọc câu hai và ba.
Lớn lên, chị làm gì cho trẻ em trong xóm?|Mở lớp học miễn phí|Bán sách|Dạy bơi|Đọc câu cuối.`]
  ]))
];

export const tiengAnh = [
  tuVung(5, 'subjects', 'môn học', 'Maths=môn Toán; Science=môn Khoa học; History=môn Lịch sử; Geography=môn Địa lí; Music=môn Âm nhạc; Art=môn Mĩ thuật'),
  tuVung(5, 'health', 'sức khỏe', 'headache=đau đầu; toothache=đau răng; fever=sốt; cough=ho; sore throat=đau họng; stomach ache=đau bụng'),
  tuVung(5, 'holiday', 'kì nghỉ và lễ hội', 'beach=bãi biển; mountain=ngọn núi; island=hòn đảo; festival=lễ hội; New Year=Năm mới; fireworks=pháo hoa'),
  tuVung(5, 'food', 'đồ ăn, thức uống', 'rice=cơm, gạo; noodles=mì, phở sợi; vegetables=rau củ; beef=thịt bò; orange juice=nước cam; water=nước lọc'),
  tuVung(5, 'jobs', 'ước mơ nghề nghiệp', 'pilot=phi công; writer=nhà văn; architect=kiến trúc sư; engineer=kĩ sư; artist=họa sĩ; firefighter=lính cứu hỏa'),
  D('ta5-mauCau', 'Hỏi đáp', 'Hỏi đáp về nơi ở, ước mơ, sức khỏe, dự định, quá khứ.', 'Cho con hỏi lại bố mẹ cùng mẫu câu.', bang(`
What would you like to be in the future?|I’d like to be a pilot.|I’m ten years old.|I like Maths.|Hỏi ước mơ nghề nghiệp.
What’s the matter with you?|I have a headache.|I have a new bike.|I’m from Vietnam.|“What’s the matter?” là hỏi bị sao.
You have a toothache. You should … .|see a dentist|seeing a dentist|saw a dentist|Sau “should” dùng động từ nguyên mẫu.
Where will you go this summer?|I’ll go to the beach.|I went to the beach.|I go there yesterday.|Hỏi tương lai thì đáp bằng “will”.
Where were you last weekend?|I was in my hometown.|I will be at home.|I am at school.|Hỏi quá khứ dùng “was, were”.
How often do you play sports?|Twice a week.|In the yard.|With my friends.|“How often” là hỏi tần suất.
Why do you like Science?|Because it’s interesting.|Yes, I do.|On Friday.|“Why” thì đáp bằng “Because”.
What’s your address?|It’s 25 Tran Phu Street.|It’s quiet.|I’m at home.|Hỏi địa chỉ.`)),
  D('ta5-dienTu', 'Điền từ vào câu', 'Dùng đúng thì và giới từ, so sánh hơn trong câu quen thuộc.', 'Cho con gạch chân từ chỉ thời gian trước khi chọn.', bang(`
We … to Da Nang last summer.|went|go|will go|“Last summer” dùng quá khứ.
I … visit my grandparents tomorrow.|will|was|did|“Tomorrow” dùng “will”.
An elephant is … than a dog.|bigger|big|biggest|So sánh hơn: tính từ + -er + than.
My house is … the bookshop and the school.|between|under|into|“Between … and …” là ở giữa.
She usually … in the morning.|jogs|jog|jogging|“Usually” dùng hiện tại đơn, “she” thêm s.
You shouldn’t eat too many … .|sweets|sweet|a sweet|Sau “many” dùng danh từ số nhiều.
They were … the zoo yesterday.|at|on|of|“At the zoo” là ở sở thú.
I’m good … drawing.|at|in|on|“Good at” là giỏi về.`)),
  D('ta5-docHieu', 'Đọc hiểu', 'Hiểu đoạn văn ngắn 60–80 từ về chủ đề quen thuộc.', 'Cho con tìm câu chứa đáp án và đọc to.', docHieu([
    ['Last summer, Minh went to Ha Long Bay with his family. They stayed there for three days. On the first day, they took a boat trip and saw many islands. Minh swam in the sea on the second day. He also ate seafood. He thought it was a wonderful holiday.', `
Where did Minh go last summer?|To Ha Long Bay|To Da Lat|To Hue|Câu đầu.
How long did they stay?|Three days|Two days|A week|Câu thứ hai.
What did Minh do on the second day?|He swam in the sea|He took a boat trip|He climbed a mountain|“Minh swam in the sea on the second day.”`],
    ['My best friend is Hoa. She is eleven years old and she lives near my house. Her favourite subject is Science because she likes doing experiments. In the future, she would like to be a doctor. She often reads books about the human body in the school library.', `
How old is Hoa?|Eleven|Ten|Twelve|Câu thứ hai.
Why does Hoa like Science?|Because she likes doing experiments|Because she likes singing|Because it is easy|Câu thứ ba.
What would Hoa like to be?|A doctor|A teacher|A writer|Câu thứ tư.`]
  ]))
];
