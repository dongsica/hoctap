// Nội dung Tiếng Việt và Tiếng Anh lớp 2, tự soạn. Sửa ở đây rồi chạy: node tools/tao-noi-dung.js
import { writeFileSync, mkdirSync } from 'node:fs';
import { themCau, tiengVietMoi, tiengAnhMoi } from './noi-dung-lop2-them.js';
import * as lop1 from './noi-dung-lop1.js';
import * as lop3 from './noi-dung-lop3.js';
import * as lop4 from './noi-dung-lop4.js';
import * as lop5 from './noi-dung-lop5.js';
import { themDocViet } from './doc-viet-anh.js';
import { trichCau } from './trich-cau.js';
import { dangCau } from './cau-tatoeba.js';
import { themBai } from './bai-them.js';

// Câu chọn: [câu hỏi, đáp án đúng, [đáp án sai], giải thích, thêm]
const C = (cauHoi, dung, sai, giaiThich, them = {}) => ({ cauHoi, luaChon: [dung, ...sai], dapAn: 0, giaiThich, ...them });
const D = (id, ten, yeuCauCanDat, goiYPhuHuynh, cau) => ({ id, ten, yeuCauCanDat, goiYPhuHuynh, trangThai: 'chua_kiem_tra', cau });

// ---------- Tiếng Việt ----------
const chinhTa = [
  ...[['con kiến', 'con ciến', 'k đứng trước i, e, ê.'], ['cái kéo', 'cái céo', 'k đứng trước i, e, ê.'],
    ['con cua', 'con kua', 'c đứng trước a, o, ô, u, ư.'], ['cây cỏ', 'cây kỏ', 'c đứng trước a, o, ô, u, ư.'],
    ['ghế gỗ', 'gế gỗ', 'gh đứng trước i, e, ê.'], ['con gà', 'con ghà', 'g đứng trước a, o, ô, u, ư.'],
    ['nghỉ hè', 'ngỉ hè', 'ngh đứng trước i, e, ê.'], ['ngôi nhà', 'nghôi nhà', 'ng đứng trước a, o, ô, u, ư.'],
    ['nghe nhạc', 'nge nhạc', 'ngh đứng trước i, e, ê.'], ['dòng sông', 'dòng xông', '“Sông” (sông nước) viết với s.'],
    ['quả chanh', 'quả tranh', '“Quả chanh” viết với ch; “bức tranh” viết với tr.'],
    ['bức tranh', 'bức chanh', '“Bức tranh” viết với tr.'], ['chim sẻ', 'chim xẻ', '“Chim sẻ” viết với s.'],
    ['cá rô', 'cá dô', '“Cá rô” viết với r.']
  ].map(([d, s, g]) => C('Từ nào viết đúng?', d, [s], g))
];
const chuCai = [
  C('Trong bảng chữ cái, chữ nào đứng ngay sau chữ “a”?', 'ă', ['â', 'b'], 'Thứ tự: a, ă, â, b, c…'),
  C('Chữ nào đứng ngay sau chữ “d”?', 'đ', ['e', 'c'], 'Thứ tự: c, d, đ, e, ê…'),
  C('Chữ nào đứng ngay trước chữ “i”?', 'h', ['k', 'g'], 'Thứ tự: g, h, i, k…'),
  C('Chữ nào đứng ngay sau chữ “o”?', 'ô', ['ơ', 'p'], 'Thứ tự: o, ô, ơ, p…'),
  C('Tên của chữ “b” là gì?', 'bê', ['bờ', 'bi'], 'Tên chữ là “bê”, còn âm đọc là “bờ”.'),
  C('Tên của chữ “k” là gì?', 'ca', ['cờ', 'kê'], 'Tên chữ là “ca”, âm đọc là “cờ”.'),
  C('Tên của chữ “m” là gì?', 'em-mờ', ['mờ', 'mê'], 'Tên chữ là “em-mờ”, âm đọc là “mờ”.'),
  C('Dãy nào xếp đúng thứ tự bảng chữ cái?', 'An, Bình, Chi', ['Chi, An, Bình', 'Bình, Chi, An'], 'So chữ đầu: A rồi đến B, C.')
];
const tuLoai = (loai, ds, sai) => ds.map(d => C(`Từ nào là từ chỉ ${loai}?`, d, sai.shift(), `“${d}” là từ chỉ ${loai}.`));
const tu = [
  ...tuLoai('sự vật', ['cái bàn', 'con mèo', 'bác sĩ', 'cây bàng'], [['chạy', 'xanh'], ['ngủ', 'ngoan'], ['đọc', 'cao'], ['hát', 'đỏ']]),
  ...tuLoai('hoạt động', ['chạy', 'viết', 'quét', 'bơi'], [['quyển sách', 'vàng'], ['cái bút', 'trắng'], ['cái chổi', 'sạch'], ['hồ nước', 'mát']]),
  ...tuLoai('đặc điểm', ['cao', 'chăm chỉ', 'đỏ tươi', 'tròn'], [['ngôi nhà', 'đi'], ['học sinh', 'nhảy'], ['bông hoa', 'nở'], ['quả bóng', 'lăn']])
];
const traiNghia = [['cao', 'thấp', ['to', 'dài']], ['to', 'nhỏ', ['lớn', 'cao']], ['nhanh', 'chậm', ['mau', 'khỏe']],
  ['nóng', 'lạnh', ['ấm', 'sôi']], ['vui', 'buồn', ['cười', 'thích']], ['ngày', 'đêm', ['sáng', 'trưa']],
  ['sạch', 'bẩn', ['đẹp', 'mới']], ['chăm chỉ', 'lười biếng', ['ngoan ngoãn', 'cần cù']]]
  .map(([a, b, s]) => C(`Từ trái nghĩa với “${a}” là gì?`, b, s, `“${a}” trái nghĩa với “${b}”.`));
const cauKieu = [
  ...[['Bố em là kĩ sư.', 'Câu giới thiệu'], ['Bạn Lan là học sinh lớp 2.', 'Câu giới thiệu'],
    ['Mẹ đang nấu cơm.', 'Câu nêu hoạt động'], ['Các bạn nhỏ đá bóng trên sân.', 'Câu nêu hoạt động'],
    ['Đàn cá bơi tung tăng.', 'Câu nêu hoạt động'], ['Mái tóc của bà bạc trắng.', 'Câu nêu đặc điểm'],
    ['Bầu trời hôm nay trong xanh.', 'Câu nêu đặc điểm'], ['Đây là trường của em.', 'Câu giới thiệu'],
    ['Chú thỏ rất nhanh nhẹn.', 'Câu nêu đặc điểm']
  ].map(([cau, loai]) => C(`“${cau}” là kiểu câu gì?`, loai, ['Câu giới thiệu', 'Câu nêu hoạt động', 'Câu nêu đặc điểm'].filter(x => x !== loai),
    'Câu giới thiệu thường có “là”; câu nêu hoạt động nói ai làm gì; câu nêu đặc điểm nói ai thế nào.'))
];
const dauCau = [['Bạn tên là gì', '?'], ['Hôm nay em đi học', '.'], ['Ôi, bông hoa đẹp quá', '!'], ['Mẹ đi chợ về chưa ạ', '?'],
  ['Con mèo nằm ngủ bên cửa sổ', '.'], ['Chao ôi, trời rét quá', '!'], ['Bao giờ lớp mình đi tham quan', '?'], ['Bà em trồng rau trong vườn', '.']]
  .map(([cau, dau]) => C(`Điền dấu nào vào cuối câu: “${cau} …”`, dau, ['.', '?', '!'].filter(x => x !== dau),
    { '.': 'Câu kể kết thúc bằng dấu chấm.', '?': 'Câu hỏi kết thúc bằng dấu chấm hỏi.', '!': 'Câu bộc lộ cảm xúc kết thúc bằng dấu chấm than.' }[dau]));

const BAI = [
  ['Bé Na có một chú mèo tên là Mướp. Mướp có bộ lông vàng. Sáng nào Mướp cũng nằm sưởi nắng ngoài hiên.', [
    ['Chú mèo tên là gì?', 'Mướp', ['Na', 'Vàng']], ['Bộ lông của mèo màu gì?', 'Màu vàng', ['Màu đen', 'Màu trắng']],
    ['Mướp sưởi nắng ở đâu?', 'Ngoài hiên', ['Trong bếp', 'Trên giường']]]],
  ['Chủ nhật, Tí cùng ông ra vườn trồng cây. Ông đào đất, Tí đặt cây non xuống hố. Hai ông cháu tưới nước rồi ngắm cây mà vui lắm.', [
    ['Tí trồng cây cùng ai?', 'Cùng ông', ['Cùng bà', 'Cùng bố']], ['Ai đặt cây non xuống hố?', 'Tí', ['Ông', 'Mẹ']],
    ['Hai ông cháu cảm thấy thế nào?', 'Rất vui', ['Rất buồn', 'Lo lắng']]]],
  ['Trời mưa to. Lan thấy bạn Minh không mang áo mưa nên rủ Minh che chung ô. Minh nói: “Cảm ơn bạn nhé!”', [
    ['Vì sao Lan rủ Minh che chung ô?', 'Vì Minh không mang áo mưa', ['Vì trời nắng to', 'Vì Minh bị đau chân']],
    ['Minh đã nói gì?', 'Lời cảm ơn', ['Lời xin lỗi', 'Lời chào tạm biệt']]]],
  ['Ong là loài vật chăm chỉ. Ong bay từ vườn này sang vườn khác để hút mật hoa. Mật được mang về tổ để nuôi cả đàn.', [
    ['Bài viết nói về con gì?', 'Con ong', ['Con bướm', 'Con kiến']], ['Ong hút mật ở đâu?', 'Ở hoa', ['Ở lá khô', 'Ở dòng sông']],
    ['Từ nào tả ong trong bài?', 'chăm chỉ', ['lười biếng', 'hiền lành']]]]
];
const docHieu = BAI.flatMap(([bai, ds]) => ds.map(([h, d, s]) => C(h, d, s, `Đọc lại đoạn văn, tìm câu nói về điều này: ${d}.`, { bai })));

const tiengViet = [
  D('tv2-chinhTa', 'Chính tả', 'Viết đúng chính tả (c/k, g/gh, ng/ngh và một số từ dễ viết sai).', 'Cùng con tìm thêm 3 tiếng cùng quy tắc.', chinhTa),
  D('tv2-chuCai', 'Bảng chữ cái', 'Thuộc bảng chữ cái; phân biệt tên chữ cái và âm.', 'Đọc bảng chữ cái cùng con, chỉ vào từng chữ.', chuCai),
  D('tv2-tu', 'Từ chỉ sự vật, hoạt động, đặc điểm', 'Vốn từ: từ chỉ sự vật, hoạt động, tính chất.', 'Chỉ đồ vật quanh nhà và hỏi: nó thế nào?', tu),
  D('tv2-traiNghia', 'Từ trái nghĩa', 'Vốn từ theo chủ điểm.', 'Chơi đố từ: bố mẹ nói “cao”, con nói “thấp”.', traiNghia),
  D('tv2-cauKieu', 'Kiểu câu', 'Câu giới thiệu, nêu hoạt động, nêu đặc điểm.', 'Cho con đặt một câu về người thân.', cauKieu),
  D('tv2-dauCau', 'Dấu câu', 'Công dụng của dấu chấm, chấm hỏi, chấm than.', 'Đọc to câu văn, nghe giọng lên xuống để chọn dấu.', dauCau),
  D('tv2-docHieu', 'Đọc hiểu', 'Trả lời câu hỏi Ai? Cái gì? Làm gì? Ở đâu? về đoạn văn ngắn.', 'Cho con đọc thành tiếng, rồi kể lại bằng lời của con.', docHieu)
];

// ---------- Tiếng Anh ----------
const CHU_DE = {
  animals: ['con vật', [['cat', '🐱', 'con mèo'], ['dog', '🐶', 'con chó'], ['bird', '🐦', 'con chim'], ['fish', '🐟', 'con cá'], ['duck', '🦆', 'con vịt'], ['pig', '🐷', 'con lợn'], ['rabbit', '🐰', 'con thỏ'], ['elephant', '🐘', 'con voi']]],
  clothes: ['quần áo', [['shirt', '👕', 'áo'], ['dress', '👗', 'váy liền'], ['hat', '👒', 'mũ'], ['shoes', '👟', 'giày'], ['socks', '🧦', 'tất'], ['coat', '🧥', 'áo khoác']]],
  transport: ['phương tiện', [['car', '🚗', 'ô tô'], ['bus', '🚌', 'xe buýt'], ['bike', '🚲', 'xe đạp'], ['train', '🚆', 'tàu hỏa'], ['plane', '✈️', 'máy bay'], ['boat', '⛵', 'thuyền']]],
  feelings: ['cảm xúc', [['happy', '😊', 'vui'], ['sad', '😢', 'buồn'], ['angry', '😠', 'tức giận'], ['tired', '😫', 'mệt']]],
  colours: ['màu sắc', [['red', '🔴', 'màu đỏ'], ['blue', '🔵', 'màu xanh da trời'], ['green', '🟢', 'màu xanh lá'], ['yellow', '🟡', 'màu vàng'], ['black', '⚫', 'màu đen'], ['white', '⚪', 'màu trắng']]],
  shapes: ['hình', [['circle', '⭕', 'hình tròn'], ['square', '🟦', 'hình vuông'], ['triangle', '🔺', 'hình tam giác'], ['star', '⭐', 'ngôi sao']]],
  actions: ['hoạt động', [['run', '🏃', 'chạy'], ['swim', '🏊', 'bơi'], ['sing', '🎤', 'hát'], ['read', '📖', 'đọc'], ['sleep', '😴', 'ngủ'], ['dance', '💃', 'múa']]]
};
const tuVung = Object.entries(CHU_DE).map(([id, [ten, ds]]) =>
  D(`ta2-${id}`, `Từ vựng: ${ten}`, 'Nhận biết và gọi tên danh từ, động từ, tính từ theo chủ đề.', 'Chỉ vào hình, đọc to từ cùng con hai lần.',
    ds.flatMap(([en, hinh, vi], i) => {
      const khac = [ds[(i + 1) % ds.length], ds[(i + 3) % ds.length]];
      return [
        C('Nghe và chọn hình đúng.', hinh, khac.map(x => x[1]), `“${en}” là ${vi}.`, { noi: en, to: true }),
        C('Hình này tiếng Anh là gì?', en, khac.map(x => x[0]), `${vi[0].toUpperCase() + vi.slice(1)} là “${en}”.`, { emoji: hinh })
      ];
    })));

const SO = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const soDem = SO.map((s, i) => C('Nghe và chọn số đúng.', String(i + 1), [String((i + 1) % 20 + 1), String((i + 9) % 20 + 1)], `“${s}” là số ${i + 1}.`, { noi: s, to: true }));

const THU = [['Monday', 'thứ Hai'], ['Tuesday', 'thứ Ba'], ['Wednesday', 'thứ Tư'], ['Thursday', 'thứ Năm'], ['Friday', 'thứ Sáu'], ['Saturday', 'thứ Bảy'], ['Sunday', 'Chủ nhật']];
const ngayTrongTuan = THU.map(([en, vi], i) => C('Nghe và chọn ngày đúng.', vi, [THU[(i + 2) % 7][1], THU[(i + 5) % 7][1]], `“${en}” là ${vi}.`, { noi: en }));

const mauCau = [
  ['What is your name?', 'My name is Lan.', ['I am fine.', 'I am seven.']],
  ['How are you?', 'I’m fine, thank you.', ['My name is Nam.', 'It is a cat.']],
  ['How old are you?', 'I’m seven.', ['I’m fine.', 'It’s red.']],
  ['What colour is it?', 'It’s red.', ['It’s a dog.', 'Yes, I can.']],
  ['Can you swim?', 'Yes, I can.', ['It’s blue.', 'I’m eight.']],
  ['Goodbye!', 'Bye. See you!', ['Good morning.', 'I’m fine.']]
].map(([hoi, dap, sai]) => C('Nghe câu hỏi rồi chọn câu trả lời.', dap, sai, `“${hoi}” thì đáp “${dap}”`, { noi: hoi }));

const LENH = [['Stand up.', 'Đứng lên'], ['Sit down.', 'Ngồi xuống'], ['Open your book.', 'Mở sách ra'], ['Close your book.', 'Gấp sách lại'], ['Listen.', 'Lắng nghe'], ['Raise your hand.', 'Giơ tay lên']];
const lenh = LENH.map(([en, vi], i) => C('Nghe cô giáo nói. Con cần làm gì?', vi, [LENH[(i + 1) % 6][1], LENH[(i + 3) % 6][1]], `“${en}” nghĩa là ${vi.toLowerCase()}.`, { noi: en }));

const tiengAnh = [
  ...tuVung,
  D('ta2-so', 'Số đếm 1–20', 'Nhận biết các số từ 1 đến 20.', 'Đếm bậc cầu thang bằng tiếng Anh.', soDem),
  D('ta2-thu', 'Ngày trong tuần', 'Từ vựng chủ đề ngày trong tuần.', 'Mỗi sáng hỏi con hôm nay là thứ mấy.', ngayTrongTuan),
  D('ta2-mauCau', 'Hỏi đáp đơn giản', 'Nghe hiểu và phản hồi trong tình huống hỏi đáp rất đơn giản.', 'Đóng vai: bố mẹ hỏi, con trả lời.', mauCau),
  D('ta2-lenh', 'Câu lệnh trong lớp', 'Làm theo câu lệnh rất đơn giản trong lớp học.', 'Chơi trò làm theo lệnh: Stand up, Sit down.', lenh)
];

// ---------- Ghép phần bổ sung và các lớp 3–5 ----------
const them = ds => ds.map(d => (themCau[d.id] ? { ...d, cau: [...d.cau, ...themCau[d.id]] } : d));
const LOP = {
  1: lop1,
  2: { tiengViet: [...them(tiengViet), ...tiengVietMoi], tiengAnh: [...tiengAnh, ...tiengAnhMoi] },
  3: lop3, 4: lop4, 5: lop5
};
for (const [thuMuc, mon] of [['tieng-viet', 'tiengViet'], ['tieng-anh', 'tiengAnh']]) {
  mkdirSync(new URL(`../data/${thuMuc}/`, import.meta.url), { recursive: true });
  for (const [lop, nd] of Object.entries(LOP)) {
    const dang = [...nd[mon].map(d => trichCau(mon === 'tiengAnh' ? themDocViet(d, Number(lop)) : themBai(d, Number(lop)))), ...(mon === 'tiengAnh' ? dangCau(Number(lop)) : [])];
    writeFileSync(new URL(`../data/${thuMuc}/lop-${lop}.json`, import.meta.url), JSON.stringify({ mon, lop: Number(lop), dang }, null, 1) + '\n');
    console.log(thuMuc, 'lớp', lop, dang.length, 'dạng', dang.reduce((s, d) => s + d.cau.length, 0), 'câu');
  }
}
