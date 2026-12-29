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

export function docTiengAnh(chu) {
  const may = window.speechSynthesis;
  if (!may) return false;
  const giong = may.getVoices();
  const en = giong.find(g => /^en[-_](US|GB)/i.test(g.lang)) || giong.find(g => /^en/i.test(g.lang));
  if (giong.length && !en) return false;
  const loi = new SpeechSynthesisUtterance(chu);
  loi.lang = en?.lang || 'en-US';
  if (en) loi.voice = en;
  loi.rate = 0.8;
  may.cancel();
  may.speak(loi);
  return true;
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
