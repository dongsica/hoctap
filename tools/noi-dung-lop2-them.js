// Câu bổ sung cho lớp 2: nối vào dạng sẵn có theo id.
import { D, bang, tuVung } from './noi-dung-chung.js';

export const themCau = {
  'tv2-chinhTa': bang(`
Từ nào viết đúng?|cái ghế|cái gế||gh đứng trước i, e, ê.
Từ nào viết đúng?|con kênh|con cênh||k đứng trước i, e, ê.
Từ nào viết đúng?|quả na|quả la||“Quả na” viết với n.
Từ nào viết đúng?|lá cây|ná cây||“Lá cây” viết với l.
Từ nào viết đúng?|sân trường|xân trường||“Sân” viết với s.
Từ nào viết đúng?|chăm ngoan|trăm ngoan||“Chăm” viết với ch.`),
  'tv2-traiNghia': bang(`
Từ trái nghĩa với “dài” là gì?|ngắn|to|rộng|“Dài” trái nghĩa với “ngắn”.
Từ trái nghĩa với “đầy” là gì?|vơi|nhiều|nặng|“Đầy” trái nghĩa với “vơi”.
Từ trái nghĩa với “hiền” là gì?|dữ|ngoan|lành|“Hiền” trái nghĩa với “dữ”.
Từ trái nghĩa với “sớm” là gì?|muộn|nhanh|sáng|“Sớm” trái nghĩa với “muộn”.
Từ trái nghĩa với “cứng” là gì?|mềm|chắc|nặng|“Cứng” trái nghĩa với “mềm”.
Từ trái nghĩa với “trên” là gì?|dưới|trong|ngoài|“Trên” trái nghĩa với “dưới”.`),
  'tv2-dauCau': bang(`
Điền dấu vào cuối câu: “Em thích đọc truyện …”|.|?|!|Câu kể kết thúc bằng dấu chấm.
Điền dấu vào cuối câu: “Ai đã tưới cây thế …”|?|.|!|Câu hỏi kết thúc bằng dấu chấm hỏi.
Điền dấu vào cuối câu: “Ôi, con bướm đẹp quá …”|!|.|?|Câu khen kết thúc bằng dấu chấm than.
Điền dấu vào cuối câu: “Nhà bạn ở đâu …”|?|.|!|Đây là câu hỏi.`)
};

export const tiengVietMoi = [
  D('tv2-chonTu', 'Chọn từ điền vào câu', 'Dùng từ phù hợp để hoàn thành câu.', 'Đọc cả câu sau khi điền xem có hợp không.', bang(`
“Buổi sáng, ông mặt trời … ở đằng đông.”|mọc|lặn|ngủ|Mặt trời mọc buổi sáng ở đằng đông.
“Đàn ong … mật trong vườn hoa.”|hút|cày|bơi|Ong hút mật hoa.
“Bác nông dân … lúa trên đồng.”|gặt|may|xây|Nông dân gặt lúa.
“Cô giáo … bài trên bảng.”|giảng|cấy|câu|Cô giáo giảng bài.
“Chú công nhân … nhà cao tầng.”|xây|gặt|khám|Công nhân xây nhà.
“Bác sĩ … bệnh cho bé.”|khám|dạy|trồng|Bác sĩ khám bệnh.
“Mùa đông, trời rất …”|lạnh|nóng|oi|Mùa đông thường lạnh.
“Em … tay trước khi ăn.”|rửa|vỗ|vẫy|Rửa tay để giữ vệ sinh.`))
];

export const tiengAnhMoi = [
  tuVung(2, 'body', 'cơ thể', 'head=cái đầu; eye=mắt; ear=tai; nose=mũi; mouth=miệng; hand=bàn tay'),
  tuVung(2, 'fruit', 'hoa quả', 'apple=quả táo; banana=quả chuối; orange=quả cam; mango=quả xoài; grapes=quả nho; watermelon=dưa hấu'),
  tuVung(2, 'room', 'đồ vật trong lớp', 'desk=bàn học; chair=cái ghế; board=cái bảng; book=quyển sách; bag=cái cặp; clock=đồng hồ treo tường')
];
