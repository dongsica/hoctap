// Tải ảnh thật từ Wikimedia Commons cho mục "Bé nhận biết", kèm tác giả và giấy phép.
// Chạy: node tools/tai-anh.js  (chỉ tải ảnh còn thiếu; muốn đổi ảnh thì ghi tên tệp Commons ở cột thứ tư và xoá ảnh cũ).
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

const GOC = join(dirname(import.meta.filename), '..');
const THU_MUC = join(GOC, 'assets/nhan-biet');
const DS = join(GOC, 'data/nhan-biet.json');
const UA = { 'user-agent': 'OnBaiMam/1.0 (ung dung hoc tap phi thuong mai)' };

// id | tiếng Việt | tiếng Anh | bài Wikipedia tiếng Anh, hoặc File:... để chọn thẳng ảnh
const NHOM = {
  'Con vật': `bo|con bò|cow|Cattle;trau|con trâu|buffalo|Water buffalo;lon|con lợn|pig|Pig;ga|con gà|chicken|Chicken;vit|con vịt|duck|American Pekin;ngong|con ngỗng|goose|Domestic goose;cho|con chó|dog|File:Adult male German shepherd dog standing at the beach (retouched).jpg;meo|con mèo|cat|Cat;de|con dê|goat|Goat;cuu|con cừu|sheep|Sheep;ngua|con ngựa|horse|Horse;tho|con thỏ|rabbit|Rabbit;chuot|con chuột|mouse|House mouse;voi|con voi|elephant|African bush elephant;ho|con hổ|tiger|Tiger;su-tu|con sư tử|lion|Lion;khi|con khỉ|monkey|Rhesus macaque;gau|con gấu|bear|Brown bear;huou-cao-co|con hươu cao cổ|giraffe|File:Giraffa camelopardalis reticulata 01.JPG;ngua-van|con ngựa vằn|zebra|Plains zebra;huou|con hươu|deer|Deer;cao|con cáo|fox|Red fox;gau-truc|con gấu trúc|panda|Giant panda;ha-ma|con hà mã|hippo|Hippopotamus;te-giac|con tê giác|rhino|White rhinoceros;ca-sau|con cá sấu|crocodile|Nile crocodile;rua|con rùa|turtle|Tortoise;ran|con rắn|snake|Snake;ech|con ếch|frog|Frog;ca-vang|con cá vàng|goldfish|Goldfish;ca-heo|con cá heo|dolphin|Common bottlenose dolphin;ca-voi|con cá voi|whale|Humpback whale;cua|con cua|crab|Crab;tom|con tôm|shrimp|File:Prawns at Sydney Fish Market - 1.jpg;oc-sen|con ốc sên|snail|Snail;buom|con bướm|butterfly|Butterfly;ong|con ong|bee|Western honey bee;kien|con kiến|ant|Ant;chuon-chuon|con chuồn chuồn|dragonfly|Dragonfly;bo-cau|con chim bồ câu|pigeon|File:Paloma bravía (Columba livia), Palacio de Nymphenburg, Múnich, Alemania01.JPG;canh-cut|con chim cánh cụt|penguin|King penguin;cu|con cú|owl|Owl;vet|con vẹt|parrot|Parrot;soc|con sóc|squirrel|File:Eichhörnchen Düsseldorf Hofgarten edit.jpg;lac-da|con lạc đà|camel|Dromedary`,
  'Quả': `tao|quả táo|apple|File:Red Apple.jpg;chuoi|quả chuối|banana|File:Bananas (Alabama Extension).jpg;cam|quả cam|orange|Orange (fruit);xoai|quả xoài|mango|Mango;dua-hau|quả dưa hấu|watermelon|File:Watermeloen.jpg;nho|quả nho|grapes|Grape;dua|quả dứa|pineapple|Pineapple;du-du|quả đu đủ|papaya|File:Carica papaya 005.JPG;dua-xiem|quả dừa|coconut|File:Coconut 4.jpg;thanh-long|quả thanh long|dragon fruit|Pitaya;na|quả na|custard apple|File:Ata Sugar-apple Pinha Fruta do conde.JPG;oi|quả ổi|guava|Guava;vai|quả vải|lychee|Lychee;nhan|quả nhãn|longan|Longan;chom-chom|quả chôm chôm|rambutan|File:Rambutan Fruit.jpg;sau-rieng|quả sầu riêng|durian|Durian;mit|quả mít|jackfruit|Jackfruit;buoi|quả bưởi|pomelo|Pomelo;khe|quả khế|star fruit|Carambola;dau-tay|quả dâu tây|strawberry|Strawberry;le|quả lê|pear|Pear;dao|quả đào|peach|Peach`,
  'Rau củ': `ca-rot|củ cà rốt|carrot|Carrot;ca-chua|quả cà chua|tomato|Tomato;khoai-tay|củ khoai tây|potato|Potato;bap-cai|bắp cải|cabbage|File:Chou 1.jpg;su-hao|củ su hào|kohlrabi|Kohlrabi;bi-do|quả bí đỏ|pumpkin|Pumpkin;dua-chuot|quả dưa chuột|cucumber|Cucumber;ca-tim|quả cà tím|eggplant|Eggplant;ngo|bắp ngô|corn|Maize;hanh-tay|củ hành tây|onion|Onion;toi|củ tỏi|garlic|Garlic;ot|quả ớt|chilli|Chili pepper;nam|cây nấm|mushroom|Agaricus bisporus;sup-lo|cây súp lơ|cauliflower|Cauliflower`,
  'Đồ vật': `ban|cái bàn|table|Table (furniture);ghe|cái ghế|chair|Chair;giuong|cái giường|bed|Bed;den|cái đèn|lamp|Balanced-arm lamp;quat|cái quạt điện|fan|Fan (machine);tivi|cái ti vi|television|Television set;tu-lanh|cái tủ lạnh|fridge|Refrigerator;dong-ho|cái đồng hồ|clock|Alarm clock;sach|quyển sách|book|Book;but-chi|cái bút chì|pencil|Pencil;keo|cái kéo|scissors|Scissors;thia|cái thìa|spoon|Spoon;bat|cái bát|bowl|File:Two typical usuicha (thin tea) bowls for the Japanese tea ceremony.jpg;coc|cái cốc|cup|Mug;dua-an|đôi đũa|chopsticks|Chopsticks;o|cái ô|umbrella|Umbrella;non|cái nón lá|conical hat|Asian conical hat;balo|cái ba lô|backpack|Backpack;chia-khoa|cái chìa khoá|key|Lock and key;ban-chai|bàn chải đánh răng|toothbrush|Toothbrush;choi|cái chổi|broom|Broom`,
  'Xe cộ': `o-to|xe ô tô|car|Car;xe-may|xe máy|motorbike|Motorcycle;xe-dap|xe đạp|bicycle|Bicycle;xe-buyt|xe buýt|bus|Bus;tau-hoa|tàu hoả|train|Train;may-bay|máy bay|plane|Airliner;thuyen|con thuyền|boat|Boat;tau-thuy|tàu thuỷ|ship|Ship;xe-tai|xe tải|truck|Truck;truc-thang|máy bay trực thăng|helicopter|Helicopter;cuu-hoa|xe cứu hoả|fire engine|Fire engine;cuu-thuong|xe cứu thương|ambulance|Ambulance`
};
const MUC = Object.entries(NHOM).flatMap(([nhom, s]) => s.split(';').map(x => {
  const [id, vi, en, bai] = x.split('|');
  return { id, vi, en, bai, nhom };
}));

// Ảnh đại diện đã xem và không đạt. Muốn thêm lại: ghi "File:..." ở cột thứ tư rồi bỏ mã khỏi đây.
const BO = new Set('dao ngo toi nhan khe khoai-tay ban giuong tivi sach tu-lanh dua-an non may-bay thuyen'.split(' '));

const nghi = ms => new Promise(r => setTimeout(r, ms));
async function lay(url) {
  for (let lan = 0; ; lan++) {
    const tl = await fetch(url, { headers: UA });
    if (tl.ok) return tl;
    if (lan >= 4 || (tl.status !== 429 && tl.status < 500)) throw new Error(`${tl.status} ${url}`);
    await nghi((Number(tl.headers.get('retry-after')) || 5) * 1000);
  }
}
async function api(may, ts) {
  const kq = await (await lay(`https://${may}/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', ...ts })}`)).json();
  await nghi(500);
  return kq.query;
}
const chu = s => (s || '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
// Chỉ nhận giấy phép mở cho dùng lại.
const MO = /^(public domain|cc0|cc by(-sa)? [\d.]+( [a-z]{2,})?|pd|attribution)$/i;

mkdirSync(THU_MUC, { recursive: true });
const cu = existsSync(DS) ? JSON.parse(readFileSync(DS, 'utf8')) : [];
const can = MUC.filter(m => !BO.has(m.id) && !existsSync(join(THU_MUC, m.id + '.jpg')));

// Tên tệp ảnh đại diện của từng bài.
const teps = new Map();
for (let i = 0; i < can.length; i += 50) {
  const lo = can.slice(i, i + 50);
  const bai = lo.filter(m => !m.bai.startsWith('File:'));
  lo.filter(m => m.bai.startsWith('File:')).forEach(m => teps.set(m.id, m.bai.slice(5)));
  if (!bai.length) continue;
  const q = await api('en.wikipedia.org', { titles: bai.map(m => m.bai).join('|'), prop: 'pageimages', piprop: 'name', pilimit: '50', redirects: '1' });
  const doi = new Map([...(q.normalized || []), ...(q.redirects || [])].map(x => [x.from, x.to]));
  for (const m of bai) {
    let t = m.bai;
    while (doi.has(t)) t = doi.get(t);
    const anh = q.pages.find(p => p.title === t)?.pageimage;
    if (anh) teps.set(m.id, anh.replace(/_/g, ' '));
    else console.log('không có ảnh:', m.id, m.bai);
  }
}

const moi = [];
const co = can.filter(m => teps.has(m.id));
for (let i = 0; i < co.length; i += 40) {
  const lo = co.slice(i, i + 40);
  const q = await api('commons.wikimedia.org', { titles: lo.map(m => 'File:' + teps.get(m.id)).join('|'), prop: 'imageinfo', iiprop: 'url|mime|extmetadata', iiurlwidth: '500' });
  const doi = new Map((q.normalized || []).map(x => [x.from, x.to]));
  for (const m of lo) {
    const ten = 'File:' + teps.get(m.id);
    const tt = q.pages.find(p => p.title === (doi.get(ten) || ten))?.imageinfo?.[0];
    const meta = tt?.extmetadata || {};
    const giayPhep = chu(meta.LicenseShortName?.value);
    if (!tt || tt.mime !== 'image/jpeg' || !MO.test(giayPhep)) { console.log('bỏ:', m.id, ten, tt?.mime, giayPhep); continue; }
    try {
      const anh = Buffer.from(await (await lay(tt.thumburl)).arrayBuffer());
      if (anh[0] !== 0xff || anh[1] !== 0xd8 || anh.length > 400_000) { console.log('bỏ (tệp lạ):', m.id, anh.length); continue; }
      writeFileSync(join(THU_MUC, m.id + '.jpg'), anh);
      moi.push({ id: m.id, vi: m.vi, en: m.en, nhom: m.nhom, tacGia: chu(meta.Artist?.value).slice(0, 120) || 'không ghi', giayPhep, trang: tt.descriptionurl });
    } catch (e) { console.log('lỗi:', m.id, e.message); }
    await nghi(700);
  }
}

// Giữ thứ tự theo danh sách; chỉ ghi mục đã có ảnh.
const tat = new Map([...cu, ...moi].map(x => [x.id, x]));
const ra = MUC.filter(m => tat.has(m.id) && existsSync(join(THU_MUC, m.id + '.jpg'))).map(m => ({ ...tat.get(m.id), vi: m.vi, en: m.en, nhom: m.nhom }));
writeFileSync(DS, JSON.stringify(ra, null, 1) + '\n');
writeFileSync(join(THU_MUC, 'NGUON.md'), '# Ảnh trong thư mục này\n\nTừ Wikimedia Commons, đã thu nhỏ. Mỗi ảnh giữ giấy phép riêng.\n\n| Tệp | Tác giả | Giấy phép | Trang gốc |\n|---|---|---|---|\n' +
  ra.map(x => `| ${x.id}.jpg | ${x.tacGia.replace(/\|/g, '/')} | ${x.giayPhep} | ${x.trang} |`).join('\n') + '\n');
console.log(`có ${ra.length}/${MUC.length} ảnh`);
