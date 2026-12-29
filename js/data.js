export const TEP_DU_LIEU = ['toan', 'tieng-viet', 'tieng-anh'].flatMap(m => [1, 2, 3, 4, 5].map(l => `data/${m}/lop-${l}.json`));

// Gộp các file thành một danh sách dạng, mỗi dạng biết mình thuộc môn nào.
export const gop = ds => ds.flatMap(f => f.dang.map(d => ({ ...d, mon: f.mon, lop: f.lop })));
