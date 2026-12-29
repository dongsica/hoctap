// Đoạn đọc hiểu tự soạn thêm. Mỗi câu hỏi: [hỏi, đúng, sai 1, sai 2, câu trong bài chứa đáp án].
const BAI = {
  1: [['Nhà bé có một đàn gà. Gà mẹ màu vàng. Gà con kêu chíp chíp. Bé rải thóc cho gà ăn.', [
    ['Gà mẹ màu gì?', 'Màu vàng', 'Màu đen', 'Màu trắng', 'Gà mẹ màu vàng.'],
    ['Gà con kêu thế nào?', 'Chíp chíp', 'Gâu gâu', 'Meo meo', 'Gà con kêu chíp chíp.'],
    ['Bé cho gà ăn gì?', 'Thóc', 'Cá', 'Kẹo', 'Bé rải thóc cho gà ăn.']]]],
  2: [['Cuối tuần, Mai giúp mẹ dọn nhà. Mai lau bàn, còn em Bi xếp đồ chơi vào hộp. Dọn xong, cả nhà cùng uống nước cam. Mẹ khen hai chị em rất ngoan.', [
    ['Mai làm việc gì?', 'Lau bàn', 'Nấu cơm', 'Tưới cây', 'Mai lau bàn, còn em Bi xếp đồ chơi vào hộp.'],
    ['Em Bi xếp đồ chơi vào đâu?', 'Vào hộp', 'Vào cặp', 'Lên giường', 'Mai lau bàn, còn em Bi xếp đồ chơi vào hộp.'],
    ['Dọn xong, cả nhà làm gì?', 'Uống nước cam', 'Đi ngủ', 'Xem phim', 'Dọn xong, cả nhà cùng uống nước cam.']]]],
  3: [['Lớp 3A trồng một luống hoa ở góc sân trường. Mỗi tổ nhận chăm sóc một ngày. Hôm trời nắng gắt, Nam quên tưới nên cây héo rũ. Nam xin lỗi các bạn và mang nước ra tưới ngay. Chiều hôm đó, những chiếc lá lại tươi xanh.', [
    ['Luống hoa được trồng ở đâu?', 'Góc sân trường', 'Trong lớp học', 'Trước cổng làng', 'Lớp 3A trồng một luống hoa ở góc sân trường.'],
    ['Vì sao cây héo rũ?', 'Vì Nam quên tưới', 'Vì mưa to', 'Vì bạn giẫm lên', 'Hôm trời nắng gắt, Nam quên tưới nên cây héo rũ.'],
    ['Quên tưới cây, Nam đã làm gì?', 'Xin lỗi và tưới ngay', 'Giấu đi không nói', 'Đổ lỗi cho tổ khác', 'Nam xin lỗi các bạn và mang nước ra tưới ngay.']]]],
  4: [['Ở làng Hạ có một thư viện nhỏ do bà Tư mở ngay trong hiên nhà. Sách được các gia đình trong xóm góp lại. Chiều chiều, trẻ con kéo đến đọc, đứa lớn đọc cho đứa bé nghe. Muốn mượn sách về, mỗi em chỉ cần ghi tên vào quyển sổ treo cạnh cửa. Nhờ đó, nhiều em trước kia ngại đọc nay đã mê sách.', [
    ['Thư viện nhỏ được mở ở đâu?', 'Trong hiên nhà bà Tư', 'Trong trường học', 'Ở đình làng', 'Ở làng Hạ có một thư viện nhỏ do bà Tư mở ngay trong hiên nhà.'],
    ['Sách trong thư viện từ đâu mà có?', 'Các gia đình trong xóm góp', 'Bà Tư tự viết', 'Mua ở chợ huyện', 'Sách được các gia đình trong xóm góp lại.'],
    ['Muốn mượn sách về, các em phải làm gì?', 'Ghi tên vào sổ', 'Trả tiền', 'Xin cô giáo', 'Muốn mượn sách về, mỗi em chỉ cần ghi tên vào quyển sổ treo cạnh cửa.']]]],
  5: [['Mỗi sáng chủ nhật, nhóm của Vy đi nhặt rác dọc con kênh sau trường. Lúc đầu, có người cười bảo nhặt hôm nay thì mai lại đầy. Các bạn không cãi mà lặng lẽ làm tiếp, rồi vẽ thêm mấy tấm biển nhắc mọi người bỏ rác đúng chỗ. Vài tháng sau, bờ kênh sạch hẳn, và chính người từng cười lại mang chổi ra quét cùng.', [
    ['Nhóm của Vy làm gì vào sáng chủ nhật?', 'Nhặt rác dọc con kênh', 'Trồng cây trong trường', 'Bơi ở kênh', 'Mỗi sáng chủ nhật, nhóm của Vy đi nhặt rác dọc con kênh sau trường.'],
    ['Khi bị cười, các bạn đã làm gì?', 'Lặng lẽ làm tiếp', 'Bỏ về', 'Cãi lại thật to', 'Các bạn không cãi mà lặng lẽ làm tiếp, rồi vẽ thêm mấy tấm biển nhắc mọi người bỏ rác đúng chỗ.'],
    ['Câu chuyện muốn nói điều gì?', 'Việc tốt làm bền bỉ sẽ lan tỏa', 'Rác nhặt mãi không hết', 'Không nên ra bờ kênh', 'Vài tháng sau, bờ kênh sạch hẳn, và chính người từng cười lại mang chổi ra quét cùng.']]]]
};

export function themBai(dang, lop) {
  if (dang.id !== `tv${lop}-docHieu`) return dang;
  const them = BAI[lop].flatMap(([bai, hoi]) => hoi.map(([cauHoi, dung, s1, s2, cau]) =>
    ({ cauHoi, bai, luaChon: [dung, s1, s2], dapAn: 0, giaiThich: `Trong bài có câu: “${cau}”` })));
  return { ...dang, cau: [...dang.cau, ...them] };
}
