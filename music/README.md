# 🎵 Nhạc nền

Đặt file nhạc vào đây với tên **`song.mp3`** (nên dưới 5MB, có thể cắt bớt đoạn intro).
Nhạc sẽ tự phát khi khách bấm "Mở thiệp". Khách có thể bật/tắt bằng nút đĩa nhạc ở góc phải dưới.

Muốn dùng tên file khác thì sửa dòng `music:` trong `js/config.js`.
Nếu không muốn có nhạc, đặt `music: ''`.

## Bài đang dùng: `i_do_noi.m4a`

Ghép sẵn từ 2 file trong thư mục này, phát liền mạch trong 1 file (điện thoại không bị khựng khi chuyển bài):
1. **`i_do_1.mp3`** phát trọn từ đầu (0:00 → 1:22). Cuối bài nó đã nâng tông lên Đô trưởng và ngân hợp âm cuối trong 1 ô nhịp.
2. Đúng phách mạnh của ô nhịp kế tiếp (1:22.25), **`I_do`** vào thẳng **đoạn verse 2** (từ giây 69.95 của bản gốc).
   Bỏ qua phần 0:00–1:10 của I_do vì i_do_1 đã hát đoạn đó (cùng tông Si trưởng, cùng tốc độ 96 BPM).
3. Hết bài thì lặp lại từ đầu i_do_1.

`i_do.mp3` thực chất là file WebM/Opus đổi đuôi (iPhone đời cũ không phát được), nên bản ghép xuất ra AAC `.m4a` 128kbps, chạy được trên mọi trình duyệt.
