# World Quest, prototype

Chơi ngay: https://nhii22.github.io/world-quest/

Mở `index.html` là chơi được. Muốn cài lên điện thoại và chơi offline thì cần đưa lên một địa chỉ https.

## File
- `content/*.js`: ngân hàng thử thách, mỗi nước một file. `content/bank.js` gán mã câu (`JP_LM_01`), kỹ năng và XP.
- `photos/`: ảnh thật cho Guess the Landmark. Thông tin tác giả ở `content/photos.js`, bảng theo dõi giấy phép ở `photos/ASSETS.csv`. Thiếu ảnh thì game tự dùng hình vẽ.
- `content/glossary.js`: giải nghĩa tên riêng (món ăn, địa danh, thành phố) để người không biết tiếng vẫn suy ra được. `pics.js`: hình động nhỏ đi kèm. Câu `match` mới nào cũng nên có mục ở đây, `check.js` sẽ nhắc.
- `content/waters.js`: biển, sông, hồ trên bản đồ, mỗi nơi một câu hỏi nhanh kèm nguồn gốc và chuyện lịch sử.
- `art.js` hình vẽ, `geo.js` bản đồ, `games.js` các dạng chơi, `app.js` màn hình và phần thưởng, `style.css` giao diện.
- `content/stops.js`: 73 nước chưa có hành trình riêng, mỗi nước một câu hỏi nhanh. `content/places.js`: tọa độ thành phố, địa danh, châu lục hiện ra khi zoom.
- `art2.js`: hình vẽ của 10 nước thêm sau.
- Bản đồ nằm trong `app.js`: `zoomAt`, `camTo` điều khiển máy quay, `layout` quyết định tên nào hiện ở mức zoom nào và không đè nhau. Zoom 2.1 trở lên thì nước tách thành địa danh và thành phố.
- Trong `app.js`: `rec` gợi ý điểm đến, `INDEX` và `seek` tìm địa điểm, `dailySet` chọn đề mỗi ngày (tối đa 1 câu ôn đã tới hạn, còn lại ưu tiên câu mới, kỹ năng yếu, không lặp trong 7 ngày), `mystery` là Bí ẩn hôm nay (88 nước, manh mối tính từ tọa độ thủ đô), `due` câu tới hạn ôn (sai: 1 ngày; đúng: 3, 7, 21 ngày), `lvl` chỉnh độ khó riêng từng kỹ năng theo 8 câu gần nhất, `week` báo cáo tuần, `clean` lọc file sao lưu trước khi dùng.
- Nhật ký chơi trong localStorage: `q` (câu đã gặp: ngày, đúng ngay hay không, số lần, số lần đúng liên tiếp), `dl` (từng ngày), `rk` (20 câu gần nhất của mỗi kỹ năng). Chưa có máy chủ nên không có số liệu người dùng, tài khoản hay đồng bộ.
- `check.js`: `node check.js` kiểm cấu trúc, `node check.js facts <thư mục lưu tạm>` đối chiếu từ khóa với bài Wikipedia.
- `test.html?375x812&vi&a` và `&b`: máy tự chơi cả 96 nhiệm vụ, chia hai nửa cho nhanh; `&m` kiểm chạm và zoom bản đồ; `&n` kiểm tìm kiếm, bộ lọc, đề mỗi ngày, bí ẩn, hộ chiếu, sao lưu, nhiệm vụ mở đầu. `view.html?375x812&en&home,c.JP,q.VN_FO_01`: xem nhiều màn cạnh nhau.

## Mỗi thử thách có
`type`, `d` (độ khó 1 đến 3), `sk` (kỹ năng, bỏ trống thì theo dạng chơi), `q` (đề), `why` (giải thích), `src` (tên bài Wikipedia), `ref` (nguồn khác, nếu Wikipedia không nói tới), `chk` (từ khóa phải có trong bài), `review: 1` nếu nguồn còn cần người xem.
Mọi chuỗi viết `[English, Tiếng Việt]`. Đáp án đúng luôn đứng đầu, app tự xáo.

| type | Cách chơi | Trường riêng |
|---|---|---|
| cloud | thổi mây đoán địa danh | art, opts, hint |
| mc | chọn cách xử lý | opts, art hoặc host |
| pick | chọn đúng lá cờ | opts (mã cờ trong art.js) |
| flag | tô cờ | lay, cols, pal |
| pin | thả ghim | at [kinh độ, vĩ độ], clue |
| route | tìm đường | seed, city, stops |
| match | ghép cặp | pairs |
| order | xếp thứ tự | items (đúng thứ tự), dir |
| cook | chọn nguyên liệu | dish, need, no, clue |
| memo | nhớ món bị đổi | show, fresh |
| spot | tìm người thất lễ | acts, n |
| where | đoán nơi bí ẩn | clues, at, tol, name |

## Thêm một nước
Nước nào có file nội dung là mở sẵn, người chơi chọn thứ tự tùy ý.
Nếu nước đó đang nằm trong `content/stops.js` thì xóa dòng đó đi. Chép một file trong `content/`, đổi nội dung, thêm vào `index.html`, `sw.js`, `check.js`. Trong `art.js` cần: 2 địa danh (`L`), nhân vật (`HOST`), cờ (`F`), màu (`THEME`), quà (`SOUV`). Trong `geo.js`: hình đất nước (`SHAPE`). Trong `content/places.js`: thủ đô, thành phố, vị trí địa danh. Trong `app.js`: khung dấu (`SHP`), món ở quầy (`STALL`). Trong `games.js`: sai số thả ghim (`TOL`).

## Ảnh và giấy phép
Ảnh trong `photos/` lấy từ Wikimedia Commons (CC0, phạm vi công cộng, CC BY, CC BY-SA), đã cắt khung 960x600. Tác giả, giấy phép và trang gốc của từng ảnh ở `photos/ASSETS.csv`; dùng lại thì giữ phần ghi công.
