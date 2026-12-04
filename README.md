# Lì Xì Arena

Prototype giao diện cho một sáng kiến gamification dịp Tết: thay vì phát lì xì ngẫu nhiên, người chơi vào một phòng quiz 60 giây và quỹ lì xì được chia theo điểm số.

Ý tưởng nhắm tới các app ví điện tử / ngân hàng số muốn tăng tương tác mùa Tết và kéo thêm người dùng mới qua cơ chế mời bạn bè. Repo này là bản demo bấm được (clickable prototype) để trình bày ý tưởng, chưa có backend.

**Demo:** https://tangocgianhu.github.io/lixi-arena/

<p align="center">
  <img src="docs/screenshots/1-create-room.png" width="200" alt="Tạo phòng" />
  <img src="docs/screenshots/2-guest.png" width="200" alt="Màn hình khách được mời" />
  <img src="docs/screenshots/3-quiz.png" width="200" alt="Màn hình quiz" />
  <img src="docs/screenshots/4-results.png" width="200" alt="Kết quả và chia thưởng" />
</p>

## Luồng chơi

1. **Host tạo phòng**: nhập tổng quỹ lì xì, số người chơi tối đa (2–10), chọn bộ câu hỏi (tự sinh theo chủ đề hoặc tự soạn) và bật/tắt chế độ chia theo điểm.
2. **Khách nhận link/QR**: vào phòng bằng mã. Người chưa có tài khoản được gợi ý mở tài khoản eKYC để nhận thêm lộc chào mừng, đây là điểm chạm chuyển đổi người dùng mới.
3. **Quiz 5 câu, 60 giây mỗi câu**: trả lời đúng và nhanh được cộng điểm thưởng tốc độ.
4. **Kết quả**: bảng xếp hạng, số tiền mỗi người nhận và nút tạo phòng mới để người chơi trở thành host tiếp theo (vòng lặp lan truyền).

## Cách chia thưởng

Logic nằm trong [`lib/prize-split.ts`](lib/prize-split.ts):

- Mỗi người chơi luôn nhận một mức sàn (mặc định 10.000đ) để ai tham gia cũng có lộc.
- Phần quỹ còn lại chia theo tỷ lệ điểm số. Khi tắt chế độ xếp hạng, phần này chia đều.
- Số tiền làm tròn xuống bội số 1.000đ; phần lẻ do làm tròn cộng cho người điểm cao nhất, nên tổng chi luôn đúng bằng quỹ.

Ví dụ với quỹ 200.000đ và 6 người chơi trong dữ liệu mẫu: người đứng đầu nhận 49.000đ, người thấp điểm nhất vẫn nhận trên mức sàn.

## Chạy thử

Yêu cầu Node.js 22.6 trở lên.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit test cho hàm chia thưởng
npm run typecheck
```

Thanh tab ở đầu trang dùng để chuyển giữa 4 màn hình demo.

Bản demo được xuất thành HTML tĩnh (`output: "export"`) và tự động deploy lên GitHub Pages mỗi khi push lên nhánh `main` (xem `.github/workflows/deploy.yml`).

## Cấu trúc

```
app/                 layout, trang chính, theme (Tailwind CSS v4), favicon
components/lixi/     các màn hình và thành phần giao diện
lib/prize-split.ts   thuật toán chia quỹ
lib/mock-data.ts     dữ liệu mẫu (tên người chơi là giả định)
tests/               unit test (node:test)
.github/workflows/   build và deploy lên GitHub Pages
```

Công nghệ: Next.js 16, React 19, TypeScript, Tailwind CSS v4, lucide-react.

## Giới hạn hiện tại và hướng phát triển

- Dữ liệu là dữ liệu mẫu, chưa có realtime (dự kiến dùng WebSocket cho phòng chơi).
- Chưa kết nối thanh toán; luồng chuyển tiền chỉ mô phỏng giao diện.
- Cần thêm cơ chế chống gian lận (giới hạn thiết bị, kiểm tra thời gian trả lời bất thường).
- Các chỉ số nên đo khi thử nghiệm: tỷ lệ khách mở tài khoản mới, tỷ lệ người chơi quay lại làm host, số phòng tạo ra trên mỗi người dùng.

## License

[MIT](LICENSE)
