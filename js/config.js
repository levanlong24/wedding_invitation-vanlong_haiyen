/* =====================================================================
   CẤU HÌNH THIỆP CƯỚI
   ---------------------------------------------------------------------
   👉 Phần lớn nội dung (tên, ngày giờ, địa điểm, số tài khoản...) nằm ở
      file này. Sửa xong chỉ cần lưu lại và tải lại trang (F5).
   👉 Ảnh thì đặt vào thư mục /images theo đúng tên ghi trong index.html
      (xem danh sách đầy đủ ở images/README.md).
   ===================================================================== */

window.WEDDING = {
  /* ---------- CHÚ RỂ ---------- */
  groom: {
    short: 'Văn Long',                       // Tên gọi ngắn — hiện ở bìa, tiêu đề lớn
    full: 'Lê Văn Long',                    // Họ tên đầy đủ
    role: 'Chú rể',                      // Chữ nhỏ dưới tên ở phần thiệp mời (vd: Chú rể / Trưởng nam / Thứ nam...)
    father: 'Lê Văn Quân',                  // Tên bố (đã có sẵn chữ "Ông" phía trước)
    mother: 'Nguyễn Thị Lương',             // Tên mẹ (đã có sẵn chữ "Bà" phía trước)
    address: 'Xã Đại Đồng, tỉnh Hưng Yên',
    bio: 'Người của những kế hoạch rõ ràng, trừ chuyện yêu cô, vì điều đó đến rất tự nhiên. Ở bên anh, bình yên đôi khi chỉ là một tin nhắn "về đến nhà chưa?".',
  },

  /* ---------- CÔ DÂU ---------- */
  bride: {
    short: 'Hải Yến',
    full: 'Vũ Thị Hải Yến',
    role: 'Cô dâu',
    father: 'Vũ Văn Chiến',
    mother: 'Nguyễn Thị Xuyên',
    address: 'Xã Tiên Tiến, tỉnh Hưng Yên',
    bio: 'Hay cười, thích chụp lại những khoảnh khắc nhỏ và luôn có sẵn một danh sách "nơi muốn đi cùng anh". Cô tin tình yêu đẹp nhất là khi hai người vẫn là chính mình.',
  },

  monogram: ['L', 'Y'],                  // 2 chữ cái viết tắt hiện ở logo/màn mở thiệp
  city: 'Hưng Yên',
  // Địa điểm hiện ngay dưới dòng "Hôn lễ được cử hành vào lúc ..." (phần lời mời)
  venue: {
    room: '',                                 // để '' nếu không cần
    place: 'Tư gia nhà trai',
    address: 'Xóm Trên, thôn Đại Từ, xã Đại Đồng, tỉnh Hưng Yên',
  },
  hashtag: '#LongYenWedding',

  /* ---------- ẢNH BÌA (SLIDE CHẠY VÔ TẬN) ----------
     📷 Điền bao nhiêu ảnh tùy ý, theo đúng thứ tự muốn hiển thị.
     Mỗi ảnh có thể viết 1 trong 2 kiểu:
       'images/abc.jpg'                                 → dùng 1 ảnh cho cả máy tính lẫn điện thoại
       { src: 'images/ngang.jpg', mobile: 'images/doc.jpg' }  → ảnh riêng cho điện thoại (ảnh DỌC)
     Thêm position: 'center 30%' nếu muốn chỉnh phần ảnh được giữ lại khi bị cắt
       (vd ảnh dọc hiện trên màn hình ngang: '50% 20%' = ưu tiên giữ phần trên).
     ⚠️ Tên file phân biệt HOA/thường khi đưa lên mạng (.JPG khác .jpg). */
  heroSlides: [
    // position: phần ảnh được giữ lại khi ảnh dọc hiện trên màn hình ngang (máy tính). '50% 70%' = ưu tiên phía dưới
    { src: 'images/slide/slide6.jpg', position: '50% 52%' },
    { src: 'images/slide/slide9.jpg', position: '50% 20%' },
    { src: 'images/slide/slide5.jpg', position: '50% 68%' },
    { src: 'images/slide/slide4.jpg', position: '50% 62%' },
    { src: 'images/slide/slide8.jpg', position: '50% 32%' },
    { src: 'images/slide/slide10.jpg', position: '50% 57%' },
    { src: 'images/slide/slide3.jpg', position: '50% 68%' },
    { src: 'images/slide/slide7.jpg', position: '50% 66%' },
    { src: 'images/slide/slide1.jpg', position: '50% 72%' },
    { src: 'images/slide/slide2.jpg', position: '50% 78%' },
  ],
  heroMode: 'marquee',    // 'slide'   = từng ảnh toàn màn hình trượt ngang, lặp vô tận
                          // 'marquee' = dải nhiều ảnh trôi ngang liên tục không dừng
  heroInterval: 3,        // (slide)   số giây mỗi ảnh đứng yên trước khi chuyển
  heroSpeed: 6,           // (marquee) số giây để mỗi ảnh trôi qua — số càng lớn càng chậm (vd 6 = nhanh, 12 = rất chậm)

  /* ---------- CHUYỆN TÌNH YÊU ----------
     Mỗi khối là 1 chương. Sửa chữ thoải mái, thêm/bớt khối tùy ý. */
  story: [
    {
      img: 'images/our-love-story/lan-dau-gap.jpg',
      label: 'Duyên phận',
      title: 'Một ánh nhìn',
      text: 'Giữa bao nhiêu người lướt qua trong đời, có một ánh mắt khiến lòng mình chững lại. Chẳng ai ngờ, khoảnh khắc ấy lại là lời chào của cả một tương lai.',
    },
    {
      img: 'images/our-love-story/hen-ho-2.JPG',
      label: 'Thấu hiểu',
      title: 'Học cách thương nhau',
      text: 'Có những ngày vui, cũng có lúc giận hờn vu vơ. Nhưng chính những lần nhường nhịn ấy đã dạy hai đứa biết lắng nghe và nắm tay nhau chặt hơn.',
    },
    {
      img: 'images/our-love-story/di-muon-noi.jpg',
      label: 'Đồng hành',
      title: 'Bình yên là có nhau',
      text: 'Mỗi miền đất cùng đặt chân đến, mỗi bình minh cùng ngắm nhìn đều thành kỷ niệm. Đi càng xa, hai đứa càng hiểu nơi bình yên nhất là bên cạnh nhau.',
    },
    {
      img: 'images/our-love-story/cau-hon.jpg',
      label: 'Trọn đời',
      title: 'Nắm tay trọn kiếp',
      text: 'Hôm nay, chúng mình xin phép hai bên gia đình để chính thức trở thành người một nhà. Từ đây, mọi buồn vui đều có nhau, mọi con đường đều đi cùng nhau.',
    },
  ],

  /* ---------- ALBUM ẢNH ----------
     Thêm/bớt dòng tùy ý. Nên để số ảnh chia hết cho 4 (vd 12, 16, 20) để hàng cuối luôn đủ ảnh. */
  album: [
    'images/album/album1.jpg', 'images/album/album2.jpg', 'images/album/album3.jpg',
    'images/album/album4.jpg', 'images/album/album5.jpg', 'images/album/album6.jpg',
    'images/album/album7.jpg', 'images/album/album8.jpg', 'images/album/album9.jpg',
    'images/album/album10.jpg', 'images/album/album11.jpg', 'images/album/album12.jpg',
    'images/album/album13.jpg', 'images/album/album14.jpg', 'images/album/album15.jpg',
    'images/album/album16.jpg',
  ],

  /* ---------- NGÀY CƯỚI ----------
     Giờ chính lễ / tiệc — dùng cho đồng hồ đếm ngược, lịch, tiêu đề.
     Định dạng: 'YYYY-MM-DDTHH:mm:00+07:00' (giữ nguyên +07:00 = giờ Việt Nam) */
  date: '2026-12-20T12:30:00+07:00',            // Hôn lễ 12:30 Chủ nhật ngày 20/12/2026
  lunar: 'Tức ngày 12 tháng 11 năm Bính Ngọ',
  rsvpDeadline: '10.12.2026',                   // Hạn khách xác nhận tham dự

  /* ---------- CÁC SỰ KIỆN ----------
     icon: 'rings' | 'home' | 'glass'
     hours: thời lượng (giờ) — dùng khi khách bấm "Lưu lịch"
     showMap: true  → địa điểm này sẽ hiện trên bản đồ lớn bên dưới
     mapUrl (không bắt buộc): dán link Google Maps chính xác của địa điểm
       (Google Maps → Chia sẻ → Sao chép đường liên kết)
     mapCoords: 'vĩ độ,kinh độ' → ghim đúng vị trí trên bản đồ lớn (lấy từ link Google Maps, sau dấu @)
     directions: false → ẩn nút "Chỉ đường" của sự kiện đó
     main: true → sự kiện chính, hiện thành thẻ lớn ở cuối dòng thời gian
       (các sự kiện khác là mốc nhỏ). room: số phòng, hiện trên thẻ chính */
  events: [
    {
      icon: 'rings',
      title: 'Lễ Vu Quy',
      host: 'Tại nhà gái',
      date: '2026-12-20T11:00:00+07:00',
      lunar: 'Tức ngày 12 tháng 11 năm Bính Ngọ',
      place: 'Tư gia nhà gái',
      address: 'Xóm Tây, thôn Phạm Xá, xã Tiên Tiến, tỉnh Hưng Yên',
      directions: false,
      hours: 1.5,
    },
    {
      icon: 'home',
      title: 'Lễ Thành Hôn',
      host: 'Tại nhà trai',
      date: '2026-12-20T12:30:00+07:00',
      lunar: 'Tức ngày 12 tháng 11 năm Bính Ngọ',
      place: 'Tư gia nhà trai',
      address: 'Xóm Trên, thôn Đại Từ, xã Đại Đồng, tỉnh Hưng Yên',
      directions: false,
      hours: 1.5,
      mapUrl: 'https://www.google.com/maps/place/UBND+X%C3%A3+%C4%90%E1%BA%A1i+%C4%90%E1%BB%93ng/@20.9929545,106.0608891,17z/data=!3m1!4b1!4m6!3m5!1s0x3135a1003b66f7d9:0xa84d063c9a1ea5fe!8m2!3d20.9929546!4d106.06576!16s%2Fg%2F11xkhc_2b5?entry=ttu&g_ep=EgoyMDI2MTIwMS4wIKXMDSoASAFQAw%3D%3D',
    },
    {
      icon: 'glass',
      title: 'Tiệc Cưới',
      host: 'Trân trọng kính mời',
      date: '2026-12-20T16:30:00+07:00',
      lunar: 'Tức ngày 12 tháng 11 năm Bính Ngọ',
      main: true,                 // thẻ lớn cuối dòng thời gian
      place: 'Tư gia nhà trai',
      address: 'Xóm Trên, thôn Đại Từ, xã Đại Đồng, tỉnh Hưng Yên',
      hours: 3,
      mapUrl: 'https://www.google.com/maps/place/UBND+X%C3%A3+%C4%90%E1%BA%A1i+%C4%90%E1%BB%93ng/@20.9929545,106.0608891,17z/data=!3m1!4b1!4m6!3m5!1s0x3135a1003b66f7d9:0xa84d063c9a1ea5fe!8m2!3d20.9929546!4d106.06576!16s%2Fg%2F11xkhc_2b5?entry=ttu&g_ep=EgoyMDI2MTIwMS4wIKXMDSoASAFQAw%3D%3D',
      mapCoords: '20.9929546,106.06576',
    },
  ],

  /* ---------- DRESS CODE ----------
     Các màu gợi ý trang phục cho khách. Để [] nếu không muốn hiển thị. */
  dressCode: [],  // đang tắt. Bật lại: ['#F3EDE4', '#E4D3BE', '#C9AE8F', '#8E9B88']

  /* ---------- MỪNG CƯỚI ---------- */
  /* Mã QR chuyển khoản (chuẩn VietQR) được thiệp TỰ TẠO từ bin + number.
     bin = mã ngân hàng Napas: ACB 970416 · BIDV 970418 · Vietcombank 970436 · VietinBank 970415
           Techcombank 970407 · MB 970422 · Agribank 970405 · VPBank 970432 · TPBank 970423
     qr: nếu muốn dùng ảnh QR tải từ app ngân hàng thì ghi đường dẫn ảnh vào đây (vd 'images/qr-bank/qr-long.jpg'),
         ảnh này sẽ được dùng thay cho mã tự tạo.
     ⚠️ Trước khi gửi thiệp, hãy mở app ngân hàng quét thử cả 2 mã để chắc chắn ra đúng tên + số tài khoản. */
  bank: {
    // Thiệp riêng của chú rể → chỉ hiện QR chú rể
    groom: { bank: 'ACB', bin: '970416', number: '2810567', owner: 'LE VAN LONG', qr: 'images/qr-bank/qr-chu-re.png' },
  },
  giftNote: 'MUNG CUOI LONG YEN',        // Nội dung chuyển khoản điền sẵn khi khách quét mã (không dấu)
  gift: 'groom',                         // Hộp mừng cưới hiện tài khoản của ai: 'bride' hoặc 'groom'
  guestSide: 'Nhà trai',                 // Chọn sẵn "Bạn là khách của" trong form xác nhận (link tiệc cưới)
  guestLineWe: 'chúng mình',             // Cách xưng ở câu "Cùng hai gia đình, ... trân trọng báo tin" và "...niềm vui và vinh hạnh của ..."
  rsvpEvent: 'tiệc cưới',               // Phần xác nhận: "Xác nhận tham dự ..." và "Bạn sẽ đến dự ... chứ?"

  /* ---------- NHẠC NỀN ----------
     🎵 Đặt file nhạc vào music/song.mp3 (nên < 5MB). Để '' nếu không dùng nhạc. */
  // i_do_noi.m4a = trọn bài i_do_1 → nối liền (đúng phách) sang I_do từ đoạn verse 2, hết bài thì lặp lại từ đầu.
  music: 'music/i_do_noi.m4a',
  musicVolume: 0.3,                      // Âm lượng nhạc nền: 0 = tắt, 1 = to nhất (đang để 30%)
  musicFadeIn: 5,                        // Số giây nhạc to dần từ im lặng tới mức trên

  /* ---------- LƯU XÁC NHẬN THAM DỰ & LỜI CHÚC ----------
     Dán link Web App của Google Apps Script vào đây để lưu về Google Sheets
     (hướng dẫn trong README.md, code mẫu ở google-apps-script.js).
     Để trống → lời chúc chỉ lưu tạm trên trình duyệt của khách. */
  rsvpEndpoint: 'https://script.google.com/macros/s/AKfycbxAclqGiYf32uU70-HIvZh_yer4kMQdIdHQNdA5fwdp_K_PAxQ1sAgNRsovoQoUdgcC/exec', // Sheet TIỆC CƯỚI (19.12)

  petals: true,                          // Hiệu ứng cánh hoa rơi nhẹ

  /* =====================================================================
     HAI LINK THIỆP
       • .../wedding_invitation/tiec-cuoi/  → dùng thông tin phía trên (19.12, tư gia nhà gái, Tiên Tiến, Hưng Yên)
       • .../wedding_invitation/thanh-hon/  → dùng thông tin phía trên, GHI ĐÈ bởi mục 'thanh-hon' dưới đây
     Mục nào không ghi trong 'thanh-hon' thì dùng chung (ảnh, tên, album...).
     Ảnh + tiêu đề xem trước khi gửi Zalo/Facebook sửa trong thanh-hon/index.html và tiec-cuoi/index.html
     ===================================================================== */
  sides: {
    'thanh-hon': {
      // Ngày giờ, địa điểm, sự kiện: dùng chung thông tin phía trên
      gift: 'groom',                                  // Thiệp riêng chú rể: chỉ hiện QR chú rể
      guestSide: 'Nhà trai',                          // Chọn sẵn "Bạn là khách của" trong form
      guestLineWe: 'chúng tôi',                       // Link thành hôn xưng "chúng tôi" (gửi cả người lớn tuổi)
      rsvpEvent: 'lễ thành hôn',                      // "Xác nhận tham dự lễ thành hôn"
      rsvpEndpoint: 'https://script.google.com/macros/s/AKfycbxAclqGiYf32uU70-HIvZh_yer4kMQdIdHQNdA5fwdp_K_PAxQ1sAgNRsovoQoUdgcC/exec',
    },
  },
};
