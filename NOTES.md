# Ghi chú cho mỗi lần cập nhật tự động

Người dùng: Rainie (người Việt). Mọi tin nhắn gửi cho Rainie viết bằng tiếng Việt; từ vựng luôn kèm IPA.
Web: artifact claude.ai slug `d2aff4b8-0ec2-485c-86bd-5724b6bbe97d` (public, title "Lộ trình tiếng Anh", capability `downloads`)
và GitHub Pages: https://rainieruan1998-beep.github.io/rainieruanenglish/ (phục vụ `index.html` ở gốc kho).

## Build & kiểm tra
```
cd src && python3 build.py && python3 ../tools/pack.py   # build.py ghép .js vào template3.html → src/index.html (bản ĐẦY ĐỦ để kiểm tra); pack.py rút gọn + nén gzip → index.html ở gốc (bản ĐĂNG, ~2,3 MB thay vì 5 MB). KHÔNG cp src/index.html ra gốc nữa.
npm i jsdom && node tools/qa.js src/index.html                     # phải in "errors []"
pip install playwright --break-system-packages; python3 tools/qa2.py src/index.html   # bấm thử toàn bộ web; cần "errors": [] và "overflow": []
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

## Ngữ pháp C2
- `src/c2gram.js`: tầng C2 của trang chuyên đề (5 chuyên đề, cấu trúc ở `C2KL.g`, mỗi cấu trúc có cat "C2 · …" khớp regex của chuyên đề). Thêm cấu trúc C2 mới: thêm object vào mảng `g` với cat đúng chuyên đề. Thêm chuyên đề mới: `CD38.push([4,"Tên","\\[C2 · Tên nhóm\\]","",0])`.

## Đọc song ngữ (GR)
- Bài: `greads.js` (gốc), `gr2–gr4.js`, `grx.js` (đợt 11/12: ngụ ngôn, cổ tích, truyện cười, thư & nhật ký, tiểu sử), `grx2.js` (truyện dài ld-1…4), `grx3.js` (ld-5 The Rain Garden), `grx4.js` (ld-6 The Translator, tc-4, bn-1); `grx5.js` (ld-7 The Lost Umbrella, fb-5, th-4); `grx6.js` (ld-8 The Piano at the Station, bn-2 Light Pollution, ct-3 Sự tích trầu cau, tc-5 Don't Go There Again; tc-4 trong grx4.js đã thay bằng 'Very Big Hands' vì trùng tc-1). Tổng 114 bài (grx7.js +8, xem mục Báo kinh tế). id tiếp theo ld-9, tc-6, bn-9, fb-6, th-5, ct-4, ts-2. File tiếp: grx8.js (thêm vào build.py sau grx7.js). Thể loại hợp lệ (k): Báo, Hội thoại, Truyện, Ngụ ngôn, Cổ tích, Truyện cười, Thư & Nhật ký, Tiểu sử, Truyện dài.
- Mẫu bài thường: {id,lv,k,t,vi,p:[[en,vi]…],g:{từ:[IPA,nghĩa]},q:[[câu hỏi,[3 lựa chọn],đáp án,giải thích]×3]}. KHÔNG làm truyện tranh nữa (Rainie đã bỏ). Truyện dài (k:"Truyện dài", 8–10 đoạn, 5 câu hỏi) ở grx2.js. grx.js tự thêm 2 câu hỏi từ vựng + 1 câu điền từ, tự chú thích từ mới trên chữ. Bài mới: file `src/gr5.js`, `gr6.js`… (GR.push) đặt trong build.py sau grx.js? KHÔNG – đặt TRƯỚC grx.js để được nâng cấp.

## Đọc không giới hạn
- `src/rdpool.js`: tab Đọc của mỗi chủ đề lấy 2 bài/lần từ kho chung (TOPICS.rd + READ (IELTS) + GR (Đọc song ngữ) + đoạn nghe/đọc của mọi bài LX), nhớ bài đã gặp trong S.rdSeen. Kho tự lớn lên khi thêm bài LX / GR mới (hiện ~247 bài).

## Chống lặp kiến thức
- `src/dedupe.js` chạy sau khi dựng lộ trình: (1) mỗi từ vựng chỉ thuộc bài đầu tiên dạy nó, bài sau bỏ từ trùng (giữ 8 từ trọng tâm LX, tối thiểu 16 từ/bài); ô tìm kiếm gom từ trùng thành một dòng. (2) Mỗi điểm ngữ pháp chỉ dạy chính thức một lần trên A0 → C2; bài tự sinh trùng sẽ tự đổi sang điểm ngữ pháp chưa dùng. Bài LX (5 phần) KHÔNG được tự đổi, nên khi viết bài LX mới phải chọn ngữ pháp CHƯA có ở bài LX nào khác (tìm `g:["` trong các file lx*.js, c2*.js trước khi viết).

## Kiểm tra trùng lặp & đáp án (bắt buộc trước khi commit)
- Chạy `python3 tools/audit.py src/index.html`. Yêu cầu: mcBad = 0, lxGramDup = 0, kbGramDup = 0, gxDup = 0, vtxDup = 0. titleCollide chỉ được còn 3 mục có chủ đích (A2 Công việc & phỏng vấn, Đi làm: Ngày đầu đi làm / Xin nghỉ & xin phép).
- lxVocabDup: các bài LX CŨ có từ lặp được tự gắn nhãn "🔁 Ôn lại" (src/lxrev.js). Bài LX MỚI không được dùng từ đã có trong v của bài LX khác: kiểm tra trong /tmp/audit.json (lxVocabDup) rằng không có mục nào chứa tên bài mới.
- Tên bài LX phải khác tên mọi bài ở mọi chặng (LXD["*|tên"] dùng chung theo tên).

## Tiến độ (cập nhật cuối mỗi lần chạy)
- LX 5 phần: B1 xong 83/83. B2 xong Unit 49–56 (48 bài, file lx8–lx11) + Unit 57 đủ 6 bài (lx12.js bài 1–3; lx13.js bài 4–6: Cải tạo phạm nhân · Tội phạm vị thành niên · Án tử hình: tranh luận; ngữ pháp Under no circumstances/On no account, At no time/In no way, Nowhere/Not a single). Unit 58 bài 1–3 xong (lx14.js: Quy hoạch đô thị – The + so sánh hơn…, the…; Giao thông công cộng – The more/fewer/less + N…; Nhà ở giá rẻ – adj-er and adj-er / more and more). Unit 58 bài 4–5 xong (lx15.js: Không gian xanh – so sánh bội số twice/three times as…as; Hạ tầng thông minh – much/far/slightly + so sánh hơn, by far the…). Unit 59 bài 1–3 xong (lx16.js: Thám hiểm vũ trụ – tiền tố inter-/trans-/extra-; Kính hiển vi & vi sinh – micro-/macro-/mega-; Công nghệ siêu tốc – hyper-/ultra-/super-/multi-). Unit 59 bài 4–5 + Unit 60 xong (lx17.js: Đa vũ trụ & khoa học viễn tưởng – tiền tố sub-/semi-/tele-; Vệ tinh & đời sống – auto-/bio-/geo-; Nhân quyền – whereas / albeit). → B2 XONG. Tiếp theo: C1 Unit 61 (Kinh tế học hành vi – HARDLY, Quyết định phi lý trí – NOSOON, Hiệu ứng đám đông – UNDERNO; LƯU Ý: các điểm đảo ngữ Hardly/No sooner/Under no circumstances đã có bài LX B2 → phải chọn ngữ pháp KHÁC chưa dùng, vd đảo ngữ với Should/Had/Were trong câu điều kiện, Only then/Only later, So + adv + did…), rồi Unit 62 (danh từ hóa) … 72. File tiếp: lx18.js.
- Chặng C2 "Thành thạo & Tinh tế" (file `src/c2a.js`, thêm `c2b.js`, `c2c.js`… vào build.py sau file trước): mỗi bài là `LX("C2","Tên bài",{v,g,f,e,l})` + `C2X["Tên bài"]=[…6 từ mở rộng [từ, IPA, nghĩa, ví dụ]]`, rồi thêm Unit vào mảng `C2PLAN` (ở file mới: `C2PLAN.push(["Unit 75 · … – …",["Bài 1","Bài 2","Bài 3"]])`). Bài chỉ hiện khi đã có dữ liệu LX. Xong: Unit 73–74 (6 bài, c2a.js), Unit 75 Art & Aesthetics (3 bài, c2b.js), Unit 76 Law, Justice & Rights (3 bài, c2c.js: Be it…/Be they…, Whatever/However + may, It is imperative that + V nguyên mẫu). Unit 77 Global Economy & Inequality (c2d.js: Much as + S + V; Adj + as/though + S + V, Try as he might; Be that as it may / That said / Even so). Unit 78 Science Frontiers (c2e.js: Vật lý lượng tử – It would seem/appear that…; Đạo đức chỉnh sửa gen – may well/might conceivably (+ have V3); Mô hình khí hậu – to some extent/in all likelihood/tend to). LƯU Ý: tên bài LX phải khác mọi tên bài ở chặng khác (C1 đã có 'Chỉnh sửa gen'). Unit 79 Literature & Narrative (c2f.js: Tiểu thuyết & người kể chuyện – lời gián tiếp tự do; Thơ ca & hình ảnh – cấu trúc tuyệt đối; Phê bình văn học – thì hiện tại văn chương). Unit 80 Diplomacy & Negotiation (c2g.js: Hội nghị thượng đỉnh & thông cáo chung – thì 'lùi xa' I was wondering/We had hoped; Thương lượng & nhượng bộ – Might I suggest / Would you be prepared to / I wonder if you might; Xung đột & hòa giải – less than / not altogether / something of a). File tiếp theo: c2h.js (Unit 81 Technology & Society – tương lai trong quá khứ).
  Kế hoạch còn lại (3 bài/Unit): 76 Law, Justice & Rights – giả định nâng cao (Were it not for, Be it…) · 77 Global Economy & Inequality – nhượng bộ (Much as, Be that as it may, However + adj) · 78 Science Frontiers – hedging học thuật nâng cao · 79 Literature & Narrative – tường thuật văn chương · 80 Diplomacy & Negotiation – nói giảm, ngôn ngữ ngoại giao · 81 Technology & Society – tương lai trong quá khứ (was to have, was on the verge of) · 82 Humour, Irony & Idiom – thành ngữ C2, mỉa mai · 83 Rhetoric & Public Speaking – song hành, tu từ · 84 Tổng ôn C2 – biến đổi câu.
- Từ vựng chủ đề bổ sung: `src/vtx.js` (VTX[tid].rows, dòng "từ|loại|IPA|cấp|nghĩa|cụm;cụm|ví dụ|dịch|họ từ"; src phải khớp regex TV20 của chủ đề). Đã thêm T20 +38 từ; T01 +30 từ (vtx2.js); T15 +26 từ (vtx3.js); T05 +26 từ (vtx4.js); T09 +28 từ (vtx5.js); T15 +32 từ (vtx6.js, dùng VTX.T15.rows.push). LƯU Ý: src của VTX phải khớp regex chủ đề trong vtopic.js (vd T09 cần 'Science & Discovery').
- Chủ đề giao tiếp mới: `src/convx.js` (STOP.push + TEXT[id]); đã có: fashion (Fashion & Personal Style, B1, +20 từ T05); `src/convx2.js`: doctor (Health: At the Doctor's, B1, +20 từ T11). IELTS v2 mới: `src/iem2d.js` (consum – Shopping & Consumerism), `src/iem2e.js` (food – Food & Diet). Ngữ pháp mới: `src/gx15.js` (anything but / nothing but / all but; as good as + adj/V3; to say the least / to put it mildly), `src/gx14.js` (It occurred to / dawned on sb; …, only to + V), `src/gx13.js` (It's up to sb; be meant to), `src/gx12.js` (be likely to / It is likely that; on the verge of / on the point of), `src/gx11.js` (by + V-ing; end up + V-ing/with/in), `src/gx10.js` (Never/Rarely/Seldom/Not once; bị động hai tân ngữ).
- Chủ đề từ vựng còn mỏng (số đếm đã gồm VTX, 12/12): T20 Vấn đề toàn cầu (60), T01 Gia đình (69), T05 Thời trang (85), T15 Truyền thông (97), T17 Thể thao (103), T16 Nghệ thuật (105). Ưu tiên T20 → T01 → T05 (thêm bằng VTX.Txx.rows.push trong file vtx7.js…).
- QA: cần `npm i jsdom @napi-rs/canvas --no-save` thì qa.js mới ra "errors []".

- Bài nghe IELTS (LIS): lis2.js (12 bài) + `src/lis3.js` (3 bài: điền phiếu hội viên A2, nói chuyện định hướng B1, bài giảng thụ phấn C1). Tổng 22 bài. File tiếp: lis4.js (thêm sau lis3.js trong build.py).

## Gốc từ · Họ từ · Nâng cấp từ · Báo kinh tế (cập nhật MỖI NGÀY)
- Gốc từ: `src/roots.js` (mảng RT: tiền tố "pre" / gốc "root"; SFX0: hậu tố). Thêm trực tiếp vào cuối mảng (trước `];`), kiểm tra từ không trùng từ đã có trong roots.js. Hiện: 28 tiền tố · 37 gốc · 20 hậu tố · 367 từ (12/12). Hậu tố chỉ dùng loại n/adj/v (thẻ không hiển thị adv).
- Họ từ (word family): `src/wfam.js` (WFAM: [cấp, [[n|v|adj|adv, từ, IPA, nghĩa]…], [[câu có đúng 1 chỗ ___, đáp án]…]]), tab "Họ từ" trong trang Gốc từ + luyện 10 câu. Đáp án phải là MỘT dạng trong họ và câu chỉ cho phép đúng một dạng. Hiện 44 họ. Họ mới: thêm vào cuối mảng WFAM, không trùng từ chính.
- Nâng cấp từ: `src/upg.js` (UPG2.push trước dòng "upgrader UI"; dòng "basic|level|B1|B2|C1|nghĩa|adj/verb/noun/link|câu có [basic]|đáp án C1 nằm trong cột C1 và hợp ngữ pháp câu"). Hiện 206 cặp. (upg2.js là file cũ KHÔNG được build, đừng sửa.) Kiểm tra basic không trùng.
- Báo kinh tế: GR k:"Báo" trong file grx mới (grx7.js: bn-3…bn-8 lạm phát, gig economy, BNPL, lãi suất, tuần làm 4 ngày, thị trường đồ cũ; ts-2 Muhammad Yunus; tr-ec1 truyện kinh tế). Mỗi bài: glossary ghi rõ "(thuật ngữ kinh tế)" hoặc "(từ học thuật)", 5 câu hỏi chọn đáp án, đáp án xoay vị trí 0/1/2. Không bịa số liệu gắn với nơi chốn thật. id tiếp theo: bn-9, ts-3, tr-ec2. File tiếp: grx8.js.
- IELTS Writing Lab: dữ liệu đề ở `src/trackdata.js` (WT) + `src/wt2.js` (WT.push; đặt sau track.js trong build.py). wt2.js thêm biểu đồ pie / table / process / map vào chartSVG, sắp xếp chip theo nhóm Task 1 Academic → Task 1 General (thư) → Task 2, và tab "Kiến thức Writing" (WGUIDE: cấu trúc bài thi, 7 dạng Task 1, 3 loại thư, 6 dạng Task 2, ngôn ngữ, lỗi hay gặp, kế hoạch thời gian; WGQ: quiz nhận diện dạng đề). Hiện 15 dạng đề có khung + bài mẫu. Thêm đề mới: object {id,task,type,n,prompt,chart?,sec,model,tips} và thêm id vào mảng ord trong wt2.js. Số liệu biểu đồ dùng nơi chốn hư cấu (Country X, Town Y…).

## Cây Điều Ước (React)
- Mã nguồn: `wishtree/src` (React + Tailwind + SVG + lucide-react). Trang riêng: `wishtree/index.html` (`bash build.sh`).
- Web chính nhúng bản build `src/wtembed.js` (tạo bằng `bash build_embed.sh` trong `wishtree/`, rồi copy `dist/wtembed.js` sang `src/`). `src/wtree.js` mở cây khi bấm vào ô Cây điều ước, nối với số lần tưới (S.garden). Đừng sửa tay `wtembed.js`.
