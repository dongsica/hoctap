// Lớp 1: nhiều hình, câu ngắn.
import { C, D, bang, docHieu } from './noi-dung-chung.js';

// "hình:tên:chữ đầu" — chọn chữ đầu tiên của tên con vật, đồ vật.
const AM = '🐟:cá:c; 🐄:bò:b; 🐐:dê:d; 🍐:lê:l; 🐜:kiến:k; 🐸:ếch:ê; 🍎:táo:t; 🐝:ong:o; 🚗:ô tô:ô; 🐱:mèo:m; 🌹:hoa:h; 🥭:xoài:x; 🐍:rắn:r; 🍇:nho:n; ⭐:sao:s; 🎈:bóng:b'
  .split(';').map(x => x.trim().split(':'));
const chuDau = AM.map(([h, ten, chu], i) => {
  const sai = [AM[(i + 2) % AM.length][2], AM[(i + 5) % AM.length][2]].map(x => (x === chu ? 'v' : x));
  return C(`Tên của hình này bắt đầu bằng chữ cái nào?`, chu, [...new Set(sai)], `“${ten}” bắt đầu bằng chữ “${chu}”.`, { emoji: h });
});
const tuHinh = [['🐟', 'con cá', 'con ca', 'con cả'], ['🐄', 'con bò', 'con bó', 'con bọ'], ['🌹', 'bông hoa', 'bông hóa', 'bông họa'], ['🏠', 'ngôi nhà', 'ngôi nhả', 'ngôi nhạ'],
  ['🌙', 'mặt trăng', 'mặt trắng', 'mặt trặng'], ['🍃', 'chiếc lá', 'chiếc la', 'chiếc lạ'], ['🐘', 'con voi', 'con vòi', 'con vỏi'], ['☀️', 'mặt trời', 'mặt trơi', 'mặt trới'],
  ['🐢', 'con rùa', 'con rúa', 'con rủa'], ['📖', 'quyển vở', 'quyển vỡ', 'quyển vớ']]
  .map(([h, d, a, b]) => C('Chọn từ đúng với hình.', d, [a, b], `Đây là ${d}. Đọc to để nghe đúng dấu thanh.`, { emoji: h }));

export const tiengViet = [
  D('tv1-amDau', 'Âm đầu', 'Đọc đúng âm và chữ.', 'Cùng con đọc to tên hình, kéo dài âm đầu.', chuDau),
  D('tv1-dauThanh', 'Dấu thanh', 'Nhận biết vần, thanh và dấu thanh.', 'Đọc chậm từng từ cho con nghe sự khác nhau.', tuHinh),
  D('tv1-chinhTa', 'Quy tắc c/k, g/gh, ng/ngh', 'Viết đúng các tiếng mở đầu bằng c/k, g/gh, ng/ngh.', 'Nhắc: k, gh, ngh đứng trước i, e, ê.', bang(`
Từ nào viết đúng?|cá|ká||c đứng trước a.
Từ nào viết đúng?|kẻ|cẻ||k đứng trước e.
Từ nào viết đúng?|kì đà|cì đà||k đứng trước i.
Từ nào viết đúng?|cổ|kổ||c đứng trước ô.
Từ nào viết đúng?|gà|ghà||g đứng trước a.
Từ nào viết đúng?|ghế|gế||gh đứng trước ê.
Từ nào viết đúng?|ghi|gi||gh đứng trước i.
Từ nào viết đúng?|ngô|nghô||ng đứng trước ô.
Từ nào viết đúng?|nghé|ngé||ngh đứng trước e.
Từ nào viết đúng?|nghỉ|ngỉ||ngh đứng trước i.`)),
  D('tv1-giaoTiep', 'Lời chào, cảm ơn, xin lỗi', 'Biết nghi thức lời nói: chào hỏi, cảm ơn, xin lỗi, xin phép.', 'Đóng vai cùng con trong tình huống ở nhà.', bang(`
Được bạn cho mượn bút, em nói gì?|Cảm ơn bạn!|Xin lỗi bạn!|Chào bạn!|Được giúp thì nói cảm ơn.
Lỡ làm đổ nước của bạn, em nói gì?|Xin lỗi bạn!|Cảm ơn bạn!|Tạm biệt bạn!|Làm sai thì xin lỗi.
Muốn ra ngoài lớp, em nói gì?|Thưa cô, cho em ra ngoài ạ.|Cô ơi, đi đây.|Cảm ơn cô ạ.|Xin phép thì nói lễ phép.
Đi học về, em nói gì với ông bà?|Cháu chào ông bà ạ!|Ông bà đâu rồi?|Cháu đi đây!|Về đến nhà thì chào người lớn.
Bạn chúc mừng sinh nhật em, em nói gì?|Mình cảm ơn bạn!|Mình xin lỗi!|Không có gì!|Được chúc thì cảm ơn.`)),
  D('tv1-dauCau', 'Dấu chấm, dấu chấm hỏi', 'Nhận biết công dụng của dấu chấm, dấu chấm hỏi.', 'Đọc câu, lên giọng ở câu hỏi cho con nghe.', bang(`
Cuối câu “Bé đi học” đặt dấu gì?|.|?||Câu kể kết thúc bằng dấu chấm.
Cuối câu “Mẹ đâu rồi” đặt dấu gì?|?|.||Câu hỏi kết thúc bằng dấu chấm hỏi.
Cuối câu “Con mèo ngủ” đặt dấu gì?|.|?||Câu kể kết thúc bằng dấu chấm.
Cuối câu “Bạn tên là gì” đặt dấu gì?|?|.||Đây là câu hỏi.
Cuối câu “Nhà em có ba người” đặt dấu gì?|.|?||Câu kể kết thúc bằng dấu chấm.
Cuối câu “Bạn có bút không” đặt dấu gì?|?|.||Đây là câu hỏi.`)),
  D('tv1-docHieu', 'Đọc hiểu', 'Đọc đúng đoạn ngắn và trả lời câu hỏi đơn giản.', 'Cho con chỉ tay vào từng tiếng khi đọc.', docHieu([
    ['Bà cho bé Na quả cam. Quả cam to và ngọt. Na mời bà ăn cùng.', `
Ai cho Na quả cam?|Bà|Mẹ|Bố|Câu đầu nói bà cho.
Quả cam thế nào?|To và ngọt|Nhỏ và chua|Bị hỏng|Câu thứ hai.`],
    ['Sáng sớm, gà trống gáy vang. Bé Tí thức dậy. Bé đánh răng, rửa mặt rồi đi học.', `
Con gì gáy vang?|Gà trống|Con vịt|Con mèo|Câu đầu tiên.
Thức dậy, bé làm gì trước khi đi học?|Đánh răng, rửa mặt|Đi đá bóng|Ngủ tiếp|Câu cuối.`],
    ['Nhà Lan có con chó tên là Mực. Mực có lông đen. Mực giữ nhà rất giỏi.', `
Con chó tên là gì?|Mực|Lan|Vàng|Câu đầu.
Lông của Mực màu gì?|Màu đen|Màu trắng|Màu nâu|Câu thứ hai.`]
  ]))
];

// Tiếng Anh lớp 1: nghe và chọn hình; nhìn hình chọn từ.
const CHU_DE = {
  colours: ['màu sắc', 'red=🔴=màu đỏ; blue=🔵=màu xanh da trời; green=🟢=màu xanh lá; yellow=🟡=màu vàng; black=⚫=màu đen; white=⚪=màu trắng'],
  animals: ['con vật', 'cat=🐱=con mèo; dog=🐶=con chó; fish=🐟=con cá; duck=🦆=con vịt; bird=🐦=con chim; pig=🐷=con lợn'],
  school: ['đồ dùng học tập', 'book=📕=quyển sách; pencil=✏️=bút chì; bag=🎒=cái cặp; ruler=📏=thước kẻ; crayon=🖍️=bút sáp; scissors=✂️=cái kéo'],
  toys: ['đồ chơi', 'ball=⚽=quả bóng; doll=🪆=búp bê; kite=🪁=cái diều; car=🚗=ô tô; teddy bear=🧸=gấu bông; robot=🤖=rô bốt'],
  body: ['cơ thể', 'eye=👁️=mắt; ear=👂=tai; nose=👃=mũi; mouth=👄=miệng; hand=✋=bàn tay; foot=🦶=bàn chân'],
  fruit: ['hoa quả', 'apple=🍎=quả táo; banana=🍌=quả chuối; orange=🍊=quả cam; mango=🥭=quả xoài; pear=🍐=quả lê; grapes=🍇=quả nho']
};
const tuVung = Object.entries(CHU_DE).map(([id, [ten, s]]) => {
  const ds = s.split(';').map(x => x.trim().split('='));
  return D(`ta1-${id}`, `Từ vựng: ${ten}`, 'Nhận biết và gọi tên từ vựng cụ thể theo chủ đề.', 'Chỉ vào đồ thật, đọc từ tiếng Anh hai lần.',
    ds.flatMap(([en, hinh, vi], i) => {
      const khac = [ds[(i + 1) % ds.length], ds[(i + 3) % ds.length]];
      return [
        C('Nghe và chọn hình đúng.', hinh, khac.map(x => x[1]), `“${en}” là ${vi}.`, { noi: en, to: true }),
        C('Hình này tiếng Anh là gì?', en, khac.map(x => x[0]), `${vi[0].toUpperCase() + vi.slice(1)} là “${en}”.`, { emoji: hinh })
      ];
    }));
});

const SO = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const soDem = SO.map((s, i) => C('Nghe và chọn số đúng.', String(i + 1), [String((i + 1) % 10 + 1), String((i + 4) % 10 + 1)], `“${s}” là số ${i + 1}.`, { noi: s, to: true }));
const CHAO = [['Hello!', 'Lời chào'], ['Goodbye!', 'Lời tạm biệt'], ['Thank you.', 'Lời cảm ơn'], ['Sorry.', 'Lời xin lỗi'], ['Good morning!', 'Chào buổi sáng']];
const chao = CHAO.map(([en, vi], i) => C('Nghe và chọn nghĩa đúng.', vi, [CHAO[(i + 1) % 5][1], CHAO[(i + 3) % 5][1]], `“${en}” là ${vi.toLowerCase()}.`, { noi: en }));
const LENH = [['Stand up.', '🧍', 'đứng lên'], ['Sit down.', '🪑', 'ngồi xuống'], ['Listen.', '👂', 'lắng nghe'], ['Look.', '👀', 'nhìn'], ['Open your book.', '📖', 'mở sách'], ['Clap your hands.', '👏', 'vỗ tay']];
const lenh = LENH.map(([en, h, vi], i) => C('Nghe cô nói. Con làm gì?', h, [LENH[(i + 1) % 6][1], LENH[(i + 3) % 6][1]], `“${en}” là ${vi}.`, { noi: en, to: true }));

export const tiengAnh = [
  ...tuVung,
  D('ta1-so', 'Số đếm 1–10', 'Nhận biết số 1–10 và đếm.', 'Đếm ngón tay bằng tiếng Anh.', soDem),
  D('ta1-chao', 'Chào hỏi', 'Biết chào hỏi, tạm biệt rất đơn giản.', 'Chào con bằng tiếng Anh mỗi sáng.', chao),
  D('ta1-lenh', 'Câu lệnh trong lớp', 'Nghe hiểu và làm theo câu lệnh đơn giản.', 'Chơi làm theo lệnh, đổi vai cho nhau.', lenh)
];
