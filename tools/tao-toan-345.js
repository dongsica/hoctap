// Tạo data/toan/lop-3.json, lop-4.json, lop-5.json: node tools/tao-toan-345.js
import { writeFileSync } from 'node:fs';

const S = 'Số và phép tính', H = 'Hình học và đo lường', T = 'Thống kê và xác suất';
// [hàm, học kì, mạch, tên, yêu cầu cần đạt, gợi ý cho bố mẹ]
const LOP = {
  1: [
    ['dem10', 1, S, 'Đếm đến 10', 'Đếm, đọc, viết số trong phạm vi 10.', 'Đếm bát đũa, bậc cầu thang cùng con.'],
    ['soSanh10', 1, S, 'So sánh số đến 10', 'So sánh các số trong phạm vi 10.', 'Xếp hai nhóm kẹo rồi hỏi nhóm nào nhiều hơn.'],
    ['cong10', 1, S, 'Cộng trong phạm vi 10', 'Cộng nhẩm trong phạm vi 10.', 'Dùng ngón tay hoặc que tính.'],
    ['tru10', 1, S, 'Trừ trong phạm vi 10', 'Trừ nhẩm trong phạm vi 10.', 'Bày đồ vật rồi lấy bớt đi.'],
    ['tachGop', 1, S, 'Trừ để tìm phần còn lại', 'Nhận biết ý nghĩa phép cộng, phép trừ.', 'Chia một nắm sỏi thành hai phần.'],
    ['lonBe10', 1, S, 'Số lớn nhất, bé nhất', 'Xếp thứ tự các số (nhóm không quá 4 số).', 'Viết số ra giấy để con xếp.'],
    ['hinhPhang', 1, H, 'Hình vuông, tròn, tam giác, chữ nhật', 'Nhận dạng hình vuông, tròn, tam giác, chữ nhật.', 'Tìm các hình quanh nhà.'],
    ['khoiHop', 1, H, 'Khối lập phương, khối hộp', 'Nhận dạng khối lập phương, khối hộp chữ nhật.', 'So xúc xắc với hộp sữa.'],
    ['viTri', 1, H, 'Trái, phải, ở giữa', 'Nhận biết vị trí, định hướng.', 'Đố con đồ vật nào bên trái, bên phải.'],
    ['daiNgan', 1, H, 'Dài hơn, ngắn hơn', 'Nhận biết “dài hơn”, “ngắn hơn”.', 'So hai chiếc đũa, hai sợi dây.'],
    ['chucDonVi', 2, S, 'Chục và đơn vị', 'Nhận biết chục, đơn vị.', 'Bó que tính thành từng chục.'],
    ['docSo100', 2, S, 'Đọc, viết số đến 100', 'Đếm, đọc, viết số trong phạm vi 100.', 'Đọc số trang sách.'],
    ['soSanh100', 2, S, 'So sánh số đến 100', 'So sánh các số trong phạm vi 100.', 'Nhắc con so hàng chục trước.'],
    ['cong100', 2, S, 'Cộng không nhớ đến 100', 'Cộng không nhớ trong phạm vi 100.', 'Đặt tính thẳng cột cùng con.'],
    ['tru100', 2, S, 'Trừ không nhớ đến 100', 'Trừ không nhớ trong phạm vi 100.', 'Cho con thử lại bằng phép cộng.'],
    ['tronChuc', 2, S, 'Cộng, trừ số tròn chục', 'Cộng, trừ nhẩm số tròn chục.', 'Dùng các tờ 10 giả để đếm.'],
    ['haiDau', 1, S, 'Tính hai dấu', 'Làm quen tính với hai dấu phép tính, từ trái sang phải.', 'Làm từng bước một.'],
    ['loiVan', 1, S, 'Toán có lời văn', 'Viết và tính phép tính phù hợp với tình huống.', 'Diễn lại bằng đồ vật thật.'],
    ['doDaiCm', 2, H, 'Đo độ dài cm', 'Nhận biết đơn vị cm và đọc số đo.', 'Đo bút chì bằng thước.'],
    ['gioDung', 2, H, 'Giờ đúng', 'Nhận biết giờ đúng trên đồng hồ.', 'Hỏi giờ khi kim dài chỉ số 12.'],
    ['tuanLe', 2, H, 'Các ngày trong tuần', 'Biết một tuần 7 ngày, tên và thứ tự các ngày.', 'Mỗi sáng hỏi hôm nay thứ mấy.']
  ],
  3: [
    ['bangNhan', 1, S, 'Bảng nhân 3 đến 9', 'Vận dụng được các bảng nhân.', 'Mỗi ngày ôn một bảng, hỏi xuôi rồi hỏi ngược.'],
    ['bangChia', 1, S, 'Bảng chia 3 đến 9', 'Vận dụng được các bảng chia.', 'Nhắc con dựa vào bảng nhân tương ứng.'],
    ['chiaDu', 1, S, 'Phép chia có dư', 'Nhận biết và thực hiện được phép chia có dư.', 'Chia kẹo cho cả nhà, đếm số còn thừa.'],
    ['nhanMotChuSo', 1, S, 'Nhân với số có một chữ số', 'Thực hiện được phép nhân với số có một chữ số.', 'Cho con đặt tính ra nháp.'],
    ['chiaMotChuSo', 1, S, 'Chia cho số có một chữ số', 'Thực hiện được phép chia cho số có một chữ số.', 'Cho con thử lại bằng phép nhân.'],
    ['timThanhPhan', 1, S, 'Tìm thành phần chưa biết', 'Tìm thành phần chưa biết của phép tính.', 'Hỏi con: số cần tìm là số gì trong phép tính?'],
    ['bieuThuc', 1, S, 'Tính giá trị biểu thức', 'Tính giá trị biểu thức có đến hai dấu phép tính.', 'Cho con gạch chân phép làm trước.'],
    ['gapGiam', 1, S, 'Gấp, giảm một số lần', 'Vận dụng gấp một số lên, giảm một số đi một số lần.', 'So tuổi, so số đồ vật trong nhà.'],
    ['motPhan', 1, S, 'Một phần mấy của một nhóm', 'Làm quen với tìm một phần mấy của một nhóm đồ vật.', 'Chia đĩa quả thành các phần bằng nhau.'],
    ['hinhPhanSo', 1, S, 'Nhận biết 1/2, 1/3, …', 'Nhận biết được một phần mấy qua hình ảnh.', 'Cắt bánh, gấp giấy thành các phần bằng nhau.'],
    ['doiDoLuong', 1, H, 'Đổi đơn vị đo', 'Nhận biết quan hệ giữa các đơn vị độ dài, khối lượng, dung tích, thời gian.', 'Đọc nhãn chai, gói hàng cùng con.'],
    ['gocVuong', 1, H, 'Góc vuông, góc không vuông', 'Nhận biết được góc vuông, góc không vuông.', 'Dùng góc tờ giấy để thử các góc trong nhà.'],
    ['giaiHaiBuoc', 1, S, 'Toán hai bước tính', 'Giải bài toán có đến hai bước tính.', 'Hỏi con: cần tính gì trước, vì sao?'],
    ['cauTaoSo', 2, S, 'Số đến 100 000', 'Đọc, viết, nhận biết cấu tạo số trong phạm vi 100 000.', 'Cho con đọc giá tiền khi đi chợ.'],
    ['soSanhLon', 2, S, 'So sánh số đến 100 000', 'So sánh, xếp thứ tự các số trong phạm vi 100 000.', 'So giá hai món đồ.'],
    ['lamTron', 2, S, 'Làm tròn số', 'Làm quen với làm tròn số đến chục, trăm, nghìn.', 'Ước lượng tiền đi chợ.'],
    ['congTruLon', 2, S, 'Cộng, trừ số đến 100 000', 'Cộng, trừ số có đến năm chữ số.', 'Nhắc con viết thẳng hàng.'],
    ['chuVi', 2, H, 'Chu vi', 'Tính chu vi hình chữ nhật, hình vuông.', 'Đo mặt bàn rồi tính chu vi.'],
    ['dienTich', 2, H, 'Diện tích', 'Tính diện tích hình chữ nhật, hình vuông.', 'Lát gạch giấy 1 cm² để con đếm.'],
    ['xemGio', 2, H, 'Xem đồng hồ', 'Đọc được giờ chính xác đến phút (theo vạch 5 phút).', 'Hỏi giờ con vài lần trong ngày.'],
    ['muaHang', 2, H, 'Tiền Việt Nam', 'Thực hành tính tiền trong mua bán đơn giản.', 'Cho con tự trả tiền và nhận tiền thừa.'],
    ['bangSoLieu', 2, T, 'Đọc số liệu', 'Đọc, mô tả số liệu và nêu nhận xét.', 'Ghi số cốc nước cả nhà uống rồi so sánh.'],
    ['dongXu', 2, T, 'Khả năng xảy ra', 'Mô tả các khả năng xảy ra của một sự kiện.', 'Tung đồng xu 10 lần và ghi lại.']
  ],
  4: [
    ['giaTriChuSo', 1, S, 'Hàng và lớp', 'Nhận biết cấu tạo thập phân, giá trị theo hàng của số đến lớp triệu.', 'Đọc số dân, giá nhà trên báo.'],
    ['chanLe', 1, S, 'Số chẵn, số lẻ', 'Nhận biết được số chẵn, số lẻ.', 'Đố nhau bằng số nhà, biển số.'],
    ['lamTronLon', 1, S, 'Làm tròn số lớn', 'Làm tròn số đến hàng nghìn, chục nghìn, trăm nghìn.', 'Ước lượng giá một món đồ lớn.'],
    ['congTruNhieuChuSo', 1, S, 'Cộng, trừ số nhiều chữ số', 'Thực hiện phép cộng, trừ các số có nhiều chữ số.', 'Nhắc con nhớ và mượn đúng hàng.'],
    ['trungBinhCong', 1, S, 'Trung bình cộng', 'Tìm số trung bình cộng.', 'Tính số trang đọc trung bình mỗi ngày.'],
    ['nhanHaiChuSo', 1, S, 'Nhân với số hai chữ số', 'Nhân với số có không quá hai chữ số.', 'Cho con làm nháp từng tích riêng.'],
    ['chiaHaiChuSo', 1, S, 'Chia cho số hai chữ số', 'Chia cho số có không quá hai chữ số.', 'Gợi ý con ước lượng thương.'],
    ['bieuThucChu', 1, S, 'Biểu thức chứa chữ', 'Tính giá trị biểu thức chứa chữ.', 'Đổi số khác cho a, b và tính lại.'],
    ['tinhThuanTien', 1, S, 'Tính thuận tiện', 'Vận dụng tính chất phép tính để tính thuận tiện.', 'Hỏi con nên nhân cặp nào trước.'],
    ['tongHieu', 1, S, 'Tổng và hiệu', 'Giải bài toán tìm hai số khi biết tổng và hiệu.', 'Vẽ sơ đồ đoạn thẳng cùng con.'],
    ['rutVeDonVi', 1, S, 'Rút về đơn vị', 'Giải bài toán liên quan đến rút về đơn vị.', 'Tính giá một gói khi mua cả lốc.'],
    ['goc', 1, H, 'Góc nhọn, tù, bẹt', 'Nhận biết góc nhọn, góc tù, góc bẹt; làm quen đo góc.', 'Mở quạt, mở kéo thành các góc khác nhau.'],
    ['vuongGocSongSong', 1, H, 'Vuông góc, song song', 'Nhận biết hai đường thẳng vuông góc, song song.', 'Tìm cạnh song song trên cửa, bàn.'],
    ['doiKhoiLuong', 1, H, 'Yến, tạ, tấn', 'Nhận biết yến, tạ, tấn và quan hệ với ki-lô-gam.', 'Đoán cân nặng đồ vật lớn.'],
    ['doiDienTich', 1, H, 'Đơn vị diện tích', 'Nhận biết mm², dm², m² và chuyển đổi.', 'Cắt một hình vuông 1 dm² để hình dung.'],
    ['theKi', 1, H, 'Năm và thế kỉ', 'Xác định năm thuộc thế kỉ nào.', 'Hỏi năm sinh ông bà thuộc thế kỉ nào.'],
    ['bieuDoCot', 1, T, 'Biểu đồ cột', 'Đọc biểu đồ cột và tính trung bình.', 'Vẽ biểu đồ nhiệt độ trong tuần.'],
    ['rutGon', 2, S, 'Rút gọn phân số', 'Rút gọn được phân số.', 'Gấp giấy để thấy 2/4 bằng 1/2.'],
    ['soSanhPhanSo', 2, S, 'So sánh phân số', 'So sánh được các phân số.', 'So phần bánh mỗi người được.'],
    ['congTruPhanSo', 2, S, 'Cộng, trừ phân số', 'Cộng, trừ được phân số.', 'Nhắc con quy đồng trước.'],
    ['nhanChiaPhanSo', 2, S, 'Nhân, chia phân số', 'Nhân, chia được phân số.', 'Hỏi con quy tắc trước khi làm.'],
    ['phanSoCuaSo', 2, S, 'Phân số của một số', 'Tìm phân số của một số.', 'Tính 2/3 số kẹo trong hộp.'],
    ['binhHanhThoi', 2, H, 'Hình bình hành, hình thoi', 'Nhận biết được hình bình hành, hình thoi.', 'Ghép que tính thành hình rồi đẩy nghiêng.']
  ],
  5: [
    ['phanSoThapPhan', 1, S, 'Phân số thập phân', 'Nhận biết phân số thập phân và viết thành số thập phân.', 'Đọc giá, cân nặng có dấu phẩy.'],
    ['honSo', 1, S, 'Hỗn số', 'Nhận biết hỗn số.', 'Chia 7 cái bánh cho 3 người.'],
    ['hangThapPhan', 1, S, 'Hàng của số thập phân', 'Nhận biết phần nguyên, phần thập phân và các hàng.', 'Đọc số trên cân điện tử.'],
    ['soSanhThapPhan', 1, S, 'So sánh số thập phân', 'So sánh được số thập phân.', 'So chiều cao hai người theo mét.'],
    ['lamTronThapPhan', 1, S, 'Làm tròn số thập phân', 'Làm tròn số thập phân.', 'Ước lượng cân nặng cho tròn.'],
    ['congTruThapPhan', 1, S, 'Cộng, trừ số thập phân', 'Cộng, trừ được số thập phân.', 'Nhắc con đặt dấu phẩy thẳng cột.'],
    ['nhanThapPhan', 1, S, 'Nhân số thập phân', 'Nhân được số thập phân.', 'Tính tiền mua 2,5 kg gạo.'],
    ['chiaThapPhan', 1, S, 'Chia số thập phân', 'Chia được số thập phân cho số tự nhiên.', 'Chia đều một đoạn dây.'],
    ['nhanNham', 1, S, 'Nhân, chia nhẩm với 10, 100, 0,1', 'Nhân, chia nhẩm với 10; 100; 0,1; 0,01.', 'Hỏi con dấu phẩy dời sang bên nào.'],
    ['tongTiSo', 1, S, 'Tổng và tỉ số', 'Giải bài toán tìm hai số khi biết tổng và tỉ số.', 'Vẽ sơ đồ phần bằng nhau.'],
    ['tiSoPhanTram', 1, S, 'Tỉ số phần trăm', 'Tính tỉ số phần trăm của hai số.', 'Tìm chữ % trên nhãn hàng.'],
    ['phanTramCuaSo', 1, S, 'Phần trăm của một số', 'Tìm giá trị phần trăm của một số.', 'Tính tiền giảm giá khi đi siêu thị.'],
    ['tamGiacThang', 1, H, 'Diện tích tam giác, hình thang', 'Tính diện tích tam giác, hình thang.', 'Cắt hai tam giác ghép thành hình chữ nhật.'],
    ['hinhTron', 1, H, 'Chu vi, diện tích hình tròn', 'Tính chu vi, diện tích hình tròn.', 'Đo đường kính cái đĩa.'],
    ['theTich', 2, H, 'Thể tích', 'Tính thể tích hình hộp chữ nhật, hình lập phương.', 'Xếp khối vuông nhỏ thành khối lớn.'],
    ['xungQuanh', 2, H, 'Diện tích xung quanh', 'Tính diện tích xung quanh hình hộp chữ nhật.', 'Bóc vỏ hộp ra để thấy các mặt.'],
    ['doiTheTich', 2, H, 'Đơn vị thể tích', 'Nhận biết cm³, dm³, m³ và chuyển đổi.', '1 dm³ nước chính là 1 lít.'],
    ['chuyenDong', 2, H, 'Vận tốc, quãng đường, thời gian', 'Giải bài toán chuyển động đều.', 'Tính thời gian đi từ nhà đến trường.'],
    ['tiLeBanDo', 2, S, 'Tỉ lệ bản đồ', 'Vận dụng tỉ lệ bản đồ.', 'Xem tỉ lệ trên một tấm bản đồ thật.'],
    ['bieuDoQuat', 2, T, 'Biểu đồ quạt tròn', 'Đọc và mô tả biểu đồ hình quạt tròn.', 'Tìm biểu đồ tròn trên báo.'],
    ['tiSoTungXu', 2, T, 'Tỉ số lần xuất hiện', 'Dùng tỉ số để mô tả số lần lặp lại của một sự kiện.', 'Tung đồng xu rồi viết tỉ số.']
  ]
};

for (const [lop, ds] of Object.entries(LOP)) {
  const dang = ds.map(([hamSinh, hocKi, mach, ten, yeuCauCanDat, goiYPhuHuynh]) =>
    ({ id: `t${lop}-${hamSinh}`, ten, mach, hocKi, hamSinh, yeuCauCanDat, goiYPhuHuynh, trangThai: 'chua_kiem_tra' }));
  writeFileSync(new URL(`../data/toan/lop-${lop}.json`, import.meta.url), JSON.stringify({ mon: 'toan', lop: Number(lop), dang }, null, 1) + '\n');
  console.log('lớp', lop, dang.length, 'dạng');
}
