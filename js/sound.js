// Giọng đọc tiếng Anh (Web Speech API) và tiếng chuông nhỏ (Web Audio). Không tải file âm thanh nào.
// Giọng tiếng Việt chỉ có trên một số máy; không có thì ẩn nút "Đọc đề".
export const coGiongViet = () => !!window.speechSynthesis?.getVoices().some(v => v.lang.toLowerCase().startsWith('vi'));

export function docTiengViet(chu) {
  const giong = window.speechSynthesis?.getVoices().find(v => v.lang.toLowerCase().startsWith('vi'));
  if (!giong) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(chu);
  u.voice = giong;
  u.lang = giong.lang;
  u.rate = 0.85;
  speechSynthesis.speak(u);
}

// Giữ tham chiếu câu đang đọc: vài trình duyệt dọn mất làm câu bị tắt ngang.
let dangDoc;
// cham = true: đọc chậm cho bé nghe rõ từng tiếng. khiLoi: máy nhận lệnh nhưng không phát được.
export function docTiengAnh(chu, cham = false, khiLoi) {
  const may = window.speechSynthesis;
  if (!may) return false;
  const giong = may.getVoices();
  // Ưu tiên giọng có sẵn trên máy: giọng qua mạng im lặng khi mạng yếu hoặc mất.
  const anh = giong.filter(g => /^en/i.test(g.lang)).sort((x, y) => diem(y) - diem(x))[0];
  if (giong.length && !anh) return false;
  const loi = new SpeechSynthesisUtterance(chu);
  loi.lang = anh?.lang.replace('_', '-') || 'en-US';
  if (anh) loi.voice = anh;
  loi.rate = cham ? 0.5 : 0.9;
  loi.onerror = e => { if (!['interrupted', 'canceled'].includes(e.error)) khiLoi?.(); };
  // Gọi cancel khi đang rảnh làm một số máy nuốt luôn câu kế tiếp.
  if (may.speaking || may.pending) may.cancel();
  may.resume?.();
  dangDoc = loi;
  may.speak(loi);
  return true;
}
const diem = g => (g.localService ? 2 : 0) + (/^en[-_](US|GB)/i.test(g.lang) ? 1 : 0);

// Phần tiếng Anh của một câu: nghe trước khi trả lời, và nghe lại sau khi trả lời.
export function loiTiengAnh(c) {
  if (!/^ta\d/.test(c.dang)) return {};
  const truoc = c.noi || c.bai || '';
  const dung = c.kieu === 'chon' ? c.luaChon[c.dapAn] : '';
  let sau = truoc;
  if (c.tu) sau = c.tu;
  else if (!c.noi) {
    if (/-dienTu$/.test(c.dang)) sau = c.cauHoi.replace('…', dung);
    else if (/-docHieu$/.test(c.dang)) sau = `${c.cauHoi} ${dung}`;
    else if (/tiếng Anh/.test(c.cauHoi) && /^[a-z]/i.test(dung)) sau = dung;
  }
  return { truoc, sau };
}

let ngu;
export function chuong(dung) {
  try {
    ngu ||= new AudioContext();
    const not = dung ? [660, 880, 1100] : [330, 294];
    not.forEach((tan, i) => {
      const dao = ngu.createOscillator(), to = ngu.createGain(), luc = ngu.currentTime + i * 0.11;
      dao.frequency.value = tan;
      to.gain.setValueAtTime(0.12, luc);
      to.gain.exponentialRampToValueAtTime(0.001, luc + 0.25);
      dao.connect(to).connect(ngu.destination);
      dao.start(luc);
      dao.stop(luc + 0.26);
    });
  } catch { /* máy không phát được âm thì thôi */ }
}
