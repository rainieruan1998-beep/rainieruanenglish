# Ghi chú cho mỗi lần cập nhật tự động

Người dùng: Rainie (người Việt). Mọi tin nhắn gửi cho Rainie viết bằng tiếng Việt; từ vựng luôn kèm IPA.
Web: artifact claude.ai slug `d2aff4b8-0ec2-485c-86bd-5724b6bbe97d` (public, title "Lộ trình tiếng Anh", capability `downloads`)
và GitHub Pages: https://rainieruan1998-beep.github.io/rainieruanenglish/ (phục vụ `index.html` ở gốc kho).

## Build & kiểm tra
```
cd src && python3 build.py && cp index.html ../index.html     # build.py ghép các file .js vào template3.html (/*DATA*/) → src/index.html
npm i jsdom && node tools/qa.js index.html                     # phải in "errors []"
pip install playwright --break-system-packages; python3 tools/qa2.py index.html   # bấm thử toàn bộ web; cần "errors": [] và "overflow": []
```
Mọi file .js dùng chung một phạm vi script → tránh trùng tên `const`. Hàm có thể bọc lại kiểu `const _x=f; f=function(){_x(); …}`.
Thêm file mới: thêm tên vào danh sách trong `src/build.py` (bài LX thêm sau file lx số lớn nhất).

## Định dạng nội dung
- **Bài 5 phần (LX)**: `LX("B2","<tên bài đúng như trong lộ trình>",{v,g,f,e,l})` — xem `src/lx8.js`, `src/lx9.js`.
  v: 8 × `[word, ipa, pos, vi, ex_en, ex_vi, [[POS, form, vi]]]`; g: `[title, explain, formula, [[ex,vi],[ex,vi]], mistake]`; f: 8 mẹo;
  e: 4 × `["mc",q,opts,ans,expl]` + 4 × `["wf",q,answer,expl]` + 2 × `["rw",q,model,expl]`; l: `["d"|"m", script 100–150 từ, [[q,opts,ans,expl]×3]]`.
- Lộ trình 72 unit nằm ở `src/road72.js` (R72). Unit B2/C1 và tên bài lấy từ đó.
- Từ vựng chủ đề: KB().v, phân vào 20 chủ đề + 2 nhóm phụ ở `src/vtopic.js` (TV20, theo `src` của từ).
- Ngữ pháp: GX entries ở `src/gx*.js`; 38 chuyên đề ở `src/cd38.js`.
- Hội thoại/chủ đề giao tiếp: TEXT ở `src/topicext.js`, IELTS v2 ở `src/iem2*.js`.

## Thư mục vocab/
Rainie có thể bỏ file `T01.json`…`T20.json` (output script Gemini: `{id, words:[{word,ipa,pos,level,meaning_vi,collocations,example_en,example_vi,word_family}]}`).
Mỗi lần chạy: kiểm tra IPA/nghĩa/ví dụ, bỏ từ trùng với kho, sửa lỗi, rồi đưa vào web (ví dụ tạo `src/vocabjson.js` đẩy vào KB). Sau khi đã đưa vào, chuyển file sang `vocab/done/`.

## Tiến độ (cập nhật cuối mỗi lần chạy)
- LX 5 phần: B1 xong 83/83. B2 xong Unit 49–56 (48 bài, file lx8–lx11). Tiếp theo: B2 Unit 57 → Unit 60, rồi C1 Unit 61–72.
- Chủ đề từ vựng còn mỏng: T01 Bản thân & Gia đình (43), T05 Thời trang (40), T15 Truyền thông (50), T20 Vấn đề toàn cầu (40).

## Cây Điều Ước (React)
- Mã nguồn: `wishtree/src` (React + Tailwind + SVG + lucide-react). Trang riêng: `wishtree/index.html` (`bash build.sh`).
- Web chính nhúng bản build `src/wtembed.js` (tạo bằng `bash build_embed.sh` trong `wishtree/`, rồi copy `dist/wtembed.js` sang `src/`). `src/wtree.js` mở cây khi bấm vào ô Cây điều ước, nối với số lần tưới (S.garden). Đừng sửa tay `wtembed.js`.
