// Chạy một lần để tạo data/toan/lop-2.json: node tools/tao-du-lieu.js
// Sau đó sửa trực tiếp file JSON cũng được (ví dụ đổi trạng thái thành "da_kiem_tra").
import { writeFileSync } from 'node:fs';

const SO = 'Số và phép tính', HINH = 'Hình học và đo lường', TK = 'Thống kê và xác suất';
const D = (hamSinh, mach, ten, yeuCauCanDat, goiY) =>
  ({ id: `t2-${hamSinh}`, ten, mach, hamSinh, yeuCauCanDat, goiYPhuHuynh: goiY, trangThai: 'chua_kiem_tra' });

const dang = [
  D('docSo', SO, 'Đọc, viết số đến 1000', 'Đếm, đọc, viết được các số trong phạm vi 1000.', 'Cho con đọc số nhà, số trang sách rồi viết lại.'),
  D('tronTram', SO, 'Số tròn trăm', 'Nhận biết được số tròn trăm.', 'Cùng con đếm 100, 200, … đến 1000.'),
  D('lienTruocSau', SO, 'Số liền trước, liền sau', 'Nhận biết được số liền trước, số liền sau của một số.', 'Đố nhau: bố mẹ nói một số, con nói số liền sau.'),
  D('tongTramChuc', SO, 'Trăm, chục, đơn vị', 'Viết số thành tổng của trăm, chục, đơn vị.', 'Dùng que tính bó chục để con thấy chục và đơn vị.'),
  D('tiaSo', SO, 'Tia số', 'Nhận biết được tia số và viết được số thích hợp trên tia số.', 'Hỏi con: mỗi vạch hơn vạch trước bao nhiêu?'),
  D('soSanh', SO, 'So sánh hai số', 'Nhận biết được cách so sánh hai số trong phạm vi 1000.', 'Nhắc con so hàng trăm trước.'),
  D('lonNhatBeNhat', SO, 'Số lớn nhất, bé nhất', 'Xác định số lớn nhất hoặc bé nhất trong nhóm không quá 4 số.', 'Viết 4 số ra giấy rời để con chọn.'),
  D('sapXep', SO, 'Sắp xếp số', 'Sắp xếp các số theo thứ tự trong nhóm không quá 4 số.', 'Cho con xếp các tờ giấy ghi số theo thứ tự.'),
  D('uocLuongChuc', SO, 'Ước lượng theo chục', 'Làm quen với việc ước lượng số đồ vật theo các nhóm 1 chục.', 'Đoán số hạt đỗ trong nắm tay, rồi xếp nhóm 10 để kiểm tra.'),
  D('thanhPhanCongTru', SO, 'Tên gọi trong phép cộng, trừ', 'Nhận biết được các thành phần của phép cộng, phép trừ.', 'Khi làm tính, hỏi con tên từng số.'),
  D('cong', SO, 'Cộng trong phạm vi 1000', 'Cộng không nhớ, có nhớ không quá một lượt trong phạm vi 1000.', 'Cho con đặt tính ra nháp, thẳng cột.'),
  D('tru', SO, 'Trừ trong phạm vi 1000', 'Trừ không nhớ, có nhớ không quá một lượt trong phạm vi 1000.', 'Cho con thử lại bằng phép cộng.'),
  D('haiDau', SO, 'Tính hai dấu cộng, trừ', 'Tính trong trường hợp có hai dấu cộng, trừ, từ trái sang phải.', 'Cho con gạch chân phép tính làm trước.'),
  D('yNghiaNhan', SO, 'Ý nghĩa phép nhân', 'Nhận biết được ý nghĩa của phép nhân, phép chia.', 'Xếp đũa thành từng đôi rồi cùng đếm.'),
  D('thanhPhanNhanChia', SO, 'Tên gọi trong phép nhân, chia', 'Nhận biết được các thành phần của phép nhân, phép chia.', 'Khi đọc bảng nhân, hỏi con đâu là tích.'),
  D('bangNhan', SO, 'Bảng nhân 2 và 5', 'Vận dụng được bảng nhân 2 và bảng nhân 5.', 'Đếm cách 2, cách 5 khi đi cầu thang.'),
  D('bangChia', SO, 'Bảng chia 2 và 5', 'Vận dụng được bảng chia 2 và bảng chia 5.', 'Chia kẹo đều cho 2 người, 5 người.'),
  D('nham20', SO, 'Nhẩm trong phạm vi 20', 'Cộng, trừ nhẩm trong phạm vi 20.', 'Gợi ý cách làm tròn 10: 8 + 5 = 8 + 2 + 3.'),
  D('nhamTron', SO, 'Nhẩm tròn chục, tròn trăm', 'Cộng, trừ nhẩm số tròn chục, tròn trăm trong phạm vi 1000.', 'Nhẩm theo chục: 30 + 40 là 3 chục + 4 chục.'),
  D('loiVanCongTru', SO, 'Toán lời văn cộng, trừ', 'Giải bài toán một bước: thêm, bớt, nhiều hơn, ít hơn.', 'Hỏi con: bài cho gì, hỏi gì, vì sao chọn phép tính đó.'),
  D('loiVanNhanChia', SO, 'Toán lời văn nhân, chia', 'Giải bài toán một bước gắn với ý nghĩa phép nhân, chia.', 'Diễn lại bài toán bằng đồ vật thật.'),
  D('duong', HINH, 'Điểm, đoạn thẳng, đường', 'Nhận biết điểm, đoạn thẳng, đường cong, đường thẳng, đường gấp khúc.', 'Tìm quanh nhà những cạnh thẳng và đường cong.'),
  D('thangHang', HINH, 'Ba điểm thẳng hàng', 'Nhận biết ba điểm thẳng hàng qua hình ảnh.', 'Đặt 3 đồng xu, dùng thước kiểm tra.'),
  D('tuGiac', HINH, 'Hình tứ giác', 'Nhận dạng được hình tứ giác.', 'Đếm cạnh của mặt bàn, viên gạch.'),
  D('khoi', HINH, 'Khối trụ, khối cầu', 'Nhận dạng được khối trụ, khối cầu.', 'Cho con tìm đồ vật dạng khối trụ trong bếp.'),
  D('doiDoDai', HINH, 'Đổi đơn vị độ dài', 'Nhận biết dm, m, km và quan hệ giữa các đơn vị.', 'Đo gang tay, sải tay của con bằng thước.'),
  D('gapKhuc', HINH, 'Độ dài đường gấp khúc', 'Tính độ dài đường gấp khúc khi biết độ dài các cạnh.', 'Cho con vẽ đường gấp khúc bằng thước rồi đo.'),
  D('kgLit', HINH, 'Tính với kg và lít', 'Tính toán với số đo khối lượng, dung tích.', 'Đọc số kg, số lít trên bao bì.'),
  D('nangNhe', HINH, 'Nặng hơn, nhẹ hơn', 'Nhận biết được về “nặng hơn”, “nhẹ hơn”.', 'Cầm hai vật trên hai tay và đoán.'),
  D('uocLuongDo', HINH, 'Ước lượng số đo', 'Ước lượng số đo trong trường hợp đơn giản.', 'Đoán trước rồi đo thật để so.'),
  D('ngayGio', HINH, 'Ngày, giờ, tháng', 'Biết một ngày 24 giờ, một giờ 60 phút, số ngày trong tháng.', 'Cùng con xem lịch treo tường.'),
  D('xemLich', HINH, 'Xem lịch', 'Nhận biết được ngày trong tháng.', 'Cho con tìm ngày sinh nhật trên lịch.'),
  D('dongHo', HINH, 'Xem đồng hồ', 'Đọc được giờ khi kim phút chỉ số 3, số 6.', 'Hỏi giờ con trước khi ăn, trước khi ngủ.'),
  D('tien', HINH, 'Tiền Việt Nam', 'Nhận biết được tiền Việt Nam qua hình ảnh một số tờ tiền.', 'Cho con xem tờ tiền thật, vì hình trong app chỉ là hình vẽ đơn giản.'),
  D('kiemDem', TK, 'Phân loại, kiểm đếm', 'Làm quen với thu thập, phân loại, kiểm đếm.', 'Cho con phân loại đồ chơi rồi đếm từng nhóm.'),
  D('bieuDoTranh', TK, 'Biểu đồ tranh', 'Đọc, mô tả số liệu ở biểu đồ tranh và nêu nhận xét.', 'Vẽ biểu đồ số cốc nước mỗi người uống.'),
  D('khaNang', TK, 'Chắc chắn, có thể, không thể', 'Làm quen với các thuật ngữ: có thể, chắc chắn, không thể.', 'Bỏ bi hai màu vào túi và thử bốc.')
];

// Các dạng thường học ở học kì 2 (ước lượng; chương trình chỉ quy định theo năm).
const KI_2 = ['docSo', 'tronTram', 'tongTramChuc', 'yNghiaNhan', 'thanhPhanNhanChia', 'bangNhan', 'bangChia',
  'loiVanNhanChia', 'khoi', 'doiDoDai', 'uocLuongDo', 'tien', 'bieuDoTranh', 'khaNang'];
for (const d of dang) d.hocKi = KI_2.includes(d.hamSinh) ? 2 : 1;

writeFileSync(new URL('../data/toan/lop-2.json', import.meta.url),
  JSON.stringify({ mon: 'toan', lop: 2, dang }, null, 2) + '\n');
console.log(`Đã ghi ${dang.length} dạng.`);
