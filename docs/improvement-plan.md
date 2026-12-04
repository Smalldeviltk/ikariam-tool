# Kế hoạch cải thiện — UI và tính năng

> Trạng thái: **đang thực hiện.** Cập nhật 04/12/2026.
>
> **01/12 — tài liệu:** `docs/session-handover.md` giờ chỉ ghi **các việc tồn đọng** (tiếng Anh); bản handover đầy đủ tới 29/11 (§0–§43: số đo trên game, quyết định đã chốt, bẫy môi trường, lịch sử từng đợt) giữ nguyên ở `docs/backup/session-handover.md`. **Mọi chỗ ghi "handover §N" trong file này là mục của bản backup đó.** Bốn file tài liệu (file này, handover, `README.md`, `project-summary.md`) gộp dòng: mỗi đoạn / mục danh sách một dòng; việc gộp dòng không đổi nội dung hiển thị (đã so). Các chỗ cập nhật nội dung là những dòng ghi 01/12.
>
> **Mới nhất (§2.BI — 04/12; CHƯA commit):** Scan hỏi thêm trang Troops in town của từng town (`currentCityId` = town được hỏi — đo được), board đọc quân từ HTML của câu trả lời vào đúng town đó; phép đo Debug `cityMilitary`; lỗi ở `empire-overview.js:622` lần này là bộ ghi lỗi của board bắt lỗi trang / trình duyệt ("Script error." ở §2.BH rất có thể cũng vậy, chưa xác nhận). Tab Military sau Scan chưa thử trên game. 1341 → 1345 test.
>
> **Trước đó (§2.BH — 03/12; lúc viết chưa commit; sau đó commit `5dcad2a`, đã push):** board trên Chrome đã hiện số (đo: 54 ô); `modelReadAs: "net"` đo được lần đầu; board coi `wineSpendings` của `headerData` là ròng; không ghi báo động giả khi đổi town tại chỗ; chữ trong notepad không vào file Debug. 1338 → 1341 test.
>
> **Trước đó (§2.BG — 03/12; lúc viết chưa commit; sau đó commit `59d1f42`, đã push):** board trống trên Chrome — nguyên nhân là `tabs("select")`, bị jQuery UI bỏ từ 1.10 (extension chạy UI 1.14.2 của game); nay dùng `tabs("option", "active")`. Header popup đo được đã giãn theo khung (803). 1337 → 1338 test.
>
> **Trước đó (§2.BF — 03/12; lúc viết chưa commit; sau đó commit `23e1090`, đã push):** Debug lần 2, có bản extension: extension nạp được nhưng board trên Chrome không hiện thông tin (chưa rõ nguyên nhân; thêm phép đo `board`); **kết luận B2 của §2.BE sai** — model gộp lúc nạp trang, ròng sau khi game ghi đè, nay đọc theo `dataSetForView`; luật header popup thứ hai; B8 lấy town từ model; bản ghi đổi town có ai gửi và có gửi lại không. 1330 → 1337 test.
>
> **Trước đó (§2.BE — 03/12; lúc viết chưa commit; sau đó cùng §2.BD thành commit `e8e885e`, đã push 03/12):** ba file Crawl → Debug từ game trả lời B1 (game có lúc đổi town tại chỗ; bản ghi "answered without a reload" là báo động giả), B2 (model gộp, `headerData` ròng), B3, B4 (header 480 dưới khung 803), B6 (jQuery của game 4.0.0), B8 (`pagehide` có chạy), B9 (chung `window`) và vài mục F; sửa header popup, ghép Finances theo tên, phép đo danh sách town, tóm tắt B8, bỏ trường `GM_info`. 1327 → 1330 test.
>
> **Trước đó (§2.BD — 03/12; lúc viết chưa commit; sau đó commit `e8e885e`, đã push):** jQuery 4 — `debug.ts` dùng `.last()`, `game-api.ts` dùng `.first()` (dưới jQuery 4 — bản của game, mà extension dùng — `:last` sẽ không chèn mục menu của board; suy luận, chưa quan sát); **Crawl → Debug**: một file gồm mọi phép đo handover còn chờ từ game (B1–B6, B8, B9 và vài mục F), phép nào không đo được ở trang đang mở thì ghi việc cần mở; bộ ghi vòng đời trang và độ rộng popup chạy từ lúc khởi động. Người dùng trả lời các câu hỏi còn mở (xem §2.BD phần 1). 1306 → 1327 test, tất cả xanh.
>
> **Trước đó (§2.BC — 03/12; lúc viết chưa commit; sau đó cùng §2.BB thành commit `ffbec93` (03/12 17:14), người dùng push 17:17:37):** mọi chữ hiển thị gom về `src/core/messages/` (`common.ts`, `send-resources.ts`, `empire-overview.ts` — bảng `en` của board chuyển về đây); log không gom; định dạng số / thời gian tách phần hiển thị khỏi phần đọc chữ của game; tên / mô tả script và extension cũng ở đây (build cần Node `^22.18.0 || >=23.6.0`); chữ của game giữ trong code, có ghi chú. Đợt 3: mọi thông điệp lỗi cũng vào messages (Pirate nhận lỗi mạng theo mã HTTP, không theo chữ); menu đổi theo ngôn ngữ sau khi nạp; board công bố dấu phân cách, Auto Wine đọc theo đó. 1291 → 1306 test (đợt 4: log giữ tiếng Anh, đổi ngôn ngữ áp lại ngay, test quét giao diện). **Từ 13:17 jQuery của test là 4.1.0 (đổi ngoài phiên): 5 test khởi động Empire Overview đỏ.**
>
> **Trước đó (§2.BB — 03/12; lúc viết chưa commit; sau đó cùng §2.BB thành commit `ffbec93` (03/12 17:14), người dùng push 17:17:37):** nút Transport ghi Start Transport / Stop Transport, nút Build ghi Start Build / Stop Build; bỏ nút Start (một vòng) của Build cùng `oneOffRunTypes`; câu `nothingToBuild`, title nút Import và toast sau Import nói theo tên nút. 1293 → 1291 test (bỏ 3 test của nút Start một vòng, thêm 1).
>
> **Trước đó (§2.BA — 02/12; lúc viết chưa commit; sau đó commit `52c188f` (code + test), tài liệu `f392371`, người dùng push 17:29 (kiểm 02/12)):** `vitest.config.ts` cũng đọc được bằng loader native (hết cảnh báo khi chạy test); toast Bug Report cắt dòng lỗi mới nhất theo phần chỗ còn lại nên dưới 15 s cả khi có quick upgrades; `project-summary.md` theo hiện trạng. Commit tới `998410f` **đã push** (người dùng, 17:18). 1290 → 1293 test.
>
> **Trước đó (§2.AZ — 02/12; lúc viết chưa commit; sau đó commit `f9e9773` (code + test), tài liệu `39789eb`, chưa push (kiểm 02/12)):** câu `stockTitle` đúng với số board lưu; Auto Build Settings: tiêu đề popup theo dropdown, dropdown có dòng town đang mở khi danh sách không có nó; Auto Wine và CSV Crawl Wine tính cả rượu board thấy trên biển (gửi tay); file Import giữ qua reload; toast Bug Report ngắn hơn (đo: account 23 ký tự, không có `createPopup`, không có form → 14,8 s; có thêm dòng Quick upgrades thì vẫn chạm 15 s); sức chứa tàu lưu theo account. 1273 → 1290 test.
>
> **Trước đó (§2.AY — 02/12; lúc viết chưa commit; sau đó commit `bb3a902`, tài liệu `39789eb`, chưa push (kiểm 02/12)):** hai file cấu hình Vite của userscript import `./shared.ts` có đuôi và `versions.json` có `with { type: "json" }`, nên đọc được bằng `configLoader: 'native'` — hết cảnh báo khi build; `tsconfig.json` thêm `allowImportingTsExtensions`. Build như vậy giống từng byte với `dist/` hiện tại.
>
> **Trước đó (§2.AX — 02/12; lúc viết chưa commit; sau đó commit `47e6bdb` (code + test) và `3a9e170` (tài liệu), chưa push (kiểm 02/12); có trong `dist/` người dùng build 02/12 14:16 và 14:32):** jQuery của test về 2.2.4 (người dùng đã nâng lên 4 ở `21031c9`; userscript vẫn nạp 2.2.4 từ CDN), happy-dom 21 tải iframe trong `startup.test.ts`; Auto Wine tính rượu tool đã gửi mà chưa tới; `wine-transport.js` đọc đúng tên có dấu phẩy và bỏ town không có số; Scan đi bộ đi tiếp sau khi trang tải lại; toast Bug Report ngắn lại; Transport Settings hiện `—` cho town board chưa có số; R: có, để sau; chốt chặn "chỉ chạy khi gọi trực tiếp" của tool và của `build-extension.mjs` hết hỏng qua symlink. 1251 → 1273 test.
>
> **Trước đó (§2.AW — 02/12; lúc viết chưa commit; sau đó commit `c562bf9` (code + test) và `4f2f50e` (tài liệu), đã push ngoài phiên (kiểm 02/12); cùng đợt với §2.AU, §2.AV):** kết quả runner không ghi được (storage đầy) được giữ trong `sessionStorage` và trang sau **áp kết quả thay vì chạy lại task** — đóng đường gửi lại chuyến hàng qua các lần tải trang (đọc code ở §2.AV; quota riêng của `sessionStorage` chỉ theo tài liệu, chưa đo); bỏ task khi storage đầy không còn chạy lại mãi; xoá `add-script.ts`. 1244 → 1251 test.
>
> **Trước đó (§2.AV — 02/12; lúc viết chưa commit; sau đó commit `c562bf9` (code + test) và `4f2f50e` (tài liệu), đã push ngoài phiên (kiểm 02/12); cùng đợt với §2.AU):** `logInfo` không còn ném khi storage đầy — đóng vòng gửi lại chuyến hàng **trong một trang** mà §2.AU phần 5 đo được; **qua các lần tải trang thì chưa đóng**: storage đầy làm bước ghi queue lỗi, task ở lại, trang mới có thể gửi lại (chưa đo, §2.AV phần 4 — sửa ở §2.AW); gỡ setting IkaLogs (nạp script từ ikalogs.ru); xoá `ikaQueueNoteMachine` và `ikaWindowOpen_<panel>` lúc khởi động. 1241 → 1244 test.
>
> **Trước đó (§2.AU — 01–02/12; lúc viết chưa commit; sau đó commit `c562bf9` (code + test) và `4f2f50e` (tài liệu), đã push ngoài phiên (kiểm 02/12)):** bảy lỗi đã biết trong danh sách tồn đọng (handover mục D), người dùng chọn A–G: (A) bước ghi queue của runner lỗi sau khi task đã chạy làm chuyến hàng gửi lại — giờ runner dừng hẳn trên trang (**chỉ chặn được khi chính bước ghi queue lỗi; storage đầy thật thì `logInfo` ném trước, xem §2.AU phần 5 — sửa ở §2.AV**); (B) `TabLock` nuốt lỗi thật của Web Locks; (C) Pirate dừng vì lỗi mạng tạm thời — giờ lỗi mạng thử lại giãn dần tới 5 phút; (D) AP "N/undefined" khi Town Hall > 65; (E) bảng xem trước Auto Wine theo thứ tự gửi; (F) toast bị `confirm()` che; (G) span sản lượng cài khi model tới muộn. Mỗi bản sửa có test đã thấy đỏ. 1225 → 1241 test. H, I làm ở §2.AV.
>
> **Trước đó (§2.AT — 01/12; commit `8cde7d2` (test + refactor build), tài liệu `5b810c2`; đã push ngoài phiên, kiểm 02/12):** tám chỗ thiếu test trong danh sách tồn đọng (handover mục E) — người dùng: "làm nhóm 1 đi, được tạo file test mới". Đo trước: hai chỗ đã được phủ (test thêm 27–28/11 đỏ khi làm hỏng), sáu chỗ thiếu thật. Thêm test cho hold của chính tab, `collect-dom-report.js`, `barbarian.ts` (file mới), thông báo "tàu tới" (file mới), trần 50% / `isMaxLevel` / Wine Press, `readGameCount` ở ba chỗ, manifest của extension (file mới; tách `extensionManifest()`). Mỗi test mới đã thấy đỏ khi làm hỏng đúng quy tắc. 1197 → 1225 test, 41 → 44 file.
>
> **Trước đó (§2.AS — 29/11; lúc viết chưa commit; sau đó commit `a796cf0` (code + test) và `df023e0` (tài liệu), đã push (kiểm 01/12); có trong `dist/` build 30/11 13:30):** người dùng báo lỗi: chỉ có queue Transport, không có queue Build — bấm Start Timer của Transport rồi Start Timer của Build thì timer Build vẫn chạy dù không có gì để xây. Nguyên nhân: Build chỉ tự tắt khi **cả** queue cạn (`onDrain`), mà shipment của Transport giữ queue không cạn. Người dùng chọn **không cho bật**: Start Timer của Build khi không có upgrade nào chạy được → toast, timer không bật, captcha hold của Pirate giữ nguyên. 1192 → 1197 test.
>
> **Trước đó (§2.AR — 26–27/11; commit 28/11: code `3a7d2ae`, tài liệu `64a1135`; đã push 28/11 theo yêu cầu, kiểm 29/11):** review toàn tool bằng 4 agent (người dùng đồng ý), **sửa mọi phát hiện trừ `parseFinances`** (cần Crawl Research mới — file cũ không còn). 🔴 dữ liệu town do tool fetch ghi vào town đang hiện khi không ở city view — đã sửa. Token giữ đồng bộ giữa hai bundle; Import không còn bị board ghi đè; Save / Import của Auto Wine chờ task đang chạy dở, Import cắt theo kho; ▲, upgrade dài, tooltip, khởi động thiếu model, số liệu models; comment và code chết. 1133 → 1187 test, 41 file. Rồi review thay đổi theo workflow (phần 10): `wineUse2` chỉ cho s202, đặt chỗ request trước khi chờ, thêm 3 test thiếu, 9 mục chất lượng code — 1192 test.
>
> **Trước đó (§2.AQ — 26/11; commit 28/11 cùng §2.AR):** làm các việc không cần game cũng không cần người dùng quyết. **`8d0293d` (03/11) có mục riêng** (§2.AQ phần 1): mã phiên mới của tool ghi vào model của trang, lệnh đổi town bị từ chối "The last action was invalid" (`provideFeedback` type 11) gửi lại một lần — thay hai quyết định cũ (29/10, §2.AF) ghi là "không ghi token vào model". **Sửa comment của Research**: không phải "mỗi response đổi token" — `8d0293d` đo được view **không** đổi token; việc từ chối và gom token giữ nguyên như biện pháp phòng. **+5 test Crawl** (1127 → 1132, 5/5 đã thấy đỏ). Sửa comment sai ở `barbarian.ts` (`li` đầu là vàng). **`README.md` và `project-summary.md` cập nhật tới §2.AP.** Chưa làm: phần review còn lại của §2.AN (~12k dòng Empire Overview) — cần agent, phải hỏi trước.
>
> **§2.AP — 25/11, commit `6ad3365` (code + test) và `b3c960f` (tài liệu), đã push (kiểm 26/11); lúc viết: CHƯA commit: 6 file `src` + hai tài liệu; có trong `dist/` người dùng build 25/11 17:01–17:02 (grep `ikaPageCrawl` 1 / 1, `researchTracks` 5 / 5); người dùng đã chạy cả hai crawl trên game):** Crawl có thêm **Page** (box riêng: mở màn hình của game rồi bấm Crawl — lưu mọi form kèm đủ trường, cả trường ẩn, control đang hiện, HTML trang không có phần của tool) và **Research** (tự gửi request: Town Hall, Academy, Temple từng town; Palace, Research Advisor, **mọi nhánh research**, Finances một lần; lưu response thô, lọc mọi token). **V đối chiếu trên 1 account (6 town): code khớp game** ở dân số tối đa, vàng scientist, hài lòng (tavern, phục vụ rượu, museum, hiệp ước, research, capital) — không cần sửa. **Lỗi của mình:** báo nhầm board thiếu 250 hài lòng ở town không có Palace — dòng "+250 capital" có class `invisible` ở đó, game không cộng. **L: không làm** (người dùng: cần chiến thuật, tự điền); **P: bỏ** (game đã bắt nhập captcha khi phá thuộc địa). **Còn mở:** `wineSpendings` — số đo 26/09 (model, gộp) và 25/11 (`headerData` của response fetch, đã trừ press) ngược nhau. 1116 → 1127 test.
>
> **§2.AO — 24/11, chỉ `build/build-extension.mjs` +4 dòng, commit `d66a890` (tài liệu `b3c960f`), đã push (kiểm 26/11); lúc viết CHƯA commit; `dist/` lúc viết chưa build lại cho thay đổi này — người dùng build 25/11 17:01, §2.AP):** người dùng hỏi vì sao file `dist` càng ngày càng dài. Đo: **code thật** của Send Resources + core (đã bỏ comment) tăng 162 → 272 KB từ 04/10 (+68%), userscript đã bỏ comment nên `dist` tăng theo gần 1:1 (151 → 260 KB); Empire Overview gần như đứng yên (~505 KB). Hai userscript trong `dist/` của người dùng còn **bị prettier format lại** (+11% / +7.6%, chưa biết do đâu). Bản extension giữ toàn bộ JSDoc. Người dùng chọn **A: extension bỏ comment** (`comments: false`) — đo trên bản copy: `send-resources.js` 408.595 → 261.589 byte (−36%), `empire-overview.js` 563.848 → 509.513 (−10%). Không chọn minify (stack trace trong bug report sẽ không đọc được). 1116 test vẫn xanh. **Sửa lời mình 23/11:** `dist/` hiện tại (23/11 16:00, thay bản 15:40) **đã có** `+ −` căn phải — các bước thử của §2.AN dùng bản này.
>
> **§2.AN — 22–23/11, commit `1c62a7c` (code + test, 30 file `src`) và `7105b25` (tài liệu + prompt mới), rồi `349d8f3` (căn phải `+ −`) và `4560372` (tài liệu chi tiết) — tất cả đã push (xem dòng Git 23/11); có trong `dist/` 23/11 15:40 của người dùng (grep `isPageLeaving`, `forgetBuildListBase`, `readGameCount` — §2.AN đầu mục); chưa thử trên game):** list building một hàng (lỗi 3.521 px do float của chính tool, đã sửa); Transport Settings bảng bên phải cao bằng form (`clear: both` sau số đo người dùng gửi), block Amount ≤ 520 px; Clear All ở hai dialog (Auto Build: town chọn ở dropdown); Crawl by id (HTML/JS) và file lỗi cho mọi crawl, file đã lọc token; khung popup rộng theo nội dung; prompt `docs/prompts/review-source-workflow.md`; review toàn `src` và sửa F1–F5, R1–R3, Q1–Q5; mục tên tạm từ notepad đặt theo tên building; scan Wine bị từ chối chỉ còn một toast; Empire Overview đọc đúng số ≥ 1.000 (`readGameCount`); bug report 23/11: không bắt đầu gì trên trang vừa bấm về town view (đổi town hỏng 4/4 lần sau thao tác đó). 1044 → 1116 test.
>
> **§2.AM — 21/11, commit `d9e42ac` + `44eb873`, đã push (kiểm 21/11: `origin/refactor` = `44eb873`); tài liệu commit cùng §2.AN; **có trong `dist/` 23/11 13:20 và 15:40** — người dùng build, không build trong phiên (grep `autoBuildTown` 2 / 2 trong userscript / extension lúc 13:20; lúc viết §2.AM thì còn là build 11/11, 0 / 0); chưa thử trên game):** Auto Build Settings. (1) **Dropdown chọn town** như Transport Settings; bảng chỉ hiện building + queue của town đã chọn; town khác đọc bằng request (`fetchTown`), không đổi town. (2) **Level dự kiến màu đỏ** cạnh từng building: `Tavern 15 (17)`, theo ô chứ không theo tên. (3) **`−` ở cột queue xoá dây chuyền** (11 12 13 14, xoá 13 → còn 11 12); **nút `−` cạnh `+`** bỏ level cao nhất (mờ khi ô chưa có gì). (4) **Tự kiểm queue đã xong** (file mới `features/build-queue-validation.ts`, người dùng đồng ý): level ô đã xây xong ≥ level lưu thì xoá, lúc Auto Build tới town và lúc dialog hiện town; nghi ngờ thì giữ. (5) **Town không có trong dropdown thì không chạy**, queue giữ nguyên. (6) Lượt có mục đã bị xoá → chạy mục kế tiếp của town. (7) **Notepad không ghi khi building đang mở**: claim huỷ lần đồng bộ đang hẹn (đã đo: nó đưa mục vừa claim trở lại notepad), đồng bộ sau thay đổi / lúc tải trang / sau Scan chờ khi runner của account (tab này hoặc tab khác — mốc `ikaRunnerBusy` trong storage, hết hạn 2 phút) đang làm task. 977 → 1044 test.
>
> **§2.AL — 11/11, commit `58c3da4` (tài liệu `b4e420d`), đã push (kiểm 21/11); có trong `dist/` build 11/11 10:18 — người dùng build, không build trong phiên, sau lần sửa nguồn cuối 10:14:46 (grep `ika_pirateOpenFortress` 1 / 1, `Queue held` 1 / 1, `starting it lifted the hold` 1 / 1); chưa thử trên game):** hai lỗi Pirate. (1) **Bug report 11/11: bấm Start Auto Wine, queue không chạy** dù nút ghi "Stop Timer" — cờ "chờ captcha" từ captcha 10/11 15:35 vẫn giữ queue, và Start Auto Wine (Transport đã bật) không gỡ nó. Người dùng chọn: **mọi lần chủ động bắt đầu queue sẽ gỡ cờ** (Start Timer Transport/Build khi bật, Start Build, Start Auto Wine, Import); panel có dòng **"Queue held…"** khi cờ đang bật. (2) **Mở Pirate Fortress khi đang ở town khác thì không mở được** — giờ **đổi town trước**, ý định mở được giữ qua lần tải lại (`sessionStorage`) và thực hiện ở trang mới. 959 → 977 test; 11/11 + 2/2 + 8/8 chỗ cố ý làm hỏng đều đỏ; test REGRESSION đỏ trên `app.ts` của `HEAD`. **Cách gỡ "Start rồi Stop Pirate" ghi ở §2.AJ phần 7 là sai khi captcha chưa được gõ** — đã ghi chú sửa ở đó.
>
> **§2.AK — 10/11, commit `cda5ff0` (tài liệu `32300fb`), đã push (kiểm 11/11), chỉ tài liệu, không đổi code:** `project-summary.md` viết lại thành bản tổng quan hiện trạng tại `9a03cca` (lỗi cũ: `legacy/` chưa từng trong git, "45 lỗi" là 40 dòng, 698 → 959 test, "chưa gửi hàng trên game" đã cũ); `README.md` sửa 19 chỗ theo số đo trong code (cây thư mục thiếu 14 module, `GM_openInTab`/`GM_xmlhttpRequest` không còn chỗ gọi, runner có 5 outcome chứ không phải 4, Bug Report lưu file, cảng biển đã thay, click dropdown đã đo là **không** đổi town, `legacy/`). Cả hai đúng format Prettier. Không thử gì trên game.
>
> **§2.AJ — 05/11 tối, commit `7981e7d` (tài liệu `9a03cca`), đã push (kiểm 10/11: `origin/refactor` = `HEAD`); có trong `dist/` build 05/11 19:37 — người dùng build, không build trong phiên, sau lần sửa nguồn cuối 19:36:41 (grep `btnStartPirate` 1 / 1, `Pirate waits for the security word` 1 / 2, `ikaPirateCapturePoints` 3 / 3, `ikaPirateDialogBody` 1 / 1); chưa thử trên game):** tính năng **Pirate** trong panel Send Resources. Nút **Start Pirate** (bấm lại là Stop) và **Settings** (town có Pirate Fortress + level capture, mặc định 1, chỉ các level fortress cho phép). Tool gửi request capture như nút Capture của game; lần sau = thời gian còn lại của mission + 10 s, lưu qua reload. Lỗi thường: thử lại mỗi 10 s, quá 30 s thì thông báo desktop (checkbox mới "Pirate capture failed", Start Pirate tự tick) rồi dừng. **Captcha** (form `captchaNeeded=1` — đo từ HTML người dùng dán): thông báo ngay, dừng, mở Pirate Fortress để người dùng gõ, và **queue Transport/Build + reload keep-alive chờ tới khi bấm Start Pirate**. Capture chờ khi đang đổi town / runner đang chạy task, runner chờ khi capture đang gửi (tranh token). Crawl có mục **Pirate**; Bug Report mang 3 capture lỗi gần nhất. Sau đó cùng tối: panel hiện **Capture Points** đọc từ `pirateHeader` của view fortress (phần 8), dialog Settings **rộng cố định 400px** (phần 9). 907 → 959 test, 2 file mới `features/pirate.ts` + test (người dùng đồng ý), 32/32 + 5/5 + 1 chỗ cố ý làm hỏng đều đỏ.
>
> **§2.AI — 05/11, commit `8bf7308` (tài liệu `7816bdf`), đã push (kiểm 05/11 tối: `origin/refactor` = `7816bdf`); có trong `dist/` build 05/11 19:09 (grep `made by tools/wine-transport.js` 2 / 2, `made by dump.js` 0); chưa thử trên game:** ba việc người dùng yêu cầu. (1) **Crawl Wine sót town** — file chỉ có các town Auto Wine sẽ gửi tới; giờ ghi **mọi town của account trừ town nguồn**, `consume` = tiêu thụ trừ sản lượng đảo (không dương thì `0`), town nguồn chọn như Start của Auto Wine (không tick thì chọn **sau** scan). (2) Script của người dùng `sample/dump.js` thành **`tools/wine-transport.js`**: đọc các file Crawl Wine trong `tools/input-wine-transport/`, chia rượu để **mọi town của mọi account hết rượu cùng lúc** (mốc chung = mức thấp nhất giữa các account, account dư giữ lại ở town nguồn), ghi **mỗi account một file JSON** vào `tools/output-wine-transport/` (hai thư mục vào `.gitignore`). (3) Auto Wine Settings có nút **Import**: đọc file đó, tạo queue transport như Auto Wine (làm tròn theo tàu nguyên) và bật Start Timer của Transport. 888 → 907 test, 6/6 test của phần (1) đã thấy đỏ trên code `HEAD`.
>
> **§2.AH — 02/11, commit `9cfdc97` (tài liệu `d643967`), đã push (kiểm 05/11); có trong `dist/` build 05/11 17:15 (grep `ikaTownSwitchTrace`: 1), chưa thử trên game:** bug report 02/11 cho thấy lỗi **đổi town không tới nơi** vẫn còn (M-Eretria 4 lần ngày 30/10) và một dạng mới: game trả lời lệnh đổi town **không có reload** (02/11 15:03), runner đứng ở town cũ, queue `defer` lặp — người dùng phải tự sang town nguồn. Không tái hiện được, nên chưa sửa; thêm **cơ chế ghi log** gọn: dòng log đổi town ghi lời game báo (`provideFeedback`) và **tag** (hash) của `actionRequest`; mỗi lần đổi town không tới nơi lưu một bản ghi ngắn ngoài log (`ikaTownSwitchTrace`, 5 lần gần nhất) kèm 10 request gần nhất của tool (`ikaToolRequestTrace`); Bug Report mang cả hai. 871 → 882 test, 12/12 chỗ đã thấy đỏ.
>
> **§2.AG — 30/10, commit `ba2fb35` (tài liệu `6deabe9`), đã push (kiểm 02/11); có trong `dist/` build 30/10 10:26 (không build trong phiên, đã grep), chưa thử trên game:** hộp thoại **Transport Settings** hiện **tồn kho** của town From bên phải ô nhập của từng tài nguyên, trừ đi các dòng queue gửi từ town đó: `1,234 (1,834-500-100)`. Số tồn kho lấy từ dữ liệu Empire Overview lưu (`***<tài khoản>***cities`), Scan làm mới. 864 → 871 test, 9 chỗ đã thấy đỏ. **Town board biết nhưng chưa có số sẽ hiện `0`, không phải `—`** (đọc code, phần 5).
>
> **§2.AF — 29/10 tối, commit `94d359e` (tài liệu `71d5379`), đã push; có trong `dist/` build 30/10 10:26 (đã grep), chưa thử trên game:** bug report của máy 2 — Auto Build bấm Upgrade 10 vòng liền mà game không nhận: lần ghi note ngay trước cú bấm đổi `actionRequest` của phiên, nút mang mã cũ. Giờ ghi note **trước khi mở công trình**. **Bỏ khoá hai máy** (người dùng: game không cho đăng nhập hai máy cùng lúc); note ghi `Q2`, vẫn đọc `Q1`. 880 → 864 test, 40 chỗ đã thấy đỏ.
>
> **§2.AE — 29/10, commit `6d0c0a0` (tài liệu `b033eae`), đã push; có trong `dist/` build 29/10 18:32 (bản đó có lỗi nâng cấp của §2.AF), chưa thử trên game; khoá và định dạng `Q1` đã thay ở §2.AF:** queue (transport người chơi tạo + danh sách Auto Build) được **chép vào sổ ghi chú của game** (`view=avatarNotes` / `saveAvatarNotes`), định dạng gọn ≤ 200 ký tự, để máy khác cùng tài khoản chạy tiếp. Gộp ba chiều theo **mốc** lần sync trước: máy 1 tải trang sẽ bỏ các lệnh máy 2 đã chạy, trước task đầu tiên; **giữ chỗ** trong note ngay trước khi gửi hàng / bấm Upgrade; **khoá** trong note để hai máy không cùng chạy. Sync lúc tải trang, sau Scan, sau mỗi thay đổi. 783 → 880 test, 46 chỗ đã thấy đỏ.
>
> **§2.AD — 26/10 chiều, commit `1c41ce8` (tài liệu `1f631d4`), có trong `dist/` build 26/10 16:22, chưa thử trên game):** Auto Wine **tự chọn town nguồn** khi chưa tick Sender — town có **sản lượng wine cao nhất**, không town nào làm wine thì town có **nhiều giờ rượu còn lại nhất** — và tick luôn làm Sender. **Chỉ gửi cho town uống nhiều hơn đảo nó làm ra** (không biết sản lượng = 0), chia theo phần thiếu ròng. Town cache ghi thêm sản lượng và dự báo tồn kho theo mức ròng; toast nêu tên các town tự làm đủ rượu. 735 → 783 test.
>
> **§2.AC — 26/10, commit `fac13d6` (tài liệu `0baafe6`), có trong `dist/` build 26/10 13:56, chưa thử trên game):** hai bug report. Empire Overview hết lỗi `reading 'apply'` sau nút nâng cấp của game; shipment có lần đổi town chưa tới nơi được **hoãn** thay vì bị bỏ; log ghi đường đổi town và câu trả lời của server. **Lỗi của chính mình trong cùng lượt** — chờ 10 s sau khi bấm về town view làm một shipment bị gửi **8 lần** — đã gỡ, nên cuộc đua nó định sửa lại còn mở. Cửa sổ Send Resources **luôn hiện**: **Esc** và mục menu **thu / mở**, bỏ nút ×. 721 → 735 test.
>
> **§2.AB — 22/10, commit `e7f2acb` (tài liệu `455047d`), có trong `dist/` build 22/10, chưa thử trên game):** panel Send Resources **thu gọn / mở từng nhóm** bằng cách bấm tiêu đề nhóm, và **nút ▾/▸ thu gọn cả cửa sổ** về thanh tiêu đề; cả hai được nhớ qua các lần tải trang. 710 → 721 test.
>
> **§2.AA — 22/10, commit `e7f2acb` (tài liệu `455047d`), có trong `dist/` build 22/10, chưa thử trên game):** nút **Crawl Building** thành **Crawl**, mở dialog có **radio** cho từng việc crawl (bản đầu là checkbox, đổi theo yêu cầu; danh sách việc crawl khai báo một chỗ, dễ thêm loại mới): **Building** (crawl cũ) và **Wine** (mới — Scan rồi lưu file `const csv = \`…\`;` gồm `account, town, stock, consume, maxSupply` cho các town nhận của Auto Wine). 701 → 710 test.
>
> **§2.Z — 22/10, commit `e7f2acb` (tài liệu `455047d`), có trong `dist/` build 22/10 trên Linux, chưa thử trên game):** ba lỗi nhỏ trong danh sách 💡 của review 05/10 — ô công trình trên board **tự chuyển sang "có thể nâng"** (poll trạng thái gửi thiếu city id); **Stop rồi Start** runner chạy ngay thay vì chờ hết lượt nghỉ 60 s cũ; log lưu dạng **chữ thường**, không còn `&amp;`. 699 → 701 test.
>
> **§2.Y — 17/10, commit `21464dd` (tài liệu `534f066`), đã push; chưa build vào `dist/`, chưa thử trên game):** hai chỉnh sửa người dùng yêu cầu — **Auto Wine gửi cho town còn ít giờ rượu nhất trước** (trước đó theo thứ tự cấu hình), và **hộp thoại Auto Build Settings rộng tối đa 1250px**, cột đầu "List Building" ghim bên trái, các cột town cuộn ngang. 698 → 699 test.
>
> Đã xong: Phase 1 · Phase 2 phần panel (2.1–2.5) và phần board (2.6, 2.8) · A, B, C, D, E, H, J, K, S, T · R (mức tối thiểu) · U (thêm cấp > 50 từ s303) · **§2.A cảng biển** · §2.E → §2.W · **§2.X review toàn bộ `src` và sửa (05/10)**. **Người dùng thử trên game 04/10 sáng: "tạm ok"** (§2.Q) — từ §2.R trở đi **chưa thử** như một lượt; riêng nút ▲ (E) người dùng đã bấm thử và báo lỗi, sửa ở §2.V. **Bản extension Chrome chưa từng load được** cho tới §2.W (manifest sai từ đầu) — mọi lần thử trên game tới nay là bản userscript. Còn lại: 2.7 (chỉ làm khi có lỗi cụ thể) · V (◐: khớp game trên 1 account, §2.AP) · phần U còn thiếu số (§2.U phần 4) · R: kênh cập nhật riêng (chờ người dùng). **Không làm lúc này** (người dùng chọn 04/10): F, G, I, M, N, O, Q. **Không làm** (người dùng chọn 25/11, §2.AP): L (tự điền tàu khi tấn công — cần chiến thuật), P (bỏ — game đã có captcha).
>
> Git (03/12, tối, đã kiểm): `git fetch` rồi `origin/refactor` = `HEAD` = `3d43b4d` ("chore: upd docs" — phần tài liệu của lần cập nhật trước), ahead 0 / behind 0 — người dùng commit và push lúc 17:34:51 (reflog). `dist/` người dùng build lại 03/12 17:34: hai userscript giống từng byte bản build từ `ffbec93` (từ `ffbec93` tới `3d43b4d` không đổi gì trong `src`, `build`, `package.json`). **Chưa commit: §2.BD, §2.BE.**
>
> Git (03/12, 17:2x, đã kiểm): `git fetch` rồi `origin/refactor` = `HEAD` = `ffbec93`, ahead 0 / behind 0 — người dùng push lúc 17:17:37 (reflog: "update by push"). `ffbec93` gồm §2.BB và §2.BC (64 file, +1569/−760), cả thay đổi `jquery ^4.1.0` người dùng làm 13:17 ngoài phiên (`package.json` / `package-lock.json` cũng mang `engines` của §2.BC nên không tách được) — ở commit này 5 test khởi động Empire Overview đỏ. Message commit: dòng đầu không phải gạch đầu dòng (quy tắc commit mới: cả message là danh sách gạch đầu dòng, tối đa 100 từ). Commit còn chuỗi tiếng Việt trong `src/empire-overview/startup.test.ts` (3 test của §2.BC) — trái quy tắc "code bằng tiếng Anh", lỗi của mình, chưa sửa. `dist/` người dùng build lại 03/12 17:15:37 (ngoài phiên): hai userscript giống từng byte bản build từ `ffbec93` trong scratchpad (Send Resources 287.403 byte, Empire Overview 504.247 — lần này không bị định dạng lại); trang extension có chuỗi mới (`Start Transport` 2, `IkariamHttpError` 3, `ikaBoardNumberFormat` 1; Empire Overview `applyLoadedLanguage` 3), `manifest.json` giống bản build trong bản chép. Chưa thử trên game. Không còn gì chưa commit ngoài lần sửa tài liệu này.
>
> Git (03/12, đã kiểm): `git fetch` rồi `origin/refactor` = `HEAD` = `beb5172`, ahead 0 / behind 0 — người dùng push `beb5172` lúc 02/12 17:45:46 (reflog: "update by push"). **Chưa commit: §2.BB, §2.BC** (hai lần đổi tên file đã stage; `src/core/messages/empire-overview.ts` chưa track). `dist/`: hai userscript build lại 02/12 18:49:56–58, extension 17:48:17 (ngoài phiên) — có §2.BA (grep `bugReportToast` / `BUG_NEWEST_MIN_CHARS` trong Send Resources userscript / extension: 4 / 4); hai userscript bị prettier định dạng lại sau build (318.052 / 539.461 byte, bản build từ `HEAD` 285.792 / 502.799), chạy prettier lên cả hai thì giống hệt; extension không so từng byte được (thư mục ra cố định vào `dist/`) nhưng build sau `52c188f` và từ đó `src`, `build` không đổi. **Không có §2.BB**.
>
> Git (02/12, 17:3x, đã kiểm): `git fetch` rồi `origin/refactor` = `HEAD` = `f392371`, ahead 0 / behind 0 — người dùng push lúc 17:29:43 (reflog: "update by push"), gồm §2.BA (`52c188f`, tài liệu `f392371`). Không còn gì chưa commit ngoài lần sửa tài liệu này. `dist/` người dùng build lại 02/12 17:15:05 — có §2.AY và §2.AZ (grep userscript / extension: `kept from before the` 1 / 1; Empire Overview giống từng byte bản build từ `f392371`), **không có phần toast của §2.BA** (`bugReportToast` 0 / 0; `diff` với bản build từ `HEAD` chỉ khác đúng hàm đó).
>
> Git (02/12, 17:23, đã kiểm): `git fetch` rồi `origin/refactor` = `HEAD` = `998410f`, ahead 0 / behind 0 — **người dùng đã push lúc 17:18:10** (reflog của ref remote: "update by push"), gồm §2.AX, §2.AY, §2.AZ và tài liệu; lệnh push của mình lúc 17:23 báo "Everything up-to-date". **Chưa commit: §2.BA.**
>
> Git (02/12, cuối ngày, đã kiểm): `git fetch` rồi `origin/refactor` = `21031c9`, `HEAD` = `39789eb`, ahead 5 / behind 0 — **chưa push**: §2.AX (`47e6bdb`, tài liệu `3a9e170`), §2.AY (`bb3a902`), §2.AZ (`f9e9773`), tài liệu của hai đợt sau (`39789eb`). Không còn gì chưa commit ngoài lần sửa tài liệu này. `dist/` vẫn là bản 14:32 (có §2.AX; grep `ikaKeptWineImport` trong userscript: 0 — không có §2.AZ).
>
> Git (02/12, chiều muộn, đã kiểm): `git fetch` rồi `origin/refactor` = `21031c9`, `HEAD` = `3a9e170`, ahead 2 / behind 0 — §2.AX là `47e6bdb` (code + test) và `3a9e170` (tài liệu), **chưa push**. **Chưa commit: §2.AY** (4 file), **§2.AZ** (14 file trong `src`) và tài liệu. `dist/` người dùng build lại 02/12 14:16 rồi 14:32 — có §2.AX.
>
> Git (02/12, tối, đã kiểm): `git fetch` rồi `origin/refactor` = `HEAD` = `21031c9`, ahead 0 / behind 0 — sau `4f2f50e` có `8f77ef2` (prettier 7 file), `e8e86d8` (tài liệu) và `21031c9` của người dùng (`chore: upd package`: happy-dom 21, jquery 4), push ngoài phiên lúc 13:33. **Chưa commit: §2.AX** (23 file và tài liệu).
>
> Git (02/12, sau đó, đã kiểm): người dùng yêu cầu commit — `c562bf9` (code + test của §2.AU–§2.AW: 19 file sửa trong `src`, xoá `add-script.ts`) và `4f2f50e` (tài liệu); **đã push ngoài phiên** lúc 12:30 (reflog của ref remote: "update by push"); `git fetch` rồi `origin/refactor` = `HEAD` = `4f2f50e`, ahead 0 / behind 0. **Chưa commit:** `prettier --write` trên 7 file mà `prettier --check src build` báo (3 file test, `build/build-extension.mjs`, `build/build.mjs`, 2 cấu hình Vite — chỉ định dạng; 1251 test, typecheck exit 0 sau đó), và trạng thái commit trong plan, handover, `project-summary.md`. Dòng dưới là trạng thái lúc viết.
>
> Git (02/12, đã kiểm): `git fetch` rồi `origin/refactor` = `HEAD` = `5b810c2`, ahead 0 / behind 0 — §2.AT (`8cde7d2`, tài liệu `5b810c2`) đã push ngoài phiên. **Chưa commit: §2.AU, §2.AV, §2.AW** — 22 file sửa (19 trong `src`, cùng plan, handover, `project-summary.md`) và 1 file xoá (`src/empire-overview/add-script.ts`, chưa stage). `dist/` vẫn là bản người dùng build 01/12 (userscript 15:08:40, extension 14:15:48) — không có ba đợt này.
>
> Git (01/12, đã kiểm): `git fetch` rồi `origin/refactor` = `HEAD` = `df023e0`, ahead 0 / behind 0 — §2.AS đã commit (`a796cf0` code, `df023e0` tài liệu) và push. Lúc viết chưa commit: handover mới, `docs/backup/` (bản sao handover cũ), việc gộp dòng + cập nhật nội dung bốn file tài liệu, và ba dòng của `docs/prompts/review-source-workflow.md`; **sau đó commit 01/12 theo yêu cầu: `c346fe6` (handover chuyển sang backup) và `b7966e5` (gộp dòng + trạng thái), đã push 01/12 15:09 ngoài phiên này** (sau `git fetch`: `origin/refactor` = `HEAD` = `b7966e5`, 0 / 0). **§2.AT: commit `8cde7d2` (test + refactor build), tài liệu ở commit ngay sau; chưa push.** `dist/` người dùng build lại 01/12 (extension 14:15:48, userscript 15:08:40; cùng kích thước với bản 30/11; grep như dưới vẫn khớp). Ghi lúc đầu ngày: `dist/` build 30/11 13:30 (không build trong phiên; grep userscript / extension: toast của §2.AS 1 / 1, `waitForRequestSlot` 3 / 3, `ikaToolLastRequestAt` 1 / 1; Empire Overview `ikaBoardDataImportedAt` 1 / 1) — có §2.AQ → §2.AS; chưa so từng byte. `npx vitest run` 01/12: 41 file, 1197 pass; `npm run typecheck` exit 0.
>
> Git (29/11, đã kiểm): `git fetch` rồi `origin/refactor` = `HEAD` = `64a1135`, ahead 0 / behind 0 — §2.AQ, §2.AR đã push 28/11 (người dùng yêu cầu). **Chưa commit: §2.AS** — `src/send-resources/app.ts`, `app.test.ts`, `messages.ts` (`git diff --shortstat -- src`: 3 file, +137), hai tài liệu này.
>
> Git (28/11): người dùng yêu cầu commit — code + test `3a7d2ae` (36 file trong `src`, `tools`), tài liệu + README + summary ở commit ngay sau. **Chưa push.**
>
> Git (27/11): **chưa commit §2.AQ và §2.AR** — 35 file trong `src` và `tools` sau phần 10 (`git diff --shortstat -- src tools`: +1788/−477; phần 10 thêm `src/core/data-transfer.test.ts`, `src/empire-overview/empire.ts`, `constants.ts`), file mới `src/empire-overview/models/city.test.ts`, `README.md`, `project-summary.md`, hai tài liệu này. Chưa fetch lại.
>
> Git (26/11, đã kiểm): `git fetch` rồi `origin/refactor` = `HEAD` = `b3c960f`, ahead 0 / behind 0 — §2.AO, §2.AP đã commit (`d66a890`, `6ad3365`, `b3c960f`) và **đã push (ngoài phiên này)**. **Chưa commit: §2.AQ** — `src/send-resources/app.ts`, `diagnostics.ts` (comment), `app.test.ts` (+5 test), `features/barbarian.ts` (comment), `README.md`, `project-summary.md`, hai tài liệu này.
>
> Git (25/11, đã kiểm): `git fetch` rồi `origin/refactor` = `HEAD` = `07275df`, ahead 0 / behind 0 — mọi commit của §2.AN đã push. **Chưa commit: §2.AO** — `build/build-extension.mjs` (`git diff --stat`: 1 file, +4) và hai tài liệu này. **Sau đó cùng ngày (không fetch lại): §2.AP cũng chưa commit** — `src/core/ikariam/http.ts`, `src/send-resources/app.ts` (+ `app.test.ts`), `diagnostics.ts`, `messages.ts`, `ui/dialogs.ts` (`git diff --shortstat -- src`: 6 file, +1048/−31).
>
> Git (23/11, đã kiểm): trước khi commit `git fetch` cho `origin/refactor` = `HEAD` = `44eb873`. Commit `1c62a7c` (code) và `7105b25` (tài liệu) — **người dùng push** (fetch sau đó: `origin/refactor` = `7105b25`); rồi `349d8f3` (căn phải `+ −`), `4560372` (tài liệu chi tiết) và commit sửa dòng trạng thái này — push theo yêu cầu của người dùng 23/11. `4560372` từng ghi nhầm "4 commit, chưa push" vì mình không fetch trước khi viết.
>
> Git (21/11, đã kiểm): `git fetch` rồi `origin/refactor` = `HEAD` = `44eb873` — §2.AL đã commit (`58c3da4` code, `b4e420d` tài liệu, 11/11 10:42), §2.AM đã commit (`d9e42ac` dropdown, `44eb873` phần còn lại: 11 file, +1633/−102, gồm file mới `features/build-queue-validation.ts`) và push. **Chưa commit: hai tài liệu này (§2.AM).** `README.md` và `project-summary.md` chưa cập nhật cho §2.AL lẫn §2.AM. `8d0293d` vẫn chưa có mục riêng. Git (11/11, đã kiểm): `origin/refactor` ở `32300fb` = `HEAD`, `git rev-list --count origin/refactor..HEAD` = 0 — §2.AK đã commit (`cda5ff0` README + summary, `32300fb` tài liệu) và push. **Chưa commit: §2.AL** — `src/send-resources/app.ts` (+ test), `features/pirate.ts` (+ test), `messages.ts`, `ui/panel.ts` (+ test) (`git diff --stat -- src`: 7 file, +620/−14), và hai tài liệu này. `README.md` và `project-summary.md` **chưa** cập nhật cho §2.AL (vẫn ghi queue chờ "tới Start Pirate"). Git (10/11, đã kiểm): `origin/refactor` ở `9a03cca` = `HEAD`, `git rev-list --count origin/refactor..HEAD` = 0 — §2.AJ đã commit (`7981e7d` code, 13 file, +2449/−11; `9a03cca` tài liệu) và push. **Chưa commit: §2.AK** — `README.md`, `project-summary.md` và hai tài liệu này; không có thay đổi code. `8d0293d` vẫn chưa có mục riêng. Git (05/11 tối, đã kiểm): `origin/refactor` ở `7816bdf` = `HEAD`, `git rev-list --count origin/refactor..HEAD` = 0 — §2.AI đã commit (`8bf7308` code, `7816bdf` tài liệu) và push. `8d0293d` vẫn chưa có mục trong hai tài liệu này. **Chưa commit: §2.AJ** — `src/core/data-transfer.ts`, `src/core/notifications.ts`, `src/send-resources/app.ts` (+ test), `diagnostics.ts`, `messages.ts`, `navigation.ts` (+ test), `ui/dialogs.ts`, `ui/panel.ts` (+ test), hai file mới `src/send-resources/features/pirate.ts` và `pirate.test.ts` (người dùng đồng ý tạo), và hai tài liệu này (`git diff --stat -- src`: 11 file, +855/−11 sau phần 8–9 — +749/−11 lúc viết phần 1–7 — chưa tính hai file mới). `sample/1`, `sample/2` (network capture người dùng chụp, gitignore) có token thật và tên người chơi khác — không chép vào test. Git (05/11, đã kiểm): `origin/refactor` ở `8d0293d` = `HEAD`, `git rev-list --count origin/refactor..HEAD` = 0. §2.AH đã commit (`9cfdc97` code, `d643967` tài liệu). **`8d0293d` (03/11, "fix: put the tool's new session token into the page, and send a refused town switch again once" — `http.ts`, `navigation.ts` + test, +250/−16) đã commit và push nhưng chưa ghi vào hai tài liệu này** — chưa có mục nào mô tả nó. **Chưa commit: §2.AI** — `src/send-resources/app.ts` (+ test), `features/auto-wine.ts` (+ test), `features/wine-distribution.ts`, `messages.ts`, `ui/data-transfer-ui.ts`, `ui/dialogs.ts`, `.gitignore`, file mới `tools/wine-transport.js` (người dùng yêu cầu), và hai tài liệu này. `sample/dump.js` (gitignore) giữ nguyên theo lời người dùng ("copy"). Git (02/11, đã kiểm): `origin/refactor` ở `6deabe9` = `HEAD` (đã push §2.AG: `ba2fb35` code, `6deabe9` tài liệu), `git rev-list --count origin/refactor..HEAD` = 0. **Chưa commit: §2.AH** — `src/core/ikariam/http.ts` (+ test), `src/send-resources/navigation.ts` (+ test), `diagnostics.ts`, `app.test.ts`, `src/core/data-transfer.ts` (+ test), và hai tài liệu này. `dist/` vẫn build 30/10 10:26, **không có §2.AH** (grep `ikaTownSwitchTrace` trong `Ikariam Send Resources.user.js` và `dist/extension/page/send-resources.js`: 0). Git (30/10, đã kiểm): `origin/refactor` ở `71d5379` = `HEAD` (đã push §2.AF: `94d359e` code, `71d5379` tài liệu). **Chưa commit: §2.AG** — `src/send-resources/game-state.ts` (+ test), `ui/dialogs.ts`, `messages.ts`, `app.test.ts`, và hai tài liệu này. `dist/` hiện tại build 30/10 10:26 (không build trong phiên; sau lần sửa nguồn cuối lúc 10:12), có §2.AF và §2.AG (grep trong `Ikariam Send Resources.user.js`: `FORMAT_ONE` 2, `transporterSendStock` 1, `ikaQueueNoteMachine` 0, `leaseHeldByOther` 0; `transporterSendStock` có trong `dist/extension/page/send-resources.js`). Chưa so với một bản build mới từng byte. Git (29/10 tối, đã kiểm): `origin/refactor` ở `b033eae` = `HEAD` (đã push §2.AE: `6d0c0a0` code, `b033eae` tài liệu), `git rev-list --count origin/refactor..HEAD` = 0. **Chưa commit: §2.AF** — `src/send-resources/queue-note.ts` (+ test), `app.ts` (+ test), `features/auto-build.ts` (+ test), `features/send-resources.ts` (+ test), `src/core/data-transfer.test.ts`, và hai tài liệu này. `dist/` vẫn build 29/10 18:32, **không có §2.AF** (grep `FORMAT_ONE` / `Q2`: 0) — đừng dùng bản đó cho Auto Build. Git (29/10, đã kiểm): `origin/refactor` ở `1f631d4` = `HEAD` (người dùng đã push §2.AD), `git rev-list --count origin/refactor..HEAD` = 0. **Chưa commit: §2.AE** — `src/core/ikariam/http.ts` (+ test), `src/core/task-queue.ts`, `src/core/data-transfer.ts` (+ test), `src/send-resources/app.ts` (+ test), `state.ts`, `messages.ts`, `features/send-resources.ts` (+ test), `features/auto-build.ts` (+ test), hai file mới `src/send-resources/queue-note.ts` và `queue-note.test.ts`, và hai tài liệu này. `dist/` hiện tại build 29/10 18:32 (không build trong phiên — người dùng build, sau lần sửa nguồn cuối lúc 18:23), có §2.AE (đã grep `saveAvatarNotes`, `ikaQueueNoteBase`, `watchLease(true)` trong `Ikariam Send Resources.user.js`, `saveAvatarNotes` trong `dist/extension/page/send-resources.js`). Git (26/10 tối, đã kiểm): `origin/refactor` ở `0baafe6` = `HEAD` (người dùng đã push), `git rev-list --count origin/refactor..HEAD` = 0. **Lúc đó chưa commit: §2.AD** (sau đó commit `1c41ce8` code, `1f631d4` tài liệu) — `src/core/ikariam/model.ts` (+ test), `selectors.ts`, `src/send-resources/app.ts` (+ test), `features/auto-wine.ts` (+ test), `messages.ts`, `town-cache.ts` (+ test) và hai tài liệu này. `dist/` hiện tại build 26/10 16:22 trong phiên, từ working tree, có §2.AD (đã grep, handover §1). Git (26/10, sau §2.AC): `origin/refactor` vẫn ở `455047d`; `HEAD` là `fac13d6`, `git rev-list --count origin/refactor..HEAD` = 2 (`3dff502` tài liệu, `fac13d6` §2.AC) — **chưa push**; phần ghi §2.AC vào hai tài liệu này chưa commit lúc viết. `dist/` hiện tại build 26/10 13:56 (không build trong phiên — có lẽ người dùng build), có toàn bộ §2.AC (đã grep, handover §1). Git (26/10, đã kiểm lại): `origin/refactor` ở `455047d` = `HEAD`, `git rev-list --count origin/refactor..HEAD` = 0, `git status --short` rỗng; §2.Z, §2.AA, §2.AB đã commit (`e7f2acb` code, `455047d` tài liệu). Checkout trên Linux giờ có `node_modules/` và `dist/` (build 22/10 16:37, có §2.R → §2.AB — đã grep 26/10, handover §1); vẫn không có `sample/`, `tools/output/`. Ghi chú 22/10, giữ để tra: `origin/refactor` ở `534f066` = `HEAD`, `git rev-list --count origin/refactor..HEAD` = 0, `git status --short` rỗng; §2.Y đã commit (`21464dd` code, `534f066` tài liệu). Checkout 22/10 chạy trên Linux, không có `node_modules/`, `dist/`, `sample/`, `tools/output/` (handover §1). Ghi chú 17/10, giữ để tra: `origin/refactor` ở `772a055` = `HEAD`, **không còn commit nào chưa push**; §2.X đã commit (`1baf274` code, `772a055` tài liệu). Chưa commit: §2.Y (`auto-wine.ts`, `auto-wine.test.ts`, `styles.ts`) và hai tài liệu này. Đoạn sau là danh sách commit cũ (05/10), giữ để tra; lúc viết nó ghi `origin/refactor` ở `066eb44` và 17 commit chưa push — `6ed66c6`, `c38dca4`, `b9f1d7a` (U + V), `4f9436c`, `3209964` (§2.K + §2.L), `7ed3a85`, `b45f792` (§2.M), `32fe3ba`, `ec3fdc4` (§2.N → §2.R), `b2e9084` (§2.S), `3f8a51b` (thay đổi `barbarian.ts` của người dùng, commit riêng theo yêu cầu), **`c78b49e` (§2.T + §2.U: 32 file trong `src/`, gồm 2 file mới `src/core/notifications.ts` + `notifications.test.ts`) và `0da427b` (hai tài liệu)**, **`cefcc92` (§2.V: `render.ts`, `startup.test.ts`), `9c363f7` (§2.W: `build/build-extension.mjs`), `e36516a` (tài liệu) và `180fead` (`docs/wiki/s303/` — dữ liệu người dùng crawl, commit theo yêu cầu)** (04/10 tối). **Chưa commit lúc viết (05/10; đã commit sau đó, xem trên): §2.X** — 55 file sửa (52 trong `src/`, `build/vite.empire-overview.ts`, `project-summary.md` và hai tài liệu này) và 3 file test mới (`src/core/dom.test.ts`, `src/send-resources/features/summary-account.test.ts`, `src/send-resources/ui/data-transfer-ui.test.ts` — người dùng đồng ý tạo). `.gitignore` và `docs/So_sanh_2_script_Ikariam.md` là của người dùng — không tự đưa vào commit. *(22/10: `.gitignore` không còn khác `HEAD`; `So_sanh_2_script_Ikariam.md` không có trong checkout này và đã nằm trong `.gitignore`.)* **`dist/` 05/10 02:03** (`npm run build` trong phiên, từ working tree): có §2.V, §2.W và §2.X (đã grep `event subscriber` và `quick upgrade refresh` trong Empire Overview, `ika_oneOffRunTypes` trong Send Resources, ở cả userscript lẫn extension; header Empire Overview không còn `GM_xmlhttpRequest`). **Người dùng chưa cài lại / chưa load lại.**
>
> **Mới nhất (§2.X — 05/10, commit sau đó `1baf274` (tài liệu `772a055`), có trong `dist/` 02:03, chưa thử trên game):** review toàn bộ `src` theo `sample/prompt/review-source-workflow.md` (6 agent, báo cáo ở `sample/review-source/review-src-2026-10-04.md`) rồi sửa theo thứ tự đề xuất. Nặng nhất: **một subscriber ném lỗi làm board ngừng ghi nhận mọi response tới khi tải lại** — nút ▲ trên Palace/Museum gây ra (jQuery `Callbacks` không có try/finally); **vòng reload qua lại khi town nguồn hết action point**; response fetch làm board đổi "town hiện tại"; token `actionRequest` lọt vào Bug Report; import tin mọi thứ trong file (đường XSS); 39 comment/tên test trỏ tới mục plan (rule 11). 645 → 698 test, 35 → 38 file.
>
> **§2.W (04/10 tối, commit `9c363f7`, lúc viết chưa push; sau đó đã push (kiểm 17/10: `origin/refactor` = `772a055`)):** Chrome từ chối load `dist/extension` — `Invalid value for 'content_scripts[0].exclude_matches[0]': Invalid host wildcard`. Pattern loại trừ diễn đàn `*://board.*.ikariam.gameforge.com/*` có `*` giữa tên host, match pattern của Chrome không cho; chuyển sang **`exclude_globs`**. Lỗi có từ commit dựng toolchain (`e551bb8`). Đã build lại; **chưa load lại trong Chrome**.
>
> **§2.V (04/10 tối, commit `cefcc92`, lúc viết chưa push; sau đó đã push (kiểm 17/10: `origin/refactor` = `772a055`), chưa thử trên game):** người dùng báo bấm ▲ trên board thì game nâng cấp (toast "Upgrade started"), nhưng ô vẫn hiện công trình rảnh, phải Scan hoặc sang town đó mới đúng. Sửa: nâng cấp thành công thì **tải lại town đó** (`fetchTown`, như Scan), nút ▲ khoá tới khi tải xong; tải lại lỗi thì ghi Bug Report, không báo nâng cấp hỏng.
>
> **§2.T, §2.U (04/10 chiều, commit `c78b49e`, docs `0da427b`, lúc viết chưa push; sau đó đã push (kiểm 17/10: `origin/refactor` = `772a055`), chưa thử trên game):** trả lời câu hỏi 2 và 3 (§6); board có **chỉ báo đồng bộ** (2.6) và **tooltip trên số tồn kho** (2.8); **bỏ kiểm tra bản mới** trỏ nhầm sang script gốc (R); **cấp công trình hiện trên city view** (K); **thông báo desktop** 4 loại, mỗi loại một checkbox (J); **nút ▲ nâng cấp nhanh** trong tab Build, mỗi lần bấm lưu response của game cho Bug Report (E); và `Constant.BuildingData` thêm **704 cấp > 50** từ trang Help của s303 — thời gian × 2, chi phí ÷ 0,86 (U).
>
> **§2.S (04/10 trưa, commit `b2e9084`):** Auto Wine gửi theo **tàu nguyên** và tính **rượu uống trong lúc chở** (S, T); dòng trạng thái gọi tên task upgrade; cảng chỉ có ô đang xây thì hoãn thay vì ném lỗi; hàng tiêu đề đứng yên khi cuộn; mở panel là vẽ lại queue ngay. Kèm `3f8a51b`: Barbarian Village hiện số tàu + 1 như Barbarian Fleet.
>
> **§2.R (04/10, commit `32fe3ba`):** queue trong panel và bảng lệnh gửi của Transport Settings hiện **tối đa 10 hàng**, nhiều hơn thì cuộn; Auto Build Settings có lại **nút Close** (§2.P đã bỏ nó).
>
> **§2.Q (04/10):** người dùng thử trên game danh sách "cần thử" (§2.A, runner, mục menu, thời gian xây, §2.P, §2.E lỗi 3–6, §2.F → §2.L, U/V) và lỗi đổi town sang M-Eretria: **"cả 2 tạm ok"**.
>
> **Đợt §2.O + §2.P (03–04/10, commit `32fe3ba`, docs `ec3fdc4`):** từ hai file Bug Report: **runner không bỏ task lỗi vì `console.error` không phải hàm trên trang game** — đã sửa; câu lỗi "did not land" bỏ số giây; Bug Report kèm 200 dòng log; **sửa cảng biển §2.A** (mở form bằng `?view=transport&destinationCityId=<id>`, form và selector đều đã đo). Rồi bảy việc nhỏ: nhãn tài nguyên, bỏ nút Close, `needingShip` làm tròn lên, tháng = 30 ngày, ▶ theo task runner đang chạy, "Warning wine" mỗi town một lần, Space chỉ cho Empire Overview.
>
> **Đợt §2.N (03/10, commit `32fe3ba`, docs `ec3fdc4`):** nút **Bug Report** làm lại — luôn **lưu một file JSON** (không copy clipboard), kèm `gameData` (source `createPopup` và form gửi hàng nếu đang mở), lưu xong thì **xoá** lỗi đã ghi. Từ file đầu tiên: **§2.D xong** (`createPopup` đặt tên theo source của game), Empire Overview hết báo nhầm `[tên, null]`. Lỗi "đổi town sang M-Eretria không tới nơi" (§2.N phần 4): không gặp lại (§2.Q).
>
> **Đợt §2.M (03/10, commit `7ed3a85`, docs `b45f792`, lúc viết chưa push; sau đó đã push (kiểm 17/10: `origin/refactor` = `772a055`)):** Send Resources có **mục menu trái** như Empire Overview — đo được trên game rằng mục lạ có class **`expandable`** là thứ làm header ngừng cập nhật, mục kiểu IkaEasy (không `expandable`) thì không; nút góc chỉ còn là dự phòng. Panel nhớ đang mở hay đóng qua các lần tải trang, lần đầu thì mở. Thời gian nâng cấp trên board tính thêm **buff giảm thời gian xây của server** (nhập theo tài khoản trong bảng Account của Send Resources, sửa bằng ✎ / lưu bằng ✓) và **Chronos' Forge** (×0,8 mỗi cấp), làm tròn tới giây.
>
> **Đợt §2.L (02/10, commit `4f9436c` chung với §2.K, docs `3209964`, lúc viết chưa push; sau đó đã push (kiểm 17/10: `origin/refactor` = `772a055`)):** gửi hàng không chạy khi tồn kho ít hơn lượng còn phải gửi **và** ít hơn sức chứa 1 tàu (merchant ship, hoặc freighter khi hết merchant); Transport Settings nhận **0** như ô trống; mỗi Start Timer chỉ cho runner chạy **loại task của nó**; gom nốt chuỗi hiển thị còn sót ở §2.D; và **1.4** — đo được game tự reload khi đổi town, nên `gotoTown` giờ đổi town bằng form trước và chặn vòng lặp reload.
>
> **Đợt §2.K (02/10, commit `4f9436c`, docs `3209964`, lúc viết chưa push; sau đó đã push (kiểm 17/10: `origin/refactor` = `772a055`)):** nút ↑/↓ đổi **một hàng** mỗi lần ở Queue, Transport Settings và Auto Build Settings; **Start** của Auto Wine làm trọn quy trình (Scan → Load → Save → nạp queue → bật Start Timer), còn **Save** trong Auto Wine Settings giờ nạp queue luôn.
>
> **Đợt U + V (30/09–01/10, commit `6ed66c6`, `c38dca4`, docs `b9f1d7a`):** wiki đã cũ, game đổi cả đường cong chi phí. `Constant.BuildingData` được nạp lại từ trang Help > building details của chính game (nút tạm **Crawl Building**, dữ liệu thô ở `docs/wiki/`): chi phí, thời gian (giờ là bảng giây), hiệu ứng, `maxLevel` logic. Công trình giảm giá có trần 50% (chi phí xây dựng tối đa 64% cùng research; Wine Press trên rượu Tavern). Còn thiếu: số cho cấp > 50 — **đã thêm 04/10 từ s303** (§2.U). Chi tiết: §4.2, ghi chú về U và về V.
>
> Đợt §2.J (29/09, commit `a62e8dd`): hết tàu rảnh thì lệnh gửi hàng giữ đầu queue và **chặn luôn các task upgrade** phía sau. Runner giờ chỉ chặn task **cùng loại** với task trả `retry`; upgrade chạy tiếp, lệnh gửi giữ thứ tự và được thử lại khi hết việc khác.
>
> **Đợt §2.I (29/09, commit `a62e8dd`):** bốn chỉnh sửa do người dùng yêu cầu — Transport Settings xếp tên tài nguyên và ô số thành hai cột; "Warning wine" không còn bật cho town không tụt rượu; mọi `window.alert` của hai script thành **toast tự tắt** (`confirm()` giữ nguyên); board Empire Overview chỉ hiện **5 hàng town**, còn lại cuộn, header và dòng tổng đứng yên.
>
> **Đợt §2.H (29/09, commit `1f7c0e7`):** hai chỉnh sửa hộp thoại do người dùng yêu cầu — nút "Run queue" của Auto Build thành **Save** như bản gốc; Transport Settings nhập **một ô số cho mỗi loại tài nguyên** thay cho dropdown, Add thêm một dòng cho mỗi ô đã nhập.
>
> **Đợt §2.G (28/09, commit `1f7c0e7`):** H (khoá nhiều tab), D (sọc kho đầy), nửa sau của 2.4 (tàu rảnh + action point trên footer), và log ai gọi `backToCity`.
>
> **Đợt §2.F (28/09, commit `1f7c0e7`):** Auto Build chạy lại theo **vòng** như bản gốc — mỗi town có queue được ghé một lần, thử entry đầu tiên, hết vòng thì nghỉ tới lần keep-alive reload (2 phút). Hết cảnh nhảy town liên tục và town cuối vòng không bao giờ tới lượt. Kèm theo: `needingShip` (Barbarian) tính theo sức chứa merchant ship thay vì 520.
>
> Đợt trước (§2.E, 26–28/09): Auto Build trên tài khoản thứ hai (`SClone1`, bật hiện toạ độ trong dropdown). Sáu lỗi, đều đã sửa và commit (`453482b`, `24061f0`). Auto Build hiện **cần board Empire Overview trên trang** — không có board thì đổi town bằng form, và form làm tải lại cả trang (chưa rõ vì sao).
>
> **Gửi hàng tự động: đã sửa 04/10 (§2.O phần 4), người dùng thử trên game: tạm ok (§2.Q).** Trước đó mọi lệnh gửi tự động đều hỏng: game đổi UI cảng biển sang `#js_transportPanel`, selector chọn town đích (`.cities.clearfix`) không còn khớp gì. Chi tiết ở §2.A.
>
> Đợt trước (§2.D, commit `1983f45`): review chất lượng code toàn bộ `src/` và sửa gần hết finding. Finding 🔴 cuối cùng (tên tham số của `createPopup`) **xong 03/10** khi có source của game (§2.N); các điểm cố ý giữ, còn sót và cần thử trên game thật đều ghi ở §2.D.
>
> Đợt §2.C (đã commit): sửa header không cập nhật sau khi gửi tay, sửa nút trên board chuyển sai town, Auto Wine giữ lại 1 giờ tiêu thụ cho town nguồn và không gửi quá sức chứa kho. Lỗi "Auto Build mất queue" ghi ở đó đã tìm ra ở §2.E.
>
> Đợt trước nữa (§2.B): sửa Auto Build tiêu queue khi nâng cấp không thành, bỏ điều kiện tàu rảnh khỏi lúc nạp queue Auto Wine, và chặn vòng lặp vô hạn khi handler ném lỗi liên tục.
>
> Ký hiệu trong các bảng dưới: ✅ xong · ◐ xong một phần · ⬜ chưa làm · ⏸ đang chờ quyết định.
>
> Tài liệu liên quan: [README.md](../README.md) cho cách build và lý do dự án có hình dạng hiện tại, [project-summary.md](../project-summary.md) cho những gì đợt refactor đã đổi và những gì còn chưa kiểm chứng.

Nguồn đối chiếu: `sample/IkaEasy-V4-by-RandGor-Chrome-Web-Store` (bản 4.0.0.5, MV3, tác giả RandGor). Mọi khẳng định về nó đều kèm `file:dòng` để bạn đối chiếu được, thay vì phải tin lời.

Danh sách tính năng ở mục 4 lấy từ `lang/en.js` — đó là danh sách tuỳ chọn người dùng thấy được, tức là bề mặt tính năng thật của họ, không phải suy đoán từ tên file.

---

## 1. Phát hiện chi phối tất cả phần còn lại

**IkaEasy không điều hướng. Nó gọi thẳng endpoint của game rồi đẩy response vào parser của chính game.**

Đây không phải khác biệt bề mặt. Nó là gốc của hầu hết lỗi mà dự án này đã đuổi suốt mấy lượt gần đây, và là điều kiện cần cho phần lớn tính năng ở mục 4.

### Họ làm thế nào

`js/helper/httpClient.js:21` — một hàm request duy nhất cho mọi thứ:

```js
ikariam(path, params) {
    params.actionRequest = Front.data.actionRequest;
    params.ajax = 1;
    $.ajax({
        url: `${path}?${$.param(params)}`,
        dataType: "json",
        success: (result) => { this.applyResponse(result); resolve(result); },
    });
}
```

`js/helper/httpClient.js:5` — mảng response được đưa thẳng cho parser lệnh của game, nên mọi thành phần tiêu thụ đều cập nhật y như khi người chơi bấm chuột.

`js/data/city.js:52` — nạp toàn bộ dữ liệu một thành phố mà không rời trang:

```
GET /?view=townHall&cityId=<id>&position=0&backgroundView=city&currentCityId=<id>&actionRequest=<token>&ajax=1
```

`js/data/Manager.js:256` — quét toàn đế chế chỉ là một vòng lặp gọi hàm trên.

`js/page/modules/empire/resources.js:255` — `silentChangeCity(cityId)` đổi thành phố **không click và không poll**: serialize `#changeCityForm`, ghi đè `js_cityIdOnChange`, POST kèm `ajax=1`, rồi _xác nhận việc đổi từ chính response_ chứ không canh breadcrumb.

### Nếu áp dụng ở đây thì đổi gì

|                 | Hiện tại                                                                                                           | Với tầng AJAX                                           |
| --------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| `scanBuildings` | **~21 giây** cho 9 town (đo được, xem bên dưới), màn hình nhảy loạn, và phải từ chối chạy khi task runner đang bật | 9 request; ước lượng vài giây, người chơi không thấy gì |
| `gotoTown`      | click Build tab của board, không có thì click anchor dropdown, rồi poll `#js_cityBread`, timeout 15 giây sẽ throw  | POST form, đọc `selectedCityId` trả về                  |
| Kiểu hỏng       | `switchTown` trả false → `defer` vĩnh viễn; trang kẹt ở view mà `openPort` không tìm thấy `#position1`             | Không còn câu hỏi "đang ở view nào" để mà trả lời sai   |

**Con số 21 giây là đo, không phải đoán.** Lấy từ `ajaxTrace` trong capture của bạn: sáu lần đổi town liên tiếp cách nhau 2468 / 1953 / 2366 / 1670 / 2210 / 3537 ms, trung bình 2367 ms → 9 town ≈ 21 s. Con số "vài giây" phía AJAX thì **chưa đo** — đó là lý do có mục 1.1.

Bốn lỗi đã sửa trong phiên trước — `openPort` không thấy `#position1`, cái wait sau submit timeout khiến lệnh gửi đã đi bị xếp lại hàng, scan bỏ sót town trong im lặng, task không rời khỏi danh sách — **đều** là hệ quả của việc lái DOM.

### Rủi ro, nói thẳng

- **Xử lý `actionRequest`.** Token theo phiên, game xoay vòng nó; IkaEasy đọc lại từ mọi response (`updateActionRequest`). Làm sai thì request không có tác dụng mà cũng không báo lỗi.
- **Nhịp request.** Đây là tự động hoá game. Bắn một loạt request dễ bị để ý hơn là click. Phải tự giới hạn nhịp có chủ đích, không chạy nhanh hết mức.
- **Nó vẫn là thay đổi trạng thái.** `view=townHall&cityId=X` chọn thành phố đó ở phía server. Tương đương với click, không phải đọc suông.

---

## 2. Phase 1 — tầng truy cập dữ liệu qua AJAX

Nền móng. Không chỉ để sửa lỗi: **kéo-thả, đồng bộ đế chế, tab Espionage và cảnh báo đều cần nó.** Xây UI lên cơ chế điều hướng hiện tại là trang trí cho một thứ ta đã biết là yếu.

| #      | Việc                                                                                                                                                                                                                                                                                                                                      | Ở đâu                                       |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 1.1 ✅ | **Xác minh trước.** Một lệnh gọi tay trong crawler, bắn đúng một request `view=townHall&cityId=X&ajax=1` và dump shape response. Không bao giờ tự chạy.                                                                                                                                                                                   | `tools/collect-dom-report.js`               |
| 1.2 ✅ | `ikariamRequest(params)` — thêm `actionRequest` + `ajax=1`, throttle, timeout, trả về mảng đã parse                                                                                                                                                                                                                                       | `src/core/ikariam/http.ts` _(mới)_          |
| 1.3 ✅ | `onResponse(handler)` (tên lúc lập plan: `applyResponse(array)`) — response đi qua DOM event `ika:ajaxResponse` vào `events("ajaxResponse")` của Empire Overview; Send Resources dùng mảng trực tiếp                                                                                                                                                                                                                     | `src/core/ikariam/http.ts`                  |
| 1.4 ✅ | `submitChangeCityForm(townNumber)` (tên lúc lập plan: `switchCity(cityId)`) — serialize `#changeCityForm`, POST, xác nhận từ response. `gotoTown` thử cách này trước, giữ đường click làm dự phòng. **02/10:** đo được server trả lời bằng lệnh **reload** vào town mới, nên "xác nhận" là xác nhận **sau reload**; form xếp **đầu**, có chặn vòng lặp reload (§2.L, phần 5). Chưa thử trên game | `src/send-resources/navigation.ts`          |
| 1.5 ✅ | `syncAllTowns()` thay ruột `scanBuildings`; nút Scan giữ nguyên                                                                                                                                                                                                                                                                           | `src/send-resources/features/auto-build.ts` |

### Đã làm tới đâu

1.2 và 1.3 nằm ở `src/core/ikariam/http.ts` (`ikariamRequest`, `fetchTown`, `onResponse`), nối vào board qua `src/empire-overview/main.ts`. 1.5 nằm ở `src/send-resources/features/sync-towns.ts`, được `scanBuildings` gọi làm đường nhanh và tự lùi về cách đi bộ cũ khi lỗi.

**1.3 từng xanh trên giấy nhưng chết trong bản build, suốt nhiều đợt.** Hai script là hai bundle riêng, mỗi bên mang một bản sao `http.ts` với module scope riêng. Board đăng ký `onResponse` ở bản sao của nó, `fetchTown` lại được gọi từ bản sao bên kia, nên mảng handler hai bên không bao giờ gặp nhau: scan nạp đủ 9 town và board không nghe thấy gì. Người chơi phải đi bộ từng town, đúng triệu chứng đã báo.

Test cũ trong `startup.test.ts` vẫn xanh vì nó import cả hai đầu từ **một** module registry. Giờ response đi qua DOM event `ika:ajaxResponse` trên `document` — thứ hai bundle thật sự dùng chung — và cả `http.test.ts` lẫn `startup.test.ts` đều dùng `vi.resetModules()` để dựng đúng hai bản sao.

**Bài học, không chỉ là một lỗi:** bất cứ thứ gì hai script cần chia sẻ đều phải đi qua `document`, `window` hoặc `localStorage`. Biến ở tầng module thì không.

**Cập nhật 02/10: 1.4 đã làm — xem §2.L, phần 5.** Hai đoạn dưới là bối cảnh trước đó, giữ lại để đối chiếu.

**1.4 chưa làm, và chưa có lý do nào được ghi lại.** `gotoTown` vẫn đang click rồi poll breadcrumb. Đây là mục Phase 1 duy nhất còn thiếu; nó không chặn 1.5 (đo được: gọi `fetchTown` cho town khác **không** làm dịch `selectedCity` phía client), nhưng vẫn là nguồn của kiểu hỏng "trang kẹt ở view sai" ở bảng trên.

**Cập nhật 25/09: 1.4 gấp hơn trước.** Đợt §2.C đo được trên game thật rằng `click()` vào `<a>` trong dropdown **không** chuyển town. Đó lại chính là đường dự phòng của `gotoTown` khi không có board Empire Overview (`switchTown` trong `navigation.ts`) — tức là Send Resources chạy một mình nhiều khả năng không đổi được town. Cách chuyển town đã chạy được trên game thật là đặt `#js_cityIdOnChange` rồi `ajaxHandlerCallFromForm(#changeCityForm)`; board giờ dùng đúng cách đó (`switchTownWithGameForm` trong `game-api.ts`).

**Cách kiểm chứng.** Trước và sau, so `empireStore.buildingsKnown` của cả 9 town cùng thời gian thực tế (đã có baseline 21 s ở trên). Unit test phát lại một mảng response đã ghi qua harness sẵn có trong `startup.test.ts` và `send-resources.test.ts`.

### Số đo về rượu, ghi lại để khỏi đo lại

`ikariam.model.wineSpendings` là mức tiêu thụ **gộp** của tavern, **chưa trừ Wine Press**. Đo hai lần, khớp cả hai:

| Town       | Tavern | `wineSpendings`     | Press | Thực tế     |
| ---------- | ------ | ------------------- | ----- | ----------- |
| W-Athens   | 35     | 584 = `wineUse[35]` | 40    | 350.4       |
| M-Syracuse | 42     | 933 = `wineUse[42]` | 40    | 559.8 ≈ 560 |

*25/11: `headerData.wineSpendings` trong response Town Hall do tool fetch lại là số **đã trừ** press ở 6 town — hai số đo ngược nhau, xem §2.AP phần 5.*

Press giảm 1% mỗi cấp. Board vốn đã trừ (`models/city.ts`), nhưng `resource-production.ts` và town cache thì chưa — nên span trên city view hiện số gộp, và Auto Wine ước lượng cao hơn thực tế 40%. Cả hai giờ dùng chung `modelWineConsumption()`.

Press chỉ đọc được ở city view (`div[id^=position].building.vineyard`, tooltip "Wine Press"). Ở view khác `modelWineConsumption()` trả `null` thay vì đoán — không ghi còn hơn ghi sai 40%.

**Một giả thuyết đã bị bác bỏ, đừng đuổi lại:** số rượu sai **không** phải do `$.extend(true, {}, dataSetForView, entry[1])` trong `game-api.ts` làm rò giá trị của town hiện tại sang các town khác. Dump thật cho thấy mỗi town giữ một con số riêng và đều đúng.

**1.1 là cổng chặn cứng.** Phiên trước đã mất ba lượt vì suy luận nghe hợp lý về những thứ không quan sát được từ bên ngoài trang.

### 2.A Cảng biển đã đổi UI — ✅ đã sửa 04/10, người dùng thử: tạm ok (§2.Q)

**Cập nhật 04/10:** đã có capture form gửi (Bug Report 03/10 23:04) và đã sửa — xem **§2.O phần 4**. Phần dưới là bối cảnh trước đó, giữ để đối chiếu.

Selector chọn town đích trong `selectors.ts` là `dockCities: ".cities.clearfix > li > a"`, bê nguyên từ script cũ (`sample/Send Resources.user.js:372`, `legacy/Send Resources V2.js:376`). Game không còn dựng markup đó. Bản chụp từ trang thật:

```html
<div id="js_transportPanel" class="transportPanel variableMainBox">
  <div class="transportPanel_header variableMainHeader">
    Transport
    <div class="close"></div>
  </div>
  <div class="variableMainContent">
    <div class="transportPanel_city" data-city-id="297035">
      <div class="transportPanel_cityName">M-Corinth</div>
      <div class="transportPanel_actions">
        <a
          class="transportPanel_actionIcon action_transport"
          title="Transport goods"
          href="?view=transport&destinationCityId=297035"
        ></a>
      </div>
    </div>
  </div>
</div>
```

Hậu quả, quan sát được trên game: `handleSendResource` mở panel rồi chờ 15 giây một danh sách không tồn tại, ném lỗi, runner giữ task lại, một giây sau lặp — panel tự bật tắt liên tục. Không có lệnh gửi nào từng chạy xong.

Không script nào trong `sample/` biết tới `transportPanel`, kể cả IkaEasy V4. Tức là game đổi sau khi tất cả các script tham chiếu được viết; không có nguồn nào để chép.

**Panel mới dễ dùng hơn cái cũ.** Nó định danh town bằng `data-city-id` tường minh, thay vì bắt đếm vị trí trong danh sách. Cả `adjustDestinationIndex` — sinh ra chỉ vì danh sách cảng bỏ qua town nguồn nên mọi chỉ số phía sau lệch một — sẽ bị xoá cùng cả lớp lỗi của nó. Ánh xạ chỉ số dropdown → cityId đã có sẵn: mỗi `<li>` trong dropdown mang `selectvalue` chính là cityId (xác nhận ở `output5.json`: index 0 ↔ `selectvalue="297034"` ↔ W-Athens).

**Chưa sửa được vì còn thiếu số đo.** `portForm.present` là `false` ở cả 5 bản capture hiện có, nghĩa là `#textfield_*`, `#submit` và `#slider_freighters_max` **chưa từng được đối chiếu với game thật** — chúng cũng chép từ script cũ. Sửa xong phần chọn town mà form gửi cũng đã đổi thì chỉ là dời chỗ hỏng.

Cần một capture ở hai màn: lúc `#js_transportPanel` đang mở, và sau khi bấm `a.action_transport` để form gửi hiện ra.

**Cập nhật 03/10: không cần lệnh console nữa.** Nút **Bug Report** của panel thu đúng các trường của lệnh dưới (`gameData.shipmentForm`, §2.N) và lưu ra file. Cách lấy: mở Trading Port, bấm "Transport goods" (**không** bấm gửi), bấm Bug Report, chép file vào `tools/output/`. File đầu tiên (03/10) có `present: false` — lúc bấm đang ở city view.

**Cập nhật 27/09:** màn thứ nhất **đã có** (người dùng dán hai lần, ghi ở §2.E). Chỉ còn thiếu form gửi. Crawler dò form bằng `#textfield_wine`, nên nếu form đổi id thì nó báo "không có form" mà không nói gì thêm. Lệnh đã gửi người dùng thay vào đó liệt kê mọi form, ô nhập và nút **đang hiện** — chạy sau khi bấm "Transport goods", **không** bấm gửi:

```js
copy(
  JSON.stringify(
    {
      url: location.search,
      wineFieldForm:
        document
          .querySelector("#textfield_wine")
          ?.form?.outerHTML?.slice(0, 20000) ?? null,
      visibleControls: [
        ...document.querySelectorAll(
          "form, input, select, button, a.button, [id^=slider], [id*=submit]",
        ),
      ]
        .filter((e) => e.offsetParent !== null)
        .map((e) => ({
          tag: e.tagName,
          id: e.id,
          name: e.getAttribute("name"),
          cls: String(e.className).slice(0, 80),
          type: e.type,
          value: e.value,
          text: (e.textContent || "").trim().slice(0, 40),
          form: e.form?.id,
        })),
    },
    null,
    1,
  ),
);
```

Lưu ý khi sửa: `#js_transportPanel` có `.close` riêng và là `.close` đầu tiên trong trang (§2.E lỗi 3). Đừng dùng lại kiểu "click `.close` đầu tiên" ở bất cứ đâu trong luồng gửi hàng.

Khi có, sửa ở bốn chỗ:

| Chỗ                                             | Việc                                                                                                                                                                                                           |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/core/ikariam/selectors.ts`                 | bỏ `dockCities`, thêm nhóm `transportPanel`                                                                                                                                                                    |
| `src/send-resources/navigation.ts`              | `clickDestinationTown` theo cityId; xoá `adjustDestinationIndex`; truyền timeout tường minh thay vì để mặc định 15 s                                                                                           |
| `src/send-resources/features/send-resources.ts` | hai chỗ dính `dockCities` — lời gọi `clickDestinationTown` (đang ném lỗi) và `waitForElements(SEL.dockCities, …)` sau submit (có `.catch` nên chỉ phí 5 s mỗi lần gửi). Số dòng cũ (131, 175) đã dịch sau §2.L |
| `navigation.test.ts`                            | xoá 4 test của `adjustDestinationIndex`, thêm fixture `transportPanel`                                                                                                                                         |

**Quyết định đã chốt:** thay hẳn, không giữ `.cities.clearfix` làm dự phòng. Một nhánh dự phòng không ai kiểm chứng được thì không phải an toàn, chỉ là code chết.

### 2.B Auto Build, Auto Wine và vòng lặp của runner

Ba lỗi sửa trong cùng đợt, đều có test chứng minh fail trên code cũ.

**Auto Build tiêu queue dù nâng cấp không thành.** `handleUpgradeBuilding` xoá entry khỏi `listAutoBuild` và trả `done` ngay sau `button.click()`, không kiểm tra gì. Game từ chối cú click khi town đang xây, entry vẫn mất. Ba nguyên nhân cộng lại:

1. `gotoTown` chỉ đợi breadcrumb, mà breadcrumb và `#locations` là hai ajax box khác nhau — đọc slot ngay lúc breadcrumb đổi vẫn thấy town cũ. Thêm `TOWN_SETTLE_MS = 1200`, bằng `SCAN_SETTLE_MS` sẵn có và bằng 1000 ms mà bản gốc từng đợi.
2. Không kiểm lại ở thời điểm bấm. Mở building là một round trip; view lúc bấm đã khác view lúc kiểm.
3. Không xác nhận kết quả. Giờ đợi đúng slot `#position{N}` mang class `constructionSite` rồi mới xoá entry; không thấy thì giữ entry và trả `defer`.

**Auto Wine từ chối nạp queue khi không có tàu.** `enqueueWineRun` gọi `getFreeShips()` và thoát trước khi push bất cứ gì. Kiểm tra này thừa: `handleSendResource` đã trả `retry` khi không có tàu, tức task tự chờ hạm đội về. Bỏ gate; nạp queue và gửi hàng là hai việc tách rời.

**Nút Start của Auto Wine không còn khởi động runner.** Trước đây nó gọi `runner.start()` thẳng, bỏ qua `syncRunnerToFlags()` và không bật cờ nào — runner chạy trong khi nút Transport vẫn ghi "Start Timer", và lần `syncRunnerToFlags()` kế tiếp sẽ tắt nó. Đúng loại lỗi mà comment trên `syncRunnerToFlags` nói đã sửa, sót lại ở đúng nút này. Giờ Start chỉ nạp queue. **Đã đổi ở §2.K (02/10):** Start giờ làm trọn quy trình và bật timer Transport — vẫn qua `syncRunnerToFlags()` (bằng `toggleQueueRunner`), không gọi `runner.start()` thẳng.

**Handler ném lỗi mãi không có điểm dừng.** `TaskRunner` cố ý giữ task khi handler throw, vì phần lớn throw là DOM chưa sẵn sàng. Đúng với DOM chậm, sai với DOM sẽ không bao giờ tới — và §2.A là ca thứ hai. Thêm `maxConsecutiveErrors` (mặc định 5): quá ngưỡng thì bỏ task, giống hệt đường `failed` vốn có. Bộ đếm để trong bộ nhớ, reset khi reload, và bị xoá ngay khi handler trả về bình thường.

**Đánh đổi cần biết:** với cảng biển đang hỏng, cap này khiến queue tự cạn thay vì lặp vô hạn — mỗi task khoảng 80 giây (5 vòng × 16 giây) rồi biến mất. Các task `sendResource` mất đi lấy lại được bằng cách bấm Start lần nữa. Config Auto Build thì không mất: `cleanAutoBuildConfig` chỉ loại town có queue rỗng.

### 2.C Ba lỗi người dùng báo, và Auto Wine (25/09/2026)

Cả ba lỗi dưới đây đều **không nhìn thấy được từ console**: game không báo lỗi nào. Lỗi 1 chỉ tìm ra nhờ thử tắt/bật từng phần trên trang thật, không phải nhờ đọc code — đọc code đã dẫn sai hướng hai lần.

**Lỗi 1 — gửi tay xong, header không cập nhật tài nguyên và tàu rảnh.** ✅ Đã tìm ra, đã sửa, **chưa thử lại bằng bản build mới**.

- Tắt cả hai script thì header chạy đúng. Chỉ tắt Send Resources cũng chạy đúng → lỗi ở Send Resources.
- Gỡ bằng tay từng thứ Send Resources chèn vào trang: gỡ ô "Send Resources" ở menu trái của city (`.menu_slots`) là hết lỗi; gỡ các nút trong form gửi hàng thì không.
- Cơ chế: `ikariam.model.updateGlobalData` của game cập nhật menu trái (`updateCurrentCityLeftMenu` → `cityMenu.update`) **trước** khi vẽ lại header. Một ô không do game tự vẽ làm bước đó hỏng, nên header không bao giờ được vẽ lại. Thêm class `slot98` cho giống ô của game — không đủ.
- Sửa: `panel.ts` không chèn gì vào menu của game nữa. Panel mở bằng nút cố định ở góc dưới bên trái.
- **Cập nhật 03/10:** nguyên nhân hẹp hơn "một ô không do game tự vẽ": chính class **`expandable`** của ô đó. Ô không có `expandable` (kiểu IkaEasy) không làm hỏng header; Send Resources đã có lại mục menu theo kiểu đó (§2.M phần 1).

Hai chỗ sửa trong Empire Overview làm **trước** khi tìm ra nguyên nhân thật, vẫn giữ vì đúng với game hiện tại:

- `main.ts` không còn thay `ikariam.controller.executeAjaxRequest`. Code gốc của game (người dùng dán từ console) giữ **một** `ajaxResponder` duy nhất và đưa mọi response sau vào `parseResponse` của nó; bản bọc cũ tạo responder mới mỗi lần và ghi đè lên cái của game. Board giờ nghe response qua sự kiện `ajaxSuccess` của jQuery **trên trang** (`observeGameResponses`), chạy sau khi game xử lý xong.
- `resource-production.ts`: bản bọc `model.updateGlobalData` giờ chuyển đủ tham số, trả về kết quả của game, và phần span của board không thể chặn hàm gốc.

**Lỗi 2 — nút trên board ("to Saw Mill", "to luxury good", nút level) chuyển đúng dropdown nhưng công trình trên màn hình là của town cũ.** ✅ Đã sửa. Người dùng xác nhận đã sang đúng town; phần "dialog bị đóng vì trang còn tải" đã sửa nhưng **chưa được xác nhận**. **Cập nhật 27/09:** dialog vẫn không mở khi nút là của town khác — vì bước (1) dưới đây thực ra **tải lại cả trang**, và bước (2) chết cùng trang cũ. Sửa ở §2.E, lỗi 5.

- `loadUrl` (`game-api.ts`) gửi `changeCurrentCity` qua ajax cùng lúc mở view đích. Đang ở city view mà nhảy sang city view của town khác thì `backgroundView` không được gửi, nên nền city không vẽ lại. Code này giống hệt script gốc — game đã đổi cách xử lý.
- Sửa: link mở **view** của town khác đi hai bước. (1) Chuyển town đúng cách dropdown của game làm: đặt `#js_cityIdOnChange` rồi `ajaxHandlerCallFromForm(#changeCityForm)` — cách IkaEasy V4 dùng. (2) Đợi breadcrumb đúng tên **và** game rảnh (`jQuery.active` = 0, `#loadingPreview` ẩn) liên tục 1200 ms, rồi mới mở view. Town không chuyển được sau 15 s thì tải lại cả trang. Link chỉ đổi town (tên town) giữ nguyên một request cũ.
- Đã thử và **không** chạy: `click()` vào `<a>` của dropdown không chuyển town. Bản đầu làm vậy và mọi nút trên board chờ đủ 15 s.

**Lỗi 3 — Auto Build mất queue khi town đang có công trình nâng cấp.** ✅ **Đã tìm ra 26/09 (§2.E, lỗi 1)**: không phải hai khả năng dưới đây, mà là tên town trong dropdown có kèm toạ độ. Đoạn còn lại giữ nguyên để thấy lúc đó đã nghi gì. ~~⏸ Chưa tìm ra.~~ Entry chỉ bị xoá khi slot đó mang `constructionSite` (`auto-build.ts`), nên hai khả năng đang nghi: trang ở trạng thái lệch kiểu lỗi 2 làm bước kiểm tra đọc nhầm town, hoặc entry được lưu nhầm sang town khác khi bấm **+** lúc breadcrumb đang sai (`addBuildingToQueue` lấy tên từ breadcrumb). Cần log panel lúc xảy ra, và biết entry có hiện ở town khác không. Lỗi 2 đã sửa có thể kéo theo hết lỗi này — thử lại trước khi đào tiếp.

**Auto Wine.**

- Reserve của town nguồn = **1 giờ tiêu thụ của chính nó** (`getSourceReserve`), thay cho 500 cố định; chưa biết tiêu thụ thì lùi về 500 (`FALLBACK_WINE_RESERVE`). Town nguồn tự sản xuất rượu nên không tham gia chia đều — chỉ cần đủ cho tavern trong lúc chờ khai thác.
- Không gửi quá sức chứa kho của town nhận. Phần kho không nhận được **ở lại town nguồn**, không chia sang town khác, cộng vào `unused` để lượt sau chia. Town chưa biết sức chứa thì không giới hạn. Bảng xem trước đánh dấu "(storage full)" và ghi rõ town nào thấp hơn mức chung.
- Sức chứa đọc từ `ikariam.model.maxResources`, ghi vào town cache mỗi lần ghé town. Board không có con số này.
- **Sửa kèm:** `modelResource` tìm key `"wine"`, trong khi capture `output5.json` cho thấy `currentResources` của game thật chỉ có key số `"1"`–`"4"` và `"resource"` (theo `TradeGoodOrdinals` của IkaEasy: wine = 1). Nhiều khả năng town cache chưa từng ghi được rượu trên game thật. Giờ đọc theo tên trước, rồi theo key số. **Giá trị** của các key này chưa từng được capture.
- Làm tròn theo tàu và rượu tiêu hao lúc đang chở: ghi thành S và T ở §4.2, chưa làm.

### 2.D Review chất lượng code toàn bộ `src/` (25/09/2026) — phần còn lại

Review theo phần "chất lượng code" của `sample/prompt/review-source-workflow.md`, chia ba vùng (`core` + `extension`, `send-resources`, `empire-overview`). Gần hết finding đã sửa (commit `1983f45`); mục này chỉ ghi **những gì chưa sửa được, cố ý giữ, hoặc sửa rồi nhưng cần thử trên game thật**, để lượt sau khỏi soi lại từ đầu.

#### Chưa sửa được — thiếu dữ kiện

| Mức        | Chỗ                                                          | Vấn đề                                                                                                                                                                                                                                                                                                                               | Cần gì                                                                                                                   |
| ---------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| ✅ (03/10) | `src/core/ikariam/globals.ts` — `IkariamPageApi.createPopup` | Hai tham số cuối tên `arg4`, `arg5`; chỗ gọi truyền `"???", "class"` chép từ script gốc. **Đã có source của game** (Bug Report, §2.N): tham số 4 là **loại popup** (so với `ikariam.PopupController.TYPE_BUBBLE` / `TYPE_HEAVY`, khác thì là popup thường), tham số 5 là **class CSS thêm** cho khung popup (`"popupMessage " + n`). | Xong: đổi tên thành `popupType`, `className`; chỗ gọi truyền `null, null` (vẫn popup thường, bỏ class vô nghĩa `class`). |
| ⚠️         | `src/empire-overview/main.ts` — đầu ready handler            | Điều kiện dừng script khi có "backup-lock timer" dùng `$("backupLockTimer")` — thiếu `#`/`.`, nên chưa bao giờ khớp và chưa bao giờ dừng gì. **Đã xoá** điều kiện (hành vi giữ y như trước) thay vì đoán selector, vì đoán sai sẽ làm script ngừng chạy trên trang vốn vẫn chạy.                                                     | Nếu muốn có lại điều kiện này: một capture của đúng trang có bộ đếm đó, để biết nó là id hay class và nằm trên view nào. |

#### Cố ý giữ — đã có quyết định

- **Style của code port Empire Overview** (11 file `/* eslint-disable */`, ~639 `var`, ~62 `any`). Người dùng chọn chỉ dọn rác và đổi tên placeholder; đổi hàng loạt `var`→`let`/`const` dễ vỡ hoisting/closure trong callback jQuery mà test không bắt được. Code **mới** trong các file này đã dùng `const`/`let`.
- **Hàm dài không tách** — `registerUiActions` (`app.ts`, ~210 dòng), `handleSendResource`, `handleUpgradeBuilding`, `scanBuildings`. Người dùng chọn không tách; riêng `handleSendResource` đằng nào cũng phải viết lại khi sửa §2.A.
- **Ô số của form gửi hàng** (`transport-buttons.ts`, `applyTransportStep`) vẫn parse kiểu "chỉ lấy chữ số", không dùng `parseGameNumber`: đó là ô người chơi tự gõ, dấu `.`/`,`/khoảng trắng chỉ có thể là phân cách hàng nghìn. Lý do đã ghi ngay trong code.
- **Đường dẫn tới IkaEasy trong `sample/`** vẫn nằm trong comment (thư mục bị gitignore): đó là dự án bên thứ ba, người đọc tự lấy được; dòng "the original" thì README đã định nghĩa là `legacy/`.
- **`console.*` còn lại** đều có chủ ý: `logger.ts` in từng dòng log, các lệnh console trong `diagnostics.ts`/`app.ts` là để người dùng đọc bug report, `console.warn` ở `storage.ts`, `ship-capacity.ts`, `actions.ts`, `bug-report.ts` báo dữ liệu hỏng, và `empire.ts` chỉ in khi bật `debug`.
- **`.fullTable` có hai rule** trong `send-resources/ui/styles.ts` là cố ý: bảng queue trên panel dùng nó ngoài popup. Các rule chỉ dùng trong popup giữ bản gắn id popup (nặng hơn CSS popup của game) và bỏ bản trùng.

#### Còn sót khi gom chuỗi hiển thị (i18n) — nên làm lượt sau

**Cập nhật 02/10:** bốn mục đầu (gạch ngang) đã làm — §2.L, phần 4. Hai mục cuối giữ nguyên.

- ~~`send-resources/types.ts` — nhãn tài nguyên trong `RESOURCE_OPTIONS` (`"Wood"`, `"Wine"`, `"Marble"`, `"Crystal"`, `"Sulfur"`) chưa chuyển sang `send-resources/messages.ts`.~~
- ~~`send-resources/features/wine-warning.ts` — `formatHours` viết thẳng đơn vị `"h"`, `"d"`, `"<1h"`, `"—"`.~~
- ~~`send-resources/ui/queue-view.ts` — `describeTask` hiện tên tài nguyên dạng id nội bộ (`wood`, `glass`) thay vì nhãn cho người chơi.~~
- ~~`send-resources/features/auto-build.ts` — `listBuildingsInCurrentTown` parse tooltip của game bằng chuỗi đã dịch `"Under construction"`: đổi ngôn ngữ giao diện game là hỏng. Nên dựa vào class `constructionSite` (đã dùng ngay dòng dưới) thay vì chữ.~~
- Bảng `Constant.LanguageData` của Empire Overview chỉ có `en`. Ba key mới (`toast_updated`, `toast_movementAdded`, `toast_remoteVersionUnreadable`) chỉ được thêm vào đó. *05/10: `toast_remoteVersionUnreadable` đã xoá — không còn chỗ dùng từ khi bỏ `CheckForUpdates` (§2.T phần 3). 27/11: `toast_movementAdded` cũng đã xoá — chỗ đọc duy nhất (`parseMilitaryTransport`) là code chết, gỡ ở §2.AR.*
- `tools/collect-dom-report.js` viết thẳng key `"ikaAjaxTrace"`; trong `src/` giờ là `TRACE_STORAGE_KEY` (`empire-overview/ajax-trace.ts`). Crawler không nằm trong build nên không import được — đổi tên thì phải sửa cả hai.

#### Đã sửa nhưng đổi hành vi — cần thử trên game thật

| Thay đổi                                                                                                | Ở đâu                                                                      | Thử gì                                                                  |
| ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Tên town trên breadcrumb đọc bằng `textContent` thay vì `innerHTML`                                     | `core/ikariam/globals.ts` — `getCurrentTownName`, dùng chung cả hai script | Chuyển town bằng Auto Build, Scan và nút trên board; không còn chờ 15 s |
| Phím tắt dựa theo phím vật lý (`event.code`) thay vì `event.which` đã lỗi thời                          | `send-resources/app.ts` — `registerHotkeys`                                | Space mở/đóng panel, A, S, B vẫn đúng việc                              |
| `readNumberOrNull` trả `null` khi ô trống (trước: 0) và hiểu hậu tố `k`                                 | `core/dom.ts`                                                              | Số tàu rảnh và action point trên panel vẫn đúng                         |
| Bug report đổi trường `jQuery` thành `pageJQuery` + `scriptJQuery`, và đọc model qua `window` của trang | `core/bug-report.ts`, `empire-overview/diagnostics.ts`                     | Bấm Bug Report: `hasIkariamModel` phải là `true` trên cả hai script     |
| Chuyển town trên board chờ bằng `waitFor` của core (logic không đổi)                                    | `empire-overview/game-api.ts` — `switchTownWithGameForm`                   | Các nút "to Saw Mill", nút level: sang đúng town, dialog không bị đóng  |
| Toast "Updated: …" và "Could not read the remote version." lấy từ `LanguageData`                        | `empire-overview/game-api.ts`, `empire.ts`                                 | Toast vẫn hiện đúng chữ                                                 |
| Bỏ các rule CSS trùng không gắn id popup                                                                | `send-resources/ui/styles.ts`                                              | Ba hộp thoại Settings (Transport, Wine, Build) trông như cũ             |

### 2.E Auto Build trên tài khoản thứ hai (26–28/09/2026)

Mọi lỗi dưới đây chỉ lộ ra trên tài khoản `SClone1` (ba town: W-Clone1 297124, M-Clone1 297155, S-Clone1 297348), vốn bật tuỳ chọn **hiện toạ độ** trong dropdown chọn town. Tài khoản chính không bao giờ gặp lỗi nào trong số này. Mỗi bản sửa đều có test viết trước và đã thấy đỏ trên code cũ.

| #   | Người dùng thấy                                                                                                     | Nguyên nhân                                                                                                                                                                                                                               | Sửa                                                                                                                                                                                                                                                          | Trạng thái                                      |
| --- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| 1   | Mọi task Auto Build báo `Town "S-Clone1" not found`; task queue cạn, cấu hình Build vẫn còn                         | `title` trong dropdown là `"[42:97]  S-Clone1"`, còn breadcrumb và tên Auto Build lưu là `S-Clone1`                                                                                                                                       | Lấy tên town từ model theo city id (`selectvalue` → `modelCityName`); `title` chỉ là dự phòng. Board chờ đúng tên đó khi đổi town bằng form                                                                                                                  | ✅ commit `453482b`, **đã thấy chạy** trên game |
| 2   | Xây xong hết thì trang tải lại liên tục, nút kẹt ở "Stop Timer"                                                     | Queue cạn → reload; cờ Build vẫn bật nên lần load sau cạn ngay, lại reload. Script gốc chặn bằng `isAutoReload`; bản port chỉ ghi cờ đó mà không bao giờ đọc                                                                              | Khôi phục cơ chế của bản gốc (`loadedAfterRun` trong `app.ts`); tự tắt timer Build khi cấu hình rỗng (`hasConfiguredUpgrades`)                                                                                                                               | ✅ commit `453482b`, **đã thấy chạy**           |
| 3   | Start Timer của Build cứ mở panel Transport                                                                         | `closeGamePopup` click `.close` đầu tiên trong trang — chính là nút của `#js_transportPanel` đang ẩn; click nó làm panel **hiện ra** (đo bằng console)                                                                                    | Chỉ click `.close` đang hiển thị                                                                                                                                                                                                                             | ✅ commit `453482b`, chưa xác nhận trên game    |
| 4   | Trang tải lại mỗi 1–2 s, bấm Stop Timer cũng không dừng                                                             | `gotoTown` đổi town bằng `#changeCityForm` trước tiên; gửi từ runner, form tải lại cả trang mà không tới town đích, và mỗi lần load lại bắt đầu đúng lần đổi town đó. Cờ Build trong storage vẫn `true`                                   | Thứ tự mới: tên town trên board (đường của bản gốc) → form → `<a>` dropdown                                                                                                                                                                                  | ✅ commit `453482b`, chưa xác nhận trên game    |
| 5   | Nút trên board: cùng town thì mở đúng dialog; town khác thì chỉ sang town đó, không mở dialog                       | Đổi town bằng form **tải lại cả trang** (người dùng xác nhận); phần chờ rồi mở view chết cùng trang cũ. Tải thẳng URL của view (`location.assign("?view=townHall&cityId=…&position=0")`) cũng chỉ sang town, không mở dialog — đã thử tay | `loadUrl` lưu view cần mở vào `sessionStorage` (`ika_pendingBoardView`) trước khi đổi town; `openPendingView()` mở nó khi board khởi động xong trên trang mới — chỉ khi đúng town và còn mới (30 s). Đổi town không reload thì callback cũ mở và xoá bản ghi | ✅ commit `24061f0`, chưa xác nhận trên game    |
| 6   | Log `Upgrade button points at position 4, expected 23 - ignoring` rồi hoãn "not enough resources?" dù đủ tài nguyên | Lấy nút `#js_buildingUpgradeButton` **đầu tiên**; đó thường là nút của công trình vừa mở trước, còn trên màn hình                                                                                                                         | Chờ (trong 15 s sẵn có) tới khi nút có `position=` đúng slot; nút của slot khác vẫn không bao giờ bị click                                                                                                                                                   | ✅ commit `24061f0`, chưa xác nhận trên game    |

**Đã đo được, ghi lại để khỏi đo lại:**

- Dropdown bật toạ độ: `<li selectvalue="297348" class="ownCity coords"><a title="[42:97]  S-Clone1">` — hai dấu cách sau ngoặc. Model giữ toạ độ ở field `coords` riêng.
- `#js_transportPanel` luôn có sẵn trong trang (ẩn), town đích là `div.transportPanel_city[data-city-id]`, nút gửi là `a.action_transport` với `onclick="ajaxHandlerCall(this.href);return false;"`. Đây là phần markup §2.A còn thiếu — **chọn town đích giờ đủ dữ liệu**; chỉ còn thiếu form gửi.
- Một dòng `Auto Build: queued N upgrades` trong log = một lần load trang (hoặc bấm Start). Hai dòng cách nhau vài giây = trang vừa tải lại. Từ §2.F dòng này là `Auto Build: queued N towns`, và chỉ xuất hiện khi bắt đầu vòng mới — load giữa vòng thì không ghi.
- Console của người dùng có thể lọc mất `console.log`. Probe nên **trả về** kết quả, và đặt `await` phía trước khi phải chờ.

**Còn mở:**

- **Vì sao form đổi town tải lại cả trang.** Chưa biết. Cho tới khi biết, Send Resources không có board sẽ lại dùng form và có thể lặp reload. Đây là phần còn lại của 1.4 ("xác nhận từ response").
- **Town rảnh không bắt đầu khi town khác đang xây** — người dùng báo trước bản sửa lỗi 4, chưa thử lại. **Cập nhật 28/09:** người dùng báo lại dạng "chỉ nhảy qua lại 2 town, town đầu board không bao giờ được nâng"; nguyên nhân tìm được ở §2.F. Nghi ngờ cũ vẫn còn giá trị nếu sau §2.F một town rảnh vẫn bị báo "already building": `TOWN_SETTLE_MS` 1200 ms có thể quá ngắn, slot của town trước vẫn còn trên màn hình. Chưa đo.
- **Dialog mở quá sớm?** `openPendingView` chạy ngay khi board khởi động xong. Nếu game còn đang tải, dialog có thể mở rồi bị đóng — kiểu lỗi đã gặp 25/09. Nếu gặp: chờ game rảnh như `switchTownWithGameForm`.
- ~~**C — log ai gọi `backToCity`:** đã đề xuất, chưa làm.~~ Xong ở §2.G.

### 2.F Auto Build chạy theo vòng như bản gốc, và `needingShip` (28/09/2026)

**Đã commit (`1f7c0e7`, tài liệu ở `4841fb9`), đã push. Có trong `dist/` từ bản build 29/09 01:33. Chưa thử trên game.**

**Người dùng báo** (tài khoản `SClone1`, board xếp W-Clone1, M-Clone1, S-Clone1):

1. Nhiều town có queue nhưng runner chỉ nhảy qua lại 2 town.
2. Town đầu tiên trên board (board không xếp theo alphabet) không bao giờ được nâng dù đã đặt queue.
3. Vẫn chạy liên tục, không nghỉ giữa các lượt.

**Bản gốc chạy thế nào** (`legacy/Send Resources V2.js:1435-1511`, `1576-1581`): mỗi lần load trang, sau 2 s, `checkAndProcessAutoBuild(0)` đi **một vòng** qua các town có queue (xếp theo tên). Ở mỗi town: đang xây thì `"This town is inprogress, Next>>"`; rảnh thì chỉ nâng **entry đầu tiên**. Hết vòng thì đặt `isAutoReload = true` và reload; lần load đó bỏ qua. Vòng kế tiếp tới cùng keep-alive reload ở **phút chẵn** — tức 2 phút một vòng. Không có interval 60 s nào: `autoCheckFinishedAccount` (interval 10 s) có `return;` ngay dòng đầu.

**Nguyên nhân trong bản port:**

| Người dùng thấy                       | Nguyên nhân                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Nhảy town liên tục                    | `enqueueAutoBuild` tạo **mỗi entry một task**. Town đang xây thì task `defer` xuống cuối và xoay vòng mãi; runner tick mỗi 1 s, mỗi lần xoay là một lần đổi town                                                                                                                                                                     |
| Town đầu board không bao giờ tới lượt | Mỗi lần keep-alive reload, `start()` gọi `enqueueAutoBuild`, hàm này **xoá hết và xếp lại từ đầu theo alphabet**. Board là W, M, S; alphabet là M, S, W — W đứng cuối. Nếu các entry của M và S (mỗi entry thiếu tài nguyên chờ nút tới 15 s) chiếm hết 2 phút, W không bao giờ tới lượt. **Suy luận từ code, chưa có log xác nhận** |

**Sửa** (người dùng chọn: theo vòng như bản gốc, 2 phút, thứ tự board):

| Chỗ                                               | Thay đổi                                                                                                                                                                                                                                                                             |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `features/auto-build.ts`, `enqueueAutoBuild`      | Mỗi town có queue **một task**, chỉ entry đầu tiên. Thứ tự: dòng trên board (`#BuildTab`, người chơi kéo được), không có board thì thứ tự dropdown, không tìm thấy thì cuối. Log `Auto Build: queued N towns`                                                                        |
| `features/auto-build.ts`, `handleUpgradeBuilding` | Town đang xây, không có nút Upgrade, bắt đầu xây giữa chừng, hay bấm mà không thành công trường → `endTownTurn`: log `… - next town`, trả `done`. **Không `defer` nữa.** Entry vẫn nằm trong `listAutoBuild` cho vòng sau; chỉ xoá khi thấy slot thành `constructionSite` (như §2.B) |
| `app.ts`, `start()`                               | Còn task `upgradeBuilding` trong queue (keep-alive reload giữa vòng) thì **đi tiếp vòng đó**, không xếp vòng mới. Queue lưu trong localStorage nên các town còn lại vẫn nằm đó                                                                                                       |

Hết vòng → queue cạn → `onDrain` sẵn có (dọn cấu hình, đặt `isAutoReload`, reload) → lần load sau bỏ qua → keep-alive phút chẵn → vòng mới. Keep-alive và cơ chế drain không đổi.

**Test:** sửa 4 test cũ của `handleUpgradeBuilding` (`defer` → `done`, thêm kiểm tra không click nút sai slot); thêm 3 test: một task mỗi town với entry đầu tiên, theo thứ tự board, và tiếp tục vòng sau reload (`app.test.ts`). Cả 7 đã thấy **đỏ trên code cũ**. 34 file, 466 test, typecheck sạch.

**`needingShip` (Barbarian Village/Fleet):** `barbarian.ts` chia tổng hàng cho hằng số `520`. Giờ chia cho `getPerShipCapacity()` — sức chứa merchant ship đã Calibrate, mặc định 500. **Chưa có test** (file này không có test nào; chưa tạo). **✅ 04/10 (§2.P): làm tròn lên (`Math.ceil`).** Trước đó: số tàu vẫn làm tròn bằng `Math.round`, nên có thể thiếu tàu (1.200 hàng / 500 → 2 tàu, cần 3); Fleet vẫn cộng 1 như bản gốc.

**Cần thử trên game:**

- Log mỗi vòng có đủ ba town, W-Clone1 có `Going to town W-Clone1`. Nếu W vẫn bị bỏ qua thì nguyên nhân không phải (hoặc không chỉ) việc xếp lại vòng — cần log quanh lượt của W.
- Giữa hai vòng runner đứng yên, không đổi town.

### 2.G Bốn việc không chờ gì (28/09/2026)

**Đã commit (`1f7c0e7`, tài liệu ở `4841fb9`), đã push. Có trong `dist/` từ bản build 29/09 01:33. Chưa thử trên game.** Người dùng chọn cả bốn; làm theo thứ tự H → D → 2.4 → C. Mỗi việc có test, và test đó đã thấy **đỏ trên code cũ** (bỏ phần sửa, chạy, khôi phục). 34 file, 477 test, typecheck sạch.

| Việc                              | Thay đổi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ở đâu                                                                                                            |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **H — khoá nhiều tab**            | `TabLock` dùng Web Locks API (`navigator.locks`), như `js/helper/syncLock.js` của IkaEasy V4. Mỗi tài khoản một khoá `ika-task-runner:<tài khoản>`. Runner bật thì xin khoá, tắt (hoặc queue cạn) thì nhả. Tab không giữ khoá chờ trong hàng đợi của trình duyệt và nhận ngay khi tab kia nhả; trình duyệt tự thu hồi khi tab đóng hoặc reload. Option mới `canRun` của `TaskRunner` được kiểm **trước cả bước drain** — nếu không, tab đang chờ thấy queue (chung qua localStorage) cạn và tự reload. Log: `This tab now runs the task queue…` / `Another tab is running the task queue… - waiting`. Trình duyệt không có Web Locks thì cấp ngay, chạy như trước khi có khoá | `core/task-queue.ts` (đặt cạnh runner, không tạo file mới), `send-resources/app.ts` (`startRunner`/`stopRunner`) |
| **D — sọc kho đầy**               | Class mới `capped` trên thanh kho của tab Resource khi tồn kho ≥ sức chứa (ngưỡng của IkaEasy: `amount >= maxAmount`), sọc chéo đỏ/cam chép từ `css/empire-resources.css`. `full` sẵn có đỏ từ 96% nên không phân biệt "sắp đầy" với "đầy, sản lượng đang mất". Gold bỏ qua — thanh của nó đo thứ khác và dùng lại chính class `full`                                                                                                                                                                                                                                                                                                                                         | `empire-overview/render.ts`, `empire-overview/helpers.ts` (CSS)                                                  |
| **2.4 — tàu rảnh + action point** | Footer panel: `… — Idle ships 227 + 5 freighters · AP 11`, đọc bằng `getFreeShips()`/`getActionPoints()` (header trước, model dự phòng) — đúng hai thứ `handleSendResource` chờ khi trả `retry`                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `send-resources/ui/panel.ts`, `send-resources/messages.ts`                                                       |
| **C — ai gọi `backToCity`**       | `backToCity(reason)`, tham số bắt buộc, log `Back to the town view: <lý do>` khi thật sự bấm. Năm chỗ gọi: keep-alive, queue cạn, Auto Build cần town view, scan xong, shipment (hai chỗ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | `send-resources/navigation.ts` và các chỗ gọi                                                                    |

**Đã biết, chưa làm:**

- **H:** nhân bản tab (duplicate) không phải vấn đề — khoá theo trang, không theo `sessionStorage`. Nhưng hai tab của cùng tài khoản sẽ **luân phiên** giữ khoá: keep-alive reload tab đang giữ, khoá sang tab kia. Vô hại (lúc nào cũng chỉ một tab chạy), chỉ cần biết khi đọc log. Nút Scan vẫn không dùng khoá — nó do người dùng bấm tay, và đã từ chối khi runner đang bật.
- **2.4:** dòng trạng thái vẫn ghi "idle" khi task đầu queue là Auto Build — `describeCurrentTransfer` chỉ mô tả `sendResource`. Không nằm trong mục này.

**Cần thử trên game:**

- Mở hai tab cùng tài khoản, bật Start Timer: chỉ một tab đổi town; log tab kia có `… - waiting`.
- Tab Resource: town có kho chạm trần có sọc; town 97% chỉ đỏ.
- Footer panel khớp số tàu và action point trên header của game.

### 2.H Hai chỉnh sửa hộp thoại (29/09/2026)

**Đã commit (`1f7c0e7`, tài liệu ở `4841fb9`), đã push. Có trong `dist/` từ bản build 29/09 01:33. Chưa thử trên game.** Người dùng yêu cầu. Bốn test mới, cả bốn đã thấy **đỏ trên code cũ**. 34 file, 481 test, typecheck sạch.

| Người dùng muốn                                                                  | Thay đổi                                                                                                                                                                                                                                                                                                                                                                                                        | Ở đâu                                                                                            |
| -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Nút "Run queue" trong Auto Build Settings thừa, lẫn với nút Start của Auto Build | Thành **Save**, và Save chỉ **đóng hộp thoại** — như `saveAutoBuild` của bản gốc (`legacy/Send Resources V2.js:1239-1243`). Không cần ghi gì: mỗi lần bấm `+`/`-` đã lưu `listAutoBuild`. Nạp queue và chạy giờ chỉ còn nút **Start** trên panel. Action `build.enqueue` và chuỗi `runQueue` đã xoá                                                                                                             | `ui/dialogs.ts`, `app.ts` (`build.save`), `messages.ts`                                          |
| Transport Settings: dropdown Resource mỗi lần Add chỉ được một dòng              | **Năm ô số** (Wood, Wine, Marble, Crystal, Sulfur) thay cho dropdown + ô Amount. Add thêm **một dòng queue cho mỗi ô đã nhập**, cùng town gửi/nhận; ô trống bỏ qua. Chỉ nhận số nguyên dương (chỉ chữ số — `2.5`, `-4`, `1e3`, `+4` bị từ chối): có ô sai thì không thêm dòng nào và báo tên ô; cả năm ô trống thì báo "Enter an amount for at least one resource." Số vẫn giữ trong ô sau Add, như ô Amount cũ | `ui/dialogs.ts` (`readSendForm` trả `amounts` + `invalid`), `app.ts` (`send.add`), `messages.ts` |

**Đã biết, chưa làm:** hộp thoại Auto Build vẫn còn nút **Close**, giờ làm đúng việc của Save. Đã hỏi người dùng có bỏ không; chưa có trả lời. **✅ 04/10 (§2.P):** đã bỏ nút Close. **Cùng ngày (§2.R): người dùng muốn có lại — đã thêm lại, cạnh Save.**

**Cần thử trên game:** Add với ba ô có số → bảng dưới hộp thoại có ba dòng; Save trong Auto Build Settings đóng hộp thoại và không đổi town.

### 2.I Bốn chỉnh sửa người dùng yêu cầu (29/09/2026)

**Đã commit (`a62e8dd`, tài liệu ở `066eb44`), đã push. Chưa thử trên game.** `dist/` do người dùng build lúc 29/09 21:24 đã có đủ bốn phần (đã grep hai userscript: `ika-send-amounts`, `ika-toast`, `drains`, `fitTownRows`, `:scope > tbody > tr`). 34 file, 481 → 496 test, typecheck (cả cấu hình strict) và prettier sạch.

#### 1. Layout ô số lượng trong Transport Settings

Người dùng đưa mẫu HTML/CSS: mỗi tài nguyên một dòng, tên bên trái, ô số bên phải, số căn phải.

| Thay đổi                                                                                                                                                                                                                                                                             | Ở đâu                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| Năm ô số nằm trong một khung nền be, tiêu đề **Amount**. Mỗi dòng là lưới hai cột: `<label for>` rộng 65px, ô nhập chiếm phần còn lại, số căn phải, viền đổi màu khi focus. CSS lấy nguyên từ mẫu, gắn vào `<head>` **một lần** (`#ika-send-amounts-style`) khi mở hộp thoại lần đầu | `send-resources/ui/dialogs.ts` (`sendAmountsStyles`, `installSendAmountsStyles`) |
| Chuỗi `SEND_DIALOG.amount` từ `"Amount: "` thành `"Amount"` cho khớp mẫu. Chỉ hộp thoại này dùng                                                                                                                                                                                     | `send-resources/messages.ts`                                                     |

**Khác với mẫu:** tên class có tiền tố — `.ika-send-amounts`, `.ika-send-amounts-title`, `.ika-send-amounts-row` — thay cho `.resource-form`, `.form-title`, `.resource-row`. Tên chung như vậy có thể trùng CSS của game và đổi giao diện chỗ khác trên trang. Người dùng đã được báo; muốn dùng đúng tên mẫu thì đổi lại.

**Không đổi:** id các ô (`transporterSendAmount_<resource>`), nên `readSendForm` và việc thêm dòng vào queue y như §2.H. Dòng From/Destination và các nút giữ nguyên. **Không có test** — chỉ đổi giao diện; test của §2.H vẫn phủ phần đọc form.

**Cần thử trên game:** tên thẳng cột, số căn phải, khung không tràn ra ngoài popup của game.

#### 2. Cảnh báo "Warning wine" cho town không tụt rượu

**Cách tính hiện tại** (code port nguyên từ bản gốc):

1. Lượng uống mỗi giờ — `updateCityDataFromAjax` (`models/city.ts`): lấy `wineSpendings`. Nếu số đó có trong bảng `wineUse` của tavern thì trừ Wine Press: `wineSpendings × (100 − cấp press) / 100`; không có thì dùng nguyên.
2. Số giờ còn lại — `getEmptyTime` (`models/resource.ts`): `net = sản lượng/giờ − lượng uống`. `net < 0` → `tồn kho / |net|`; ngược lại `Infinity`.
3. Làm tròn theo mốc giờ — `updateResourceCounters` (`render.ts`): `time > 1` → `floor(time) + (60 − phút hiện tại) / 60`, còn lại `0`.
4. Bật toast `!!! Warning wine > <town> !!!` khi `time < wineWarningTime` và ô "Hide tooltip 'wine warning'" không tick. Ngưỡng chọn trong Settings: 0 / 12 / 24 / 36 / 48 / 96 giờ (mặc định 0 = tắt). Hàm này chạy lại **mỗi 5 s** khi board mở ở tab đầu.

**Lỗi:** khi `getEmptyTime` là `Infinity` (rượu không giảm), bản gốc lấy `getFullTime` — số giờ tới khi **kho đầy** — để so với ngưỡng:

| Trường hợp                                                                                                  | `getFullTime`       | Kết quả cũ                                                     |
| ----------------------------------------------------------------------------------------------------------- | ------------------- | -------------------------------------------------------------- |
| `net = 0`: không tavern, không làm ra rượu, hoặc tavern đang nâng cấp (consumption = 0, §2 "số đo về rượu") | `0`                 | `time = 0` < mọi ngưỡng > 0 → cảnh báo **mỗi 5 s**, ô đỏ ghi 0 |
| `net > 0`: làm ra nhiều hơn uống                                                                            | giờ tới khi kho đầy | cảnh báo khi kho sắp **đầy**, nội dung vẫn là "Warning wine"   |

**Sửa** (người dùng chọn: không cảnh báo, ô để trống; `net > 0` xử lý như `net = 0`): `getEmptyTime` là `Infinity` thì **không** lấy `getFullTime`, **không** bật toast, ô thời gian **trống** và không tô Red/Green. Town đang tụt rượu (`net < 0`) tính như cũ. Ghi chú `FIX (not in the original)` tại chỗ sửa trong `empire-overview/render.ts`.

**Test** (`empire-overview/startup.test.ts`, nhóm "the wine warning"): mỗi test đưa một response `updateGlobalData` vào board, bật cảnh báo ở 96 giờ rồi vẽ lại tab Resource. Một test đối chứng (town sắp hết rượu vẫn bị cảnh báo, ô đỏ) và hai test regression (`net = 0`, `net > 0`); hai test regression đã thấy **đỏ trên code cũ**.

**Đã biết, chưa làm:**

- **✅ 04/10 (§2.P): mỗi town một lần.** Toast của town **thật sự** sắp hết rượu vẫn bật lại **mỗi 5 s** — cảnh báo nằm ngay trong vòng cập nhật định kỳ, không có "chỉ báo một lần". Người dùng chưa yêu cầu sửa.
- `$.inArray(wineSpendings, wineUse, wineUse2)` truyền `wineUse2` vào chỗ tham số `fromIndex`, nên chỉ `wineUse` được dò; bảng `wineUse2` (server `s202`) bị bỏ qua. Trên `s303` không ảnh hưởng.

**Cần thử trên game:** đặt ngưỡng > 0; town không có tavern (hoặc tavern đang nâng cấp) và town rượu không còn toast, ô trống; town sắp cạn vẫn đỏ và có toast.

#### 3. `window.alert` → toast tự tắt

Người dùng chọn: **toast tự tắt** (không phải hộp có nút OK, không phải popup của game), sửa **cả hai script**, **giữ nguyên `confirm()`**.

| Script          | Thay đổi                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ở đâu                                                                                                                                                                    |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Dùng chung      | `showToast(message)` mới, đặt cạnh widget cửa sổ (không tạo file mới). Toast ở giữa, phía dưới trang, cùng tông màu với cửa sổ panel; nhiều thông báo thì xếp chồng. Hiện `4 s + 50 ms × số ký tự`, tối đa 15 s (`toastDuration`); bấm vào thì tắt ngay; mờ dần 400 ms. Nội dung là **text thuần** (`textContent`), giữ xuống dòng (`white-space: pre-line`). Style gắn một lần (`#ika-toast-style`); khung `#ika-toast-stack` tự tạo lại nếu `body` bị vẽ lại | `core/ui/window.ts`                                                                                                                                                      |
| Send Resources  | **28 chỗ** `alert(` → `showToast(`                                                                                                                                                                                                                                                                                                                                                                                                                             | `app.ts` (10), `features/auto-build.ts` (5), `ui/data-transfer-ui.ts` (5), `features/auto-wine.ts` (4), `ship-capacity.ts` (2), `navigation.ts` (1), `ui/dialogs.ts` (1) |
| Empire Overview | **3 chỗ** (`alert_palace` ở tab Help; hai chỗ `alert` khi bật cùng lúc hai kiểu danh sách building trong Settings) → `render.toastAlert` **sẵn có** của board, tức kiểu toast cũ của board: hiện ~3 s rồi mờ                                                                                                                                                                                                                                                   | `empire-overview/render.ts`                                                                                                                                              |

Send Resources không dùng `render.toastAlert` vì nó nằm trong bundle Empire Overview — hai script không chung module (handover §4), và Send Resources không được phụ thuộc board (§3, quyết định thiết kế).

**Không đổi:** `confirm()` — import dữ liệu (tài khoản khác, xác nhận import), xoá queue, và câu hỏi mở trang cập nhật khi Empire Overview thấy có bản mới (`empire.ts`). Đổi sang hộp trong trang phải viết lại luồng code để chờ câu trả lời.

**Test:**

- `core/ui/window.test.ts`: 7 test mới cho `showToast` (text chứ không phải markup, xếp chồng, tự tắt đúng hạn, lâu hơn với thông báo dài nhưng có trần, bấm để tắt, style một lần, khung tự tạo lại). Hàm mới nên **không có bản cũ để thấy đỏ**.
- `app.test.ts`, `features/auto-build.test.ts`: kiểm `showToast` thay cho `window.alert`, qua mock một phần `@core/ui/window` (`vi.hoisted` để cùng một mock sau `vi.resetModules()`; các export khác giữ thật). Chạy trên `app.ts` và `auto-build.ts` cũ: **7 test đỏ**.
- `features/auto-wine.test.ts`, `ship-capacity.test.ts`: bỏ dòng mock `window.alert` không còn cần.

**Đã biết, chưa làm:**

- Import dữ liệu của tài khoản khác mà chọn **không** đổi tên: toast `skippingOtherAccount` bật ngay trước một `confirm()`, nên có thể bị hộp đó che, hoặc chỉ thấy sau khi trả lời.
- Bản tóm tắt bug report cắt ở 800 ký tự (`BUG_SUMMARY_PREVIEW_CHARS`), nên toast đó luôn chạm trần 15 s.

**Cần thử trên game:** Add sai số trong Transport Settings → toast, trang không bị chặn; Scan xong → toast nhiều dòng đọc được; toast chồng nhau khi bấm liên tiếp.

#### 4. Board Empire Overview: header, 5 town, cuộn, footer

Người dùng muốn: header như cũ, **5 hàng town**, nhiều hơn thì cuộn, footer tổng như cũ. Làm cho cả **ba tab có hàng town**: Resource (`table.resources`), Buildings (`table.buildings` — không có `tfoot`, nên chỉ header + 5 town) và Army (`table.army`). Tab có ≤ 5 town không đổi gì.

| Thay đổi                                                                                                                                                                                                                                                                                                                                                                                                       | Ở đâu                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| CSS: `#ResTab`, `#BuildTab`, `#ArmyTab` có `overflow-y: auto`; `thead` của bảng con trực tiếp `position: sticky; top: 0`, `tfoot` `position: sticky; bottom: 0`, `z-index: 2`. Nền của `thead`/`tfoot` là rule sẵn có của board                                                                                                                                                                                | `empire-overview/helpers.ts` (chuỗi CSS chính, ngay sau rule `capped`) |
| `fitTownRows(panel)`: đặt `max-height` cho khung tab = từ đầu bảng tới đầu town thứ 6, cộng từ đầu `tfoot` tới đáy bảng (không có `tfoot` thì từ đáy town cuối). **Đo thật**, không cố định: mỗi tab cao khác nhau và đổi theo setting cỡ chữ. Bỏ `max-height` trong lúc đo, để đọc `tfoot` ở chỗ thật chứ không phải chỗ `sticky` giữ nó; giữ `scrollTop`. Tab đang ẩn đo ra 0 → giữ mức cũ, đo lại khi hiện  | `empire-overview/render.ts`                                            |
| `watchTownRows()`: gọi ở cuối `DrawTables`. Đo cả ba tab ngay, rồi `ResizeObserver` trên bảng của từng tab đo lại mỗi khi bảng đổi kích thước (hàng vẽ lại, chuyển tab, đổi cỡ chữ). Bảng còn bị **thay cả phần tử** (`Utils.setClone`), nên một `MutationObserver` (`childList`) trên mỗi tab theo bảng mới và `unobserve` bảng cũ. Chỉ cài một lần; trình duyệt không có `ResizeObserver` thì chỉ đo một lần | `empire-overview/render.ts`                                            |
| Hằng `VISIBLE_TOWN_ROWS = 5`                                                                                                                                                                                                                                                                                                                                                                                   | `empire-overview/render.ts`                                            |

**Bẫy gặp khi làm:** happy-dom **không có** `HTMLTableElement.tBodies` — bản đầu dùng `table.tBodies` làm cả 24 test của `startup.test.ts` đỏ ("undefined is not iterable"). Đổi sang selector `:scope > tbody > tr` / `:scope > tfoot`, chạy được ở cả hai môi trường.

**Test** (`empire-overview/startup.test.ts`, nhóm "the town tables' height"): happy-dom không có layout nên test tự gán hộp cho từng phần tử. Năm test: 8 town có totals → header + 5 + totals; không totals → header + 5; ≤ 5 town → bỏ `max-height`; tab ẩn → giữ mức cũ; CSS sticky/overflow có trong trang. Tính năng mới — **không có bản cũ để thấy đỏ** (trước đó hàm không tồn tại).

**Chưa kiểm chứng, cần xem trên game:**

- Thanh cuộn dọc chiếm ~15px — có thể làm xuất hiện thêm thanh cuộn ngang nếu board (absolute, co theo nội dung) không tự nới ra.
- Kéo thả sắp xếp town (jQuery UI sortable, `handle: ".city_name .icon"`) khi danh sách đang cuộn.
- Viền `thead`/`tfoot` khi đang cuộn có thể lệch 1–2px.
- `DrawTables` thay cả nội dung tab (`.html(...)`); nếu việc đó xảy ra khi đang cuộn, vị trí cuộn có thể về đầu. Cập nhật hàng thường ngày (`setClone` từng hàng) không đụng tới khung tab. Liên quan 2.7 (§3).

### 2.J Upgrade kẹt sau lệnh gửi đang chờ tàu (29/09/2026)

**Đã commit (`a62e8dd`, tài liệu ở `066eb44`), đã push. Chưa thử trên game.** `dist/` do người dùng build lúc 29/09 22:30 đã có bản sửa (đã grep `blockedTypes` trong userscript Send Resources). 34 file, 496 → 500 test, typecheck và prettier sạch.

**Người dùng báo:** hết tàu rảnh thì task gửi hàng không chạy, và các task upgrade phía sau cũng không chạy, dù town đó không có công trình nào đang nâng. Queue lúc đó:

```
1 ▶ [Auto Wine] 24,338 wine: W-1 → M-1
2   [Auto Wine] 35,191 wine: W-1 → M-2
3   [Auto Wine] 58,645 wine: W-1 → S-1
4   Upgrade Warehouse 5 in W-1
5   Upgrade Warehouse 4 in M-1
6   Upgrade Warehouse 5 in S-1
7   Upgrade Warehouse 6 in M-2
```

**Nguyên nhân:** `handleSendResource` trả `retry` khi không có tàu rảnh (`features/send-resources.ts`), và runner hiểu `retry` là **"mọi task đều bị chặn"** — giữ task ở đầu queue, tick sau thử lại chính nó. Comment của `TaskResult` ghi "no ships" là thứ chặn mọi task. Điều đó chỉ đúng khi queue chỉ có lệnh gửi; từ khi Transport và Build **dùng chung một runner** (handover §5), hết tàu chặn luôn cả upgrade — thứ không cần tàu.

**Sửa** (người dùng chọn cách này, trong ba cách được đưa ra):

| Thay đổi                                                                                                                                                                                                                                         | Ở đâu                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| `retry` giờ nghĩa là "mọi task **cùng loại** bị chặn". Runner giữ tập `blockedTypes` (trong bộ nhớ, như `busy`; reload là bắt đầu lại từ đầu queue): task trả `retry` thì loại của nó vào tập, trả kết quả khác thì ra                           | `core/task-queue.ts`, `TaskRunner.tick` |
| `nextTask()` thay cho `queue.head()`: chọn task đầu tiên có loại **không** bị chặn. Không còn task nào như vậy thì **xoá tập** và chạy task đầu queue — tức là khi chỉ còn lệnh gửi, runner thử lại lệnh đầu mỗi giây như cũ, tàu về là gửi ngay | `core/task-queue.ts`                    |
| Comment của `TaskResult` và của nhánh `retry` viết lại theo nghĩa mới                                                                                                                                                                            | `core/task-queue.ts`                    |

Với queue ở trên: task 1 trả `retry` → runner chạy 4, 5, 6, 7 (mỗi town một lượt, như §2.F) → chỉ còn lệnh gửi → thử lại task 1 mỗi giây. Các lệnh gửi **giữ chỗ và thứ tự**, không bị đẩy xuống cuối. Hai loại cùng `retry` (ví dụ upgrade "Not on the town view" trong lúc hết tàu) thì runner **luân phiên**, không kẹt, không mất task.

**Hai cách không chọn:**

- Handler gửi hàng trả `defer` khi hết tàu — đơn giản hơn, nhưng các lệnh gửi bị đảo thứ tự, và khi chỉ còn lệnh gửi thì cả queue `defer` → runner nghỉ 60 s mỗi vòng thay vì bắt tàu về ngay.
- Tách hai queue riêng — đụng lưu trữ queue, queue view, export dữ liệu và quyết định "dùng chung một runner".

**Test** (`core/task-queue.test.ts`, nhóm "a `retry` blocks its own type only"): upgrade chạy khi lệnh gửi chờ tàu, và lệnh gửi giữ thứ tự; hết việc khác thì quay lại lệnh gửi đầu mỗi tick; tàu về thì gửi ngay; cả hai loại `retry` thì luân phiên và không mất task. Cả bốn **đỏ trên runner cũ**. Test `retry` cũ (queue chỉ có lệnh gửi, không được xoay) vẫn xanh.

**Đã biết, chưa làm:**

- **✅ 04/10 (§2.P): ▶ và dòng trạng thái theo task runner đang chạy.** **Queue view vẫn đặt ▶ ở task đầu queue** (`ui/queue-view.ts` dùng `queue.head()`), và dòng trạng thái của panel (`describeCurrentTransfer`) vẫn mô tả lệnh gửi đầu queue — kể cả khi runner đang chạy upgrade phía sau. Người dùng chưa yêu cầu sửa; muốn ▶ chỉ đúng task đang chạy thì runner phải cho biết task nó chọn.
- **Gửi hàng tự động vẫn hỏng** (§2.A). Sửa này chỉ giúp upgrade không kẹt; tàu về thì lệnh gửi ném lỗi và bị bỏ sau 5 lần, như trước.
- **Vòng Auto Build kế tiếp khi queue còn lệnh gửi:** queue không cạn nên `onDrain` (reload + đặt `isAutoReload`) không chạy. Vòng mới phải đến từ keep-alive reload rồi `start()` — `start()` chỉ xếp vòng mới khi không còn task `upgradeBuilding` nào (§2.F), điều kiện này đúng. **Chưa kiểm trên game.** **Cập nhật 02/10 (§2.L phần 3):** khi **chỉ** Build bật, shipment không còn được chạy, nên queue chỉ còn shipment tính là cạn → `onDrain` chạy như thường. Khi cả hai timer bật thì vẫn như mô tả ở đây.

**Cần thử trên game:** hết tàu rảnh, queue có cả lệnh gửi lẫn upgrade → log có `Going to town …` cho từng town của vòng Auto Build; queue còn lại đúng các lệnh gửi, đúng thứ tự; tàu về thì lệnh gửi đầu chạy.

### 2.K Nút ↑/↓ từng hàng, và Start của Auto Wine làm trọn quy trình (02/10/2026)

**Đã commit (`4f9436c`, chung một commit với §2.L; tài liệu ở `3209964`), lúc viết chưa push; sau đó đã push (kiểm 17/10: `origin/refactor` = `772a055`). Chưa build vào `dist/`, chưa thử trên game.** Người dùng yêu cầu. 34 file, 500 → 515 test, typecheck (cả cấu hình strict) và prettier sạch.

#### 1. Nút ↑/↓ — mỗi lần bấm chỉ đổi một hàng

| Chỗ                 | Thay đổi                                                                                                                                                                                                                                   | Ở đâu                                                                                                                             |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| Queue (panel)       | Thêm **↑**. **↓** không còn đẩy task xuống **cuối** queue (`moveToBack`) mà chỉ đổi chỗ với hàng kề. Hàng đầu có ↑ mờ, hàng cuối có ↓ mờ (`disabled`)                                                                                      | `ui/queue-view.ts`, `app.ts` (`queue.moveUp`/`queue.moveDown`)                                                                    |
| Transport Settings  | Cột mới ↑/↓ trong bảng lệnh gửi. Bảng chỉ có lệnh gửi, nên "hàng kề" là **lệnh gửi kề**; task upgrade xen giữa trong queue chung **giữ nguyên chỗ**                                                                                        | `ui/dialogs.ts` (`renderResourceTable`), `app.ts` (`send.moveUp`/`send.moveDown`), `messages.ts` (thêm cột trống)                 |
| Auto Build Settings | ↑/↓ cạnh nút `-` của mỗi entry, đổi chỗ trong danh sách đã lưu của town đó (`listAutoBuild`)                                                                                                                                               | `ui/dialogs.ts` (`renderTownQueue`), `features/auto-build.ts` (`moveBuildingInQueue`), `app.ts` (`build.moveUp`/`build.moveDown`) |
| Dùng chung          | `TaskQueue.moveOneStep(id, "up" \| "down", withinType?)`: đổi chỗ với task kề; có `withinType` thì task kề là task **cùng loại** gần nhất. `moveButtons()` vẽ cặp nút cho cả ba chỗ; chuỗi tooltip `MOVE_BUTTON`; CSS `.ika-move:disabled` | `core/task-queue.ts`, `ui/actions.ts`, `messages.ts`, `ui/styles.ts`                                                              |

`moveToBack` **vẫn giữ**: runner dùng nó cho task trả `defer`.

**Hai entry cùng một building** (vd. Warehouse 4, Warehouse 5) — người dùng chọn "tính lại level theo thứ tự mới". Đổi chỗ rồi đánh số lại thì ra đúng như cũ, nên bấm ↑/↓ giữa hai entry đó **không đổi gì**. Đổi chỗ với building khác thì bình thường.

#### 2. Start của Auto Wine làm trọn quy trình

Trước: Scan → Settings → Load → tick town nguồn → Save → **Start** (nạp queue) → Start Timer. Người dùng thấy nút Start thừa.

| Cách dùng                    | Giờ làm gì                                                                                                                                                                                                                                                                                      | Ở đâu                                                                                                   |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Bấm **Start** trên panel     | Chưa tick town nguồn → báo "No town is ticked as a wine source!" (**26/10, §2.AD:** giờ Scan rồi tự chọn và tick town nguồn; chỉ báo khi không có số liệu town nào); tick nhiều town → popup chọn. Rồi: **Scan** và chờ xong (toast "Sync finished …"), lấy lượng uống mỗi town như Load rồi lưu như Save (`saveMeasuredReceivers`), nạp queue, **bật Start Timer của Transport** (đã bật thì giữ) | `app.ts` (`wine.autoRun`, `wine.autoRunFrom`, `runAutoWine`, `withWineSource`), `features/auto-wine.ts` |
| Làm từng bước trong Settings | Như cũ (Load, tick nguồn), nhưng **Save** giờ vừa lưu vừa **nạp queue** (nhiều nguồn → popup chọn). Start Timer người dùng tự bấm                                                                                                                                                               | `app.ts` (`wine.save`, `wine.queueFrom`)                                                                |

- `scanBuildings` giờ trả `true` khi scan chạy xong, `false` khi từ chối (đang scan, không có danh sách town, runner đang chạy). Start dừng khi `false`.
- `saveMeasuredReceivers`: mỗi town **không** tick Sender lấy lượng uống đo được (board, rồi town cache); không có số đo thì giữ Wine/h đã lưu; town nhận khi số đó > 0 — đúng như mở hộp thoại, bấm Load rồi Save.
- `openWineSourceDialog(onChosen)` nhận tên action cho nút của từng town, dùng chung cho Start và Save. Action cũ `wine.chooseSource` / `wine.start` đổi tên thành `wine.autoRun` / `wine.queueFrom`.

**Test** (đã thấy đỏ ở hai chỗ quan trọng — xem dưới):

- `core/task-queue.test.ts`: `moveOneStep` một bước, không vượt hai đầu, và `withinType` bước qua task loại khác.
- `ui/queue-view.test.ts`: mỗi hàng có ↑ và ↓; ↑ hàng đầu và ↓ hàng cuối bị `disabled`.
- `features/auto-build.test.ts`: `moveBuildingInQueue` (một bước, hai đầu, hai entry cùng building); `scanBuildings` trả `false` khi từ chối, `true` khi xong.
- `features/auto-wine.test.ts`: `saveMeasuredReceivers` (số đo thay số đã lưu, không số đo thì giữ, số 0 thì bỏ).
- `app.test.ts`: ↓ trong Transport Settings bước qua upgrade; Start chạy đủ (scan → lưu → queue → timer bật); scan từ chối → không nạp gì; không có nguồn → báo, không scan; nhiều nguồn → popup với `wine.autoRunFrom`; Save nạp queue và không bật timer. `scanBuildings` được mock, và mock **vẽ board lúc scan** — nên test chứng minh bước Load chạy **sau** scan.
- Thấy đỏ: đổi `runAutoWine` cho Load chạy **trước** scan, và bỏ `withinType` khỏi ↑/↓ của Transport Settings → đúng hai test tương ứng đỏ. Các hàm khác là mới, không có bản cũ để thấy đỏ.

**Rủi ro, chưa kiểm chứng:**

- **Gửi hàng tự động vẫn hỏng** (§2.A). Start giờ tự bật timer, nên lệnh gửi sẽ chạy vào chỗ hỏng đó.
- Scan dùng AJAX (`syncAllTowns`); số liệu mới chỉ vào **board Empire Overview** (Send Resources không ghi response vào town cache). Không có board thì Start dùng số cũ trong town cache.
- Chưa biết board vẽ lại DOM kịp trước bước Load hay không (sự kiện là đồng bộ, phần vẽ chưa đo).
- Không đọc được model của game thì Scan đi bộ từng town và kết thúc bằng `backToCity`, có thể làm tải lại trang — khi đó các bước sau của Start không chạy.
- Timer (Transport hoặc Build) đang chạy thì Scan từ chối ("Stop it first, then scan") và Start dừng; không tự tắt timer.

**Cần thử trên game:** ↑/↓ ở ba chỗ, mỗi lần đúng một hàng; Start với một nguồn → toast "Sync finished", queue có lệnh rượu, nút Transport thành "Stop Timer"; Save trong Auto Wine Settings → queue có lệnh rượu, timer không bật.

### 2.L Tồn kho ít, ô số 0, runner theo timer, chuỗi hiển thị, 1.4 (02/10/2026)

**Đã commit (`4f9436c`, chung một commit với §2.K; tài liệu ở `3209964`), lúc viết chưa push; sau đó đã push (kiểm 17/10: `origin/refactor` = `772a055`). Chưa build vào `dist/`, chưa thử trên game.** Người dùng yêu cầu từng phần. 34 file, 515 → 537 test, typecheck (cả cấu hình strict) và prettier sạch. Mỗi bản sửa có test đã thấy **đỏ** khi tạm làm hỏng đúng chỗ đó (bỏ bản sửa hoặc đưa về code cũ), rồi khôi phục.

#### 1. Không gửi khi tồn kho ít hơn một tàu

**Người dùng báo:** lệnh trong queue lớn hơn tồn kho của town nguồn thì Auto Transport gửi liên tục, mỗi lần vài đơn vị — phí tàu. Code cũ không đọc tồn kho (trừ rượu có `reserve` của Auto Wine), đặt cả số của task vào ô, và game chỉ gửi phần đang có.

| Thay đổi                                                                                                                                                                                                                                                                                                                                                                    | Ở đâu                                         |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Sau khi tới town nguồn, đọc tồn kho của **đúng loại** tài nguyên (`readCurrentStock`: model trước, header sau, không đọc được thì 0). Lượng gửi được = tồn kho − `reserve` (chỉ rượu Auto Wine). Thay cho kiểm tra rượu cũ                                                                                                                                                  | `features/send-resources.ts`, `game-state.ts` |
| Gửi được **ít hơn lượng còn phải gửi** **và** **ít hơn sức chứa 1 tàu** → không gửi, trả `defer` (xuống cuối queue; cả queue `defer` thì nghỉ 60 s), log ghi town còn bao nhiêu                                                                                                                                                                                             | `features/send-resources.ts`                  |
| "1 tàu" theo loại tàu sẽ đi (người dùng chốt): có merchant ship rảnh → 1 merchant ship (500, hoặc số Calibrate Cargo); không còn merchant → 1 freighter (50.000, hoặc số Calibrate Cargo). Kiểm hai lần: trước khi điều hướng (theo tàu đang rảnh, để town thiếu hàng khỏi mở cảng) và **tại form**, trước khi nhập số, theo tàu thật sự dùng (merchant có thể vừa ra khơi) | `features/send-resources.ts`                  |
| Selector header cho từng tài nguyên, crystal là `#js_GlobalMenu_crystal` (CSS của board đã dùng đúng các id này; board đọc model bằng cùng key `"resource"`, `1`–`4`)                                                                                                                                                                                                       | `core/ikariam/selectors.ts`                   |

Đủ ít nhất 1 tàu nhưng ít hơn lượng phải gửi → gửi hết phần đang có, phần còn lại ở lại task (giờ tính theo lượng gửi thật). Task chỉ còn ít hơn 1 tàu mà kho đủ → vẫn gửi.

**Test:** `features/send-resources.test.ts` (7: ít hơn 1 merchant ship → chờ; đủ 1 tàu → gửi phần đang có; đơn nhỏ hơn 1 tàu → gửi; trừ `reserve`; chỉ có freighter → chờ 1 freighter, đủ thì gửi; merchant ra khơi giữa đường → kiểm lại tại form), `game-state.test.ts` (3: `readCurrentStock`).

**Đánh đổi:** chỉ còn freighter rảnh thì town nhỏ phải chờ tới khi đủ ~50.000 hoặc có merchant về.

#### 2. Transport Settings: ô số 0 như ô trống

Ô trống, `0`, `00` đều là "không gửi loại này", không báo lỗi; mọi ô trống hoặc 0 → "Enter an amount for at least one resource."; số lẻ, số âm, `1e3`, `+4` vẫn báo lỗi. Câu báo lỗi đổi thành "…whole numbers (empty or 0 = none)". `ui/dialogs.ts` (`readSendForm`), `messages.ts`. Test: `app.test.ts` (2).

#### 3. Mỗi Start Timer chỉ cho chạy loại task của nó

Giải quyết việc thứ nhất trong "Hai việc phát sinh" ở §5: bật Build Start Timer là chạy luôn shipment đang xếp hàng.

| Thay đổi                                                                                                                                                                     | Ở đâu                |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| Tùy chọn `allowsType` của `TaskRunner`: task thuộc loại không được phép **nằm yên, giữ chỗ**, bị bỏ qua. Queue chỉ còn task như vậy thì tính là **cạn** (gọi `onDrain`)      | `core/task-queue.ts` |
| Ngưỡng nghỉ 60 s (`deferStreak`) đếm theo task **được phép**, không theo cả queue — không thì task bị bỏ qua làm runner không bao giờ nghỉ                                   | `core/task-queue.ts` |
| `allowsTaskType`: `sendResource` khi Transport bật, `upgradeBuilding` khi Build bật                                                                                          | `app.ts`             |
| *(Bỏ 03/12, §2.BB.)* Nút **Start** của Build (một vòng, không bật timer) cho phép upgrade tới khi queue cạn (`oneOffRunTypes`), và không còn gọi `startRunner()` thẳng mà qua `syncRunnerToFlags` | `app.ts`             |

Hệ quả: chỉ bật Build, vòng upgrade xong mà queue còn shipment → queue tính là cạn → reload, vòng sau theo keep-alive. Trước đây queue không bao giờ cạn trong ca này (§2.J, "Đã biết").

**Test:** `core/task-queue.test.ts` (3), `app.test.ts` (2).

#### 4. Gom chuỗi hiển thị còn sót (§2.D)

| Thay đổi                                                                                                                                                                                                                     | Ở đâu                                     |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Tên tài nguyên → `RESOURCE_LABEL`; `RESOURCE_OPTIONS` và hàm mới `resourceLabel` lấy từ đó                                                                                                                                   | `messages.ts`, `types.ts`                 |
| Đơn vị của cảnh báo rượu → `DURATION` (chữ hiển thị không đổi)                                                                                                                                                               | `messages.ts`, `features/wine-warning.ts` |
| Queue hiện "Wine", "Crystal" thay vì `wine`, `glass`                                                                                                                                                                         | `ui/queue-view.ts`                        |
| `listBuildingsInCurrentTown` không so chữ "Under construction" nữa: trong ngoặc là số → cấp; không phải số → cấp 0; class `constructionSite` cộng 1 như cũ. Kết quả y như trước với tiếng Anh; tiếng khác không còn ra `NaN` | `features/auto-build.ts`                  |

**Test:** `queue-view.test.ts` (1, và sửa 1 test cũ "wine" → "Wine"), `auto-build.test.ts` (1, title tiếng Việt — code cũ ra `"Museum Đang xây NaN"`).

**✅ 04/10 (§2.P): đã làm.** **Còn sót, ngoài danh sách §2.D, chưa làm:** bảng Transport Settings vẫn hiện id tài nguyên (`glass`); hộp thoại Auto Wine viết thẳng `"—"` và `"h"`.

#### 5. 1.4 — đổi town bằng form, chặn vòng lặp reload

**Đo trên game (02/10, người dùng chạy probe trong console):**

- Gửi `#changeCityForm` qua `ajaxHandlerCallFromForm` ở city view: **không** có `form.submit()` hay sự kiện `submit` — chỉ một request ajax `action=header&function=changeCurrentCity`, rồi ~0,3 s sau trang tải lại. Tắt hay bật script đều như nhau.
- Response: `["custom", ["reload", {"link": "?view=city&cityId=<đích>&currentCityId=<đích>", ...}]]` — **chính game** tải lại trang theo lệnh của server. Sau reload trang ở **đúng** town đích.
- Chọn town trong dropdown của game bằng tay cũng reload. Tức là reload là hành vi chuẩn của game.
- Nút tên town trên board cũng gửi `changeCurrentCity` qua ajax (`loadUrl` trong `game-api.ts`) — nhiều khả năng cũng reload, **chưa đo**.

**Kết luận:** vòng lặp reload ngày 26/09 (§2.E lỗi 4) gần như chắc là lỗi tên có toạ độ — trang đã sang đúng town, tên không khớp breadcrumb, nên gửi lại — không phải do form.

| Thay đổi                                                                                                                                                                                                                                                                                                                                               | Ở đâu                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| Thứ tự đổi town (người dùng chọn): **form của game → tên town trên board → dropdown**. Send Resources đổi town được mà không cần board                                                                                                                                                                                                                 | `navigation.ts`, `gotoTown` |
| Chấp nhận một lần reload mỗi lần đổi town: task còn trong queue, sau reload handler chạy lại, `gotoTown` thấy đã ở đúng town và đi tiếp. Shipment và upgrade đều đổi town trước khi làm gì khác, nên không có gì làm hai lần                                                                                                                           | `navigation.ts`             |
| Chặn lặp: trước khi gửi, ghi `{target, sentAt}` vào `sessionStorage` (`ika_pendingTownSwitch` — riêng tab, ngoài export, như `ika_pendingBoardView` của board). Sau reload mà chưa ở đúng town, và vừa gửi tới chính town đó trong 30 s (`SWITCH_LANDING_WINDOW_MS`) → ném lỗi, không gửi lại; runner bỏ task sau 5 lần. Tới đúng town thì xoá bản ghi | `navigation.ts`             |

**Test:** `navigation.test.ts` (4 mới: form trước board; reload sang nhầm town → không gửi lại; quá 30 s → gửi lại; tới nơi → xoá bản ghi). Test cũ "board trước form" được thay; test "dùng board khi có board" đổi tên thành "dùng board khi không có form".

**Rủi ro, chưa kiểm chứng:**

- Mỗi lần đổi town tốn một lần tải trang; vòng Auto Build nhiều town = nhiều reload.
- Scan kiểu đi bộ (chỉ khi không đọc được model) dừng ở reload đầu tiên. Scan thường dùng ajax, không ảnh hưởng.
- Chưa thấy runner chạy tiếp sau reload trên game. Khi thử: log `Going to town X` → reload → task tiếp tục ở X.

**Cần thử trên game (cả §2.L):** lệnh gửi lớn hơn tồn kho ít → log "…less than one merchant ship's cargo", không gửi; Transport Settings nhập 0 → không lỗi; chỉ bật Build Start Timer với shipment trong queue → shipment không chạy; queue hiện "Wine"/"Crystal"; vòng Auto Build đi qua các town bằng form (mỗi town một reload), không lặp reload.

### 2.M Mục menu trái, panel nhớ trạng thái, thời gian xây (03/10/2026)

**Đã commit (`7ed3a85`, tài liệu ở `b45f792`), lúc viết chưa push; sau đó đã push (kiểm 17/10: `origin/refactor` = `772a055`). Chưa thử trên game** (trừ ba lệnh console ở phần 1). Người dùng yêu cầu từng phần. 34 file, 537 → 560 test, typecheck (cả cấu hình strict) và prettier sạch.

#### 1. Mục menu trái cho Send Resources — ✅ đã làm, chưa thử bằng code thật

**Người dùng muốn:** mở panel Send Resources từ một mục trong menu trái của city view (`.menu_slots`), như mục "Empire Overview", và biết vì sao trước đây mục đó lỗi còn mục của Empire Overview thì không.

**Đối chiếu từ code** (mục cũ của Send Resources: commit `85f8246`, gỡ ở `d41fe28`). Hàm gây lỗi là `cityMenu.update` của game (§2.C lỗi 1), source không có trong repo hay `sample/`:

|                       | Empire Overview (`empire-overview/debug.ts`)   | Send Resources cũ                                              | IkaEasy V4 (`js/utils.js`, `addToLeftMenu`)                    |
| --------------------- | ---------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| Class của `<li>`      | `expandable slot99 empire_Menu`                | `expandable ika-send-menu`; sau đó thử thêm `slot98` — vẫn lỗi | `slot<số li đang có> ikaeasy_slot` — **không có `expandable`** |
| Vị trí                | `.after()` ngay sau `.expandable` cuối         | `appendChild` cuối `ul` → **sau** `slot99`                     | đầu hoặc cuối `ul`                                             |
| Thời điểm             | lúc bundle được nạp (top-level của `debug.ts`) | trong `start()`                                                | khi module khởi động                                           |
| Trượt ra khi rê chuột | của game                                       | của game                                                       | CSS riêng (`css/ikaeasy.css`, `translateX`)                    |

`slot99` có từ script gốc (`legacy/Quản lý Ika Perseus -VN- V2.js:145`), không có comment; nhiều khả năng chỉ là số lớn để không trùng `slot1…slotN` của game. Capture `tools/output/output5.json` cho thấy chính game có một mục **không có số slot**: `<li class="expandable transportLauncher">` "Transport" — tức số slot không bắt buộc.

**Đo trên game (03/10, người dùng chạy trong console, cả hai script bật, ở city view, mỗi lần một lệnh rồi F5; sau mỗi lệnh gửi hàng tay và xem header):**

| Lệnh | Mục chèn thêm                                                     | Header  |
| ---- | ----------------------------------------------------------------- | ------- |
| A    | `<li class="expandable slot98">`, **cuối** `ul` (sau `slot99`)    | ❌ hỏng |
| B    | `<li class="slot<số li> ikaeasy_slot">` (kiểu IkaEasy), cuối `ul` | ✅ đúng |
| C    | `<li class="expandable slot98">`, **trước** `slot99`              | ❌ hỏng |

**Kết luận:** thêm một mục **`expandable`** lạ là hỏng, bất kể vị trí và số slot. Mục **không có `expandable`** thì không hỏng. Chưa giải thích được vì sao mục `slot99` (cũng `expandable`) của Empire Overview không làm hỏng — có thể do nó được chèn sớm hơn, trước khi game dựng menu; không cần biết để làm, nên dừng ở đây. Probe `cityMenu` viết ở lượt trước **không cần chạy nữa**.

**Sửa:**

| Thay đổi                                                                                                                                                                                                                                       | Ở đâu                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `buildLauncher`: có `.menu_slots` → chèn `<li class="slot<số li đang có> ika-send-menu">` vào **cuối**, ảnh `cdn/all/both/minimized/transport.png` (`MENU_ENTRY_ICON`), chữ "Send Resources"; bấm vào bật/tắt panel. **Không có `expandable`** | `send-resources/ui/panel.ts` |
| Không có `.menu_slots` → nút cố định góc dưới trái như trước (người dùng chọn giữ làm dự phòng)                                                                                                                                                | `send-resources/ui/panel.ts` |
| Hiệu ứng trượt ra khi rê chuột của IkaEasy (`width: 199px; translateX(-146px)`, hover `translateX(0)`, cả bản RTL) vì hiệu ứng của game chỉ áp cho mục `expandable` (`menuEntryStyles`)                                                        | `send-resources/ui/panel.ts` |
| `SEL.menuSlots` thêm lại (đã xoá ở review 25/09 vì không còn dùng)                                                                                                                                                                             | `core/ikariam/selectors.ts`  |

**Test** (`ui/panel.test.ts`): test REGRESSION cũ "không thêm gì vào menu" và test "luôn có nút cố định" được thay bằng bốn test: mục menu **không có `expandable`**, là `slot2` (sau hai mục của game), các mục của game không đổi; có menu → không có nút cố định; không có menu → có nút cố định; bấm mục menu → bật/tắt panel. Thêm lại `expandable` vào mục menu: test REGRESSION **đỏ**.

**Cần thử trên game (sau khi build):** gửi hàng tay → header cập nhật (lần này với code thật, không phải lệnh console); icon hiện đúng; rê chuột thì mục trượt ra như các mục khác. CSS dựa vào `#container #leftMenu .slot_menu` như IkaEasy — capture có `#js_viewCityMenu.slot_menu`, còn `#leftMenu` thì **chưa capture** để xác nhận.

#### 2. Panel luôn hiển thị như board Empire Overview

Trước: cửa sổ Send Resources luôn **đóng** sau mỗi lần tải trang (`root.hidden = true` trong `createWindow`), phải bấm nút góc mỗi lần. Board Empire Overview thì nhớ `settings.window.visible` và mở lại.

| Thay đổi                                                                                                                                                                                                                                                                                          | Ở đâu                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Hai tùy chọn mới của `createWindow`: `rememberOpen` (lưu đang mở/đóng, cần `store`) và `openByDefault` (mở khi chưa lưu gì). Lưu ở `ikaWindowOpen_<id>` trong store của tài khoản, cạnh vị trí `ikaWindow_<id>` sẵn có — như vị trí, **không** vào bản export (theo máy, không theo dữ liệu chơi) | `core/ui/window.ts`          |
| Panel bật cả hai: lần đầu **mở**; sau đó giữ trạng thái lần cuối                                                                                                                                                                                                                                  | `send-resources/ui/panel.ts` |

**Người dùng chọn:** giữ cả **×**, **Esc**, **Space** và nút góc; mọi cách mở/đóng đều được lưu. **Thay bằng §2.AC (26/10, người dùng chọn):** cửa sổ luôn hiện — bỏ ×, Esc và mục menu chỉ thu / mở.

**Không dùng lại `isSendResourceHidden`** (key của bản gốc, có trong bảng export): CSS của Send Resources dùng chính cờ đó để ẩn **`#empireBoard`** (`ui/styles.ts`), nên ghi vào nó thì đóng panel sẽ làm board Empire Overview biến mất ở lần tải sau.

**Test:** `core/ui/window.test.ts` (4: mở lần đầu; đóng → lần sau vẫn đóng; mở lại → lần sau mở; cửa sổ không bật `rememberOpen` không lưu gì). `ui/panel.test.ts`: 4 test cũ giả định panel bắt đầu đóng được sửa theo hành vi mới, thêm 1 (đóng → tải lại vẫn đóng). Tính năng mới — không có bản cũ để thấy đỏ. Test bật/tắt bằng nút góc từ phần 1 trở đi chạy bằng mục menu (có menu thì không còn nút góc).

**Đã biết:** Space vẫn bật/tắt **cả hai** board cùng lúc (cả hai script bắt phím này), như trước.

#### 3. Thời gian nâng cấp: buff server và Chronos' Forge

**Người dùng muốn:** hai thứ giảm thời gian xây được tính vào thời gian nâng cấp — buff giảm thời gian xây của server (cố định theo tài khoản, người chơi tự nhập) và Chronos' Forge.

**Công thức (người dùng chốt):** `giây = round(thời gian gốc × (1 − buff) × 0,8^cấp Forge × (1 + chính thể))`, rồi × 1000 ra mili-giây. Giữ hệ số chính thể (Aristocracy −20%, còn lại 0) — người dùng chọn giữ. Làm tròn **tới giây gần nhất** (`Math.round`), sau cả ba hệ số.

**Chronos' Forge — số đo, không đoán:** cột "Construction time reduction" trong trang Help của game (`docs/wiki/building-help-chronosForge-35.json`) là −20% / −36% / −48,8% / −59,04% / … / −89,263% (cấp 10) — đúng bằng `1 − 0,8^cấp`. Không phải 1%/cấp, không có trần 50% như công trình giảm giá. **Phạm vi** (người dùng chốt): mọi công trình **trong town có Forge, trừ chính Forge** — khớp đoạn trích trang wiki Patch 14.0.0 trong kết quả tìm kiếm; trang gốc không đọc được (fandom trả HTTP 402).

| Thay đổi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ở đâu                                                                                                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cột **"Build time -%"** trong bảng Account của panel Send Resources, mỗi tài khoản một ô, phần trăm (`36` = 36%). **Bình thường chỉ hiện chữ** (`<span>`, `BUILD_TIME_BUFF_VALUE_CLASS`) kèm nút **✎**. Bấm ✎ → chữ được thay bằng ô input (`BUILD_TIME_BUFF_CLASS`), nút thành **✓**. Bấm ✓ → lưu, ô input biến mất, chữ mới hiện lại, nút về ✎. Rời ô mà không bấm ✓ thì **không** lưu. Ô trống = 0; chữ, số âm, ≥ 100 → toast, giữ số cũ, **ô input vẫn mở** để sửa. Ô input kiểu **text** (`inputmode="decimal"`): ô `number` biến "abc" thành chuỗi rỗng, tức âm thầm xoá buff. ✎ và ✓ là action của dispatcher chung (`account.editBuildTimeBuff`, `account.saveBuildTimeBuff`), mang `data-ika-account` | `features/summary-account.ts` (`setBuildTimeBuff`, `editBuildTimeBuff`, `saveBuildTimeBuff`, `buildTimeBuffCell`), `app.ts` (đăng ký hai action), `messages.ts` (`ACCOUNT_SUMMARY.buildTimeBuff*`, tooltip ✎/✓), `types.ts` (`AccountSummary.buildTimeBuffPercent`) |
| Bảng vẽ lại mỗi 10 s; **không** vẽ lại khi trong bảng còn ô input buff đang mở, để không mất số đang gõ. ✓ gỡ ô input **trước** khi vẽ lại, nếu không bước vẽ lại cũng bị chặn                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `features/summary-account.ts`, `renderSummary`                                                                                                                                                                                                                      |
| Board đọc buff qua `localStorage` (hai script không chung module): `accountBuildTimeBuff(tài khoản)` đọc `listAccount`, trả phân số (36 → 0,36), số không hợp lệ hoặc không có → 0. Tên key thành hằng chung `ACCOUNT_LIST_KEY`; `KEY.listAccount` của Send Resources dùng chính hằng đó                                                                                                                                                                                                                                                                                                                                                                                                                       | `core/storage.ts`, `send-resources/state.ts`                                                                                                                                                                                                                        |
| `getUpgradeCost`: thời gian theo công thức trên. Forge tìm bằng `getBuildingFromName(CHRONOSFORGE)` của town; bỏ qua khi công trình đang tính là chính Forge. Hằng `CHRONOS_FORGE_TIME_FACTOR_PER_LEVEL = 0.8`. Tên tài khoản lấy từ `accountName` của `empire.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                             | `empire-overview/models/building.ts`                                                                                                                                                                                                                                |

**Người dùng chọn chỗ nhập:** bảng Account của Send Resources (không phải tab Settings của board), dù như vậy board phải đọc dữ liệu của Send Resources. Tài khoản phải có dòng trong bảng mới có ô — dòng của tài khoản hiện tại được tạo lúc Send Resources khởi động (`updateCurrentAccount`). Không có Send Resources thì board coi buff là 0.

**Không đổi:** phép chia 3 cho `s201`/`s202` trong tooltip (`render.ts`, `serverTyp`) — người dùng không nhắc tới, giữ nguyên. `bon` (research giảm chi phí) vẫn không đụng tới thời gian.

**Test:**

- `empire-overview/models/building.test.ts` (7): không có gì → đúng số giây của bảng; buff 36% → 165 s (258 × 0,64 = 165,12); buff không hợp lệ bị bỏ qua; Forge cấp 2 → 165 s; Forge không giảm chính nó; buff + Forge + Aristocracy → 106 s (105,68); làm tròn xuống (232,2 → 232) và lên (180,6 → 181). Đưa `building.ts` về `HEAD`: 3 test (buff, Forge, kết hợp) **đỏ**; bỏ `Math.round`: 4 test **đỏ**. Ba test xanh trên code cũ là cố ý — chúng giữ cho bản sửa không áp nhầm.
- `core/storage.test.ts` (3): phần trăm → phân số theo đúng tài khoản; 0 khi không có bảng/dòng/số; 0 khi số ngoài 0–100 hoặc là chuỗi.
- `app.test.ts` (6, nhóm "the account table's build time buff"): chỉ hiện chữ, ✎ mới có ô input và nút thành ✓; ✓ lưu → board đọc 0,36, chữ hiện 36, nút về ✎; chưa bấm ✓ thì không lưu (kể cả có sự kiện `change`); "abc" và "100" bị từ chối, giữ số cũ, có toast, ô input vẫn mở; ô trống → 0; ô đang mở qua lần vẽ lại 10 s vẫn giữ số đang gõ. Test bấm nút bằng cách gọi action mà nút đang mang (`actions[button.dataset.ikaAction]`), vì `app.test.ts` không cài dispatcher thật. Hành vi mới, không có bản cũ để thấy đỏ. Lần đầu chạy, test "✓ rồi hiện chữ" đỏ thật: `renderSummary` thấy ô input còn mở nên bỏ qua vẽ lại — đã sửa bằng cách gỡ ô trước.

**Rủi ro, chưa kiểm chứng:**

- Game làm tròn thời gian thế nào (round, floor hay ceil) chưa đo; chọn round theo yêu cầu "làm tròn theo giây".
- Thứ tự áp buff/Forge/chính thể là theo công thức người dùng đưa, chưa đối chiếu với thời gian game hiển thị.
- Board chỉ biết cấp Forge khi đã có dữ liệu công trình của town đó.

**Cần thử trên game:** ✎ → nhập buff → ✓ trong bảng Account; tooltip thời gian trên tab Build của board khớp thời gian game hiện ở town có và không có Chronos' Forge; nâng chính Forge thì thời gian không bị giảm; tải lại trang → panel Send Resources giữ trạng thái mở/đóng.

**Ngoài lượt này:** `src/send-resources/features/barbarian.ts` có một thay đổi chưa commit **không do lượt này làm** (`annotate(SEL.barbarianVillageResources, false)` → `true`) — để nguyên, chờ người dùng. **04/10:** người dùng xác nhận là thay đổi của họ, commit riêng `3f8a51b` (§2.S phần 4).

### 2.N Bug Report lưu file, `createPopup`, báo nhầm `[tên, null]` (03/10/2026)

**Commit `32fe3ba` (docs `ec3fdc4`, 04/10); lúc viết thì chưa commit. Có trong `dist/` build 03/10 22:54 (đã grep), chưa thử trên game bản cuối** — file bug report 14:10 đến từ một bản build giữa chừng (đã lưu file và có `gameData`). Người dùng yêu cầu từng bước. 34 file, 560 → 567 test, typecheck (cả cấu hình strict) và prettier sạch.

#### 1. Nút Bug Report

**Người dùng muốn:** bấm nút là tự lấy các dữ liệu đang chờ từ game (§2.A, §2.D) thay vì gõ lệnh console; sau đó (vì report dán vào chat bị cắt ở 50.000 ký tự, mất phần cuối) là **lưu ra file JSON**; sau đó nữa là **xoá lỗi đã ghi** — người dùng chọn "lưu file rồi mới xoá", không phải "xoá rồi mới lưu" (cách đó luôn ra danh sách lỗi rỗng).

| Thay đổi                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ở đâu                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Luôn lưu, kể cả khi chưa có lỗi nào (trước: báo "No bugs recorded" rồi thôi)                                                                                                                                                                                                                                                                                                                                                                         | `send-resources/app.ts`, action `bug.report`                               |
| File `ikariam-bug-report-<tài khoản>-<ngày-giờ UTC>.json` qua `downloadJson` sẵn có (dùng chung với Export Data); `timestampedFilename` nhận thêm tiền tố. Không copy clipboard nữa                                                                                                                                                                                                                                                                  | `app.ts` (`BUG_REPORT_FILE_PREFIX`), `ui/data-transfer-ui.ts`              |
| Nội dung = bug report cũ + **`gameData`**: `createPopupSource` (source `ikariam.createPopup`, ≤ 20.000 ký tự — không script nào bọc hàm này, nên đọc khi script đang chạy vẫn là bản của game) và `shipmentForm` (đúng các trường của lệnh console §2.A: `present`, `url`, `wineFieldForm` — HTML của form quanh `#textfield_wine`, ≤ 20.000 ký tự — và `visibleControls`, ≤ 200). Mỗi phần thu riêng trong `try`, phần lỗi không làm hỏng cả report | `send-resources/diagnostics.ts` (`captureGameData`, `exportFullBugReport`) |
| `visibleControls` **bỏ control của chính script** (cửa sổ panel, nút mở panel, hộp thoại Settings): ở file đầu tiên chúng chiếm gần hết danh sách                                                                                                                                                                                                                                                                                                    | `diagnostics.ts` (`OWN_CONTROLS`)                                          |
| Lưu xong thì `clearBugs()`: lần bấm sau chỉ còn lỗi mới phát sinh                                                                                                                                                                                                                                                                                                                                                                                    | `app.ts`                                                                   |
| Toast: tên file, số lỗi ("…, then cleared them"), `createPopup` lấy được hay "not readable", form gửi hàng lấy được hay hướng dẫn mở Trading Port → "Transport goods" → bấm lại. Chuỗi cũ `nothingToReport`, `clipboardUnavailable` đã xoá                                                                                                                                                                                                           | `messages.ts` (`BUG_REPORT.saved`)                                         |
| Lệnh console `ikaBugReport()` trả về bản đầy đủ như nút (không lưu file, không xoá)                                                                                                                                                                                                                                                                                                                                                                  | `diagnostics.ts`                                                           |

**Test** (`app.test.ts`, nhóm "Bug Report", 6): tên file và toast; lưu khi chưa có lỗi, có `createPopupSource`, báo form không có; thu form và chỉ đúng ba control của game (control bị ẩn và nút của panel đều bị loại); báo khi không đọc được `createPopup`; `ikaBugReport()` trả bản đầy đủ; xoá lỗi sau khi lưu và lần sau ra rỗng. Test chặn `downloadJson` bằng mock một phần `./ui/data-transfer-ui`. Đã thấy đỏ: `app.ts` ở `HEAD` (4–5 test), bỏ dòng `clearBugs()` (1), bỏ bộ lọc `OWN_CONTROLS` (1).

#### 2. §2.D — `createPopup` (xong)

File đầu tiên (`tools/output/ikariam-bug-report-Smalldevil-2026-10-03-14-10-08.json`) có source: `r(e, t, o, a, n)` — `e` id popup, `t` tiêu đề, `o` HTML hoặc mảng `[message, links, nút 1, nút 2]`, `a` **loại popup** (so với `ikariam.PopupController.TYPE_BUBBLE` — bong bóng thông báo — và `TYPE_HEAVY` — có nền mờ modal; khác thì là popup thường), `n` **class CSS thêm** (`"popupMessage " + n`; `null` thì không thêm). Giá trị số của các hằng `TYPE_*` chưa đọc được (IkaEasy truyền `1`) — không cần để sửa.

| Thay đổi                                                                                                                                  | Ở đâu                                       |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `arg4` → `popupType` (`unknown`), `arg5` → `className` (`string \| null`), `html` → `content`; comment ghi nghĩa từng tham số theo source | `core/ikariam/globals.ts`                   |
| Chỗ gọi truyền `null, null` thay cho `"???", "class"`: vẫn popup thường, bỏ class vô nghĩa tên `class` (không CSS nào dùng nó — đã grep)  | `send-resources/ui/dialogs.ts`, `openPopup` |

**Test:** `app.test.ts` ("Start asks which source…") kiểm tra tham số 4, 5 là `null, null`; đưa về `"???", "class"` thì **đỏ**.

#### 3. Empire Overview không còn báo nhầm `[tên, null]`

File đầu tiên chỉ có một lỗi, x3: `Malformed ajaxResponse entry` với entry `["ingameCounterData", null]`. Đó là dạng bình thường của game — ngày 02/10 đã đo được response đổi town mang `updateBacklink`, `popupData`, `removeIngameCounterData`, `ingameCounterData` đều `null`. Code bỏ qua entry đó đúng cách nhưng vẫn ghi lỗi, nên mỗi lần đổi town thêm rác vào report.

**Sửa:** `game-api.ts` bỏ qua `[chuỗi, null]` (đúng 2 phần tử) **không ghi lỗi**. Dạng sai thật (không phải mảng, `["updateBackgroundData"]` thiếu dữ liệu…) vẫn ghi như cũ — test REGRESSION cũ vẫn xanh.

**Test:** `startup.test.ts` (1): response có `popupData` và `ingameCounterData` là `null` → không có bản ghi "Malformed", entry tốt vẫn chạy. Tắt nhánh mới thì **đỏ**.

#### 4. Đổi town sang M-Eretria không tới nơi — người dùng báo tạm ok 04/10 (§2.Q)

**Cập nhật 03–04/10 (§2.O phần 1):** đã tìm ra vì sao runner không bỏ task (`console.error` không phải hàm trên trang game) và đã sửa; câu lỗi bỏ số giây; Bug Report kèm log. **Vì sao đổi town không tới nơi thì vẫn chưa rõ.**

**Người dùng dán hai bug report** (bản cũ, trước khi nút lưu file; đều bị cắt ở 50.000 ký tự). Gần như toàn bộ là một lỗi của Auto Build (task "Academy 12" ở M-Eretria):

`The switch to "M-Eretria" sent Ns ago did not land (now in "W-Athens") - not sending it again` (nhóm trước: `now in "M-Syracuse"`)

- `totalOccurrences` 901 rồi 928. Câu báo lỗi **có số giây**, nên mỗi giây là một fingerprint mới: 50 chỗ của bug reporter bị lấp, lỗi cũ hơn bị đẩy ra, report quá dài. **Đề xuất (chưa được chọn):** bỏ số giây khỏi câu, đưa vào ngữ cảnh.
- Cùng một task (`upgradeBuilding-mupyiset-1`, rồi `…muq23y3h-1`) ném lỗi **mỗi giây, liên tục 7–12+ lần**, trong khi runner bỏ task sau 5 lần liên tiếp (`maxConsecutiveErrors`, đếm trong bộ nhớ). Chỉ giải thích được nếu **trang tải lại khoảng mỗi giây** (bộ đếm mất theo) hoặc có **hai runner**. Không phân biệt được từ report.
- URL ở bản đầu: `?view=city&oldBackgroundView=island&…` **không có `cityId`** — không phải link `?view=city&cityId=<đích>` mà game tải sau khi đổi town (02/10); giống một lần từ island view về. Không rõ có phải người chơi tự bấm.
- Bản sau và file 14:10: URL `?view=city&cityId=297042&currentCityId=297042`, và `#changeCityForm` ghi "M-Eretria" — **lần đổi town tới M-Eretria cuối cùng đã tới nơi**.
- **Thứ còn thiếu để chẩn đoán là log** (`Going to town …`, `Back to the town view: …`, `This tab now runs…`) — bug report không kèm log. **Đề xuất (chưa được chọn):** kèm ~200 dòng log vào Bug Report.

**Ngoài lượt này:** `barbarian.ts` vẫn có thay đổi chưa commit không do lượt nào làm — để nguyên. **04/10:** commit riêng `3f8a51b` (§2.S phần 4).

### 2.O Runner, câu lỗi, log trong Bug Report, cảng biển (03–04/10/2026)

**Commit `32fe3ba` (docs `ec3fdc4`, 04/10); lúc viết thì chưa commit. Chưa build, chưa thử trên game.** Người dùng chọn cả bốn việc sau khi đọc hai file Bug Report. 34 file, 567 → 569 test, typecheck (cả cấu hình strict) và prettier sạch (trừ ba file test lệch sẵn từ trước: `http.test.ts`, `transport-buttons.test.ts`, `town-cache.test.ts`).

#### 1. Từ hai file Bug Report (03/10, 23:04 và 23:06 giờ máy)

`tools/output/ikariam-bug-report-Smalldevil-2026-10-03-16-04-51.json` và `…-16-06-58.json`.

- **`console.error` không phải hàm trên trang game.** File 23:06 có `TypeError: console.error is not a function` x84, stack trỏ vào `TaskRunner.tick` của Send Resources, đúng nhịp mỗi giây của lỗi đổi town. Nhánh `catch` của runner gọi `console.error(e)` → tự ném → đoạn đếm lỗi liên tiếp và bỏ task sau 5 lần **không bao giờ chạy**. Đây là lý do task "did not land" bị thử lại mỗi giây mãi (§2.N phần 4). `console.log` thì vẫn chạy — chính `createPopup` của game dùng nó. Send Resources chạy `@grant none`, tức dùng chung `console` của trang.
- **Đổi town sang M-Eretria, lần này:** 23:05:34 gửi form → 23:05:36 trang ở **W-Athens**, lỗi mỗi giây 30 s → 23:06:04 gửi lại → **không có reload nào trong 15 s** (`gotoTown(M-Eretria): timed out after 15000ms`). URL cuối `?view=city&oldBackgroundView=city&…` **không có `cityId`**. Hàm bọc `cAjaxHandlerCallFromForm` của Empire Overview đã được kiểm: subscriber duy nhất của `formSubmit` thoát ngay vì không có `ikariam["changeCityFormSubmitted"]` — không chặn gì. **Nguyên nhân vẫn chưa rõ**; cần file Bug Report có log (phần 3).
- **Bản userscript đang cài cũ hơn `dist/` 22:54:** file 23:04 vẫn liệt kê nút của panel trong `visibleControls` (bộ lọc `OWN_CONTROLS` chưa có) và Empire Overview vẫn báo `Malformed … [name, null]` x255 — cả hai đã sửa trong bản `dist/` đó.
- **Form gửi hàng đã bắt được** (file 23:04, `present: true`) — phần 4.
- Hai lỗi `Script error.` (uncaught, mỗi script một): lỗi cross-origin không có chi tiết, bỏ qua.

#### 2. `console` an toàn, và câu lỗi "did not land" không có số giây

| Thay đổi                                                                                                                                                                                                                                                                            | Ở đâu                          |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `writeToConsole(level, …args)`: gọi `console[level]` nếu là hàm, không thì `console.log`, không thì thôi; không bao giờ ném. `logInfo` cũng đi qua nó                                                                                                                               | `core/logger.ts`               |
| Runner gọi `writeToConsole("error", e)` thay cho `console.error(e)`                                                                                                                                                                                                                 | `core/task-queue.ts`           |
| Các `console.warn` của core và Send Resources đi qua nó: `bug-report.ts`, `storage.ts` (JSON hỏng — trước đây có thể ném ngay trong `getJSON`), `ship-capacity.ts`, `ui/actions.ts`. `empire.ts` của Empire Overview (sandbox) và `extension/content.ts` (content script) không đổi | các file trên                  |
| "did not land" thành `The switch to "X" did not land (now in "Y") - not sending it again`; số giây chuyển sang dòng log `The switch to "X" was sent Ns ago` ngay trước khi ném                                                                                                      | `send-resources/navigation.ts` |

**Test:** `task-queue.test.ts` — `console.error` không phải hàm, handler ném mãi → task vẫn bị bỏ sau đúng 3 lần (`maxConsecutiveErrors: 3`); đưa `console.error(e)` trở lại thì **đỏ**. `navigation.test.ts` — lỗi sau 2 s và sau 17 s ra cùng một câu; đưa số giây trở lại câu thì **đỏ**.

#### 3. Bug Report kèm log

File có thêm `log`: **200 dòng log gần nhất, mới nhất trước**, đọc từ `localStorage` (`loggerInfo`) nên có cả dòng của những lần tải trang trước (`recentLogLines` trong `core/logger.ts`, `MAX_REPORT_LOG_LINES` trong `send-resources/diagnostics.ts`). Log là thứ bản ghi lỗi không cho thấy: thứ tự `Going to town …`, `Back to the town view: …`, reload, qua nhiều lần tải trang.

**Test:** `app.test.ts` — 250 dòng log → file có đúng 200, dòng mới nhất đầu. Tính năng mới, không có bản cũ để thấy đỏ.

#### 4. §2.A — cảng biển (xong trong code)

**Đo từ file 23:04** (form mở cho M-Corinth):

- Form: `<form onsubmit="checkTransporterForm();return false;" id="transportForm" method="POST">`, ô ẩn `action=transportOperations`, `function=loadTransportersWithFreight`, **`destinationCityId=297035`**, `islandId`, `oldView`, `position`, `avatar2Name`, `city2Name`, `type`, `activeTab`, `transportDisplayPrice`, `usedFreightersShips` (`#use_freighter_ships`), `capacity` (`#textfield_capacity`), `max_capacity`, `jetPropulsion` (`#textfield_jet`).
- Ô hàng: `#textfield_wood` (`cargo_resource`), `#textfield_wine` (`cargo_tradegood1`), `#textfield_marble` (`…2`), `#textfield_glass` (`…3`), `#textfield_sulfur` (`…4`). Mỗi ô có `#slider_<tên>_min/max` (`a.setMin`/`a.setMax`) và các nút ±620 của Send Resources.
- Tàu: `#textfield_premium`, `#selectedTransportersInput` (`normalTransportersMax`, lúc đó 223), `#selectedFreightersInput`, `#slider_freighters_max`, `#transporterCount`, `#freightersCount`.
- Nút gửi: `input#submit.button.action_bubble`, `value="Transport goods"`.
- Bên dưới là form trade route (`#tradeRouteTime`, `#js_tradeRouteButton`).
- `wineFieldForm` bị cắt ở 20.000 ký tự (giới hạn của capture); phần còn lại có trong `visibleControls`.

**Kết luận:** mọi selector cũ của form (`#textfield_*`, `#submit`, `#slider_freighters_max`, `.setMax`) **vẫn đúng**. Chỉ bước chọn town đích là hỏng, và game đặt town đích bằng chính view `?view=transport&destinationCityId=<id>` — link của `a.action_transport` trong `#js_transportPanel` (`onclick="ajaxHandlerCall(this.href)"`).

| Thay đổi                                                                                                                                                                                                                                                                                                                                                                                                                   | Ở đâu                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `openShipmentForm(destination)`: city id = `selectvalue` của dropdown; gọi `ajaxHandlerCall("?view=transport&destinationCityId=<id>")` của trang; đợi `#transportForm input[name="destinationCityId"][value="<id>"]` (`SHIPMENT_FORM_TIMEOUT_MS` = 15 s). Form mở cho town khác thì không bao giờ được điền (hết giờ → ném; chưa nhập gì nên ném là an toàn). Không có city id, hay trang không có `ajaxHandlerCall` → ném | `send-resources/navigation.ts`               |
| `townHasPort()` thay `openPort()`: cùng phép kiểm (`port`, rồi `constructionSite`, ở `#position1`/`#position2`) nhưng **không bấm**                                                                                                                                                                                                                                                                                        | `navigation.ts`                              |
| `handleSendResource`: về town view → `townHasPort` (không có → `defer`) → `openShipmentForm` → điền như cũ. Sau khi bấm gửi: đợi `#transportForm` biến mất (≤ 5 s, `.catch`, không bao giờ ném) thay cho đợi `.cities.clearfix`                                                                                                                                                                                            | `features/send-resources.ts`                 |
| **Xoá** `SEL.dockCities`, `SEL.cityPositionLink`, `openPort`, `clickDestinationTown`, `adjustDestinationIndex` — thay hẳn, không giữ dự phòng (quyết định cũ của §2.A). Thêm `SEL.shipmentForm`, `SEL.shipmentDestination(id)`                                                                                                                                                                                             | `core/ikariam/selectors.ts`, `navigation.ts` |

**Lựa chọn trong lúc làm:** gọi thẳng `ajaxHandlerCall` chứ không bấm `a.action_transport` trong panel — cùng một lời gọi, nhưng không phụ thuộc panel có liệt kê town đó hay không. Người dùng đã duyệt hướng "mở `?view=transport&destinationCityId=<id>`".

**Test:**

- `navigation.test.ts`: bỏ 4 test `adjustDestinationIndex` và 5 test `openPort`; thêm 3 test `townHasPort` (tìm thấy mà không bấm; nhận cảng đang xây; không có cảng) và 4 test `openShipmentForm` (gọi đúng URL với city id; không chấp nhận form của town khác — hết giờ; không có `ajaxHandlerCall` → ném, không gửi gì; dropdown không có city id → ném).
- `send-resources.test.ts`: dựng lại game giả — town view có cảng, form do `ajaxHandlerCall` vẽ với ô `destinationCityId`, sau khi gửi về town / còn form / chỗ khác. Thêm 1 test: town không có cảng → `defer`, không gọi gì. Chạy với `send-resources.ts`, `navigation.ts`, `selectors.ts` ở `HEAD`: **8/13 đỏ** — đúng những test có tới bước form.

**Kết quả 04/10 (§2.Q): người dùng báo tạm ok.** **Cần thử trên game:** cài lại cả hai userscript; Transport Settings → một lượng **nhỏ** → Start Timer của Transport → hàng đi đúng town đích, log có `Sent N …`. Lỗi thì bấm Bug Report (giờ có log).

### 2.P Bảy việc nhỏ (04/10/2026)

**Commit `32fe3ba` (docs `ec3fdc4`, 04/10); lúc viết thì chưa commit. Chưa build, chưa thử trên game.** Người dùng duyệt danh sách "việc nhỏ chưa xếp lịch" (giữ lại nút Crawl Building — còn cần crawl). 569 → 578 test. Mỗi việc có test đều đã thấy **đỏ** khi tạm làm hỏng đúng chỗ đó.

| #   | Việc                 | Thay đổi                                                                                                                                                                                                                                                                                                                                   | Ở đâu                                                                                   |
| --- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| 1   | Nhãn tài nguyên      | Bảng Transport Settings hiện "Crystal" thay vì `glass` (`resourceLabel`). Hộp thoại Auto Wine và phần xem trước dùng `DURATION.unknown` và `DURATION.hoursToTenths` (mới) thay cho `"—"`, `"h"` viết thẳng                                                                                                                                 | `ui/dialogs.ts`, `messages.ts`                                                          |
| 2   | Nút Close thừa       | Bỏ khỏi Auto Build Settings; Save vẫn đóng hộp thoại. **Đã đảo lại ở §2.R: nút Close có lại**                                                                                                                                                                                                                                              | `ui/dialogs.ts`                                                                         |
| 3   | `needingShip`        | `Math.ceil` thay `Math.round`: 1.200 hàng / 500 → 3 tàu (trước: 2)                                                                                                                                                                                                                                                                         | `features/barbarian.ts`                                                                 |
| 4   | Một tháng            | 2.592.000 s (30 ngày) thay 2.520.000 s, ở **cả hai** bộ định dạng                                                                                                                                                                                                                                                                          | `core/format.ts` (`TIME_FACTORS`), `empire-overview/utils.ts` (`FormatTimeLengthToStr`) |
| 5   | ▶ và dòng trạng thái | `TaskRunner.currentTaskId`: task đang chạy; giữa hai tick là task tick sau sẽ chọn (bỏ qua loại bị `retry` chặn và loại `allowsType` không cho); runner dừng → `null`, không có ▶. Queue view lấy qua `setCurrentTaskSource` (mặc định vẫn là đầu queue cho tới khi app đăng ký); dòng trạng thái `describeCurrentTransfer(currentTask())` | `core/task-queue.ts`, `ui/queue-view.ts`, `app.ts`, `features/send-resources.ts`        |
| 6   | "Warning wine"       | Người dùng chọn **"một lần mỗi town, tới khi hết cảnh báo"**: `wineWarnedCityIds` (trong bộ nhớ) — tụt dưới ngưỡng thì báo và ghi nhớ; lên lại trên ngưỡng (hoặc rượu thôi giảm) thì xoá; tải trang thì rỗng                                                                                                                               | `empire-overview/render.ts`                                                             |
| 7   | Phím Space           | Người dùng chọn **"Space chỉ cho Empire Overview"**: bỏ khỏi `registerHotkeys` của Send Resources. Panel mở bằng mục menu (`togglePanel`), đóng bằng × / Esc                                                                                                                                                                               | `app.ts`, `ui/panel.ts`                                                                 |

**Test:** `app.test.ts` (bảng Transport Settings hiện "Crystal"; Space không bật/tắt panel), `format.test.ts` (30 ngày = "1M", 29 ngày 5 giờ = "29D 5h" — so sau `trim()` vì bộ định dạng vẫn đệm khoảng trắng như bản gốc), `task-queue.test.ts` (4: `currentTaskId` khi dừng, khi đang chạy, bỏ qua shipment bị `retry`, bỏ qua loại không được chạy), `queue-view.test.ts` (▶ theo nguồn, không ▶ khi `null`), `startup.test.ts` (báo một lần qua nhiều lần làm mới, báo lại sau khi lên trên ngưỡng — helper `renderWine` sửa để đếm mọi toast từ trước response; bản cũ xoá toast giữa hai lần vẽ nên ngầm dựa vào toast lặp). Việc 2 và 3 không có test (`barbarian.ts` chưa có file test).

**Chú ý khi commit:** `barbarian.ts` có cả sửa `Math.ceil` này lẫn thay đổi `annotate(…, false)` → `true` không do lượt nào ở đây — tách khi commit. **Đã làm 04/10:** `Math.ceil` vào `32fe3ba`; thay đổi `annotate` là của người dùng (Barbarian Village hiện số tàu + 1 như Barbarian Fleet), commit riêng `3f8a51b` theo yêu cầu.

### 2.Q Thử trên game (04/10/2026)

**Người dùng thử với `dist/` build 04/10 09:09** (có đủ tới §2.P — đã grep, xem khối trạng thái đầu file). Danh sách thử là danh sách "cần thử trên game" của các mục dưới, gửi người dùng cùng ngày, gộp theo nhóm:

| Nhóm                        | Mục                                                                                                                                      |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Cảng biển                   | §2.A (§2.O phần 4): gửi một lượng nhỏ qua Transport Settings + Start Timer của Transport                                                 |
| Runner                      | §2.O phần 2: task lỗi bị bỏ sau 5 lần, không lặp mỗi giây                                                                                |
| Auto Build                  | §2.E lỗi 3, 4 (đã thay bằng §2.L phần 5), 6; §2.F (vòng, `needingShip`)                                                                  |
| Panel, hộp thoại, nhiều tab | §2.G (khoá tab, sọc kho đầy, footer), §2.H, §2.I (bố cục ô số, toast, board 5 town + cuộn, "Warning wine")                               |
| Runner và queue             | §2.J (cần bật cả hai timer), §2.K (↑/↓, Start/Save của Auto Wine), §2.L (tồn kho ít, ô số 0, timer theo loại, chuỗi, đổi town bằng form) |
| Mục menu, thời gian xây     | §2.M (header sau khi gửi tay, buff ✎/✓, Chronos' Forge)                                                                                  |
| Số liệu công trình          | U/V (chi phí so với game, giảm giá tối đa 64%, `maxLevel` tô xám nhưng vẫn bấm được, sức chứa và hài lòng không đổi ở cấp ≤ 50)          |
| Bảy việc nhỏ                | §2.P                                                                                                                                     |

**Kết quả, nguyên văn người dùng:** "Thử trên game" và "Chờ dữ liệu" (lỗi đổi town sang M-Eretria) — **"cả 2 tạm ok"**.

**Ghi nhận đúng mức:**

- "Tạm ok" là đánh giá chung của người dùng. Không có file Bug Report hay log đi kèm, và không có báo cáo riêng cho từng mục trong bảng trên — nên không mục nào ở đây được coi là **đã đo**, chỉ là **người dùng thấy ổn**.
- Lỗi M-Eretria: không tái hiện trong lần thử này. **Nguyên nhân gốc chưa từng được xác định** (§2.O phần 1). Nếu gặp lại: bấm Bug Report ngay lúc đó (file giờ có log), chép vào `tools/output/`.
- Những điểm "chưa kiểm chứng" ghi riêng ở từng mục (ví dụ §2.I phần 4: thanh cuộn ngang, kéo-thả khi đang cuộn, viền lệch 1–2px; `townHasPort` với shipyard đang xây — handover §7) vẫn giữ nguyên trạng thái cũ cho tới khi có báo cáo cụ thể.

### 2.R Tối đa 10 hàng rồi cuộn; nút Close của Auto Build có lại (04/10/2026)

**Commit `32fe3ba` (docs `ec3fdc4`, 04/10); lúc viết thì chưa commit. Có trong `dist/` build 04/10 09:44 (đã grep), chưa thử trên game.** Người dùng yêu cầu. 578 → 583 test, typecheck (cả cấu hình strict) và prettier sạch.

**Người dùng muốn:** queue task và queue lệnh gửi hiện tối đa 10 hàng, nhiều hơn thì cuộn; hộp thoại Auto Build Settings có nút Close.

| Thay đổi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ở đâu                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------- |
| `capVisibleRows(box, rowSelector, count)`: `max-height` của khung = từ đầu khung tới đáy hàng thứ `count` (hàng tiêu đề nằm trong đó), `overflow-y: auto`. ≤ `count` hàng → bỏ giới hạn. **Đo, không cố định**: hàng trong cửa sổ của script và trong popup của game cao khác nhau. Khung chưa có layout (đang ẩn) đo ra 0 → giữ giới hạn cũ. Giữ `scrollTop` qua mỗi lần vẽ lại. Cùng cách với `fitTownRows` của board Empire (§2.I phần 4), nhưng viết lại trong core vì Send Resources không được phụ thuộc Empire Overview | `core/dom.ts`                     |
| Queue trong panel: bảng bọc trong `div.ika-queue-scroll`; `refreshQueueView` đặt giới hạn sau mỗi lần vẽ, đếm `tr[data-ika-queue-id]`. `VISIBLE_ROWS = 10` (export). Panel đang đóng thì chưa đo được; lần làm mới kế tiếp khi panel mở (vòng trạng thái vài giây một lần) sẽ đặt                                                                                                                                                                                                                                              | `send-resources/ui/queue-view.ts` |
| Bảng lệnh gửi của Transport Settings: bọc trong `div#resourceTableScroll`; `renderResourceTable` đặt giới hạn, đếm `#resourceTableBody > tr`, dùng chung `VISIBLE_ROWS`                                                                                                                                                                                                                                                                                                                                                        | `send-resources/ui/dialogs.ts`    |
| Nút **Close** (`dialog.close`) thêm lại cạnh **Save** trong Auto Build Settings — đảo lại việc 2 của §2.P                                                                                                                                                                                                                                                                                                                                                                                                                      | `send-resources/ui/dialogs.ts`    |

**Không đổi:** queue vẫn chỉ vẽ tối đa 50 task (`MAX_ROWS`) và dòng "… more" khi vượt. Hàng tiêu đề cuộn cùng bảng (không `sticky`) — người dùng không yêu cầu giữ cố định.

**Test** (happy-dom không có layout: test tự gán 20px mỗi hàng):

- `queue-view.test.ts` (3): 12 task → `max-height: 220px` (tiêu đề + 10 task) và `overflow-y: auto`; 10 task → không giới hạn; không có layout → không đặt chiều cao vô nghĩa.
- `app.test.ts` (2): bảng Transport Settings với 12 lệnh gửi → `220px`; HTML của Auto Build Settings có cả `build.save` lẫn `dialog.close`.
- Đã thấy **đỏ**: bỏ lời gọi `capVisibleRows` ở queue (1) và ở bảng Transport Settings (1); bỏ nút Close (1).
- Không có file test riêng cho `core/dom.ts`; helper được kiểm qua hai chỗ dùng nó (tạo file test mới cần hỏi người dùng).

**Cần thử trên game:** queue có hơn 10 task → hiện 10 hàng và cuộn; mở panel sau khi queue dài lên → vài giây sau có giới hạn; Transport Settings có hơn 10 lệnh gửi → cuộn; Auto Build Settings có hai nút Save, Close.

### 2.S Auto Wine theo tàu nguyên và rượu uống trên đường; bốn việc nhỏ (04/10/2026)

**Commit `b2e9084`** (cùng `3f8a51b` cho `barbarian.ts`). Có trong `dist/` 13:11; chưa thử trên game. Người dùng yêu cầu làm S và T (trước đó chỉ ghi lại ở §4.2) cùng bốn việc nhỏ.

#### 1. S — làm tròn theo tàu

**Người dùng chọn:** phần chia của một town từ **một tàu trở lên** thì **làm tròn xuống** theo số tàu nguyên; phần **dưới một tàu** vẫn gửi nguyên. Phần dư ở lại town nguồn cho lượt sau.

- `distributeWine(towns, supply, { shipCapacity })` (`features/wine-distribution.ts`): sau khi chia, mỗi phần ≥ `shipCapacity` được làm tròn xuống bội số của `shipCapacity`.
- `planWineRun` truyền `getPerShipCapacity()` — sức chứa merchant ship đã Calibrate (`ship-capacity.ts`).
- Test Auto Wine có sẵn đổi số mong đợi thành 31.500 vì quy tắc này.

#### 2. T — rượu town nhận uống trong lúc chở

**Người dùng chọn:** ghi thời gian **theo từng tuyến** khi gửi thật, rồi dùng khi lập kế hoạch.

- Mỗi lệnh gửi đọc `#loadingTime` + `#journeyTime` trên form **trước khi submit** (`recordRouteTime` trong `features/send-resources.ts`), đổi ra giây bằng `parseDurationSeconds` (`core/format.ts`, mới), lưu theo cặp city id: `KEY.routeTimes = "ikaRouteTimes"` (theo tài khoản; `recordRouteSeconds`, `routeSeconds` trong `state.ts`). Export Data xếp nó vào nhóm `measurements`.
- Auto Wine: `buildWineTowns(receivers, board, fromTown)` gắn `transitHours` cho mỗi town; `stockOnArrival` = tồn kho − tiêu thụ × `transitHours`; chia rượu theo lượng **lúc tàu tới**, nên town xa được bù tới cùng số giờ như town gần.
- Tuyến **chưa gửi bao giờ** tính 0 giờ — như trước khi có T.

#### 3. Bốn việc nhỏ

| Việc                   | Thay đổi                                                                                                                                                                                                             | Ở đâu                                                    |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Dòng trạng thái        | Gọi tên task upgrade runner đang làm (`QUEUE_VIEW.upgrade`), thay vì "Nothing is transferring"                                                                                                                       | `features/send-resources.ts` (`describeCurrentTransfer`) |
| Cảng chỉ có ô đang xây | Ô biển duy nhất của town là công trường (cảng đang nâng hoặc shipyard — ô không cho biết là gì) và form gửi không mở: task **hoãn** (`defer`) thay vì ném lỗi tới khi runner bỏ nó. `townHasBuiltPort`, `seaSlotHas` | `navigation.ts`, `features/send-resources.ts`            |
| Hàng tiêu đề đứng yên  | Tiêu đề của queue và bảng Transport Settings `position: sticky` khi cuộn (§2.R chưa giữ)                                                                                                                             | `ui/styles.ts`                                           |
| Mở panel               | `togglePanel` vẽ lại queue ngay khi mở, để giới hạn 10 hàng áp liền (trước phải chờ vòng trạng thái kế tiếp)                                                                                                         | `ui/panel.ts`                                            |

#### 4. `barbarian.ts` (commit `3f8a51b`)

Thay đổi `annotate(SEL.barbarianVillageResources, false)` → `true` là **của người dùng** (có từ phiên 03/10, không lượt nào ở đây làm). Người dùng xác nhận và yêu cầu commit riêng: Barbarian Village hiện **số tàu + 1** như Barbarian Fleet, thay vì "tàu (tổng)".

**Cần thử trên game:** Auto Wine với một town nhận cần hơn một tàu — gửi đúng số tàu nguyên; sau vài lần gửi tay giữa hai town, Auto Wine chia cho town xa nhiều hơn; một town đang nâng cảng — lệnh gửi chờ thay vì báo lỗi.

### 2.T Board và tính năng IkaEasy: 2.6, R, K, J, E, 2.8 (04/10/2026)

**Commit `c78b49e` (docs `0da427b`, 04/10, lúc viết chưa push; sau đó đã push (kiểm 17/10: `origin/refactor` = `772a055`)). Có trong `dist/` build 04/10 13:11 (đã grep), chưa thử trên game.** 583 → 643 test (gồm cả §2.S và §2.U), 35 file test; typecheck và prettier sạch. Mỗi việc có test đều đã thấy **đỏ** khi tạm làm hỏng đúng chỗ đó (chi tiết từng phần).

#### 1. Câu hỏi 2 và 3 — người dùng đã trả lời

- **Câu hỏi 2** (Phase 2 có gồm board không): "ok, làm như đề xuất" — **có**. Thứ tự: **2.6 trước**, **2.8 sau**, **2.7 chỉ làm khi có lỗi cụ thể** (nháy, mất vị trí cuộn).
- **Câu hỏi 3** (lấy mục nào ở §4.2): "làm theo đề xuất đi" — **R** (tối thiểu: tắt kiểm tra bản mới trỏ nhầm) và **K** trước; rồi **O, J, E**; **P, L** khi có capture; **F, G, I, M, N, Q không làm lúc này**.
- **O (ghi chú):** sau khi nghe giải thích (game đã có sổ ghi chú riêng; O không tự động hoá gì), người dùng: "vậy thì **chưa cần**".

#### 2. 2.6 — chỉ báo đồng bộ trên board

**Người dùng chọn:** icon **↻** ở góc ô tiêu đề Town của ba bảng Resource / Build / Army; bình thường mờ, **xoay** trong lúc Send Resources làm mới mọi town. Chỉ là chỉ báo — không overlay, không chặn thao tác.

- Hai script là hai bundle, nên tin báo đi qua `document`: `announceSync(running)` phát `ika:syncStarted` / `ika:syncFinished`, `onSyncChange(handler)` nghe (`core/ikariam/http.ts`).
- `syncAllTowns` (`features/sync-towns.ts`) bọc `refreshEveryTown` trong `announceSync(true)` … `finally announceSync(false)` — lỗi giữa chừng vẫn tắt chỉ báo.
- Board: `syncIndicatorHtml(lang)` chèn `span.empire_syncIndicator` vào 3 ô `th.city_name`; `main.ts` bật/tắt class `empire_syncing` trên `#empireBoard` — đặt trên board, không trên icon, nên bảng vẽ lại giữa chừng vẫn giữ trạng thái. CSS `@keyframes empire_syncSpin` ở `helpers.ts`; tooltip `syncIndicator` trong `constants.ts`.
- Test: `http.test.ts` (tin đi từ bản module của script này sang bản của script kia — `vi.resetModules()` mô phỏng hai bundle), `sync-towns.test.ts`, `startup.test.ts` (3 icon, class bật rồi tắt).

#### 3. R — bỏ kiểm tra bản mới trỏ nhầm

**Phát hiện:** `CheckForUpdates` của board (từ bản gốc) đọc phiên bản của **script Empire Overview gốc trên greasyfork (id 764)** và mời cài **bản đó**, đè lên bản fork này. Không chỗ nào gọi nó tự động (checkbox "tự kiểm tra" không làm gì); chỉ nút "check" trong Settings gọi.

- **Đã bỏ:** `CheckForUpdates`, `scriptId`, `scriptName` (`empire.ts`, có comment "REMOVED (not in the original)"); nút Update, checkbox `autoUpdates`, nhóm "Global" của Settings, handler và hai lần khởi tạo `.button()` (`render.ts`); các chuỗi liên quan (`constants.ts`). **Giữ** khoá `autoUpdates` trong schema settings, để settings đã lưu vẫn nạp được.
- **Chưa làm — chờ người dùng:** kênh cập nhật riêng (`@updateURL` / `@downloadURL`) cần đặt bản build ở một URL công khai. Đó là việc đưa ra ngoài, người dùng quyết; chưa trả lời.
- Test: `startup.test.ts` — Settings không còn nút Update, checkbox `autoUpdates`; đã thấy đỏ.

#### 4. K — cấp công trình trên city view

- Code ở **cuối `features/auto-build.ts`** (không tạo file mới): phần đọc title "Tên (N)" tách thành `readBuildingSlot`, dùng chung với `listBuildingsInCurrentTown` (danh sách trong Settings không đổi).
- `showBuildingLevels`: mỗi `SEL.buildings` có một `span.ika-building-level` ghi `12`, hoặc `12→13` khi đang nâng (`constructionSite`), `0→1` khi đang xây cấp đầu. Title không có ngoặc → không nhãn.
- `startBuildingLevelObserver`: `MutationObserver` trên **`document.body`** (`childList`, `subtree`, thuộc tính `class`/`title`). Chọn body vì **chưa xác minh** được các ô công trình có nằm trong `#container` không (chưa có capture DOM city view). Mỗi lô thay đổi một lần chạy, **không có timer riêng** — test của `app.ts` đếm đúng số timer, một `setTimeout` thêm làm 12 test đỏ.
- **Chỉ ghi khi chữ khác**: nhãn tự thêm vào cũng kích observer; ghi lại không điều kiện thì lặp vô hạn (đã thấy: test treo).
- CSS (`ui/styles.ts`): giữa hình công trình, nền kem, viền nâu, `pointer-events: none` (bấm xuyên qua). **Vị trí và kiểu là đoán.**
- Khởi động trong `app.start()`, sau `startTransportButtonObserver()`.
- Ghi chú: giải thích câu hỏi 3 nói class DOM có sẵn cấp (`building vineyard level40`); code đọc title như Settings dialog, không đọc class.
- Test: `auto-build.test.ts` (3: nhãn đúng cho 4 kiểu slot; chạy lại không thêm nhãn thứ hai; observer theo game rồi dừng).

#### 5. J — thông báo desktop

**Người dùng chọn (theo đề xuất):** `Notification` API của trang cho cả hai bản build (chỉ báo khi tab game còn mở, kể cả tab nằm sau hay thu nhỏ); cả 4 loại, **mỗi loại một checkbox**; báo **đúng lúc** xảy ra (không "báo trước"); code chung trong **file mới** `src/core/notifications.ts` (+ test) — người dùng đồng ý tạo.

**Sửa ghi chú cũ:** ghi chú về J ở §4.2 nói extension đã khai quyền `notifications`/`alarms` — **sai**: manifest (`build/build-extension.mjs`) chỉ có `host_permissions`. Báo cả khi đã đóng tab cần quyền đó + background service worker + đường tin trang → content script → background; để sau.

| Loại            | Báo khi                                                                                            | Nối ở đâu                                                                                                | Checkbox                  |
| --------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------- |
| `buildFinished` | Công trình xây xong                                                                                | `completeUpgrade` (`empire-overview/models/building.ts`)                                                 | Settings của board        |
| `arrival`       | Tàu/quân tới nơi, cả town người khác ("another player's town")                                     | `updateTransportComplete` (`models/movement.ts`)                                                         | Settings của board        |
| `wineLow`       | Town còn dưới `CRITICAL_HOURS` (12 giờ) rượu; mỗi town một lần, báo lại sau khi đã lên trên ngưỡng | `notifyLowWine` (`features/wine-warning.ts`), chạy trên nhịp 5 giây có sẵn (`TOWN_SNAPSHOT_INTERVAL_MS`) | panel, nhóm Notifications |
| `taskDropped`   | Runner bỏ một task: `failed`, hoặc ném lỗi `maxConsecutiveErrors` lần liền                         | option mới `onTaskDropped` của `TaskRunner` (`core/task-queue.ts`)                                       | panel, nhóm Notifications |

- **Core** (`core/notifications.ts`): công tắc ở `ikaNotifications` (nhóm `config`, có trong Export); bản ghi đã báo ở `ikaNotified` (nhóm `runtime`, xoá sau 7 ngày) — **chống báo trùng** giữa hai script và nhiều tab, kèm `tag` của hệ điều hành; sự kiện cũ hơn **2 phút** (`STALE_AFTER_MS`) không báo (load trang sau khi game đóng lâu thì không ra cả loạt); bấm thông báo thì về tab game.
- **Bật**: `setNotificationEnabled` xin quyền trình duyệt trước; bị từ chối thì ô tự bỏ tick và có toast (`NOTIFICATION_PERMISSION` trong `core/messages.ts`). Mọi loại **mặc định tắt**.
- Checkbox của panel nghe sự kiện `change`, **không** qua bộ dispatch click: bộ đó `preventDefault`, mà click bị huỷ thì trình duyệt trả lại dấu tick.
- Checkbox của board lưu qua core, không vào `database.settings`.
- Test: `notifications.test.ts` (10), `task-queue.test.ts` (2), `wine-warning.test.ts` (2), `panel.test.ts` (3), `building.test.ts` (2). Đỏ đã thấy: bỏ kiểm tra "sự kiện cũ", bỏ chống trùng, bỏ callback khi bỏ task, bỏ việc bỏ tick khi bị từ chối, bỏ việc reset rượu. **Điểm nối "tàu tới" chưa có test** (không có file test đúng chủ đề).
- **Chưa xác minh:** Empire Overview chạy trong sandbox Tampermonkey — `Notification` có dùng được ở đó không. Nếu tick ô trong Settings của board mà báo "This browser cannot show notifications" thì là vì vậy.

#### 6. E — nút ▲ nâng cấp nhanh trong tab Build

**Người dùng chọn (a)** trong ba cách: gửi thẳng lệnh nâng cấp, không qua runner. Rồi dặn: **"cần test kĩ, làm xong cần thu thập log (bug report) của game để chắc chắn"**.

- **Phát hiện khi đọc code:** nút Upgrade của game giờ mang `function=upgradeBuilding` (handler có sẵn của board đọc đúng tham số này), còn code cũ của IkaEasy tự ghép `action=UpgradeExistingBuilding`. Nên **không tự ghép URL**: lấy link của chính nút Upgrade, như helper `buildingUpgrade.js` của IkaEasy V4.
- `upgradeBuildingNow(cityId, view, position)` (`core/ikariam/http.ts`): request view của công trình (`backgroundView=city`, `currentCityId`) → `findUpgradeLink` (`href` của `#js_buildingUpgradeButton`; `#` = không có nút) → request link đó (`actionRequest`, `ajax` được `ikariamRequest` ghi đè) → `responseFeedback`: `provideFeedback` type 10 là thành công, chữ lý do đổi sang text thường. Cả hai response vào board qua `onResponse`, ô tự cập nhật. **Sai — người dùng thử 04/10 tối: ô không cập nhật** (response của lệnh nâng cấp nhiều khả năng không mang công trình của town); sửa ở **§2.V**.
- Board (`render.ts`): nút `button.empire_quickUpgrade` (▲) **chỉ ở ô `upgradable`** (đủ tài nguyên, town không xây gì); `cityBuildingOfCell` dùng chung với handler bấm số cấp; `quickUpgrade` khoá nút tới khi game trả lời (từ §2.V: tới khi tải lại town xong) (nút disabled không phát click — đó chính là khoá), toast "Upgrade started" / "The game did not start the upgrade: … : lý do" / "Upgrade request failed" (lỗi hẳn còn vào `reportBug`).
- **Dữ liệu cho Bug Report:** 5 lần gần nhất ở `ikaQuickUpgradeTrace` (nhóm `diagnostics`), mỗi lần: hai response (mỗi cái tối đa 20.000 ký tự), HTML nút Upgrade, link đã gửi, kết quả, lỗi. Bug Report thêm `gameData.quickUpgrades`; toast báo "Quick upgrades from the board: N included."
- Red check: bỏ điều kiện hiện nút, bỏ khoá nút, bỏ ghi trace, nhận link `#` → đỏ. **Hai red check không đỏ, cả hai là code thừa — đã bỏ:** kiểm tra `disabled` trong handler, và lệnh xoá `actionRequest`/`ajax` khỏi link.
- Test: `http.test.ts` (9), `startup.test.ts` (2), `app.test.ts` (2).
- **Chưa xác minh:** dạng response (field `text` của `provideFeedback`, dạng link) đọc từ code, chưa capture. Header tài nguyên của game không tự cập nhật tới lần chuyển trang kế tiếp. Request mở view gửi `currentCityId` của town đó, như sync town.

**Cần thử trên game (người dùng yêu cầu):** một lần thành công (ô xanh → ▲ → town bắt đầu xây); một lần bị từ chối (ví dụ bấm ở town vừa bắt đầu xây cái khác, trước khi board đổi màu ô); rồi **Bug Report**, chép file vào `tools/output/` — đối chiếu response thật để chỉnh phần đọc link và lý do.

#### 7. 2.8 — tooltip trên số tồn kho

- **Phát hiện:** hệ tooltip của board (`render.toolTip`) đã giống IkaEasy (đi theo chuột, lật khi chạm mép), và nội dung phần lớn đã có: thanh tiến độ (sức chứa, an toàn, %, từng kho), dòng sản lượng (sản lượng/tiêu hao **1 giờ / 1 ngày / 1 tuần**), `emptytime`. Ghi chú cũ "thay cho `data-tooltip="dynamic"` của game" **sai** — đó là tooltip của chính board. Chỗ thiếu duy nhất: **số tồn kho** không có tooltip.
- **Người dùng chọn (b):** chỉ bổ sung chỗ thiếu. `getStockTip` (trong `dynamicTip`): tồn kho; sức chứa + % đầy; an toàn; sản lượng mỗi giờ / ngày; tiêu hao mỗi giờ / ngày / tuần (đỏ, rượu); "Empty in" (đỏ) hoặc "Full in". Ô vàng không có. `span.current` thêm `data-tooltip="dynamic"`; chuỗi `stockTip_*`.
- Sửa lại một câu đã nói với người dùng: lúc đề xuất mình ghi "sản lượng mỗi ngày chưa có" — thật ra tooltip sản lượng đã có.
- Test: `startup.test.ts` (1). Đỏ khi bỏ nối `getStockTip`, bỏ loại trừ ô vàng, bỏ `data-tooltip` của số tồn kho.

**Cần thử trên game (cả §2.T):** ↻ xoay khi bấm làm mới mọi town; Settings của board không còn nút Update; nhãn cấp trên city view (vị trí, có cập nhật khi bắt đầu/xong nâng cấp không cần tải lại); tick từng loại thông báo (trình duyệt hỏi quyền), rồi chờ một công trình xây xong và một task bị bỏ; E như trên; rê chuột lên số tồn kho.

### 2.U U: cấp > 50 từ trang Help của s303 (04/10/2026)

**Commit `c78b49e` (docs `0da427b`, 04/10, lúc viết chưa push; sau đó đã push (kiểm 17/10: `origin/refactor` = `772a055`)). Có trong `dist/` 13:11, chưa thử trên game.** `docs/wiki/s303/` (nguồn số, dữ liệu của người dùng) commit riêng ở `180fead` theo yêu cầu.

#### 1. Dữ liệu

Người dùng crawl trang Help > building details trên **`s303-en`** (04/10, nút Crawl Building), lưu ở `docs/wiki/s303/` (dữ liệu của người dùng, commit `180fead`). 28 công trình; mỗi file là một cửa sổ **50 cấp** quanh cấp hiện tại của tài khoản, kết thúc ở cấp 51 (Dockyard) tới 96 (Architect, Carpenter, Optician). **Không có** (người dùng: không khác bản cũ nên không lấy): Chronos' Forge, Palace, Governor's Residence, Pirate Fortress, Temple.

#### 2. Đo trên các cấp hai server cùng có (so với s800, `docs/wiki/`)

| Cột       | Kết quả                                                                  | Kết luận                                                                                                       |
| --------- | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| Thời gian | s303 × 2 khớp s800 ở **696/696** ô (trong mức làm tròn của chữ hiển thị) | s303 có buff **−50% thời gian xây**                                                                            |
| Chi phí   | `round(s800 × 0,86)` = s303 ở **1.640/1.640** ô                          | Trang Help hiển thị chi phí **đã trừ 14%** — đúng bằng Pulley 2% + Geometry 4% + Spirit Level 8% của tài khoản |
| Hiệu ứng  | Giống hệt                                                                | Không bị buff nào ảnh hưởng                                                                                    |
| Mô tả     | Giống hệt ở cả 28 file                                                   | `maxLevel` giữ nguyên                                                                                          |

Thêm: các cấp liên tục, không có ô chi phí trống; chia ngược `÷ 0,86` ra đúng số gốc ở 86% ô, còn lại lệch **tối đa 1 đơn vị**.

#### 3. Quyết định và cách nạp

- **Người dùng:** "lưu constant cần original time … thông tin get từ s303 là đã apply buff −50% … cần x2 … việc tính toán vẫn như công thức hiện tại". **Chi phí** (mình phát hiện, hỏi riêng): người dùng chọn **÷ 0,86**, để board không trừ research hai lần (`getUpgradeCost` tự trừ).
- Chỉ **thêm** cấp sau phần đã có; cấp 1–50 (s800) giữ nguyên.
- Thời gian = s303 × 2 (giây); chi phí = `round(s303 ÷ 0,86)`; hiệu ứng lấy nguyên. Bảng hiệu ứng được kéo dài, ánh xạ cột dò bằng cách so với số s800 đã nạp: `academy.maxScientists`, `museum.basicBonus`, `port.loadingSpeed`, `tavern.wineUse` / `basicBonus` / `wineBonus` (chỉ số = cấp); `warehouse.capacity`, `dump.capacity` (chỉ số = cấp − 1). Không đụng `tavern.wineUse2`, `townHall.actionPointsMax` (không từ trang Help).
- Kết quả: **704 cấp mới** ở 28 công trình. Kiểm: **125/125 bảng cũ** không đổi số nào; 704/704 cấp mới khớp trang Help sau quy đổi. Ví dụ Academy cấp 51: wood 668.834.826 ÷ 0,86 = 777.714.914; thời gian 2M 29D × 2 = 15.379.200 s.
- Comment trên `BuildingData` (`constants.ts`) ghi nguồn và cách quy đổi. Script nạp ở scratchpad của phiên, không vào repo.
- Test: `constants.test.ts` (2) chốt Academy cấp 51 (s303 đã quy đổi) và cấp 50 (s800).

#### 4. Còn thiếu / giới hạn

- Cấp rất cao chỉ có thời gian **thô** trên trang Help (ví dụ "9Y 5M"); × 2 thì sai số cũng × 2 — chính xác tới khoảng một tháng.
- Vẫn không có số: 5 công trình kể trên quá cấp đã liệt kê; mỗi công trình quá cuối cửa sổ của s303 (ví dụ Dockyard > 51); Palace và Governor's Residence > 30. Ở đó chi phí và thời gian vẫn ra `0` (`|| 0`) như trước.
- Nếu crawl thêm từ server khác: kiểm lại hệ số (server buff, research của tài khoản) bằng các cấp trùng như ở phần 2, đừng mặc định 0,86 và × 2.

### 2.V Nút ▲: ô không chuyển sang "đang nâng cấp" (04/10/2026, tối)

**Commit `cefcc92` (docs ở commit sau `9c363f7`), lúc viết chưa push; sau đó đã push (kiểm 17/10: `origin/refactor` = `772a055`). Có trong `dist/` 21:21 (đã grep `quick upgrade refresh`), chưa thử trên game.** Người dùng báo lỗi, chọn cách sửa trong ba cách được đưa ra. 35 file, 643 → 645 test, typecheck (cả cấu hình strict) và prettier sạch.

#### 1. Người dùng báo

Trên board Empire Overview, bấm ▲ để nâng cấp: thành công (toast "Upgrade started: …") nhưng ô của công trình **không chuyển sang trạng thái đang nâng cấp**. Phải bấm Scan, hoặc sang town có công trình đó, thì ô mới đúng.

#### 2. Nguyên nhân — đọc từ code, **chưa đo**

- Board chỉ đổi trạng thái công trình khi một response có `updateGlobalData.backgroundData.position` hoặc `updateBackgroundData` (`game-api.ts`, `setupEventHandlers`); `Building.update` đọc `completed` của từng ô (`models/building.ts`).
- `upgradeBuildingNow` (`core/ikariam/http.ts`) gửi hai request. Request 1 (view công trình) có `backgroundView=city` + `currentCityId`, nhưng mang trạng thái **trước** khi nâng. Request 2 (lệnh nâng cấp) chỉ gửi **đúng tham số trong link** của nút Upgrade — fixture trong test giả định link không có `backgroundView`/`currentCityId`. Nhiều khả năng vì vậy response không có `backgroundData`, board không thấy ô đang xây; game vẫn nhận lệnh nên toast vẫn báo thành công.
- IkaEasy V4 gửi cùng link đó qua `ajaxHandlerCall` của trang (`js/page/bg/city.js`), hàm của game tự thêm ngữ cảnh view; link demolish của họ ghi thẳng `backgroundView=city&currentCityId=…`.
- `render.updateChangesForCityBuilding(city.getId, [])` sau khi thành công **không làm gì**: hàm chỉ chạy khi mảng `changes` khác rỗng. Dòng này chép từ handler nút Upgrade của chính game trong board (`AttachClickHandlers`), ở đó cũng không làm gì — ô cập nhật được là nhờ response của game có `backgroundData`.
- Khớp với điều người dùng thấy: Scan (`fetchTown`) và sang town đều gửi `backgroundView=city`.

#### 3. Sửa

**Người dùng chọn** "tải lại town sau khi thành công", không chọn "thêm `backgroundView=city` + `currentCityId` vào lệnh nâng cấp" (chưa đo được server có trả `backgroundData` cho lệnh đó) hay "gửi Bug Report trước rồi mới sửa".

| Thay đổi                                                                                                                                                              | Ở đâu                                       |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Game báo đã bắt đầu → gọi `fetchTown(city.getId)` — đúng request của Scan; response vào board qua `onResponse` như mọi response khác                                  | `empire-overview/render.ts`, `quickUpgrade` |
| Nút ▲ **khoá tới khi tải lại xong**: trước đó ô vẫn hiện "có thể nâng", bấm lần nữa sẽ gửi lệnh thứ hai                                                               | `render.ts`                                 |
| Tải lại lỗi → `reportBug` (`where: "quick upgrade refresh"`); toast "Upgrade started" giữ nguyên, **không** thành "Upgrade request failed" — nâng cấp đã bắt đầu thật | `render.ts`                                 |
| Bỏ `updateChangesForCityBuilding(city.getId, [])` (không làm gì)                                                                                                      | `render.ts`                                 |

`upgradeBuildingNow` và trace cho Bug Report **không đổi**.

#### 4. Test

`empire-overview/startup.test.ts`, nhóm "the quick upgrade button" (+2):

- REGRESSION: thành công → `fetchTown(297034)`, toast "Upgrade started", nút còn khoá tới khi tải lại xong rồi mới mở.
- Tải lại lỗi → không có toast "Upgrade request failed", nút mở lại.
- Đã thấy **đỏ**: `render.ts` ở `HEAD` → cả hai đỏ; bỏ riêng nhánh bắt lỗi của lần tải lại → test thứ hai đỏ.

#### 5. Còn lại, chưa làm

- Mỗi lần bấm ▲ tốn **thêm một request** (tổng ba).
- Nguyên nhân gốc chưa đo. Bug Report (`gameData.quickUpgrades`) có `upgradeLink` và `upgradeResponse` thật — đọc nó sẽ biết link có `backgroundView` không, response có `backgroundData` không.
- Comment của `upgradeBuildingNow` (`core/ikariam/http.ts`) vẫn ghi "Both responses reach the board … so it redraws the town" — sai theo lỗi này; chưa sửa (ngoài phạm vi yêu cầu).
- `AttachClickHandlers` (nút Upgrade của game) vẫn gọi `updateChangesForCityBuilding(…, [])` không làm gì — vô hại, ô cập nhật nhờ response của game; để nguyên.
- Header tài nguyên của game vẫn không tự cập nhật sau ▲ (§2.T phần 6): `fetchTown` chỉ đi vào board, không vào responder của game.

**Cần thử trên game** (sau khi cài lại Empire Overview từ `dist/` 21:21): bấm ▲ → toast "Upgrade started" → trong vài giây ô chuyển sang đang nâng cấp, không cần Scan; nút ▲ không bấm được trong lúc chờ. Rồi Bug Report, chép file vào `tools/output/`.


### 2.W Extension Chrome không load được: manifest sai (04/10/2026, tối)

**Commit `9c363f7` (docs ở commit ngay sau), lúc viết chưa push; sau đó đã push (kiểm 17/10: `origin/refactor` = `772a055`). `dist/extension/` đã build lại (21:21), chưa load lại trong Chrome.** Người dùng báo lỗi; sửa thẳng, không có lựa chọn nào cần hỏi.

#### 1. Người dùng báo

Load unpacked `D:\Working\Ika\dist\extension` trong Chrome:

```
Failed to load extension
Invalid value for 'content_scripts[0].exclude_matches[0]': Invalid host wildcard.
Could not load manifest.
```

#### 2. Nguyên nhân — đã kiểm

- `build/build-extension.mjs` (`writeManifest`) ghi `exclude_matches: ["*://board.*.ikariam.gameforge.com/*", "*://*.ikariam.gameforge.com/board*"]` để không chạy trên diễn đàn (`board.<ngôn ngữ>.ikariam.gameforge.com`).
- Tài liệu match pattern của Chrome (developer.chrome.com, "Match patterns"): `*` trong host **chỉ được là ký tự đầu hoặc duy nhất, theo sau là `.` hoặc `/`**. `board.*.ikariam…` có `*` ở giữa → không hợp lệ → Chrome bỏ **cả manifest**.
- Pattern thứ hai (`*.ikariam.gameforge.com/board*`) hợp lệ.
- Userscript không bị: `@exclude` của Tampermonkey là glob, `*` ở đâu cũng được (`build/shared.ts`, `excludeBoard`).
- Lỗi có từ commit `e551bb8` (dựng toolchain, `git log -L`). Nghĩa là **bản extension chưa từng load được**; mọi lần thử trên game tới nay là userscript.

#### 3. Sửa

| Thay đổi | Ở đâu |
| -------- | ----- |
| `*://board.*.ikariam.gameforge.com/*` chuyển từ `exclude_matches` sang **`exclude_globs`** — theo tài liệu content scripts của Chrome, `*` của glob khớp mọi chuỗi, áp sau `matches`, MV3 vẫn hỗ trợ. Có comment giải thích tại chỗ | `build/build-extension.mjs`, `writeManifest` |
| `*://*.ikariam.gameforge.com/board*` giữ trong `exclude_matches` | như trên |

`npm run build:extension` → `dist/extension/manifest.json` có `exclude_matches: ["*://*.ikariam.gameforge.com/board*"]` và `exclude_globs: ["*://board.*.ikariam.gameforge.com/*"]`. Các pattern còn lại (`matches`, `host_permissions`, `web_accessible_resources`: `*://*.ikariam.gameforge.com/*`, `*://*.ikariam.gameforge.de/*`) đúng dạng `*.` ở đầu host.

**Không có test**: repo không có test nào cho `build/`. Kiểm bằng cách đọc manifest đã sinh; **Chrome chưa load lại** để xác nhận.

#### 4. Còn lại, chưa làm

- Loại trừ diễn đàn chỉ có cho `.com` trong extension (`MATCHES` có cả `.de`, phần loại trừ thì không) — y như trước khi sửa; userscript loại trừ mọi tên miền (`gameforge.*`).
- Bản extension chưa từng chạy, nên **mọi thứ riêng của extension** (content script tiêm `<script>` từ `page/*.js`, `web_accessible_resources`, hai bundle trong cùng trang) **chưa từng được thấy chạy** trên game.

**Cần thử:** `chrome://extensions` → Load unpacked `dist/extension` (đã có thẻ thì Reload) → không báo lỗi; mở game → board Empire Overview và panel Send Resources hiện như bản userscript. **Tắt hai userscript trong Tampermonkey trước** — chạy cả hai bản cùng lúc thì mỗi script có hai bản sao trên trang.


### 2.X Review toàn bộ `src` và sửa (04–05/10/2026)

**Commit `1baf274` (tài liệu `772a055`); lúc viết thì chưa commit. Có trong `dist/` 05/10 02:03 (đã grep), chưa thử trên game.** 645 → 698 test, 35 → 38 file test; typecheck (cả cấu hình strict) sạch; prettier chỉ còn lệch 3 file test đã lệch từ trước (`http.test.ts`, `transport-buttons.test.ts`, `town-cache.test.ts`).

#### 1. Cách review

- **Người dùng chọn:** toàn bộ `src` (108 file, ~33.500 dòng, `HEAD` = `180fead`) thay vì chỉ phần đổi từ lần review trước (`1983f45`, §2.D); chia agent theo dimension thay vì một mình.
- Theo `sample/prompt/review-source-workflow.md`, bỏ phần riêng của SAMS (DB, migration, seed, xlsx/webmock). 6 agent chạy song song, chỉ đọc: tính đúng của `core` + `extension` / `send-resources` / `empire-overview`; chất lượng code (Bước 2b) cho hai vùng; test + tài liệu + security. Mỗi agent được dặn đọc handover §2–§5, §7 và §2.D để không báo lại quyết định đã chốt.
- Gộp, bỏ trùng, **tự kiểm lại tại `file:line`** mọi 🔴/⚠️ (đánh dấu ✔/◌ trong báo cáo). Kết quả: 3 🔴, 14 ⚠️, ~20 💡.
- **Báo cáo đầy đủ:** `sample/review-source/review-src-2026-10-04.md` (người dùng yêu cầu ghi ra file mới ở đó; `sample/` gitignore).

#### 2. Đã sửa (người dùng: "sửa theo thứ tự đề xuất")

| # | Lỗi | Sửa | Ở đâu |
| - | --- | --- | ----- |
| 🔴 1 | **Một subscriber ném lỗi → board ngừng ghi nhận mọi response tới khi tải lại.** `$.Callbacks.fire` của jQuery 2.2.4 không có try/finally: callback ném thì `firing` kẹt `true`, mọi `pub` sau chỉ xếp hàng (đã đọc trong source jQuery). ▲ trên Palace/Museum: response fetch → `parseViewData` (nằm ngoài try) chạy `parsePalace`/`parseMuseum` trên DOM không có view đó → ném; `parsePalace` còn đặt chính thể `""` trước, làm mọi `getUpgradeCost` ném. `onResponse` nuốt lỗi bằng `catch {}` nên không có bản ghi nào | `events().sub` chạy mỗi handler trong try + `reportBug` (giữ map handler → wrapper để `unsub` đúng). Response fetch được đánh dấu (`FETCHED_RESPONSE`): chỉ parser Town Hall chạy (đọc template data — Scan cần), không toast; parser đọc DOM bỏ qua. `parseViewData` có try riêng. `parsePalace` không nhận chính thể rỗng. `upgradeSuccessCheck` chặn `provideFeedback` rỗng | `empire-overview/events.ts`, `game-api.ts`, `main.ts`, `render.ts` |
| 🔴 2 | **Vòng reload qua lại khi town nguồn hết action point.** `retry` chặn loại task chỉ trong bộ nhớ; sau khi đổi town (reload), upgrade ở town khác đổi town (reload), lệnh gửi chạy trước lại đổi về | Hết AP, và "No input field", trả **`defer`**. "Ships became unavailable en route" giữ `retry` (tàu là của cả tài khoản; phép kiểm trước khi đi trả lời không cần đổi town). Comment của `TaskResult` ghi luật mới | `features/send-resources.ts`, `core/task-queue.ts` |
| ⚠️ 4 | **Response fetch đổi "town hiện tại" của board.** Sau Scan là town quét cuối, sau ▲ là town được nâng: tô sai hàng, tên/nút transport của town đó không làm gì, `loadUrl` quyết định ngược | Response fetch vẫn ghi dữ liệu vào town của nó, rồi trả `_currentCity` về như trước và không publish `cityChanged` | `game-api.ts` |
| ⚠️ 5 | **Token `actionRequest` lọt vào Bug Report** qua trace của ▲ (response thô, HTML nút, link) | Mọi token thấy trong lần chạy (gửi đi, trong response, trong link) thay bằng `<actionRequest>` trước khi lưu; regex cho `"actionRequest":"…"` và `actionRequest=…`. Doc comment sai của `upgradeBuildingNow` sửa luôn | `core/ikariam/http.ts` |
| ⚠️ 11 | **Tên town đọc bằng `innerHTML`**: town tên có `&` không khớp (route bấm tên trên board, hộp thoại Auto Build escape hai lần) | Helper `readTownName` (đọc text) ở `core/ikariam/globals.ts`, dùng ở 4 chỗ | `globals.ts`, `navigation.ts`, `ui/dialogs.ts`, `features/auto-build.ts` |
| 🔴 3 | **Rule 11:** 39 comment/tên test trỏ tới mục plan (`plan §4.2 item E`, `(plan item T)`, `(§2.A)`…); biến tạm `var test: any = ""; //ToDo` | Bỏ tham chiếu, giữ "Added (not in the original)"; viết lại các câu "the plan is waiting on"; xoá hai dòng `test`; đổi tên biến một chữ trong `city.ts` (`garrisonsea`: `portLevel`/`shipyardLevel`/`harbourLevel`; `_getSatisfactionData`: `satisfaction`/`source`/`part`). Đường dẫn file kèm số mục (`docs/improvement-plan.md` §1) giữ — là đường dẫn thật | ~25 file |
| ⚠️ 6 | **Import tin mọi thứ trong file** (`group`, key, value) → ghi được runtime state và key của game; kèm các chỗ ghi HTML chưa escape = đường XSS khi import file người khác | `importData` phân loại lại từng key bằng `classifyKey`, chỉ ghi giá trị chuỗi, ghi chú `notOurs`. Escape ô buff, tên town trong 5 template của board (đặc biệt `data-tooltip="…{2}"`), nhãn tài nguyên trong bảng Transport Settings. Câu `skippingOtherAccount` sửa cho đúng hành vi (entry vẫn được ghi dưới tài khoản kia, không ai đọc) | `core/data-transfer.ts`, `core/messages.ts`, `summary-account.ts`, `render.ts`, `ui/dialogs.ts`, `messages.ts` |
| ⚠️ 7 | *(Nút này bỏ 03/12, §2.BB.)* **Start (một vòng) của Build dừng ở lần đổi town đầu** — `oneOffRunTypes` chỉ trong bộ nhớ | Lưu thêm vào `sessionStorage` (`ika_oneOffRunTypes`, riêng tab, ngoài export); `start()` khôi phục khi còn task loại đó; `onDrain` xoá | `app.ts` |
| ⚠️ 8 | **Không có nút Submit vẫn tính là đã gửi** (`?.click()`) | Kiểm nút trước khi điền và ngay lúc bấm (game có thể vẽ lại form); thiếu → `defer` | `features/send-resources.ts` |
| ⚠️ 9 | **Cảnh báo/thông báo "hết rượu" sai cho town nguồn** — `stock / consume` bỏ qua sản lượng; Auto Wine để town nguồn giữ đúng 1 giờ | Town đã tick Sender không bị tính là sắp hết | `features/wine-warning.ts` |
| ⚠️ 10 | **Bug Report mất snapshot đầu tiên** (`[c0, ...rest, new].slice(-3)`) | Giữ `c0` riêng + 2 mới nhất | `core/bug-report.ts` |
| ⚠️ 12 | Code mới của Empire Overview dùng `var`/`any` (trái quyết định) | `const`/`let` trong các hàm mới; `languageText()` dùng chung ở `utils.ts` (thay 5 chỗ tra `LanguageData`, gồm `languageText(): any` của `game-api.ts`) | `render.ts`, `models/building.ts`, `models/movement.ts`, `resource-production.ts`, `utils.ts`, `game-api.ts` |
| ⚠️ 13 | Code chết | Bỏ 3 shim `GM_openInTab` / `GM_registerMenuCommand` / `GM_xmlhttpRequest` + khai báo kiểu + **3 `@grant`** của Empire Overview + stub trong test; nút zoom (action, hàm, CSS); `waitForElements`; re-export `exportBugReport`; `toast_remoteVersionUnreadable`, `alert_daily`; `_version` + `isOldVersion` (dữ liệu cũ có `_version` vẫn nạp được — `$.mergeValues`); `//todo` trống, code comment-out; `TaskHandler<any>`. **Người dùng chọn: bỏ cả hai nút Website và Report Bug** của board (không làm gì; Website vẫn trỏ greasyfork) | `extension/gm-shim.ts`, `empire-overview/globals.d.ts`, `build/vite.empire-overview.ts`, `app.ts`, `ui/panel.ts`, `ui/styles.ts`, `core/dom.ts`, `diagnostics.ts`, `constants.ts`, `models/*.ts`, `render.ts`, `core/task-queue.ts` |
| ⚠️ 14 | Dòng trạng thái ghép câu tại chỗ, id thô `1000 glass` (cũng là thân thông báo "task dropped") | Dùng `describeTask` của queue: `12,000 Crystal: A → B`. **Người dùng chọn: giữ lý do lỗi** trong thông báo "task dropped" | `features/send-resources.ts` |
| ⚠️ 15 | Logic lặp | `errorMessage` thay 4 chỗ tự viết; `ensureStyle` (4 chỗ); `isTypingTarget` (2); `reductionBuildingPercent` (3); `accountsInBundle` | `core/dom.ts`, `core/ikariam/model.ts`, các chỗ dùng |
| ⚠️ 16 | Tài liệu cũ; `ikaAjaxTrace` chưa phân loại | `ikaAjaxTrace` → `diagnostics`; test kiểm thêm key quick-upgrade và hai key notifications. Sửa handover §1/§5/§7 (gạch các loose end đã xong), plan (s303, số commit, key đã xoá), `project-summary.md` (số test) | `core/data-transfer.ts`, tài liệu |
| ⚠️ 17 | Thiếu test | **Người dùng đồng ý tạo 3 file:** `core/dom.test.ts` (13), `features/summary-account.test.ts` (12), `ui/data-transfer-ui.test.ts` (8) | 3 file mới |

#### 3. Tìm thấy trong lúc sửa

- **Keep-alive bỏ qua phút :00 lần đầu.** `minute === Number(getFlag(…))` với cờ chưa có: `Number(null)` = 0. Test mới bắt được; sửa: chỉ so khi đã có cờ (`summary-account.ts`).
- **Test của board để lại interval.** `vi.resetModules()` không dừng timer; interval 1 s của board test trước ném vào board đã bị xoá. Trước đây lỗi đó âm thầm làm chết topic; từ khi subscriber được cô lập, nó vào Bug Report và làm test "không có bug" chập chờn. `startup.test.ts` giờ ghi lại và dừng mọi `setInterval` sau mỗi test.
- Test escape tên trên board lúc đầu **xanh cả khi bỏ escape** — `{2}` nằm trong `data-tooltip="…"`, nên `<img>` không thành phần tử; đổi sang tên có dấu `"` (thoát khỏi thuộc tính) thì đỏ đúng.

#### 4. Test, và đã thấy đỏ

Mỗi bản sửa có test đều đã thấy **đỏ** khi tạm bỏ đúng phần sửa (đưa file về `HEAD`, hoặc thay đúng đoạn sửa), rồi khôi phục. Riêng 🔴 1 kiểm 4 tổ hợp: cả 4 file ở `HEAD` → 4 đỏ; chỉ `events.ts` → test subscriber đỏ; `game-api.ts` + `main.ts` → test Palace, Town Hall đỏ; chỉ `render.ts` → test `provideFeedback` đỏ. Refactor (⚠️ 12, 15) không đổi hành vi: suite xanh.

#### 5. Giữ nguyên, có lý do

- **Đọc/ghi JSON trong localStorage** (`notifications.ts`, `http.ts`) không gom về `Store`: hai hàm bọc đó bắt được lỗi `Store` không bắt (`getItem` khi storage bị chặn, `setItem` khi hết dung lượng). `bug-report.ts` có lý do riêng từ trước.
- **Setting `autoUpdates`** giữ trong schema (quyết định §2.T phần 3).
- **Lý do lỗi trong thông báo "task dropped"** — người dùng chọn giữ.
- Các mục 💡 (hằng thời gian, magic number, comment ghi ngày, export không dùng, token ưu tiên của module, `_statusPoll` thiếu city id, AP "N/undefined" khi Town Hall ≥ 66, rượu đang trên biển, IkaLogs…) — ngoài phạm vi lần này, còn nguyên trong báo cáo.

#### 6. Chưa kiểm chứng

- Response fetch của view Palace/Museum mang `changeView` đúng tên view — giả định của parser board, chưa capture (độ tin trung bình-cao).
- Bản jQuery của **trang** game (đường `observeGameResponses` → `ajaxSuccess`) chưa biết; isolation ở `events()` che cả đường đó.
- Gỡ 3 `@grant`: Tampermonkey có thể hỏi lại quyền khi cập nhật script.

**Cần thử trên game** (cài lại cả hai userscript từ `dist/` 05/10 02:03): ▲ trên Palace (nếu có ô xanh) → board vẫn cập nhật sau đó; Scan → không còn loạt toast "Updated:" trống, hàng tô "town hiện tại" không nhảy; town nguồn hết AP với một upgrade ở town khác trong queue → không reload qua lại; Start (một vòng) của Build đi hết các town; tab Settings của board không còn Website / Report Bug; bấm ▲ rồi Bug Report → file không có token (tìm `actionRequest=`).

---

### 2.Y Auto Wine gửi theo giờ rượu còn lại; bề rộng hộp thoại Auto Build (17/10/2026)

**Commit `21464dd` (tài liệu `534f066`), đã push; lúc viết thì chưa commit. Chưa build vào `dist/`, chưa thử trên game.** Người dùng yêu cầu từng việc. 698 → 699 test, 38 file; typecheck (cả cấu hình strict) và prettier sạch.

#### 1. Auto Wine: town ít rượu nhất gửi trước

**Người dùng muốn:** sau khi tính xong lượng phân bổ, gửi cho town còn ít rượu nhất trước (trước đó theo thứ tự cấu hình/alphabet). Hỏi tiêu chí "ít rượu" — người dùng chọn **số giờ còn lại** (tồn kho ÷ lượng uống mỗi giờ), không phải số rượu tuyệt đối, và không trừ rượu uống trên đường.

| Thay đổi | Ở đâu |
| -------- | ----- |
| `enqueueWineRun` lọc các phân bổ có `add > 0`, sắp theo `stock / consume` tăng dần rồi mới nạp vào queue. `sort` ổn định nên hai town bằng giờ giữ thứ tự cấu hình. `consume` không bao giờ bằng 0 ở đây vì `distributeWine` bỏ town không uống. **Chỉ đổi thứ tự nạp queue**; cách chia (`distributeWine`) và bảng xem trước trong Auto Wine Settings giữ nguyên | `send-resources/features/auto-wine.ts` |

**Test** (`features/auto-wine.test.ts`, nhóm `enqueueWineRun`, +1): Sparta 1.000 rượu uống 100/h (10 giờ), Corinth 2.000 rượu uống 1.000/h (2 giờ) → Corinth đứng trước dù nhiều rượu hơn, nên test phân biệt "ít giờ" với "ít rượu". Đã thấy **đỏ** trên `auto-wine.ts` ở `HEAD` (ra `["1", "2"]`, thứ tự cấu hình), rồi khôi phục.

**Đã biết, chưa làm:** thứ tự lấy theo tồn kho lúc bấm; `transitHours` không được tính vào thứ tự (người dùng không chọn phương án "giờ lúc tàu tới"). Bảng xem trước vẫn theo thứ tự cũ.

**Cần thử trên game:** Auto Wine với ít nhất hai town nhận có số giờ khác nhau → queue có town ít giờ nhất đứng đầu, ▶ và log đi theo thứ tự đó.

#### 2. Auto Build Settings: bề rộng tối đa, cột đầu ghim

**Người dùng báo:** hộp thoại rộng ra theo số town. Muốn bề rộng tối đa, rộng hơn thì cuộn ngang, **các cột town giữ độ rộng như cũ**, cột "List Building" cố định.

Ba vòng điều chỉnh, ghi lại vì lỗi đầu đáng nhớ:

1. `max-width: 750px` (1,5 lần `max-height` 500px) trên `#autoBuildTable` — **sai**: bảng là `display: block` (`.fullTable`), nên các hàng bị ép vào 750px và **mọi cột co hẹp** lại.
2. Sửa: `#autoBuildTable > tbody { display: table; width: max-content; }` — bảng ngoài chỉ còn là khung cuộn, các hàng tự bố trí ở độ rộng tự nhiên. Người dùng yêu cầu thêm: tăng 750px lên **1250px**.
3. `#autoBuildTable tr > :first-child { position: sticky; left: 0; z-index: 1; background: #fdf7dd; }`, ô tiêu đề nền `#f8e7b3` (có nền để cột town trượt dưới không lộ chữ).

| Thay đổi | Ở đâu |
| -------- | ----- |
| `max-width: 1250px` cho `#autoBuildTable`; `tbody` là `display: table; width: max-content`; ô đầu mỗi hàng `position: sticky; left: 0` | `send-resources/ui/styles.ts` |

**Không có test** — thuần CSS, happy-dom không có layout. **Chưa xem trên game.** Người dùng có thể thử ngay bằng một `<style>` dán vào console (id hộp thoại là `#ikaMationTransporterDialog`).

**Không làm:** ghim hàng tên town khi cuộn dọc (người dùng chỉ nói cột đầu); header/footer của hộp thoại Empire Overview chỉ là tham khảo cho kiểu ghim.

**Cần thử trên game:** nhiều town có queue → hộp thoại không rộng quá 1250px, có thanh cuộn ngang, cột các town không bị hẹp, "List Building" đứng yên khi cuộn; còn ít town thì như cũ.

### 2.Z Ba lỗi nhỏ từ danh sách 💡 của review (22/10/2026)

**Commit `e7f2acb` (tài liệu `455047d`); lúc viết thì chưa commit. Có trong `dist/` build 22/10 (trên Linux, đã grep), chưa thử trên game.** Người dùng: "tiếp tục các việc có thể làm". Trong các mục 💡 còn lại (handover §7), đây là ba mục mà cách sửa chỉ có một hướng; các mục khác cần số đo hoặc cần người dùng chọn. 699 → 701 test, 38 file; typecheck (cả cấu hình strict) và prettier sạch trên mọi file đã sửa.

| Lỗi | Sửa | Ở đâu |
| --- | --- | ----- |
| Poll trạng thái 3 s của mỗi công trình publish `BUILDINGS_UPDATED` với `([changes])`, thiếu city id. Handler của board là `updateChangesForCityBuilding(cityID, changes)` (`render.ts`) nên tìm town bằng một mảng, không thấy, không vẽ gì: ô **không tự chuyển** sang "có thể nâng" (hay ngược lại) | Publish `(this.city().getId, [changes])`, như `completeUpgrade` và `City` | `empire-overview/models/building.ts`, `startUpgradeTimer` |
| `TaskRunner.start()` không xoá `pausedUntil`: Stop rồi Start trong 60 s nghỉ (sau một vòng toàn `defer`) thì không chạy gì tới hết lượt nghỉ | `start()` đặt `pausedUntil = 0` | `core/task-queue.ts` |
| Logger đọc/ghi ô log bằng `innerHTML`: đọc lại thì `&`, `<`, `>` bị escape (`&amp;`), bản escape đó được lưu và vào Bug Report | Dùng `textContent` | `core/logger.ts` |

**Test, đã thấy đỏ** (script Node bỏ đúng bản sửa, chạy file test, chép file gốc về; `md5sum -c` xác nhận cả ba đã khôi phục):

- `building.test.ts`, "polls the building itself": city stub có id, subscriber nhận `(cityId, changes)` và kiểm id. Đỏ khi đưa `pub([changes])` trở lại. Bản cũ của test này kiểm đúng dạng sai (`seen[0][0]` là mảng changes).
- `task-queue.test.ts` (+1): hai lệnh gửi `defer`, nghỉ 60 s, Stop, Start, một tick → có lần gọi handler. Đỏ khi bỏ dòng reset.
- `app.test.ts`, nhóm "Bug Report" (+1): dòng log có `"A & B" <1>` vào file không bị escape. Đỏ khi đưa `innerHTML` trở lại. File này mock `logInfo`, nên test gọi bản thật qua `vi.importActual`; Bug Report đọc bản lưu trong storage. Không có `core/logger.test.ts`, không tạo file mới.

**Đã biết, chưa làm:**

- Dòng log lưu **trước** bản này vẫn ở dạng escape (`&amp;`) và giờ hiện nguyên như vậy, tới khi bị đẩy ra khỏi giới hạn 100.000 ký tự. Không chuyển đổi.
- Sửa poll xong, mỗi thay đổi trạng thái của mọi công trình (poll 3 s) thật sự vẽ lại ô và gọi `database.SaveSoon` (cũng subscribe sự kiện này) — cùng đường với `completeUpgrade`. Chưa đo tải trên đế chế nhiều town.

**Cần thử trên game:** town thiếu tài nguyên cho một nâng cấp → khi đủ, ô tab Build tự chuyển sang "có thể nâng" trong vài giây, không cần Scan; Stop Timer rồi Start Timer khi log panel đang ghi "pausing for 60s" → queue chạy ngay; town tên có `&` trong log, rồi Bug Report → file ghi `&`, không phải `&amp;`.

### 2.AA Nút Crawl: dialog chọn việc crawl, thêm crawl Wine (22/10/2026)

**Commit `e7f2acb` (tài liệu `455047d`); lúc viết thì chưa commit. Có trong `dist/` build 22/10 (đã grep), chưa thử trên game.** Người dùng yêu cầu. 701 → 710 test, 38 file; typecheck (cả cấu hình strict) và prettier sạch trên mọi file đã sửa.

**Người dùng muốn:** nút Crawl Building thành **Crawl**; bấm thì mở dialog có checkbox các việc sẽ crawl, crawl building cũ là một trong số đó; thêm checkbox **crawl wine**, kết quả dạng:

```
const csv = `
account,town,stock,consume,maxSupply
Smalldevil1, S-Nuithanh    , 0    , 194    , 65000
`;
```

với `maxSupply` là số rượu town nguồn chuyển được.

**Người dùng chọn** (bốn câu hỏi, mỗi câu có phương án):

- Mỗi dòng là một **town nhận của Auto Wine**, bỏ town nguồn — đúng danh sách `planWineRun` chia rượu.
- `maxSupply` = **tồn kho nguồn − 1 giờ tiêu thụ của chính nó** (`getSourceSupply`, chính `supply` Auto Wine dùng), giống nhau ở mọi dòng. Nhiều town nguồn được tick → popup chọn như nút Start.
- **Scan trước rồi đọc** (như Start của Auto Wine); Scan từ chối (timer đang bật) thì không lưu gì.
- **Lưu file** `ikariam-wine-<tài khoản>-<giờ UTC>.js`, nội dung đúng đoạn trên; khoảng trắng chép theo mẫu (bốn dấu cách trước dấu phẩy, một sau).

**Chọn trong lúc làm:** tồn kho và tiêu thụ làm tròn tới đơn vị (`Math.round`); town chưa có số đo lấy Wine/h đã lưu và tồn kho 0, như `buildWineTowns` của Auto Wine; dấu `` ` ``, `\` và `${` trong tên town được escape để file vẫn là JavaScript hợp lệ (dấu phẩy trong tên thì không — sẽ thành thêm một cột CSV); tick cả hai thì Building lưu trước (Wine phải chờ Scan); hai ô mặc định không tick, không nhớ lựa chọn; dialog đóng khi bấm Crawl.

| Thay đổi | Ở đâu |
| -------- | ----- |
| `buildWineCsv(fromTown, accountName)`; `hasReceiversFor` (phần kiểm town nhận và toast, tách ra từ `enqueueWineRun` để dùng chung); `escapeTemplateLiteral` | `send-resources/features/auto-wine.ts` |
| `crawlWine` (kiểm town nhận → Scan → lưu file), `runCrawl`; action `crawl.open`, `crawl.run`, `crawl.wineFrom`; bỏ `buildingHelp.save` | `send-resources/app.ts` |
| `openCrawlDialog`, `readCrawlChoice` (`#ikaCrawlBuilding`, `#ikaCrawlWine`) | `send-resources/ui/dialogs.ts` |
| `downloadText(filename, text, mimeType)` (`downloadJson` đi qua nó); `timestampedFilename(…, extension = "json")` | `send-resources/ui/data-transfer-ui.ts` |
| `PANEL.crawl` ("Crawl") thay `crawlBuildingHelp`; `CRAWL_DIALOG`; câu `BUILDING_CRAWL.noDialog` chỉ đường mới | `send-resources/messages.ts`, `ui/panel.ts`, `features/building-help-crawler.ts` |

**Test, đã thấy đỏ** (script `break-fix.mjs` ở scratchpad: bỏ đúng một phần, chạy một file test, chép file gốc về; `md5sum -c` OK cho cả bốn file nguồn):

- `auto-wine.test.ts`, `buildWineCsv` (+2): đúng từng ký tự với hai town nhận khi town nguồn cũng nằm trong danh sách nhận — đỏ khi không bỏ town nguồn; dấu `` ` `` trong tên — đỏ khi bỏ escape.
- `app.test.ts`, "Crawl with Wine ticked" (+3, đặt trong nhóm "Auto Wine" để dùng lại board và dropdown): Scan rồi lưu đúng file (tên, kiểu, nội dung đọc từ board mà mock Scan vẽ); Scan từ chối → không lưu; không có town nhận → không Scan, không lưu. Hai test đầu đỏ khi bỏ bước chờ Scan.
- `app.test.ts`, "the Crawl dialog" (+3): nút panel ghi Crawl và dialog có đủ hai ô — đỏ khi nút còn action cũ; không tick gì → toast, không crawl — đỏ khi bỏ điều kiện; tick Building → lưu trang Help — đỏ khi bỏ dòng đó.
- `data-transfer-ui.test.ts` (+1): đuôi file khác — đỏ khi cố định `.json`.

**Chưa kiểm chứng:**

- **Mở dialog Crawl có đóng trang Help của game không.** Dialog đi qua `createPopup` của game như mọi dialog Settings; `#buildingDetail` chỉ được đọc sau khi bấm Crawl. Nếu lúc đó trang Help đã mất, Building báo toast "Open Help … first" — khi đó cần đọc trang Help trước khi mở dialog.
- Scan kiểu đi bộ (khi không đọc được model) kết thúc bằng `backToCity`, có thể tải lại trang; khi đó file không được lưu — cùng giới hạn với Start của Auto Wine (§2.K).

**Cần thử trên game:** mở Help > building details ở một công trình → Crawl → chọn Building → Crawl: file JSON như trước. Rồi Crawl → chọn Wine → Crawl (timer tắt): toast "Sync finished", rồi file `ikariam-wine-….js` có một dòng cho mỗi town nhận; so tồn kho và tiêu thụ với board.

**Đổi cùng ngày, theo yêu cầu người dùng — mỗi lần một việc crawl, danh sách dễ mở rộng:**

- **Radio thay checkbox** ("tránh checkbox gọi nhiều crawl gây lỗi"): một nhóm (`name="ikaCrawlKind"`), mặc định không chọn gì; bấm Crawl khi chưa chọn → "Pick what to crawl.". Các lựa chọn riêng của bản checkbox ở trên (tick cả hai thì Building trước, ô mặc định không tick) không còn. Người dùng cho chọn radio hoặc dropdown; chọn radio (hai mục, thấy cả hai cùng lúc).
- **Mỗi loại crawl khai báo một lần.** Nhãn là một key của `CRAWL_DIALOG.kinds` (`messages.ts`) — dialog vẽ một radio cho mỗi key theo thứ tự đó, id `ikaCrawl_<kind>` (`crawlRadioId`), `CrawlKind = keyof typeof CRAWL_DIALOG.kinds`. Việc chạy là một mục của `CRAWLS: Record<CrawlKind, () => void>` trong `app.ts`; `runCrawl` gọi `CRAWLS[kind]()`. **Thêm loại crawl mới = một nhãn + một hàm chạy**; có nhãn mà thiếu hàm thì không biên dịch được.
- **Đã thấy đỏ:** thêm key thứ ba vào `kinds` mà không có hàm chạy → `error TS2741: Property 'army' is missing …` (`app.ts:369`); nối `building` vào hàm rỗng → test Building đỏ; đưa input về checkbox → test radio đỏ (test giờ duyệt mọi key của `CRAWL_DIALOG.kinds`).
- Bảng ở trên: id ô giờ là `#ikaCrawl_building`, `#ikaCrawl_wine` (không còn `#ikaCrawlBuilding`, `#ikaCrawlWine`).
- Số test vẫn 710 (test dialog viết lại cho radio).

**Sửa cùng ngày — file rượu thiếu town.** Người dùng báo: Scan có vẻ không lấy town cuối của board, file xuất không có town cuối, Auto Wine Settings phải bấm Load. Đã kiểm:

- **Scan đi đủ mọi town** (đọc code, chưa đo trên game): `syncAllTowns` duyệt mọi `ownCity` trong `relatedCityData`. Một test tạm với board 3 town và 3 response Scan ghi đúng rượu của từng town và vẽ đủ 3 hàng Resource; test này không giữ trong repo.
- **Nguyên nhân là lựa chọn của chính đợt này:** Crawl Wine lấy town nhận đã lưu (`loadReceivers`), còn Start của Auto Wine đo lại sau Scan (`saveMeasuredReceivers`, tức Load + Save). Town chưa từng Load vào Auto Wine Settings (Wine/h 0 hoặc trống) bị bỏ khỏi file dù Scan vừa đo. Crawl còn kiểm town nhận **trước** Scan, nên cấu hình chưa có town nhận thì từ chối luôn.
- **Sửa, người dùng chọn ("làm giống Start, Load + Save rồi xuất file"):** `crawlWine` giờ Scan → `saveMeasuredReceivers()` → kiểm town nhận → lưu file. Như Start, nó ghi đè Wine/h đã lưu bằng số đo — nên Auto Wine Settings hiện số mới mà không cần Load. Town nguồn (tick Sender) vẫn không có dòng, theo lựa chọn trước của người dùng — nhiều khả năng là lý do town đầu board cũng vắng.
- **Test** (`app.test.ts`, "Crawl with Wine picked", viết lại): REGRESSION — chưa lưu town nhận nào, Scan đo M-Corinth, file có dòng của nó và town nhận được lưu; Scan từ chối → không lưu file, không đổi cấu hình; không town nào uống → vẫn Scan, có toast "No town is set to receive wine", không có file. Đỏ khi bỏ `saveMeasuredReceivers()`, và đỏ khi đưa bước kiểm town nhận về trước Scan. 715 test.
- **Chưa đo:** response Scan của mỗi town trên game có đúng là của town đó không; và `CurrentCityId` của board (`game-api.ts`) trả town đang chọn khi nền không phải city view — Scan từ đảo hoặc bản đồ có thể ghi tài nguyên của mọi town vào town đang chọn (đọc code, chưa thử).

### 2.AB Panel Send Resources: thu gọn / mở từng nhóm (22/10/2026)

**Commit `e7f2acb` (tài liệu `455047d`); lúc viết thì chưa commit. Có trong `dist/` build 22/10 (đã grep), chưa thử trên game.** Người dùng yêu cầu. 710 → 715 test, 38 file; typecheck (cả cấu hình strict) và prettier sạch trên mọi file đã sửa.

**Người dùng chọn** (hai câu hỏi có phương án): thu gọn **từng nhóm** trong panel (Wine / Transport / Build / Queue / Account / Data / Notifications), không phải cả cửa sổ hay hộp thoại Transport Settings; trạng thái **được nhớ** qua các lần tải trang.

| Thay đổi | Ở đâu |
| -------- | ----- |
| `group(key, body)` nhận key của `PANEL.groups` (thay vì chữ tiêu đề): khối có `data-ika-group="<key>"`, tiêu đề `.ika-group-title`, nội dung bọc trong `.ika-group-body`; nhóm đã thu gọn mang class `ika-group-collapsed` ngay khi vẽ | `send-resources/ui/panel.ts` |
| `watchGroupTitles`: bấm tiêu đề nhóm → bật/tắt class, lưu danh sách nhóm đang thu gọn ở `ikaPanelCollapsedGroups` trong store của tài khoản (cạnh vị trí và trạng thái mở/đóng của cửa sổ; key không được phân loại nên **không vào bản export**, như hai key đó). Nghe `click` trên nội dung cửa sổ, như `watchNotificationSwitches` | `panel.ts` |
| `groupStyles`: tiêu đề có con trỏ tay, ▾ khi mở, ▸ khi thu gọn; nhóm thu gọn ẩn `.ika-group-body` (chỉ ẩn, không xoá — nút trong đó vẫn được tìm thấy, ví dụ nhãn Start Timer). Đặt trong `panel.ts` cạnh `menuEntryStyles`, không trong `styles.ts`: `styles.ts` import từ `panel.ts` sẽ thành vòng import | `panel.ts` |

**Mặc định:** mọi nhóm mở. **Không làm:** thu cả cửa sổ; phím tắt; hiệu ứng trượt.

**Test** (`ui/panel.test.ts`, +5), đã thấy **đỏ**: ban đầu mọi nhóm mở; bấm tiêu đề thu rồi mở lại, nhóm khác không đổi, nút trong nhóm thu gọn vẫn cập nhật được — đỏ khi bỏ `watchGroupTitles`; REGRESSION: thu gọn còn nguyên sau khi dựng lại panel — đỏ khi không lưu, và đỏ khi lúc vẽ bỏ qua giá trị đã lưu; CSS ẩn nội dung — đỏ khi bỏ rule; key không vào export (`classifyKey` trả `null`). (Lần làm hỏng đầu tiên cho phần "không lưu" sinh code sai cú pháp nên file test không chạy — lỗi của bước kiểm, đã làm lại bằng thay đổi hợp lệ.)

**Chưa kiểm chứng:** hiển thị thật (▾/▸, cỡ chữ) trong cửa sổ trên game; giới hạn 10 hàng của queue (`capVisibleRows`) khi nhóm Queue đang thu gọn — khung chưa có layout thì giữ giới hạn cũ, mở lại thì lần vẽ kế tiếp đặt lại (cùng hành vi như khi panel đóng).

**Cần thử trên game:** bấm tiêu đề từng nhóm → thu / mở; thu vài nhóm rồi tải lại trang → vẫn thu; Start Timer trong nhóm Transport đang thu → mở nhóm ra thấy nhãn đúng.

**Thêm cùng ngày, người dùng yêu cầu — nút thu gọn cả cửa sổ:** trên thanh tiêu đề của cửa sổ Send Resources có nút **▾** (thu) / **▸** (mở), cạnh ✕. Thu gọn chỉ còn thanh tiêu đề (ẩn nội dung và footer), cửa sổ vẫn mở và kéo được; khác ✕ (đóng hẳn). **Nhớ** qua các lần tải trang, cùng cách với các nhóm (chọn ở đây, theo lựa chọn "nhớ" của người dùng cho nhóm).

| Thay đổi | Ở đâu |
| -------- | ----- |
| Tùy chọn mới `collapsible` của `createWindow`: nút `.ika-window-collapse` trong header (▾ / ▸, tooltip `WINDOW_COLLAPSE_TITLE` / `WINDOW_EXPAND_TITLE`), class `ika-window-collapsed` trên cửa sổ ẩn `.ika-window-body` và `.ika-window-footer`. Có `store` thì nhớ ở `ikaWindowCollapsed_<id>` — key không phân loại, **không vào export**, như vị trí. Hai nút header bọc chung một `<span>` để `space-between` giữ tiêu đề trái, nút phải. Kéo cửa sổ bỏ qua cả hai nút (trước chỉ bỏ qua ✕) | `core/ui/window.ts`, `core/messages.ts` |
| Panel bật `collapsible: true` | `send-resources/ui/panel.ts` |

**Test** (`core/ui/window.test.ts` +5, `ui/panel.test.ts` +1), đã thấy **đỏ**: không có nút nếu không bật; bấm nút thu rồi mở, cửa sổ vẫn mở — đỏ khi click không đổi gì; còn thu sau khi dựng lại — đỏ khi không đọc giá trị đã lưu; CSS ẩn body và footer — đỏ khi bỏ rule; bấm nút không kéo cửa sổ — đỏ khi điều kiện chỉ còn ✕; panel có nút và nhớ — đỏ khi panel không bật `collapsible`. 715 → 721 test.

**Cần thử trên game:** bấm ▾ → chỉ còn thanh tiêu đề; kéo thanh tiêu đề vẫn được; bấm ▸ → mở lại; thu rồi tải lại trang → vẫn thu.

### 2.AC Hai bug report, shipment mất và gửi lặp, Esc thu gọn cửa sổ (26/10/2026)

**Commit `fac13d6` (code và test, 13 file trong `src/`); phần ghi vào tài liệu này chưa commit lúc viết. Có trong `dist/` build 26/10 13:56 (đã grep), chưa thử trên game.** Bản tiếng Anh, chi tiết hơn: handover §27. 721 → 735 test, 38 file; typecheck và prettier sạch trên mọi file đã sửa.

#### 1. Bug report 24/10 (`SClone1`)

File `sample/ikariam-bug-report-SClone1-2026-10-24-13-30-56.json` (gitignored).

- **198 lần `reading 'apply'` ở Empire Overview.** Handler của board cho nút nâng cấp của game chỉ tạo `upgradeSuccessCheck` khi link có `function=upgradeBuilding`, nhưng luôn subscribe. Link thật của game là `?action=UpgradeExistingBuilding&actionRequest=…&cityId=…&position=…&level=N` — **không có `function`** (đo trong report) — nên subscribe `undefined`, và wrapper `isolatedSubscriber` của §2.X biến nó thành subscriber ném lỗi ở mọi response sau đó. `Callbacks.add` của jQuery bỏ qua thứ không phải hàm; wrapper thì không. **Sửa hai chỗ:** `events().sub` bỏ qua thứ không phải hàm (`empire-overview/events.ts`); `render.ts` chỉ subscribe trong nhánh tạo ra handler.
- **Mất shipment.** Lần đổi sang town nguồn chưa tới nơi thì 30 s không gửi lại (`ika_pendingTownSwitch`, §2.L phần 5); trong lúc đó `gotoTown` ném lỗi, runner bỏ task sau 5 lần liên tiếp — mất 5 shipment từ M-Clone1. **Sửa, người dùng chọn (hoãn hay bỏ):** `gotoTown` ném `TownSwitchPendingError`, `handleSendResource` trả `defer` → task chờ lượt sau.
- **Vì sao đổi sang M-Clone1 không tới nơi — vẫn mở.** Lần 20:29:37 giải thích được: `backToCity("shipment sent")` của shipment trước tải lại trang 1–3 s sau khi bấm, lệnh đổi town của task kế được gửi trong khoảng đó và bị lần tải lại cướp mất. Lần 20:30:39 chưa giải thích được. Người dùng còn báo queue tạo từ Transport Settings không gửi được, "bấm Scan rồi setting lại" thì được — **chưa giải thích**: Scan không tải lại trang, không đụng form đổi town.
- Đo được trong cùng report: `backgroundData` của response nâng cấp là `""` (xác nhận suy luận ở §2.V); giá trị `queueETA` là chuỗi JSON `{version, items:[{timestamp, cityName}]}`; `provideFeedback` sau khi nâng cấp là `{"location":1,"text":"Your order has been carried out.","type":10}`; không lọt giá trị `actionRequest` nào (0). Report ghi jQuery của trang là 4.0.0 — chưa kiểm trên trang.

#### 2. Log khi đổi town

Để tìm ca còn mở ở trên: `gotoTown` ghi đường đã dùng (`Switch to "<town>" sent through the game's form | the board's town name | the dropdown`), và `watchTownSwitchResponses` (gọi trong `app.ts`) ghi câu trả lời của server cho mọi request `function=changeCurrentCity`: `Town switch answered: city id <id> -> [<tên các entry>] custom: <json>` hoặc `(no custom)`, đã che token (`redactTokens`, giờ export từ `core/ikariam/http.ts`), cắt ở 400 ký tự.

Số đo đầu tiên (report 26/10 bên dưới): 12:44:58 đổi sang W-Athens → `custom: ["reload", {"link": "?view=city&cityId=…` và tới nơi; 12:44:20 một request đổi town (city id 297039) được trả `[updateGlobalData, changeView, …] (no custom)` — chưa biết ai gửi, nghĩa là gì.

#### 3. Lỗi của chính mình: một shipment gửi 8 lần

Để sửa cuộc đua lúc 20:29:37, cùng lượt đó cho `handleSendResource` **chờ 10 s** sau `backToCity("shipment sent")`. **Sai:** cú bấm tải lại trang trong 1–2 s, handler chết giữa lúc chờ, không trả `done`; runner chỉ xoá task khỏi queue đã lưu khi handler trả về → trang mới gửi lại đúng task đó. Report 26/10 của người dùng (`sample/ikariam-bug-report-Smalldevil-2026-10-26-05-46-39.json`): "W-Athens → C-Thebes 6.820 wine" gửi **8 lần** từ 12:45:04 đến 12:45:36 (7 × 6.820, rồi 5.411 khi W-Athens hết rượu) — khoảng 53.000 wine sang C-Thebes cho lệnh 6.820. Test viết kèm lại khẳng định việc chờ; game giả trong test không tải lại trang nên test xanh.

**Đã gỡ:** handler trả kết quả ngay sau cú bấm như trước; test giờ yêu cầu nó resolve mà không chờ timer nào sau cú bấm. Đã thấy **đỏ** khi đưa lại `await sleep(10_000)` (`1 failed | 24 passed`). **Cuộc đua lại còn mở** — muốn sửa an toàn phải lưu kết quả task trước khi chờ trang rời đi, tức là sửa `TaskRunner`; chưa thiết kế.

Đã nhắc người dùng kiểm queue xem còn task C-Thebes sót lại không; chưa biết đã kiểm chưa.

#### 4. Esc thu / mở cửa sổ Send Resources

Người dùng yêu cầu: Esc thu / mở cửa sổ thay vì tắt, cửa sổ lúc nào cũng hiện. **Người dùng chọn** (một câu hỏi có phương án): bỏ nút ×, mục menu (và nút dự phòng) cũng chỉ thu / mở, tải trang luôn hiện dù bản cũ đã lưu "đóng".

| Thay đổi | Ở đâu |
| -------- | ----- |
| Tùy chọn mới `alwaysOpen` của `createWindow`: không có ×, mở ngay khi tạo (bỏ qua `rememberOpen` / `openByDefault`), `close()` và `toggle()` không làm gì, Esc gọi `toggleCollapsed()` thay vì `close()` (vẫn bỏ qua khi đang gõ) | `core/ui/window.ts` |
| `GameWindow.toggleCollapsed()` — nút ▾/▸ cũng dùng nó — và tùy chọn `onCollapsedChange(collapsed)`, gọi sau mỗi lần thu / mở | `core/ui/window.ts` |
| Panel bật `alwaysOpen: true`; `togglePanel` (mục menu) thu / mở; mở ra thì vẽ lại queue ngay (`onCollapsedChange`); nhịp cập nhật trạng thái chỉ vẽ lại khi đang mở | `send-resources/ui/panel.ts` |

Key `ikaWindowOpen_<id>` của bản cũ vẫn nằm trong storage; cửa sổ này không đọc nữa, không xoá.

**Test:** `core/ui/window.test.ts` +7; `ui/panel.test.ts`: 4 test cũ về mở / đóng viết lại thành thu / mở, +1 (Esc thu panel). Đã thấy **đỏ**: Esc trở lại `close()` → 3 failed; panel không có `alwaysOpen` → 2 failed. 727 → 735 test.

**Chưa kiểm chứng:** Esc trên game có đụng popup của chính game không (vẫn nghe ở `document` như trước).

**Cần thử trên game:** Esc → chỉ còn thanh tiêu đề, Esc lần nữa → mở; mục menu làm y vậy; tải lại trang → cửa sổ vẫn hiện, thu hay mở như lúc rời; không còn ×.

### 2.AD Auto Wine tự chọn town nguồn, bỏ town tự làm đủ rượu (26/10/2026, chiều)

**Commit `1c41ce8` (tài liệu `1f631d4`), đã push (kiểm 29/10); lúc viết chưa commit. Có trong `dist/` build 26/10 16:22 (đã grep), chưa thử trên game.** Bản tiếng Anh, chi tiết hơn: handover §28. 735 → 783 test, 38 file; typecheck và prettier sạch trên mọi file đã sửa (`town-cache.test.ts` đã lệch format từ `HEAD`, không format lại).

**Người dùng yêu cầu:** chưa tick town nguồn thì xem các town hiện có, town có **sản lượng wine cao nhất** làm nguồn; chỉ phân phối tới town có **lượng tiêu thụ nhiều hơn lượng khai thác** (mặc định khai thác = 0, để không nhầm các đảo không phải đảo nho). Thêm giữa lượt: **không town nào sản xuất dương** thì lấy town có **nhiều rượu nhất tính theo thời gian còn lại**. Lượt sau: làm nốt hai việc còn treo (phần 4).

**Người dùng chọn** (bốn câu hỏi có phương án): town được chọn **lưu làm Sender** (tick sẵn), không chỉ dùng một lượt; sản lượng lấy từ **board + town cache** (cache bắt đầu ghi sản lượng); Start chọn **sau khi Scan**, Save và Crawl Wine chọn ngay từ số đang có; town ở đảo nho vẫn uống nhiều hơn mức làm ra thì chia theo **mức ròng** (uống 800, làm 500 → 300/h).

#### 1. Sản lượng lấy từ đâu

Đo trong hai bug report của §2.AC: `producedTradegood` là số, `1` là đảo nho (`2`–`4` là hàng khác); `tradegoodProduction` tính **theo giây** — một town đảo nho đọc `0.168`, tức 605/h. Board Empire Overview vẽ đúng số này ở `span.production` của ô wine (`getProduction * 3600`), và để **trống** khi town không ở đảo nho.

| Thay đổi | Ở đâu |
| -------- | ----- |
| `modelWineProduction()`: `tradegoodProduction * 3600` khi đảo làm wine, 0 khi làm hàng khác, `null` khi model không có hai trường đó | `core/ikariam/model.ts` |
| `TownStats.production` (tuỳ chọn): `recordCurrentTown` ghi mỗi khi model có số; snapshot cũ không có trường này đọc là 0 | `send-resources/town-cache.ts` |
| `SEL.resTabWineProduction`; `readWineBoard` trả thêm `production` (trống → 0); `measuredStats` trả `{stock, consume, production}`, board trước rồi tới cache | `core/ikariam/selectors.ts`, `features/auto-wine.ts` |

#### 2. Town nhận

`buildWineTowns` chia theo nhu cầu ròng (uống — đo được, không có thì Wine/h — trừ sản lượng) và **bỏ town có nhu cầu không lớn hơn 0**. Mọi chỗ lập kế hoạch đều qua đây: `planWineRun` (Start, Save, Preview) và `buildWineCsv` (cột `consume` của Crawl Wine giờ là mức ròng). `saveMeasuredReceivers` chỉ lưu town uống nhiều hơn mức làm ra; vẫn lưu mức uống, kế hoạch tự trừ sản lượng.

#### 3. Chọn town nguồn

`chooseWineSource()`: town làm nhiều wine nhất; không town nào làm thì town có **nhiều giờ** rượu nhất theo mức uống của chính nó — **không phải** nhiều rượu nhất; town không uống coi như còn mãi, giữa các town đó town nhiều rượu hơn thắng; town không có rượu không bao giờ được chọn theo cách này. Hoà thì town đứng trước trong `getTownList()` (**xếp theo tên**). `pickWineSource()` lưu bằng `saveSenders`, ghi log và toast lý do; không ai đủ điều kiện → trả `null`, không lưu gì.

| Chỗ gọi | Khi chưa tick Sender |
| ------- | -------------------- |
| Start (`wine.autoRun`) | `runAutoWine(null)`: Scan, rồi `pickWineSource()`, **trước** `saveMeasuredReceivers` (hàm này bỏ qua Sender); không ai đủ điều kiện → `noSourceTicked`, không nạp gì |
| Save (`wine.save`), Crawl Wine | `withWineSource` gọi `pickWineSource()` ngay |
| Preview (`wine.preview`) | xem trước theo `chooseWineSource()` **nhưng không tick** — Save của dialog ghi lại tick từ form |

`noSourceTicked` viết lại: chỉ hiện khi không có số liệu town nào để chọn.

#### 4. Hai việc còn treo, làm ở lượt sau (người dùng yêu cầu)

- **Dự báo của town cache tính theo mức ròng.** `projectedStats` đổi tồn kho theo `consume − production` mỗi giờ: town làm dư thì tồn kho tăng, tới sức chứa (nếu biết) thì dừng; tồn kho đã cao hơn sức chứa thì giữ nguyên. Ghi chú cũ trong hàm ("cố ý không mô hình sản lượng" vì town làm wine chỉ là nguồn) không còn đúng. **"Kho đầy thì ngừng sản xuất" là giả định, chưa đo.**
- **Toast khi không còn town nhận nêu tên các town tự làm đủ rượu.** `hasReceiversFor` chỉ tính town nhận có nhu cầu ròng > 0; không còn ai thì `AUTO_WINE.allMakeTheirOwn` liệt kê các town (trừ town nguồn và Sender) có sản lượng > 0 và ≥ mức uống. Không có town nào như vậy thì giữ câu cũ.

#### 5. Test

`model.test.ts` +6, `town-cache.test.ts` +9, `auto-wine.test.ts` +26, `app.test.ts` +8 và bỏ 1 ("Start báo lỗi và không Scan khi chưa tick nguồn" — chính hành vi người dùng yêu cầu thay): 735 + 48 = 783. Fixture board ở hai file trước đây cho **mọi** town sản lượng `+10`; giờ để trống như board thật khi không ở đảo nho. Test của `app.test.ts` chạy qua các action thật (Start, Save, Preview, Crawl Wine); test Start khi chưa có nguồn chỉ vẽ board **trong lúc Scan**, nên chọn trước Scan sẽ không thấy gì và test đỏ.

**Đã thấy đỏ, gỡ từng chỗ một, 25 chỗ** (script trong scratchpad sửa một dòng, chạy các file liên quan rồi trả lại, `md5sum -c` sau đó) — danh sách ở handover §28. **Lỗi của chính mình:** test "hoà giờ thì nhiều rượu hơn thắng" vẫn xanh khi gỡ code — danh sách town xếp theo tên nên town đúng đã đứng đầu; đã đổi fixture, giờ đỏ.

**Chưa kiểm chứng:** mọi thứ trên game; kho đầy có ngừng sản xuất không; board ở ngôn ngữ dùng dấu `.` ngăn hàng nghìn (`1.605` đọc thành 1,605 — vốn đã vậy với tồn kho và mức uống).

**Cần thử trên game:** bỏ tick mọi Sender trong Auto Wine Settings, bấm Start → sau Scan, town làm nhiều wine nhất được tick (toast nói town nào, vì sao) và lượt chạy đi từ đó; town đảo nho làm dư không nhận gì; chỉ còn town như vậy thì toast nêu tên.

### 2.AE Đồng bộ queue qua sổ ghi chú của game (29/10/2026)

**Commit `6d0c0a0` (tài liệu `b033eae`), đã push (kiểm 29/10 tối); lúc viết chưa commit. Có trong `dist/` build 29/10 18:32 (người dùng build; đã grep), chưa thử trên game.** **Thay một phần ở §2.AF (29/10 tối):** bỏ khoá (phần 5, và `máy` + `phút` trong header ở phần 2), định dạng ghi giờ là `Q2<fp>|…` (vẫn đọc `Q1`), nâng cấp giữ chỗ **trước khi mở công trình** chứ không còn ngay trước nút Upgrade (phần 4) — cách cũ làm game từ chối cú bấm. Bản tiếng Anh: handover §29. Plan viết trước khi code, cập nhật lại theo code sau khi làm xong. 783 → 880 test, 39 file; typecheck sạch (`tsc` cả hai cấu hình); prettier sạch trên mọi file đã sửa, trừ ba file đã lệch từ `HEAD` (`http.test.ts` có sửa — phần thêm vào đã đối chiếu với bản prettier, không format lại cả file).

Không phải mục O ở §4.2 (O là sổ ghi chú riêng của tool, lưu IndexedDB); ở đây dùng **sổ ghi chú có sẵn của game** làm chỗ chứa queue dùng chung giữa các máy.

**Người dùng yêu cầu:** ghi queue (transport + building) vào note của game để sang máy khác queue vẫn chạy. Tạo queue thì ghi luôn vào note, queue chạy xong thì xoá khỏi note; nút Scan thêm việc sync note vào queue; note giới hạn **200 ký tự** (theo người dùng, chưa đo) nên ghi gọn nhất có thể; xử lý xung đột: máy 1 tạo queue, máy 2 chạy vài mục, quay lại máy 1 thì máy 1 phải biết các mục đó đã chạy. Thêm giữa lượt: "update chi tiết plan, và nhớ tạo test đầy đủ".

**Người dùng chọn** (bốn câu hỏi có phương án): đọc note **khi Scan và mỗi lần tải trang**, trước khi runner chạy task đầu tiên; **khoá trong note** để hai máy không cùng chạy; script **chiếm cả note**; **không ghi Auto Wine**, hết chỗ thì mục dư chỉ nằm ở máy local, kèm cảnh báo.

#### 1. API của sổ ghi chú (capture của người dùng, 29/10, s303-en)

| Việc | Request | Response |
| ---- | ------- | -------- |
| Đọc | `GET ?view=avatarNotes&…&ajax=1&actionRequest=…` (các tham số khác là vị trí khung của game) | **Chưa thấy thân response.** Ô ghi chú trên trang là `#js_notesMessages` (class `notesTextBox`), `maxLength` = -1 — HTML không giới hạn; ký tự `\|;>.@` lưu rồi mở lại vẫn nguyên |
| Ghi | `POST ?action=Diplomacy&function=saveAvatarNotes`, form `notes=<nội dung>&ajax=1&actionRequest=<token>` | `{"dataForJSCallback":[],"actionRequest":"<token mới>"}` — **object, không phải mảng**, không trả lại nội dung note; token đổi sau mỗi lần ghi |

Đã làm trong `core/ikariam/http.ts`:

- `ikariamRequest` chỉ gửi GET và ném lỗi khi JSON không phải mảng → tách phần chờ khoảng cách giữa request (`waitForRequestSlot`) và phần gửi + parse (`fetchJson`) ra dùng chung; thêm **`postIkariamForm`** gửi POST form, nhận response object, lấy `actionRequest` ở cấp ngoài cùng làm token mới nhất. Response của POST **không** phát qua `onResponse` (subscriber chờ dạng mảng).
- **`readAvatarNotes`**: `ikariamRequest({view: "avatarNotes"})`, rồi `findNotesText` tìm trong **mọi chuỗi** của response (thân response chưa capture được) chuỗi HTML có `js_notesMessages`, parse bằng `DOMParser` (không chạy script), lấy chữ của ô đó (entity HTML được giải). Chuỗi chỉ nhắc tên id mà không có phần tử → không tính. Không tìm thấy ô → **ném lỗi**, không trả chuỗi rỗng: coi nhầm là note rỗng sẽ xoá queue của máy khác.
- **`saveAvatarNotes(text)`**: `postIkariamForm({action: "Diplomacy", function: "saveAvatarNotes"}, {notes: text})`.
- **Đổi so với plan ban đầu:** **không** ghi token mới vào `ikariam.model.actionRequest`. Module này cố ý không áp response vào game (ghi chú đầu file), và `upgradeBuildingNow` (§2.T phần 6) đã gửi action bằng token của riêng ta mà không đụng model. Game có từ chối token cũ sau khi ta ghi note không: **chưa đo** — xem phần 4 về chỗ đặt "giữ chỗ" để tránh rủi ro này.

#### 2. Cách ghi gọn

```
Q1<fp><máy><phút>|<mục>;<mục>;…
```

| Phần | Độ dài | Nghĩa |
| ---- | ------ | ----- |
| `Q1` | 2 | dấu nhận + phiên bản; note không rỗng mà không đúng định dạng này là **của người dùng** (`foreign`) |
| `fp` | 2 | dấu vân tay danh sách town: băm city id theo thứ tự dropdown, mod 36² (`townFingerprint`). Khác máy local → số thứ tự town trong note **không dùng được** (lập town mới, đổi tên làm dịch thứ tự) → không sync. Hai danh sách khác nhau trùng dấu: 1/1296 |
| `máy` + `phút` | 2 + 3 | khoá: mã máy đang chạy queue (2 ký tự hệ 36, `00` = không ai giữ) và phút ghi khoá (phút Unix mod 36³ ≈ 32 ngày, tuổi tính theo modulo) |
| Transport | 6 + lượng | `<id 2><từ 1><tới 1><hàng 1><lượng hệ 36>` — `k735w99c` = mục `k7`, town 3 → 5, gỗ, 12000. Hàng: `w` gỗ, `v` rượu, `m` cẩm thạch, `g` thuỷ tinh, `s` lưu huỳnh |
| Building | 4–5 | `@<town 1><ô 1><cấp hệ 36>` — `@38l` = town 3, ô 8, nâng tới cấp 21 |

Town và ô ghi một ký tự hệ 36 (tối đa 36 town, ô 0–35), cấp 1–1295. Header 10 ký tự; transport 12000 là 8 ký tự + `;` → **21 transport** trong 200 ký tự (đo bằng test, `encodeNote`); building 4–5 ký tự + `;` → khoảng 35.

- Mục nào định dạng không chở được (town ≥ 36, lượng không nguyên, cấp ngoài khoảng) thì **không ghi**, nằm yên ở local (`isWritable`).
- Một mục hỏng trong note → **cả note** là `foreign`: bỏ riêng mục hỏng sẽ bị đọc thành "máy khác đã chạy" và xoá ở local.
- Transport có **id riêng** (`noteId`, 2 ký tự, thêm vào `SendResourceTaskData`), gán lúc sync đầu tiên, tránh id đã có trong mốc và trong note. Hai máy tự gán id độc lập nên có thể trùng: id local chưa có trong mốc mà note có cùng id với tuyến / hàng khác → local đổi id mới, giữ cả hai (`assignShipmentIds`). Building nhận diện bằng **(town, ô, cấp)**.
- Tên công trình **không ghi**. Mục building nhận từ note có tên tạm `Position <ô> <cấp>` (`QUEUE_NOTE.placeholderBuilding`); handler chỉ dùng `positionId`, tên để hiển thị và để `levelOf` đọc cấp.
- Town trong note là **số thứ tự dropdown** (như queue hiện tại), đổi sang tên town khi đưa vào `listAutoBuild`.

#### 3. Gộp ba chiều: mốc / local / note (`mergeEntries`, hàm thuần)

Mỗi máy lưu **mốc** = danh sách mục lần cuối hai bên khớp nhau (`ikaQueueNoteBase`, theo tài khoản, nhóm `runtime` khi export). Với mỗi mục:

| Mốc | Local | Note | Kết quả |
| :-: | :---: | :--: | ------- |
| có | có | có | giữ; lượng transport: bên nào khác mốc thì lấy bên đó, cả hai khác (hoặc không có mốc) thì lấy **nhỏ hơn** (lượng chỉ giảm) |
| có | có | không | máy khác đã chạy / xoá → **xoá ở local** (kể cả task `upgradeBuilding` của lượt build đang chờ) |
| có | không | có | local đã chạy / xoá → **xoá khỏi note** |
| không | có | — | local mới thêm (hoặc lần ghi trước chưa tới) → **thêm vào note** |
| không | không | có | máy khác mới thêm → **thêm vào local** (transport nối cuối queue, building nối cuối danh sách của town) |

- **Thứ tự:** note giữ thứ tự của note, mục mới từ local nối cuối; local giữ thứ tự local, mục mới từ note nối cuối. **Đổi thứ tự không đồng bộ** giữa các máy.
- **Ghi:** chỉ khi chữ mới khác chữ đang có. Thành công → mốc = những mục đã ghi. Lỗi → mốc = note vừa đọc (test "after a write that failed, still drops what the other computer then ran": giữ mốc cũ thì một mục máy khác thêm rồi chạy sẽ **sống lại**).
- **Hết chỗ:** mục không vừa **không vào note và không vào mốc** → lần sync sau thử lại.
- **Note rỗng → mốc bỏ đi** (coi như mới): note bị xoá tay, hay chưa từng ghi, không được hiểu là "mọi lệnh đã chạy ở máy khác". Hệ quả: **không xoá được queue bằng cách xoá note** — xoá trong tool.
- Task không thuộc note (Auto Wine, task `upgradeBuilding` của lượt build) và mục không ghi được thì sync không đụng tới.

Ví dụ của người dùng (test "settles the player's case end to end"): máy 1 tạo A, B, C (mốc = note = A,B,C). Máy 2 sync → nhận A, B, C; chạy A, B → note = C. Máy 1 tải trang: A, B có trong mốc, có ở local, không có trong note → xoá ở local, **trước khi runner chạy task đầu tiên**.

#### 4. Khi nào đọc / ghi

| Lúc | Việc | Ở đâu |
| --- | ---- | ----- |
| Tải trang | đọc → gộp → ghi nếu khác. Runner **chờ** lần sync này xong (`canRun` = khoá tab **và** `queueNoteAllowsRunning`); đọc lỗi / note của người dùng → runner chạy như trước khi có tính năng này, chỉ log | `startQueueNoteSync`, cuối `start()` |
| Nút Scan | sau một Scan **đã chạy** (Scan từ chối thì không): sync. Note của người dùng hoặc khác `fp` → `confirm` **ghi đè note bằng queue máy này**; toast kết quả (số mục, số mục dư, lỗi) | `syncQueueNoteFromScan`, action `build.scan` |
| Sau mỗi thay đổi local | mọi lần ghi queue (`TaskQueue` có callback mới) và mọi lần `saveAutoBuild` → sync sau **2 s** (gom nhiều thay đổi liền nhau). Bỏ qua khi phần được copy của local không đổi từ lần sync trước (ví dụ chỉ task Auto Wine / lượt build đổi), và khi chính module đang ghi | `queueChanged`, `setQueueChangeListener` |
| Bật Start Timer (runner chạy) | sync để lấy khoá ngay (trước lần sync lúc tải trang thì để lần đó lấy) | `queueRunnerStarted`, `startRunner` |
| **Ngay trước hành động không lui được** | **giữ chỗ**: đọc note, ghi trạng thái **sau** hành động; queue local giữ nguyên tới khi handler trả kết quả | `claimShipment`, `claimUpgrade` |

Kết quả giữ chỗ và handler làm gì:

| Kết quả | Khi nào | Shipment | Upgrade |
| ------- | ------- | -------- | ------- |
| `go` | bình thường; cả khi đọc / ghi note lỗi, note của người dùng, task không thuộc note (Auto Wine) | gửi tiếp | bấm tiếp |
| `gone` | mục có trong mốc mà không còn trong note: máy khác chạy / xoá rồi; local xoá theo | `done`, không mở form | `done`, không bấm |
| `changed` | máy khác đã gửi một phần: lượng sau gộp khác lượng local | `progress` với lượng mới, không mở form | — |
| `blocked` | khoá của máy khác còn mới | `defer`, không mở form | hết lượt town, không bấm |

- **Shipment:** giữ chỗ **sau** các kiểm tra town (action point, đủ hàng, có cảng), **trước** khi mở form. Lượng ghi = `min(sức chở tàu đang rảnh, lượng gửi được)`; form đọc lại số tàu, lệch thì lần sync sau sửa (lượng local khác mốc → lấy local). Đặt trước form vì form của game mang token của chính nó: ghi note **sau** khi form đã hiện có thể làm token đó cũ (chưa đo), và handler coi mọi lần bấm submit là đã gửi → nếu bị từ chối thì mất lệnh.
- **Upgrade:** giữ chỗ **ngay trước khi bấm nút Upgrade** (đổi so với plan: "trước khi mở công trình"), trước lần kiểm tra "town đang xây" cuối. Lý do: town thiếu tài nguyên thì hết lượt ở bước tìm nút — giữ chỗ sớm hơn sẽ thêm hai lần ghi note mỗi lượt (xoá rồi ghi lại) cho mỗi town như vậy. Rủi ro đổi lại: nút mang token của game, nếu game từ chối token cũ sau khi ta ghi note thì lần nâng này không bắt đầu — lệnh **không mất** (handler đã giữ mục khi không thấy công trường), lần sync sau ghi lại.

Vì sao cần giữ chỗ: gửi hàng xong là trang tải lại ngay (`backToCity`, §2.AC: chờ ở đây từng làm một shipment gửi 8 lần). Một lần ghi note sau khi gửi sẽ chết theo trang; máy 1 tắt luôn thì máy 2 thấy mục còn trong note và **gửi lại**. Ghi trước: hành động không xảy ra thì task vẫn ở local, khác mốc → lần sync sau ghi lại vào note (test "puts a shipment back in the notepad when the action did not happen").

Mọi lần đọc / ghi note (sync và giữ chỗ) chạy **lần lượt** (`oneAtATime`), không chồng nhau.

#### 5. Khoá hai máy

- Mã máy: 2 ký tự ngẫu nhiên, không bao giờ `00`, ở `localStorage` key `ikaQueueNoteMachine` — **không thuộc tài khoản và không vào file export** (`classifyKey` trả `null`; import sang máy khác sẽ làm hai máy trùng mã).
- Lúc sync, nếu runner đang được muốn chạy (Transport / Build timer, hoặc lượt build một lần — `runnerWanted`): khoá trống, của máy khác đã **≥ 10 phút**, hoặc của mình đã **≥ 3 phút** → ghi khoá mình. Giữ chỗ luôn coi là muốn chạy.
- Khoá của máy khác còn mới → `queueNoteAllowsRunning()` = false, runner không chạy task nào (kể cả drain); sync lại mỗi **2 phút** cho tới khi hết hạn rồi tự lấy khoá. Giữ chỗ gặp khoá của máy khác cũng bật vòng kiểm tra lại này.
- Không nhả khoá khi chạy xong (trang tải lại ngay sau đó, lần ghi sẽ chết theo) → máy kia chờ tối đa 10 phút.

#### 6. Note có chữ khác, khác danh sách town, hết chỗ

- Note rỗng → queue rỗng của tool, mốc bỏ đi (phần 3).
- Chữ của người dùng / `fp` khác: lúc tải trang → chỉ log; sau thay đổi → không ghi, log, **toast một lần mỗi trang** (`QUEUE_NOTE.foreign`, chỉ cách bấm Scan). Chỉ Scan hỏi ghi đè.
- Hết chỗ: sau thay đổi → toast một lần mỗi trang nêu số mục dư (`QUEUE_NOTE.overflow`); lúc tải trang chỉ log (trang tải lại liên tục khi automation chạy); Scan luôn nói.

#### 7. Thay đổi

| Thay đổi | Ở đâu |
| -------- | ----- |
| `postIkariamForm`, `findNotesText`, `readAvatarNotes`, `saveAvatarNotes`, `NOTES_BOX_ID`; tách `waitForRequestSlot` / `fetchJson` / `requireToken` khỏi `ikariamRequest` (hành vi giữ nguyên, 29 test cũ xanh) | `core/ikariam/http.ts` |
| Định dạng, `fp`, khoá, gộp ba chiều, sync, giữ chỗ, nối vào trang (**file mới**, người dùng yêu cầu test → file test mới) | `send-resources/queue-note.ts`, `queue-note.test.ts` |
| `SendResourceTaskData.noteId`; `TaskQueue` nhận callback `onChange` gọi sau mỗi lần ghi; `replaceAll` | `core/task-queue.ts` |
| `setQueueChangeListener`; `saveAutoBuild` gọi listener; `KEY.queueNoteBase` | `send-resources/state.ts` |
| Giữ chỗ trước khi mở form gửi / trước khi bấm Upgrade | `features/send-resources.ts`, `features/auto-build.ts` |
| `mayRunQueue` (khoá tab + note), `runnerWanted`, sync lúc tải trang, sau Scan, khi bật runner, listener thay đổi | `send-resources/app.ts` |
| `QUEUE_NOTE` (toast, `confirm`, tên tạm của building) | `send-resources/messages.ts` |
| `ikaQueueNoteBase: "runtime"` | `core/data-transfer.ts` |

#### 8. Test

783 → 880 (+97): `queue-note.test.ts` **71** (mới), `http.test.ts` +9, `send-resources.test.ts` +6, `auto-build.test.ts` +4, `app.test.ts` +6, `data-transfer.test.ts` +1.

- **Định dạng:** từng loại mục, chữ cái từng loại hàng, đọc lại ở biên hệ 36, chữ không bao giờ viết ra bị từ chối, `isWritable`, header, khoá `00`, đọc lại cả note, note rỗng / của người dùng / phiên bản khác / mục hỏng / mục rỗng, dừng ở mục đầu tiên không vừa, vừa khít giới hạn, `fp` theo id và thứ tự.
- **Khoá:** trống / của mình, của máy khác tới đúng 10 phút, quay vòng phút, không muốn chạy, lấy khi trống / hết hạn / của mình đã cũ, không ghi lại khi còn mới, không lấy của máy khác, mã máy.
- **Gộp:** từng dòng của bảng phần 3, lượng (một bên / hai bên / không mốc), mỗi cấp building là một mục, ví dụ máy 1 / máy 2.
- **Sync** (note giả qua mock `readAvatarNotes` / `saveAvatarNotes`, dropdown và storage thật): copy vào note rỗng (Auto Wine không vào), không ghi khi không đổi, nhận mục từ máy khác, ví dụ máy 1 / máy 2 đầu-cuối (đổi `localStorage` giữa hai "máy"), trừ lượng gửi ở máy khác, bỏ building + task lượt build, không đụng task ngoài note, đọc lỗi, không có dropdown, note của người dùng, `fp` khác, lập town mới, ghi đè khi được phép, note bị xoá, ghi lỗi (hai test), hết chỗ rồi có chỗ, trùng id, lấy / không lấy khoá.
- **Giữ chỗ:** trừ lượng, xoá khi gửi hết, `gone`, `changed`, `blocked` + kiểm tra lại, đọc lỗi, note của người dùng, Auto Wine không hỏi gì, lệnh chưa từng sync, ghi lại khi hành động không xảy ra, khớp khi đã xảy ra, upgrade `go` / `gone`.
- **Trên trang:** runner chờ sync lúc tải trang (kể cả lỗi), chờ khoá máy khác rồi tự lấy và thôi kiểm tra, gom thay đổi, không sync vì chính mình / vì thay đổi ngoài note, toast một lần (note của người dùng, hết chỗ), Scan hỏi / không ghi khi từ chối, Scan báo lỗi.
- **Handler:** shipment giữ chỗ trước form với sức chở tàu rảnh, không quá lượng lệnh, `gone` / `changed` / `blocked`, không giữ chỗ khi dừng trước cảng; upgrade giữ chỗ trước khi bấm, `gone` / `blocked`, không giữ chỗ khi không có nút.
- **App** (`queue-note` mock): sync lúc tải trang với đúng `runnerWanted`, runner không chạy (kể cả drain) khi note chưa cho, listener nghe queue và build list, Scan chỉ sync khi đã chạy, bật Start Timer báo lấy khoá. `app.test.ts` đếm timer, nên module thật (timer 2 s) được mock ở file này.
- **HTTP:** POST đúng URL / method / body / token, token mới ở cấp ngoài, response không phải object, HTTP 500, đọc qua `view=avatarNotes`, entity HTML, ô nằm sâu trong response, note rỗng, không có ô → lỗi (kể cả chuỗi chỉ nhắc tên id).
- **Export:** `ikaQueueNoteBase` được phân loại; mã máy không bao giờ.

**Đã thấy đỏ, gỡ từng chỗ một, 46 chỗ** (script `break-note.mjs` trong scratchpad sửa một dòng, chạy file test tương ứng rồi trả lại; `md5sum -c` sau đó: 0 file lệch): 28 chỗ trong `queue-note.ts` (mỗi dòng gộp, lượng, mục hỏng, note rỗng, giới hạn, Auto Wine, `fp`, hạn khoá, quay vòng, làm mới khoá, mốc khi ghi lỗi, giữ chỗ không đụng local, `gone`, `blocked`, kiểm tra lại sau `blocked`, trùng id, task lượt build, cờ tự ghi, bỏ qua khi không đổi, toast một lần, chờ sync lúc tải trang, `queueNoteAllowsRunning`, vòng kiểm tra khoá, `confirm` của Scan, nhận transport từ note, mốc khi hết chỗ), 4 trong `http.ts`, 4 trong handler gửi, 2 trong handler nâng cấp, 5 trong `app.ts`, 1 mỗi file `state.ts`, `task-queue.ts`, `data-transfer.ts`. **Lỗi của chính mình:** test ghi lỗi đầu tiên vẫn xanh khi gỡ "mốc = note vừa đọc" — trong kịch bản đó mốc cũ trùng với note; đã thêm test đúng trường hợp (máy khác thêm rồi chạy giữa hai lần sync), giờ đỏ.

**Chưa kiểm chứng:** mọi thứ trên game; thân response của `view=avatarNotes` (đọc theo id của ô, chưa thấy response thật); giới hạn 200 ký tự (theo người dùng); game có từ chối `actionRequest` cũ sau khi ta ghi note không; đăng nhập máy 2 có đá phiên máy 1 không; tần suất request note (mỗi lần tải trang một lần đọc, mỗi lệnh chạy thêm một lần đọc + một lần ghi) có bị game để ý không.

**Cần thử trên game (`dist/` 29/10 18:32 — có lỗi nâng cấp, xem §2.AF; thử theo §2.AF sau khi build lại):** máy 1 tạo 2–3 transport + vài building → mở sổ ghi chú thấy dòng `Q1…`; máy 2 bấm Scan → queue hiện đủ; máy 2 chạy một lệnh → note bớt một mục; máy 1 tải lại trang → lệnh đó biến khỏi queue máy 1 trước khi chạy; mở cả hai máy cùng bật Start Timer → máy sau log "another computer runs the queue".


### 2.AF Bug report máy 2: Auto Build bấm Upgrade không được; bỏ khoá hai máy (29/10/2026, tối)

**Lúc viết chưa commit; sau đó commit `94d359e` (tài liệu `71d5379`), đã push (kiểm 30/10). Lúc viết chưa build — `dist/` 29/10 18:32 không có phần này (grep `FORMAT_ONE` / `Q2`: 0), và chính bản đó có lỗi dưới đây; bản 30/10 10:26 có (grep `FORMAT_ONE`: 2, `ikaQueueNoteMachine`: 0). Chưa thử trên game.** Bản tiếng Anh: handover §30. 880 → 864 test, 39 file; typecheck sạch; prettier sạch trên mọi file đã sửa.

#### 1. Bug report

`ikariam-bug-report-Smalldevil-2026-10-29-13-10-32.json` (người dùng gửi qua chat; 200 dòng log, 19:37:40 → 20:10:22 giờ máy). Người dùng: tạo queue trên **máy 1**, thao tác trên **máy 2** — report là của máy 2 (tên tạm `Position 6 20` chỉ có ở máy nhận lệnh từ note).

- Sync chạy: mỗi lần tải trang "Notepad on page load: 2 entries in it". Một lần "Failed to fetch" (20:10:19) — trang đang tải lại (keep-alive) đúng lúc đó; lần sau đọc được.
- **Lỗi:** 19:38–19:48 "M-Eretria is already building" (đúng); từ 19:50, **10 vòng liền** "Position 6 20 in M-Eretria: clicked Upgrade but no building site appeared". Ô 6 của M-Eretria (297042) là Tavern (trace ▲ ngày 28/10). Hai bug report cũ (24/10, 26/10): 0 lần dòng này.
- 19:37:40–43: đổi town sang M-Eretria không tới nơi, task nâng cấp bị bỏ sau 5 lần ném trong 4 s — lỗi đổi town còn mở từ §2.AC; mục vẫn còn trong cấu hình, không mất.
- Lỗi Empire Overview trong report (ResizeObserver 151 lần, `maxSci`, `reading '0'`, `infoBox`) đều trước 29/10, **chưa phân tích**.

#### 2. Nguyên nhân

Người dùng cho biết: **`actionRequest` theo phiên đăng nhập, game không cho đăng nhập cùng lúc ở hai máy.** Vậy trong lúc máy 2 chạy, không gì ngoài chính phiên máy 2 làm mã của nó cũ đi. Bước giữ chỗ của nâng cấp (§2.AE phần 4) ghi note **ngay trước cú bấm**: response của `saveAvatarNotes` mang mã mới, còn link nút Upgrade (`?action=UpgradeExistingBuilding&actionRequest=…`, đo ở §2.AC) mang mã lúc công trình vừa mở → game từ chối. Log không có "Notepad not updated before acting", nên lần ghi đã đi. **Suy luận từ log, không có response của game làm bằng chứng** — bug report không lưu phản hồi sau cú bấm.

Ban đầu người dùng nghĩ mã ở hai máy khác nhau gây lỗi; không thể, vì hai máy không cùng đăng nhập. Cùng thông tin đó làm **khoá hai máy vô ích** (không có hai máy chạy cùng lúc) và **có hại** (máy vừa chuyển sang phải chờ tới 10 phút; mỗi lần ghi khoá ~3 phút một lần làm mã của trang cũ đi).

#### 3. Người dùng chọn (hai câu hỏi có phương án)

- **Giữ chỗ trước khi mở công trình** (không chọn "đưa mã mới vào trang game"): mở công trình sau lần ghi thì game vẽ nút với mã mới. Đổi lại: mỗi town thiếu tài nguyên tốn thêm một lần ghi note mỗi vòng (ghi — rồi lần sync sau ghi lại), và mã của trang vẫn cũ đi sau mỗi lần tool ghi note.
- **Bỏ khoá.**

#### 4. Thay đổi

| Thay đổi | Ở đâu |
| -------- | ----- |
| `claimUpgrade` gọi ngay sau kiểm tra "town đang xây" lúc tới town, **trước khi bấm mở công trình** (trước là ngay trước nút Upgrade); bỏ nhánh `blocked`. Comment dẫn bug report này | `features/auto-build.ts` |
| Bỏ khoá: `NoteLease`, `minuteStamp`, `leaseAgeMinutes`, `leaseHeldByOther`, `nextLease`, `LEASE_*`, `machineId` / `ikaQueueNoteMachine`, `ClaimResult` `blocked`, `SyncOptions.wantLease`, `SyncResult.leaseHeldByOther`, vòng kiểm tra lại, `queueRunnerStarted`. `queueNoteAllowsRunning()` = sync lúc tải trang đã xong | `queue-note.ts` |
| **Định dạng 2:** `Q2<fp 2>\|<mục>;…` (header 5 ký tự thay vì 10). **Vẫn đọc định dạng 1** `Q1<fp><máy 2><phút 3>\|…`, bỏ qua phần khoá; lần sync đầu ghi lại thành `Q2` với đúng các lệnh cũ. Kiểm header: đúng độ dài, toàn ký tự hệ 36 | `queue-note.ts` |
| Bỏ nhánh `blocked` | `features/send-resources.ts` |
| Bỏ `queueRunnerStarted` trong `startRunner`; `startQueueNoteSync()` không còn tham số; `runnerWanted` (tách ra ở §2.AE chỉ cho khoá) trả lại thành biểu thức cũ trong `syncRunnerToFlags` | `app.ts` |

Key `ikaQueueNoteMachine` còn trong `localStorage` hai máy; không đọc nữa, không xoá.

#### 5. Test

880 → 864 (−16): `queue-note.test.ts` 71 → 60 (bỏ 7 test của khoá, 5 test sync / giữ chỗ / trên trang về khoá, 1 test header `00` gộp vào test header; thêm 2: đọc định dạng 1, ghi đè định dạng 1 thành 2 giữ lệnh; ca header sai độ dài / không hệ 36 ở cả hai định dạng thêm vào test `foreign` có sẵn), `send-resources.test.ts` 31 → 30, `auto-build.test.ts` 25 → 24 (đổi thành **REGRESSION: giữ chỗ trước khi mở công trình**, đếm số lần mở công trình lúc giữ chỗ; `gone` không mở cũng không bấm; town đang xây không giữ chỗ), `app.test.ts` 68 → 66, `data-transfer.test.ts` 34 → 33 (test mã máy không export).

**Đã thấy đỏ, 40 chỗ** (`break-note.mjs` trong scratchpad, bỏ 9 chỗ của khoá, thêm 3: không đọc định dạng 1, không kiểm header, mở công trình trước khi giữ chỗ; `md5sum -c` sau đó: 0 file lệch).

**Lỗi của chính mình:** test "ghi đè định dạng 1" lúc đầu mong *không* ghi gì khi lệnh không đổi — sai, chữ `Q2` khác chữ `Q1` nên tool ghi ngay, và thế là đúng; đã sửa kỳ vọng. Một chỗ gọi `noteText(…, null, "zz")` theo chữ ký cũ vẫn xanh vì lý do sai (dấu vân tay thành `null`); typecheck bắt được, đã sửa.

**Rủi ro còn lại (theo lựa chọn ở phần 3), chưa đo:** sau mỗi lần tool ghi note (giữ chỗ, sync sau thay đổi), mã của trang game vẫn cũ đi — một cú bấm tay ngay sau đó có thể bị từ chối. Shipment giữ chỗ trước khi mở form (§2.AE) chỉ đúng nếu game vẫn mở form khi trang đang giữ mã cũ — chưa đo; nâng cấp giờ cũng dựa vào đúng điều đó (mở công trình khi trang giữ mã cũ). `saveAvatarNotes` vẫn coi mọi response object là ghi được.

**Cần thử trên game (sau khi build lại):** trên một máy có lệnh nâng cấp trong note, để Auto Build chạy một vòng ở town đủ tài nguyên → log "Finished upgrading", ô thành công trường; note bớt mục đó. Gửi một shipment → tới nơi, note trừ lượng. Chuyển sang máy kia, đăng nhập → queue chạy ngay, không chờ. Note cũ dạng `Q1…` → sau lần tải trang đầu thành `Q2…` với đúng các lệnh.

### 2.AG Transport Settings: tồn kho của town From cạnh ô nhập (30/10/2026)

**Chưa commit lúc viết; sau đó commit `ba2fb35` (tài liệu `6deabe9`), đã push (kiểm 02/11). Có trong `dist/` build 30/10 10:26 — không build trong phiên, sau lần sửa nguồn cuối lúc 10:12 (grep `transporterSendStock` trong `Ikariam Send Resources.user.js` và `dist/extension/page/send-resources.js`). Chưa thử trên game.** Bản tiếng Anh: handover §31. 864 → 871 test, 39 file; typecheck sạch; prettier sạch trên mọi file đã sửa.

**Người dùng yêu cầu:** trong hộp thoại Transport Settings, khi chọn town From thì hiện tồn kho của từng tài nguyên bên cạnh ô nhập. Khi đã có dòng trong queue thì hiện tồn kho trừ đi các dòng đó, kèm từng số — ví dụ tồn kho 1834, hai dòng 500 và 100: `1234 (1834-500-100)`. Số tồn kho lấy từ storage (số lưu sau khi Scan).

#### 1. Số tồn kho lấy từ đâu

Town cache của Send Resources (`town-cache.ts`) chỉ giữ **rượu**, và đường Scan nhanh không ghi tồn kho các loại khác. Số của đủ 5 loại, cho mọi town, chỉ có ở **dữ liệu Empire Overview lưu**: `localStorage` `***<tài khoản>***cities` (`empireKeyPrefix`, `src/core/storage.ts:84`), khoá theo city id, mỗi town có `_resources.<wood|wine|marble|glass|sulfur>._current`. Hook response của board ghi lại mọi town Scan tải về (`empire-overview/game-api.ts` ~550–565, `updateGlobalData` → `updateCityData`), rồi `database.Save()` ghi cả bảng (`empire-overview/database.ts:189`). Hai script không dùng chung module, chỉ chung `localStorage` — `readStoredStock` đọc thẳng key đó, `JSON.parse` trong `try`.

**Số đó là gì, đọc code (chưa đo trên game):** `Resource.project()` (`empire-overview/models/resource.ts:39`) chạy lúc board khởi động và mỗi giây (`models/city.ts:115`), cộng sản lượng / trừ tiêu thụ theo thời gian vào `_current`. Vậy số lưu là **ước tính của board tại lần Save cuối**, không đúng bằng số lúc Scan. Tool **không** tự cộng thêm sản lượng từ lúc đó tới giờ.

#### 2. Hiển thị

- Mỗi hàng nhập có thêm ô thứ 3 `<span class="ika-send-stock" id="transporterSendStock_<loại>">` (`ui/dialogs.ts:196`); lưới đổi `65px 1fr` → `65px 150px auto`, hộp `width: 260px` → `min-width: 260px; width: max-content`.
- **Không có dòng nào** từ town đó, loại đó: chỉ tồn kho — `1,834`.
- **Có dòng:** `<còn lại> (<tồn kho>-<dòng 1>-<dòng 2>…)` — `1,234 (1,834-500-100)` (`SEND_DIALOG.stockLeft`, `messages.ts:131`). Số định dạng bằng `formatInteger` (dấu phẩy hàng nghìn), như các số khác trong hộp thoại. Còn lại có thể âm nếu queue gửi nhiều hơn tồn kho.
- **Không có số:** `—` (`SEND_DIALOG.stockUnknown`) — khi không có key (board chưa từng chạy cho tài khoản này), town không có trong bảng, hoặc dữ liệu hỏng / không phải số.
- Rê chuột: `stockTitle` giải thích số này.

**Trừ dòng nào:** mọi task `sendResource` trong queue có `origin` = town From và `resource` = loại đó, **kể cả dòng Auto Wine** (cũng lấy hàng từ town đó). Lượng là `amount` hiện tại của dòng — dòng đã gửi một phần thì trừ phần còn lại.

**Cập nhật khi:** đổi town From (listener `change` trên `#transporterSendFromTown`, `ui/dialogs.ts:220`); mỗi lần `renderResourceTable` vẽ lại bảng (`ui/dialogs.ts:111`) — Add, Remove First / Last, đổi thứ tự dòng. **Không** tự cập nhật khi runner gửi hàng trong lúc hộp thoại đang mở.

#### 3. Thay đổi

| Thay đổi | Ở đâu |
| -------- | ----- |
| `readStoredStock(accountName, cityId, resource)` — số nguyên (làm tròn xuống) hoặc `null`; `EMPIRE_CITIES_KEY = "cities"`; comment giải thích vì sao đọc dữ liệu board | `game-state.ts:121` |
| `renderSendStock()` (export), `stockFieldId()`, ô thứ 3, CSS `.ika-send-stock`, listener `change`, gọi trong `renderResourceTable` | `ui/dialogs.ts` |
| `stockUnknown`, `stockLeft`, `stockTitle` trong `SEND_DIALOG` | `messages.ts:129–135` |

#### 4. Test

864 → 871 (+7):

- `game-state.test.ts` 8 → 11 (`describe("readStoredStock")`, dòng 93): đọc theo city id và làm tròn xuống; `null` cho town / loại / tài khoản không có; dữ liệu hỏng hoặc lạ → `null`, không ném.
- `app.test.ts` 66 → 70 (`describe("stock beside each amount")`, dòng 280, trong "the Transport settings dialog"): hiện tồn kho và `—` khi không có; theo town From (mở với town đầu theo tên); trừ các dòng cùng town, cùng loại, hiện từng dòng; cập nhật khi Add / Remove Last.

**Đã thấy đỏ, 9 chỗ** (`break-stock.mjs` trong scratchpad): bỏ làm tròn, bỏ kiểm kiểu số, đọc tài khoản cố định, không lọc town, không lọc loại, bỏ listener `change`, `renderResourceTable` không gọi `renderSendStock`, ô trống thay cho `—`, luôn hiện dạng có ngoặc. `md5sum -c` sau đó: `game-state.ts: OK`, `ui/dialogs.ts: OK`. Chạy lại 30/10: `39 passed (39)`, `871 passed (871)`, `9/9 red`.

**Lỗi của chính mình:** 3 test lúc đầu đỏ vì tưởng hộp thoại mở với W-Athens; `getTownList()` xếp theo tên nên town đầu là M-Corinth. Sửa test chọn town rõ ràng (`pickFrom("0")`), không đổi code. Trong `break-stock.mjs`, chuỗi patch `tableSilent` lúc đầu không khớp (vẫn xanh vì không sửa gì) — sửa chuỗi, giờ đỏ. **Báo cáo đầu tiên cho người dùng nói "`—` khi chưa Scan" — chưa đúng hết**, xem phần 5.

#### 5. Rủi ro còn lại, chưa đo

- **Town có trong bảng nhưng chưa có số → hiện `0`, không phải `—`.** `FetchAllTowns` (`empire-overview/game-api.ts:1715`) tạo mọi town của mình từ `relatedCityData` của trang với `new Resource(...)` có `_current = 0` (`models/resource.ts:12`), trước khi Scan tải gì. Town chưa từng được Scan / ghé sau khi cài board sẽ lưu `0` và hộp thoại hiện `0`. Không phân biệt được với kho rỗng thật từ dữ liệu đã lưu (`_currentChangedDate` cũng đặt lúc tạo). Đọc code, chưa đo. **Chưa sửa — chờ người dùng quyết.**
- Chữ `stockTitle` ("as saved at the last Scan") nói chưa đúng hết: số là ước tính của board ở lần Save cuối (phần 1).
- Bố cục (cột thứ 3, độ rộng hộp) chưa xem trong popup thật — happy-dom không có layout.
- Chưa đo trên game rằng `***<tài khoản>***cities` có đủ 5 loại cho mọi town sau Scan; chỉ lần theo code.
- Người dùng tắt board Empire Overview: mọi ô `—` (hoặc số cũ nếu key còn từ trước).

**Cần thử trên game:** Scan → mở Transport Settings → mỗi ô bên phải là tồn kho của town From (so với board). Đổi From → số đổi. Add hai dòng 500 và 100 wood từ cùng town → ô wood thành `<tồn kho − 600> (<tồn kho>-500-100)`. Remove Last → còn một dòng. Xem hộp có bị tràn / xuống dòng không.

### 2.AH Bug report 02/11: đổi town không tới nơi; cơ chế ghi log (02/11/2026)

**Chưa commit lúc viết; sau đó commit `9cfdc97` (tài liệu `d643967`), đã push (kiểm 05/11); có trong `dist/` build 05/11 17:15 (grep `ikaTownSwitchTrace`: 1). Chưa thử trên game.** Bản tiếng Anh: handover §32. 871 → 882 test, 39 file; typecheck sạch (cả hai cấu hình); prettier sạch trên mọi file đã sửa trừ `http.test.ts` (lệch sẵn từ `HEAD`, không chạy lại).

#### 1. Bug report

`sample/ikariam-bug-report-Smalldevil-2026-11-02-08-04-06.json` (userscript Send Resources `21.0.0`, s303-en; 18 nhóm lỗi, 66 lần; log 200 dòng từ 30/10 17:30:29 tới 02/11 15:04:04). Giờ trong log là giờ trình duyệt, khớp `firstAt` theo múi +07.

- **Đổi town không tới nơi, 30/10** (lỗi còn mở từ §2.N / §2.AC): "did not land" sang M-Eretria 4 lần (11:43 từ M-Rhodes, 16:10 từ M-Argos, 16:58 từ M-Syracuse, 17:05 từ M-Corinth), đều là task nâng cấp; `gotoTown(…) timed out` cho M-Argos 15:23, M-Corinth 16:56 và 17:29, M-Eretria 16:58 và 17:05. Context mỗi lỗi: `town` = `modelTown` = town cũ. **Log không phủ các lần này** — lỗi cuối 17:29:44, dòng log cũ nhất 17:30:29 — nên các dòng `Town switch answered` §2.AC chờ đã trôi mất.
- **Dạng mới, 02/11 15:03:** Auto Wine Start, Scan 9/9 town trong 8,3 s, rồi đổi sang W-Athens (297034): server trả `[updateGlobalData, updateViewScriptData, updateTemplateData, provideFeedback, popupData, removeIngameCounterData, ingameCounterData, updateBacklink] (no custom)` — **không reload**; mọi câu trả lời khác trong log là `["reload", …]`. 15:03:16 trang tải lại (log không ghi vì sao) vẫn ở C-Thebes; trong 30 s mọi lệnh gửi từ W-Athens `defer` ("did not land (now in C-Thebes)"), runner nghỉ 60 s; 15:03:41 gửi lại → reload → tới nơi; gửi được 4 chuyến (8060, 3 × 8680 wine). Mất ~32 s, không thấy chuyến nào mất hay gửi lặp. **Người dùng báo cùng triệu chứng nhưng không tự thoát:** queue lặp mãi tới khi tự bấm sang town nguồn; không tái hiện được, lỗi "đôi khi xuất hiện".
- **§2.AF chạy được một lần:** 30/10 17:51:33 `Start upgrading Warehouse 19` → 17:51:38 `Finished upgrading Warehouse 19`, note 14 → 13 mục. Một lần, một máy; report không ghi bản build nào.
- **Số đo mới:** `environment.pageJQuery` = `4.0.0` (`page.jQuery?.fn?.jquery`, `src/core/bug-report.ts:357`) — §2.X phần 6 ghi bản jQuery của trang "chưa biết". Board vẫn chạy jQuery riêng `2.2.4` (context lỗi của Empire Overview), nên lý do của 🔴 1 ở §2.X vẫn đúng.
- **Lỗi khác, chưa phân tích:** `parseCulturalPossessions` — `reading '0'` trên view `culturalPossessions_assign` (26/10 16:21, 29/10 18:24 ×2), bị `try` của `parseViewData` bắt nên board vẫn chạy; `maxSci` null trong `getResearchTip` (26/10 ×2); "Script error." theo cặp mỗi script một (~38 lần, cross-origin, bỏ qua như §2.O); đọc note lỗi 4 lần 02/11 14:59–15:00 ("Failed to fetch", "signal is aborted"), sau đó đọc được; 15:01:13 `city id 297039 -> not a response array: undefined`.

#### 2. Vì sao queue lặp — đọc code

`gotoTown` (`navigation.ts`) gửi form đổi town rồi chờ tối đa 15 s tên town đổi; code chỉ tính tới câu trả lời `reload`. Trả lời không reload → trang đứng yên → trong 30 s (`SWITCH_LANDING_WINDOW_MS`) mọi lệnh gửi từ town đó trả `defer` (`features/send-resources.ts:129-131`) → cả queue `defer` → runner nghỉ 60 s → hết 30 s gửi lại. Server cứ trả lời như vậy thì vòng này không dừng; người chơi tự sang town nguồn thì `gotoTown` thấy đã đúng town và queue chạy.

**Giả thuyết, chưa đo:** `actionRequest` của trang đã cũ. Request riêng của tool (Scan, đọc / ghi note) gửi bằng mã của tool và cố ý không ghi mã mới vào trang (`http.ts`, đầu file); §2.AF đã gặp đúng kiểu này với nút Upgrade sau khi ghi note. Câu trả lời 15:03:10 có `provideFeedback`, nhưng log không lưu chữ. **Không khớp hết:** lần gửi lại 15:03:41 thành công ngay sau một lần đọc note (15:03:40) — chưa biết request nào làm mã cũ đi.

#### 3. Người dùng chọn

"Tôi không tái hiện được lỗi, lỗi này đôi khi xuất hiện, hãy tạo cơ chế ghi log", rồi giữa lượt: **"log ngắn gọn, ghi các việc chính thôi, tránh tràn bộ nhớ"**. Bản đầu giữ cả response (tối đa 20.000 ký tự × 10 lần) — đã thu lại trong cùng lượt, xem phần 4.

#### 4. Thay đổi

| Thay đổi | Ở đâu |
| -------- | ----- |
| `tokenTag(token)`: hash FNV-1a 32 bit, hệ 36, `#…` — so được hai mã giống / khác mà không mang mã; không suy ngược được | `core/ikariam/http.ts:593` |
| `pageModelToken()` (mã trong model của game — thứ form của trang gửi), `toolNewestToken()` (mã mới nhất request của tool nhận được); `actionRequestToken()` giữ nguyên hành vi | `http.ts:149`, `:164` |
| **Nhật ký request của tool** `ikaToolRequestTrace`: mỗi `ikariamRequest` / `postIkariamForm` (thành công hay lỗi) ghi **một dòng**: `15:03:08 view=townHall&cityId=297038 #a>#b` — giờ, `view` / `action` / `function` / `cityId`, tag mã gửi > tag mã nhận; lỗi thì `#a failed: <≤ 60 ký tự>`. Giữ **10** dòng | `http.ts:632`, `recordToolRequest` `:648` |
| **Bản ghi đổi town không tới nơi** `ikaTownSwitchTrace`, giữ **5**: `at`, `kind`, `target`, `pageTown`, `answer` (dòng tóm tắt của log, đã bỏ mã), `tokens` (`sent #…, page #…, tool #…`), `toolRequests` (5 dòng gần nhất) | `http.ts:675`, `recordTownSwitch` `:704` |
| Ghi bản ghi ở ba chỗ: câu trả lời **không reload** (`ajaxComplete` của `changeCurrentCity`); **quá 15 s** chưa tới (`waitFor` ném); **tải lại vào town khác** — một lần cho mỗi lần đổi town (`traced` trong `ika_pendingTownSwitch`), dù nhiều task cùng gặp | `navigation.ts:379`, `:292`, `:243` |
| Dòng log khi gửi: `Switch to "X" sent through … (page token #…, tool's newest #…)`. Dòng log câu trả lời thêm `feedback: type N "<chữ, ≤ 120 ký tự>"` và `(sent #…, tool's newest #…)`. `describeSwitchAnswer` thành `readSwitchAnswer` (trả cả dòng log, có reload không, mã đã gửi) | `navigation.ts:281`, `:424` |
| Bug Report: `gameData.townSwitches`, `gameData.toolRequests` | `send-resources/diagnostics.ts:181–183` |
| Hai key mới vào nhóm `diagnostics` | `core/data-transfer.ts:83–84` |

**Dung lượng, ước tính theo giới hạn trong code (chưa đo):** ~1 KB mỗi bản ghi đổi town (dòng trả lời ≤ ~460 ký tự + 5 dòng request) × 5, cộng 10 dòng request ~70 ký tự — khoảng 6 KB. Log 200 dòng không đổi; mỗi dòng đổi town dài thêm ~40 ký tự.

#### 5. Test

871 → 882 (+11): `http.test.ts` 38 → 44 (một dòng mỗi request với tag, không mang mã; request lỗi; giữ 10; tag ổn định và khác nhau; bản ghi đổi town giữ đúng các trường, không mang mã; giữ 5, mỗi bản 5 request), `navigation.test.ts` 35 → 39 (câu trả lời không reload → log có `feedback` và tag, có bản ghi, không mang mã; câu trả lời reload → không ghi; quá 15 s → bản ghi; tải lại vào town khác ba lần → một bản ghi), `app.test.ts` 70 → 71 (Bug Report mang hai trace), `data-transfer.test.ts` (sửa test có sẵn, thêm hai key).

**Đã thấy đỏ, 12/12 chỗ** (`break2.py` trong scratchpad, sửa một dòng, chạy file test tương ứng rồi trả lại; `md5sum -c` sau đó: 4 file `OK`): bỏ ghi request, đổi ba giới hạn (10, 5, 5), bỏ cắt / che lỗi, tag bằng chính mã, ghi cả câu trả lời có reload, không ghi câu trả lời không reload, bỏ dòng tóm tắt, bỏ `traced`, bỏ `toolRequests` khỏi Bug Report, bỏ phân loại key. Lượt trước khi thu gọn: thêm một chỗ (đổi `kind` của ca quá 15 s) — đỏ.

**Lỗi của chính mình:** hai test đầu đỏ vì watcher chỉ cài một lần mỗi module và test trước đã cài — sửa bằng `vi.resetModules()` + import lại. Một chỗ sửa thừa (thêm mã đã gửi vào danh sách che của dòng log — dòng log không chứa request) không có test nào đỏ khi gỡ → đã bỏ.

#### 6. Chưa kiểm chứng

- Mọi thứ trên game. Chưa biết request đổi town (`ajaxHandlerCallFromForm`) có mang `actionRequest` trong `settings.data` mà jQuery của trang thấy không — không có thì tag `sent` là `-`.
- Nguyên nhân của cả hai dạng lỗi đổi town; chưa sửa hành vi nào.
- Dung lượng chỉ là ước tính.

**Cần thử trên game (sau khi build lại, cài lại cả hai userscript):** dùng như thường; khi một lần đổi town không tới nơi (queue đứng ở town cũ, lặp), bấm **Bug Report** — không cần bấm ngay, 5 lần gần nhất được giữ — rồi chép file vào `sample/`. Trong file: `gameData.townSwitches[].answer` (game nói gì), `tokens` (mã trang có khác mã tool không), `toolRequests` (request nào ngay trước).

### 2.AI Crawl Wine ghi mọi town; `tools/wine-transport.js` chia rượu giữa các account; nút Import của Auto Wine (05/11/2026)

**Chưa commit lúc viết; sau đó commit `8bf7308` (tài liệu `7816bdf`), đã push (kiểm 05/11 tối). `dist/` build 05/11 19:09 có cả phần 4 (grep `made by tools/wine-transport.js` 2 / 2). Ghi chú lúc viết, giữ để tra: `dist/` build 05/11 17:15 — người dùng build, không build trong phiên — có phần (1) và (3) (grep trong `Ikariam Send Resources.user.js` và `dist/extension/page/send-resources.js`: `wine.importFrom` 2 / 2, `ikariam-wine-transport` 2 / 2, `shipments.length === 0` 2) nhưng còn chữ "made by dump.js" (2) — build trước lần đổi tên ở phần 4 (nguồn sửa lần cuối 17:26). Build lại trước khi cài. Chưa thử trên game.** Bản tiếng Anh: handover §33. 888 → 907 test, 39 file; `tsc --noEmit` = 0; prettier sạch trên 8 file `src/` đã sửa và `tools/wine-transport.js`.

Ba yêu cầu của người dùng trong cùng ngày, theo thứ tự.

#### 1. Crawl Wine sót town

**Người dùng báo:** "tôi muốn crawl toàn bộ town nhưng tôi thấy sót town". Rồi: "M_Devias không phải town nguồn … lỗi chủ yếu vẫn là không crawl hết toàn bộ town trừ town nguồn". Yêu cầu: **mọi town của account trừ town nguồn; `consume` không xài thì ghi 0; `maxSupply` là giá trị của town nguồn.**

**Đo được từ 6 file crawl đầu** (`ikariam-wine-<account>-2026-11-05-09-20-22 … 09-25-53.js`): mỗi account có 3–5 dòng; so với danh sách town trong ví dụ cũ của `dump.js`, Quảng Nam thiếu M-Tamky, Saigon thiếu M-District1, Dark Lord thiếu M_Lorencia, Illidan thiếu M_Azshara, Kael thiếu M_Fenris Isle.

**Vì sao, đọc code `HEAD`:** `buildWineCsv` chỉ ghi các town Auto Wine sẽ gửi tới — `loadReceivers()` bỏ town nguồn, rồi `buildWineTowns` bỏ town có nhu cầu ròng ≤ 0. Danh sách receiver lại do `saveMeasuredReceivers` lập, và nó bỏ town được tick Sender, town mà đảo làm đủ rượu, town không có số đo lẫn Wine/h đã lưu. Thêm nữa, `crawlWine` dừng hẳn (không lưu file) khi `hasReceiversFor` thấy không town nào cần rượu.

**Người dùng chọn** (hỏi trước khi sửa): town nguồn **"xác định giống như tính năng auto-wine"**; `maxSupply` **tồn kho trừ 1 giờ** (như cũ); `consume` **"tham khảo auto-wine"**.

| Thay đổi | Ở đâu |
| -------- | ----- |
| `buildWineCsv` duyệt `getTownList()` (thứ tự theo tên), bỏ **chỉ** town nguồn. `stock` = số đo (không có thì `0`); `consume` = `max(0, netWineNeed(...))` — tiêu thụ trừ sản lượng đảo, không có số đo thì Wine/h đã lưu, không có thì `0`. `maxSupply` giữ nguyên (`getSourceSupply`) | `features/auto-wine.ts:428` |
| `crawlWine(fromTown \| null)`: scan → `fromTown ?? pickWineSource()` → toast khi không chọn được → `saveMeasuredReceivers()` → file. Bỏ cổng `hasReceiversFor` (giờ lần nào cũng lưu) | `app.ts:391` |
| Crawl `wine`: không tick Sender → `crawlWine(null)` (chọn **sau** scan, như `wine.autoRun`); có tick → `withWineSource` như cũ. Trước đây Crawl chọn **trước** scan, từ số cũ | `app.ts:484` |

**Hai file crawl sau** (09:48–09:52, người dùng crawl lại, bản build không phải của phiên này) có đủ town hơn: Dark Lord 3 → 5 dòng (thêm M_Lost Tower, W_Noria `consume 0`), Illidan 3 → 5 (M_Pyrewood `0, 0`, W_Suramar `0`), Kael 3 → 5, Quảng Nam 4 → 6, Saigon 4 → 6, Arthas 5 → 5. Mỗi account vẫn thiếu đúng một town — town nguồn.

**Test:** `auto-wine.test.ts` — sửa "writes no wine-crawl row…" thành "writes a wine-crawl row with consume 0…" (dòng 428); test mẫu đổi thứ tự dòng theo tên; thêm **REGRESSION** (dòng 804: town tick Sender khác nguồn, town uống 0, town chưa lưu receiver đều có dòng) và dòng 835 (town không số đo: stock 0, Wine/h đã lưu hoặc 0). `app.test.ts` — "says so … saves no file" thành "still saves every town but the source…" (dòng 1152); thêm "picks the source after the scan…" (dòng 1177: trước scan M-Corinth trông như town làm rượu, sau scan là W-Athens → W-Athens được tick và không có trong file). **Đã thấy đỏ 6/6** trên nguồn `HEAD` (chép hai file nguồn đã sửa ra scratchpad, `git show HEAD:` vào chỗ, chạy hai file test: `6 failed | 124 passed`, rồi chép lại; `cmp` khớp).

#### 2. `tools/wine-transport.js` — chia rượu giữa các account

Gốc là `sample/dump.js` của người dùng (294 dòng, gitignore). **Mục đích người dùng nêu:** "tất cả các town tại tất cả account đều phải cùng hết wine tại cùng 1 thời điểm; nếu account nào dư thì giữ lại town nguồn".

**Bản gốc chia vượt nguồn — đo được:** nó dùng `add = max(0, t·consume − stock)` với `t = (Σstock + supply) / Σconsume`, đúng bản nháp mà `wine-distribution.ts:20-25` ghi là sai. Với 7 town mẫu của `wine-distribution.test.ts` (nguồn 31000) nó ra `used 37271, unused -6271`; một town đầy + một town rỗng, nguồn 1000: `used 3000, unused -2000`. Nó còn đọc cột `group`, trong khi Crawl Wine ghi `account` → mọi town dồn vào nhóm `undefined`.

**Cách chia mới:**

1. Mỗi account riêng: mức giờ mà nguồn của nó nâng các town tới — **water filling** như `distributeWine` (xếp town theo giờ còn lại, town đã quá mức thì ra ngoài) — `waterFillingLevel`.
2. **Mốc chung = mức thấp nhất** giữa các account (rượu không chuyển giữa account được); in account đặt mốc.
3. Mỗi account nâng town lên mốc chung: `floor(max(0, T·consume − stock))`, phần dư làm tròn +1 cho town phần lẻ lớn nhất còn dưới mốc, không vượt `maxSupply`. Phần account không cần **ở lại town nguồn** (`Kept at source`).
4. Town đã quá mốc nhận 0 và hết rượu muộn hơn (ghi "already past the target"); town `consume 0` ghi "drinks none".

**Đọc file:** mọi `ikariam-wine-*.js` trong `input-wine-transport/` cạnh script (thiếu thư mục → in đường dẫn và dừng). Lấy chuỗi giữa hai dấu `` ` ``, gỡ escape của `escapeTemplateLiteral`, chịu CRLF, nhóm theo cột `account`. **Một account trong hai file → lấy file mới nhất** theo giờ trong tên (người dùng chọn), in cảnh báo; file không có giờ trong tên (bản "… (1).js" của trình duyệt) dùng `mtime`.

**Ghi file:** `output-wine-transport/` (tạo khi thiếu), **mỗi account đọc được một file**, kể cả account không gửi gì; flag `wx`, trùng tên thì thêm `-2`, `-3` — không ghi đè. Tên `ikariam-wine-transport-<account>-<UTC>.json`. Nội dung:

```json
{
  "kind": "ikariam-wine-transport",
  "version": 1,
  "account": "Saigon",
  "createdAt": "2026-11-05T10:07:46.885Z",
  "crawlFile": "ikariam-wine-Saigon-2026-11-05-09-48-43.js",
  "targetHours": 1980.73,
  "shipments": [{ "town": "S-District3", "wine": 21728 }, …]
}
```

`shipments` chỉ có town nhận > 0, **town ít giờ rượu nhất trước** (giờ lúc crawl). `account` là tên thật trong CSV, không phải tên đã làm sạch trong tên file.

**Đo được, file mẫu trong scratchpad:** 7 town mẫu → mốc 74.86 h, gửi 31000/31000, M-Syracuse +0 (khớp `wine-distribution.test.ts:61-67`); Poor (1000) + Rich (10000) → mốc 5 h do Poor đặt, Rich giữ 9000; account trùng + CRLF + tên có `` ` `` và `${` đọc đúng; chuỗi CSV nguyên văn từ `auto-wine.test.ts:787` và `app.test.ts:936` đọc đúng; ba lần chạy → 18 file, không ghi đè.

**Đo được, 6 file crawl thật 09:48–09:52** (bản sao trong scratchpad): mốc **1980.73 h**, do Arthas Menethil đặt.

| Account | Nguồn | Gửi | Giữ ở nguồn |
| ------- | ----- | --- | ----------- |
| Arthas Menethil | 108651 | 108651 | 0 |
| Dark Lord | 349554 | 19263 | 330291 |
| Illidan | 223836 | 0 | 223836 |
| Kael | 280268 | 181672 | 98596 |
| Quảng Nam | 258663 | 149192 | 109471 |
| Saigon | 241531 | 41680 | 199851 |

**Lệch giờ crawl giữa các account — đo, không sửa:** mỗi file là ảnh chụp lúc crawl của nó, nên mốc tính từ giờ crawl của từng account. 6 file crawl cách nhau ~0,09 h, trên mốc ~1980 h — ~0,005 %. Không thêm bước quy về cùng thời điểm; người dùng chưa yêu cầu.

**Backup** (scratchpad của phiên, không trong repo): bản gốc 5016 byte `dump.js.backup`, bản lượt chia giữa account 9952 byte `dump.js.backup-levelling`.

#### 3. Nút Import trong Auto Wine Settings

**Người dùng chọn:** town nguồn **chọn như Auto Wine lúc import** (file crawl không ghi tên nguồn); định dạng file **"tự quyết định"** (JSON); **làm tròn theo tàu nguyên**; import xong **tạo queue và bật Transport**.

| Thay đổi | Ở đâu |
| -------- | ----- |
| Nút **Import** (tooltip `importTransportTitle`) cạnh Preview plan | `ui/dialogs.ts:346`, `messages.ts:157-160` |
| `pickTextFile(accept, onText, onError)` — mở chọn file, trả chữ | `ui/data-transfer-ui.ts:96` |
| `WINE_TRANSPORT_FILE_KIND`, `parseWineTransportFile` — ném lỗi (chữ hiển thị) khi không phải JSON, sai `kind` (file Export của panel Data cũng là `.json`), `version` ≠ 1, shipment không có tên town / lượng không phải số nguyên dương | `features/auto-wine.ts:553`, `:570` |
| `enqueueWineTransport(file, fromTown)` — tìm town theo tên trong danh sách town; bỏ và nêu tên town không có / chính town nguồn; `roundToWholeShips(wine, getPerShipCapacity())`; không có gì để xếp → toast, **queue không đổi**; có → `removeByLabel(AUTO_WINE_LABEL)` rồi `push` từng dòng (`reserve = getSourceReserve(fromTown)`, giữ thứ tự file) | `features/auto-wine.ts:617` |
| `roundToWholeShips(share, cargo)` tách ra dùng chung; `distributeWine` gọi nó (21/21 test `wine-distribution` vẫn xanh) | `features/wine-distribution.ts:81`, `:240` |
| `importWineTransportFile`: đọc file → từ chối file của account khác → **file không có shipment: báo, không scan, không tick Sender** → không tick Sender: scan rồi `pickWineSource`; có tick: `withWineSource("wine.importFrom", …)` (nhiều town tick → popup). `queueWineTransport` → `refreshQueueView()` → `if (!isAutoStart()) toggleQueueRunner()`. File giữ trong `pendingWineTransport` khi popup mở | `app.ts:415-478`, action `wine.import` / `wine.importFrom` `:618` |
| Chữ: `importNotTransportFile`, `importOtherAccount`, `importNothingToQueue`, `importQueued`, `importUnknownTowns`, `importSourceInFile` | `messages.ts:219-240` |

Queue import đi qua `queue.push`, nên được chép vào sổ ghi chú như mọi thay đổi khác: `TaskQueue.write` gọi `onChange` (`core/task-queue.ts:152-155`), nối tới `queueChanged` (`state.ts:98`, `app.ts` `setQueueChangeListener`).

**Test:** `auto-wine.test.ts` — `parseWineTransportFile` (đọc **nguyên văn** file `tools/wine-transport.js` ghi cho Saigon từ crawl thật; từ chối 4 loại file); `enqueueWineTransport` (file Saigon → 5 lệnh `21500, 10500, 1500, 4000, 3000` ở 500/tàu, theo thứ tự file, reserve 500; phần dưới 1 tàu gửi nguyên; thay lệnh Auto Wine, giữ lệnh tay; bỏ và nêu tên town lạ / town nguồn; không có gì → queue không đổi). `app.test.ts` `describe("Import of a wine transport file")` (dòng 894): dialog có nút Import; 1 town tick → queue + Transport bật, không scan; file account khác → từ chối, không gì đổi; nhiều town tick → popup `wine.importFrom`, bấm town 1 → gửi từ town 1; file rỗng → không scan, không tick; không tick → scan một lần, tick W-Athens. **Các test này chưa từng thấy đỏ với một bản code hỏng** (tính năng mới, không có bản cũ để so); test "file rỗng" viết **sau** khi sửa.

#### 4. Chép sang `tools/`, đổi tên, `.gitignore`

Theo yêu cầu: chép `sample/dump.js` thành **`tools/wine-transport.js`** (theo tên hai thư mục, kiểu kebab-case như `tools/collect-dom-report.js`); `sample/dump.js` giữ nguyên. Khác bản gốc: dòng `Run: node tools/wine-transport.js`, và định dạng Prettier (giờ nằm trong thư mục tracked) — so hai bản sau khi cùng format, bỏ dòng Run: giống nhau. Mọi chữ `dump.js` trong `src/` (9 chỗ: comment, tooltip, thông báo lỗi, tên test) đổi thành `tools/wine-transport.js` (`grep -rn "dump\.js" src`: 0). `.gitignore` thêm `tools/input-wine-transport/` và `tools/output-wine-transport/` (`git check-ignore -v`: dòng 20, 21; `tools/wine-transport.js` không bị bỏ qua).

**Cách dùng:** đặt các file Crawl Wine vào `tools/input-wine-transport/` (file hiện ở `sample/input-wine-transport/` — chưa chuyển), chạy `node tools/wine-transport.js`, rồi ở mỗi account: Auto Wine Settings → **Import** → chọn file của account đó; giữ đúng town Sender đã tick lúc crawl.

#### 5. Lỗi của chính mình

- Bản đầu của `dump.js` mới so thời gian file bằng chuỗi, trộn `2026-11-05-07-00-00` (tên file) với ISO `mtime` — `'-'` < `'T'` nên file "(1).js" luôn thắng; sửa sang epoch ms, chạy lại các ca: cùng số.
- Một dòng test mới lệch Prettier (`auto-wine.test.ts`); `app.test.ts` sau phần 3 cũng lệch — cả hai file sạch ở `HEAD`, đã format lại.
- File transport rỗng (Illidan) lúc đầu vẫn scan và tick Sender rồi mới báo "không có gì" — thấy khi rà lại, sửa trong lượt.
- Báo cáo đầu ghi "882 test (tài liệu)"; `HEAD` thật có 888 — `8d0293d` thêm 6 test sau lần ghi tài liệu cuối.

#### 6. Chưa kiểm chứng

- Mọi thứ trên game: Crawl Wine mới, Import, queue chạy.
- **Làm tròn theo tàu lệch mốc chung:** ở 500/tàu, M-District7 nhận 1500 thay vì 1875 → hết rượu sớm hơn ~6,6 h (375 ÷ 57); ở 620/tàu ~0,3 h. Sức chứa tàu là flag theo trình duyệt (`ika_perShipCapacity`), không theo account — 6 account có cùng mức nghiên cứu không, chưa biết.
- Lượng rượu cố định từ lúc crawl; nguồn lúc import có ít hơn thì lệnh gửi chờ.
- `tools/wine-transport.js` mới chạy trên Node v24.22.1; ngoài repo (không có `package.json` `"type": "module"`) cần Node tự nhận ESM — chạy được trong scratchpad với v24, phiên bản khác chưa thử. Tên town / account có dấu phẩy chưa xử lý.
- **Hai điểm lạ trong file crawl, đã hỏi người dùng, chưa có trả lời:** Illidan M_Pyrewood `stock 0, consume 0` (chưa có tavern, hay không đo được — nếu nó uống thì không được chia); **tồn kho giống hệt từng đơn vị** giữa crawl 09:20 và 09:50 ở mọi town có trong cả hai (ví dụ C_Hearthglen 409085), `maxSupply` Dark Lord không đổi còn Arthas tăng 1252 — có thể là số cũ của board / cache.
- Một town không có số đo và không có Wine/h đã lưu ghi `stock 0` → tool coi là cạn và chia nhiều.

**Cần thử trên game (sau khi build lại, cài lại):** Crawl Wine ở từng account → mỗi file có mọi town trừ town nguồn. Đặt file vào `tools/input-wine-transport/`, chạy tool, xem bảng. Ở một account: Import file của nó → queue có đúng các dòng (đã làm tròn theo tàu), Transport bật. Thử Import file của account khác → bị từ chối. Thử Import file Illidan (rỗng) → chỉ báo.

### 2.AJ Pirate: capture định kì từ Pirate Fortress, captcha và queue chờ (05/11/2026, tối)

**Chưa commit lúc viết; sau đó commit `7981e7d` (code và test, 13 file) và `9a03cca` (hai tài liệu), đã push (kiểm 10/11). Phần 1–7 có trong `dist/` build 05/11 19:09; cả phần 8 và 9 có trong `dist/` build 05/11 19:37 (người dùng build, sau lần sửa nguồn cuối 19:36:41; grep `ikaPirateCapturePoints` 3 / 3, `ikaPirateDialogBody` 1 / 1, `height:56px` 0 / 0) — xem phần 8, 9. Ghi lúc viết phần 1–7: `dist/` build 05/11 19:09 — người dùng build, không build trong phiên; userscript 19:09:01, sau lần sửa nguồn cuối 19:06:17 (grep trong `Ikariam Send Resources.user.js` / `dist/extension/page/send-resources.js`: `btnStartPirate` 1 / 1, `ikaPirateRun` 2 / 2, `captchaPending` 4 / 5, `data:image;base64,<image>` 1 / 1, `Pirate waits for the security word` 1 / 2). Chưa so từng byte. Chưa thử trên game.** Bản tiếng Anh: handover §34. 907 → 950 test, 39 → 40 file; `tsc --noEmit` và `tsc -p tsconfig.strict.json` = 0; prettier sạch trên mọi file đã sửa.

#### 1. Yêu cầu và số đo

**Người dùng yêu cầu:** thêm Pirate vào dialog Send Resources; Start thì định kì bấm Capture; mặc định capture level 1 (config được), cần 2 nút **Start Pirate** và **Settings**; khoảng cách giữa hai lần = duration của level + 10 s; captcha xuất hiện ngẫu nhiên — tạm thời bắt lỗi, không capture được trong 30 s thì gửi thông báo (checkbox mới); cần đo gì thì thêm vào Crawl.

**Đo được từ network người dùng chụp** (`sample/1` bấm Capture, server time 11:14:07 UTC; `sample/2` view fortress lúc rảnh, 11:10:09 UTC — **trước** lần capture đó khoảng 4 phút, không phải lúc nó xong; s303-en, town 297057):

- Capture: `POST ?action=PiracyScreen&function=capture&buildingLevel=1&view=pirateFortress&cityId=297057&position=17&activeTab=tabBootyQuest&backgroundView=city&currentCityId=297057&templateView=pirateFortress&actionRequest=…&ajax=1`.
- Response là mảng thường (`updateGlobalData`, `changeView`, `updateTemplateData`, `provideFeedback`, `popupData`, …). Capture thành công: `provideFeedback` type 10 "Your order has been carried out."; `updateTemplateData.load_js.params` (một **chuỗi JSON**) có `hasOngoingMission: true`, `ongoingMissionType: "capture"`, `ongoingMissionTimeRemaining: 150`, `ongoingMissionLevel: 1`, `buildingLevel` (level fortress), `capturePoints`, và `pirateCaptureLevels` — 9 mức, `buildingLevel` 1/3/5/…/17, `duration` 150/450/900/1800/3600/7200/14400/28800/57600 s. Khung capture có thanh tiến độ và nút Capture `button_disabled`.
- View lúc rảnh (`sample/2`): `hasOngoingMission: false`, nút Capture có link.
- Hai file response có ký tự xuống dòng thô trong chuỗi JSON (do chép từ DevTools) — không đọc được bằng `JSON.parse` nếu không làm phẳng; tool **không** thêm xử lý lỏng cho chuyện đó.

**Captcha — đo từ HTML người dùng dán (dialog trên màn hình):** khung capture thay bảng bằng `<form onsubmit="ajaxHandlerCallFromForm(this)…">` có `<input type="hidden" name="captchaNeeded" value="1">`, `action=PiracyScreen`, `function=capture`, `cityId`, `position`, `buildingLevel`, ảnh `#js_captchaImage` (PNG `data:` URI, ~10 KB) và ô `#captcha`.

#### 2. Người dùng chọn

- Gửi capture: **tool gửi request** (không mở dialog, không bấm nút thật).
- **Một town**, chọn trong Settings.
- Sau 30 s lỗi: **dừng Pirate**; bấm Start Pirate thì **tự tick** checkbox thông báo Pirate.
- Đo đạc: **Crawl Pirate + giữ response lỗi**.
- Tạo 2 file mới `features/pirate.ts`, `pirate.test.ts`: **đồng ý**.
- Captcha: **báo ngay và dừng** (không chờ 30 s); **mở sẵn Pirate Fortress**; sau khi gõ captcha thì **bấm Start Pirate lại**.
- Khi đang chờ captcha: **tạm dừng queue cho tới khi bấm Start lại** (hiểu là Start Pirate).

#### 3. Hành vi

- **Thành công** = response có mission đang chạy (`hasOngoingMission: true`), bất kể ai bắt đầu và loại gì (capture tay, raid, hay request của chính tool trả lời sau một lần reload) — chờ `ongoingMissionTimeRemaining` + 10 s (`PIRATE_MARGIN_MS`). Ngay sau capture, thời gian còn lại = duration.
- **Captcha** (`answerAsksForCaptcha`: một chuỗi trong response có `input[name="captchaNeeded"][value="1"]`): thông báo ngay ("Pirate needs a captcha in <town>"), toast, dừng với cờ `captchaPending`, mở fortress bằng `ajaxHandlerCall('?view=pirateFortress&activeTab=tabBootyQuest&cityId=…&position=…')` khi runner rảnh và không có đổi town đang chờ (chờ tối đa 60 s, thăm dò mỗi 2 s). **Tool không đọc và không trả lời chữ captcha.**
- **Lỗi khác** (không có mission, request lỗi): thử lại mỗi 10 s; tính từ lỗi đầu ≥ 30 s thì thông báo, toast, dừng.
- **Thông báo:** loại mới `pirateCaptureFailed`; khoá = thời điểm bắt đầu chuỗi lỗi (hoặc thời điểm captcha), nên mỗi lần dừng là một thông báo riêng (`notify` không lặp khoá trong 7 ngày); `happenedAt` = lúc dừng.
- **Queue chờ captcha:** `captchaPending` trong account store, giữ qua reload. Trong lúc đó `mayRunQueue` trả false (log một dòng "Pirate waits for the security word - the queue holds until Start Pirate") và `setReloadGuard` chặn reload keep-alive — nếu không, task kế tiếp (form transport, bấm công trình, đổi town) hoặc reload 2 phút sẽ thay form captcha. Start Pirate xoá cờ. Dừng thường / dừng sau 30 s không đặt cờ.
- **Tranh token:** capture là một action nên đổi `actionRequest`; link Upgrade (`auto-build.ts:375-380`) và form gửi hàng mang token lúc chúng được mở. Nên: capture chờ (5 s, không tính là lỗi) khi `isTownSwitchInFlight()` hoặc runner `isBusy`; runner không bắt đầu task khi `isPirateCaptureInFlight()`.
- **Nhiều tab:** `TabLock` `ika-pirate:<account>` — một tab gửi capture.
- **Lịch** lưu ở `ikaPirateRun` (`running`, `nextAt`, `failingSince`, `captchaPending`); trang tải lại thì `resumePirate()` đặt lại timer theo `nextAt`.

#### 4. Thay đổi

| Thay đổi | Ở đâu |
| -------- | ----- |
| `readFortressView` (đọc `load_js.params`), `openCaptureLevels` (level ≤ level fortress) | `features/pirate.ts:161`, `:205` |
| `storedFortressTowns` — town có `pirateFortress` trong dữ liệu board (`***<account>***cities`, `_buildings[]._name/_position/_level`); `pirateSettingsOrDefault` (town đầu tiên, level 1); vị trí mặc định 17 (đo được) | `:224`, `:278` |
| `fetchFortressView`, `sendCapture` (request như nút Capture), `answerAsksForCaptcha` | `:303`, `:444`, `:332` |
| Trace lỗi `ikaPirateCaptureTrace`, 3 lần gần nhất, mỗi phần ≤ 2.000 ký tự: lý do, tên các entry, `provideFeedback`, `popupData`, HTML khung capture; bỏ token (token của response, của trang, của tool — `knownTokens`; token trong `<input name="actionRequest" value>` không có mẫu nào bắt được nếu không nêu tên) và ảnh `data:` | `:367`, `:380`, `:405` |
| Lịch: `tick`, `startPirate`, `stopPirate({ captchaPending })`, `resumePirate`, `isPirateCaptchaPending`, `setPirateHoldCheck`, `isPirateCaptureInFlight`, `openFortressWhenIdle` | `:560`, `:687`, `:700`, `:711`, `:505`, `:521`, `:526`, `:661` |
| `isTownSwitchInFlight()` — có lệnh đổi town gửi trong 30 s và trang chưa tới | `navigation.ts:198` |
| `mayRunQueue` + `captchaHoldsQueue`; `setReloadGuard(() => !runner.isBusy && !isPirateCaptchaPending())`; `setPirateHoldCheck(() => runner.isBusy)`; `resumePirate()` lúc khởi động | `app.ts:230`, `:248`, `:1048`, `:1051`, `:1092` |
| `togglePirate` (tick thông báo, quyền bị từ chối thì báo và vẫn chạy), `crawlPirate` (file `ikariam-pirate-<account>-<UTC>.json`: town, level, view fortress, `failedCaptures`), action `pirate.toggle` / `pirate.settings` / `pirate.save`, crawl `pirate` | `app.ts:536`, `:562`, `:901`, `:612` |
| Dialog Settings: dropdown town (đánh dấu town có fortress), dropdown level đọc từ view fortress của town (đổi town thì đọc lại), Save | `ui/dialogs.ts:375`, `:411`, `:457` |
| Nhóm **Pirate** trong panel (`btnStartPirate`, Settings), checkbox thông báo thứ ba, `refreshPirateButton`, `refreshNotificationSwitch` | `ui/panel.ts:135`, `:178`, `:185`, `:191` |
| `PIRATE` (chữ hiển thị), `PANEL.groups.pirate`, `NOTIFICATIONS.pirateFailedSwitch`, `CRAWL_DIALOG.kinds.pirate` | `messages.ts:253`, `:63`, `:102` |
| `NotificationKind` thêm `pirateCaptureFailed` | `core/notifications.ts:25` |
| Bug Report: `gameData.pirateCaptures` | `diagnostics.ts:186` |
| Phân loại key: `ikaPirateSettings` config, `ikaPirateRun` runtime, `ikaPirateCaptureTrace` diagnostics | `core/data-transfer.ts:102-104` |

#### 5. Test

907 → 950 (+43), 39 → 40 file. `pirate.test.ts` (mới, 31 test, tính cả 4 ca của một `it.each`): đọc view (mission, hết mission, không phải fortress, lọc level); town từ dữ liệu board, mặc định, vị trí 17; `sendCapture` (đúng tham số; mission bất kỳ là thành công; lỗi kèm trace không có token; request lỗi; giữ 3, cắt ngắn); lịch (ngay lập tức rồi đúng +150 s +10 s, không sớm hơn 1 ms; lỗi mỗi 10 s, 30 s thì một thông báo + toast + dừng, không gửi thêm; thành công trong 30 s thì không dừng; mỗi lần dừng một khoá; chạy tiếp sau reload theo `nextAt`; chờ khi đổi town; chờ khi runner bận; cờ capture đang gửi, kể cả khi request ném lỗi; dừng giữa request thì không đặt lịch; không có town thì không chạy); captcha (nhận ra / không nhận nhầm; trace không ảnh, không token; thông báo ngay, dừng, một request, mở fortress đúng URL; chỉ mở khi runner rảnh; bỏ sau 1 phút bận; giữ queue qua reload tới Start Pirate; dừng khác không giữ; mỗi captcha một khoá). `navigation.test.ts` +4 (`isTownSwitchInFlight`). `app.test.ts` +8 (Start Pirate tick thông báo / đổi nhãn / Stop; quyền bị từ chối vẫn chạy; không có town; Settings đọc level và lưu; town không có fortress; runner chờ capture đang gửi; captcha giữ queue và keep-alive tới Start Pirate; Crawl Pirate lưu file). Sửa 4 test liệt kê nhóm / checkbox / mục crawl (`panel.test.ts`, `app.test.ts`).

Fixture dựng tối thiểu (chỉ các trường tool đọc, token giả, ảnh giả); **không** chép `sample/1`, `sample/2` (token thật, tên người chơi khác).

**Đã thấy đỏ, 32/32, chạy lại trên code cuối cùng** (`break_pirate.py` trong scratchpad: sửa một chỗ, chạy file test tương ứng, chép lại bản gốc; 30 trong một lượt, 2 chỗ có chuỗi patch cũ — dòng đã đổi ở bước giữ queue — sửa chuỗi rồi chạy riêng; `md5sum -c` sau đó: OK cho 4 file): thành công khi chỉ có params; bỏ +10 s; bỏ cuộc ở 40 s; khoá thông báo cố định; không xoá chuỗi lỗi khi thành công; reload bỏ qua `nextAt`; không chờ đổi town; không chờ runner; không nêu tên token; giữ 4 trace; không lọc level; dừng giữa request vẫn đặt lịch; Start không tick thông báo; sai `function`; Save luôn lưu level 1; không đánh dấu capture đang gửi; cờ kẹt sau khi ném lỗi; runner bỏ qua capture đang gửi; `isTownSwitchInFlight` đúng cả khi đã tới / tính cả 30 s; không nhận captcha; nhận captcha với mọi `captchaNeeded`; giữ ảnh; captcha không dừng; captcha không mở fortress; mở khi runner bận; chờ mãi; khoá captcha cố định; captcha không giữ queue; runner bỏ qua cờ captcha; keep-alive bỏ qua cờ captcha; Start Pirate không xoá cờ.

#### 6. Lỗi của chính mình

- Bản đầu để lọt token qua `<input name="actionRequest" value="…">` trong trace — test đỏ, sửa bằng `knownTokens`.
- Comment đầu tiên có `§2.AF`, `8d0293d`, `sample/1` (rule 11) — viết lại.
- `tsc=0` ghi lần đầu là exit code của `head`, không phải của `tsc` — chạy lại riêng.
- Assertion `happenedAt` lúc đầu luôn đúng (`typeof … === "number"`) — đổi thành so với thời điểm dừng.
- Bản đầu chỉ chặn đổi town, chưa chặn runner đang chạy task — advisor chỉ ra; xác nhận ở `auto-build.ts:375-380`, sửa theo cả hai chiều.
- Script thử làm hỏng có 4 lần không khớp chuỗi (dòng đã đổi sau Prettier / sau khi thêm code) và một lỗi cú pháp escape — sửa script, chạy lại, cả 4 đều đỏ.

#### 7. Chưa kiểm chứng

- Mọi thứ trên game.
- Tool gửi capture bằng **GET**, game gửi **POST**. Nếu server từ chối GET, mọi capture thành lỗi thường, captcha không bao giờ được nhận ra, Pirate dừng sau 30 s với thông báo chung — trace sẽ cho biết.
- Response của **request capture do tool gửi** có chứa form captcha không (HTML người dùng dán là dialog trên màn hình).
- Capture khi trang đang ở **town khác** town có fortress (`currentCityId` = town fortress); mở fortress bằng `ajaxHandlerCall` khi đang ở town khác: hiện fortress, đổi town, hay khác.
- Một capture xếp hàng sau lần ghi sổ ghi chú có thể mang token cũ (`requireToken()` lấy token trước `waitForRequestSlot()` trong `core/ikariam/http.ts`) → bị từ chối, trông như lỗi; lần thử 10 s sau thường gỡ được. Không sửa.
- Tab ẩn: Chrome có thể giãn timer chuỗi ~1 lần/phút — vòng 160 s thành ~3 phút, mốc 30 s chỉ kịp 2 lần thử.
- Panel không hiện trạng thái "queue đang chờ captcha" — chỉ toast, thông báo, log. Muốn bỏ Pirate sau captcha thì phải Start rồi Stop để queue chạy lại. **Sai — sửa 11/11 (§2.AL):** khi captcha **chưa** được gõ, Start Pirate gửi capture ngay, nhận lại form captcha và bật lại cờ; Stop chỉ thắng nếu bấm trong ~0,5 s request đang chạy. Từ §2.AL: bấm bắt đầu queue là gỡ cờ, và panel có dòng "Queue held…".

#### 8. Capture Points trên panel (sau đó, cùng tối)

**Người dùng yêu cầu:** "trước khi bấm capture thì show capturePoints tại dialog sendresource", rồi giữa lượt: **"ý tôi là capturePoints tại pirateHeader"** — số trong `<div class="pirateHeader"><ul class="resources"><li class="capturePoints">… <span class="value">1,035</span>` của view fortress.

**Đo được:** `pirateHeader` có trong HTML `changeView` của cả hai response người dùng chụp, `<span class="value">345</span>`, khớp `capturePoints: "345"` trong params. Response của lần capture (`sample/1`) và view lúc rảnh 4 phút trước đó (`sample/2`) cùng 345 — điểm cộng khi một chuyến **xong**, không phải khi bắt đầu. Nên header trong response capture là **số điểm ngay trước lần bấm đó**; không cần request thêm. View captcha người dùng dán cũng có header (1,035).

**Lỗi của chính mình:** bản đầu lấy số từ `load_js.params`; người dùng nói rõ `pirateHeader` → đổi nguồn. Với số đã đo, hai nguồn cùng giá trị.

| Thay đổi | Ở đâu |
| -------- | ----- |
| `readHeaderCapturePoints` — `.pirateHeader li.capturePoints .value` trong HTML `changeView`, đọc bằng `parseGameNumber` ("1,035" → 1035); không có header → null. `FortressView.capturePoints` lấy từ đây | `features/pirate.ts:210` |
| `PIRATE_CAPTURE_POINTS_KEY` (`ikaPirateCapturePoints`: `points`, `at`), `lastCapturePoints`, `recordCapturePoints` — ghi mỗi lần đọc view fortress: mỗi capture (cả lỗi, cả captcha), Settings, Crawl; request lỗi không ghi, giữ số cũ; báo listener của Pirate | `:340`, `:348`, `:362` |
| Dòng `#ikaPirateCapturePoints` dưới hai nút Pirate: "Capture Points: 1,035 (at 19:20)" (`formatInteger`, giờ:phút máy), chưa có số thì "Capture Points: —"; `refreshPirateCapturePoints` | `ui/panel.ts:187`, `:189`, `:201` |
| Listener của Pirate vẽ lại cả nút lẫn dòng điểm | `app.ts:1094` |
| Chữ `PIRATE.capturePoints`, `capturePointsUnknown`, `capturePointsTitle` | `messages.ts:256-259` |
| `ikaPirateCapturePoints` vào nhóm measurements | `core/data-transfer.ts:104` |

**Test** 950 → 958 → 959 (cùng lượt, cả phần 9): `pirate.test.ts` 31 → 35 (header, kể cả khi params khác số; không header → null; ghi từ response capture và giữ khi request lỗi; ghi từ `fetchFortressView`; đọc trong view captcha), `panel.test.ts` 36 → 40 ("—"; số có dấu phẩy và giờ; vẽ lại; nhóm measurements), `app.test.ts` +1 (listener vẽ lại dòng điểm). Fixture `fortressAnswer` có thêm `pirateHeader` (tham số `headerPoints`), `captchaAnswer` có header 1,035. **Đã thấy đỏ 5/5** (không ghi điểm, đọc nhầm ô `pirateCrew`, `Number` thay `parseGameNumber`, không `formatInteger`, listener không vẽ lại dòng điểm; `md5sum -c`: OK).

**Chưa đo:** response của request capture **do tool gửi** có `pirateHeader` không (hai file đo được là request của game); dòng điểm trông thế nào trong panel thật.

#### 9. Dialog Settings rộng cố định (sau đó, cùng tối)

**Người dùng báo:** dòng hướng dẫn "Start Pirate sends the crew on this capture run, and…" dài quá làm dialog giãn — lần đầu yêu cầu **height cố định** (đã làm: khối chữ cao 56px, cuộn), rồi **"tôi nhầm, hãy set width cố định"**, kèm HTML popup thật (`#ikaMationTransporterDialog.popupMessage`, chữ hướng dẫn trên một dòng dài).

**Thay đổi:** bỏ chiều cao 56px; toàn bộ nội dung dialog nằm trong `<div id="ikaPirateDialogBody" style="width:400px">` (`PIRATE_DIALOG_WIDTH_PX`, `ui/dialogs.ts:370`, `:376`) — popup của game giãn theo nội dung, ở độ rộng cố định chữ tự xuống dòng. Test Settings kiểm `width: 400px`, chữ nằm trong khối, không còn `height`; bỏ `width` → đỏ (`1 failed`), trả lại → `cmp` khớp.

**Chưa đo:** 400px trông thế nào trong popup thật (happy-dom không có layout).

**Cần thử trên game (cài lại từ `dist/` 19:37):** nhóm Pirate hiện "Capture Points: —" tới lần capture, Settings hoặc Crawl đầu tiên, rồi hiện số từ header của fortress kèm giờ đọc; số đổi sau mỗi capture khi một chuyến đã xong. Pirate Settings rộng 400px, chữ hướng dẫn xuống dòng. Pirate → Settings: chọn town, xem các level (chỉ level fortress cho phép), Save. Start Pirate: một capture bắt đầu ngay, log ghi lần sau; sau duration + 10 s, capture tiếp. Khi gặp captcha: có thông báo, Pirate dừng, fortress mở với form; queue Transport/Build đứng; gõ chữ, bấm Capture, rồi Start Pirate → queue chạy lại. Nếu Pirate dừng vì lỗi khác: Crawl → Pirate (hoặc Bug Report) rồi gửi file — `failedCaptures` cho biết game trả lời gì.

### 2.AK Tài liệu: `project-summary.md` và `README.md` theo hiện trạng (10/11/2026)

**Chưa commit lúc viết; sau đó commit `cda5ff0` (README + summary) và `32300fb` (hai tài liệu), đã push (kiểm 11/11). Chỉ tài liệu, không đổi code, không build, không thử gì trên game.** Bản tiếng Anh: handover §35. Kiểm trước khi viết: `tsc --noEmit` và `tsc -p tsconfig.strict.json` = 0; `npx vitest run` = 40 file, 959 test, 9,6 s; `git rev-list --count origin/refactor..HEAD` = 0 tại `9a03cca`.

**Người dùng yêu cầu:** "đọc kĩ lại toàn bộ project rồi update file project summary", rồi "update readme".

#### 1. Cách làm

Không viết từ trí nhớ: liệt kê file được track (`git ls-files`), đếm dòng từng khu vực, đọc comment đầu mọi module của `core/`, `send-resources/`, `empire-overview/`, `tools/`, đọc hết README (809 dòng), bảng trạng thái §3–§6 của plan, §0 và §2 của handover, toàn bộ `git log`. Mỗi câu khẳng định trong hai file mới đều có một lệnh đo đi kèm trong phiên.

**Số đo dùng trong hai file:** 27.104 dòng TypeScript ngoài test (core 4.131 · send-resources 9.978 · empire-overview 12.803 · extension 148), 16.740 dòng test, 40 file test; 78 commit, 69 từ sau khi port; phiên bản 21.0.0 / 2.1.0 / 2.1.0; `GM_addStyle` 20 chỗ, `$.now` 43 chỗ trong `empire-overview`; `GM_openInTab` / `GM_xmlhttpRequest` / `GM_registerMenuCommand` **0 chỗ gọi** (bỏ cùng `CheckForUpdates` ở §2.T); runner có **5** outcome (`task-queue.ts:117` `defer`); `DEFAULT_MAX_ERRORS = 5` (`task-queue.ts:352`); Bug Report lưu file (`app.ts` `downloadJson`), helper console `ikaBugs()` / `ikaBugReport()` / `ikaClearBugs()` vẫn có (`send-resources/diagnostics.ts:240-256`); `adjustDestinationIndex` và `.cities.clearfix` chỉ còn trong comment; `legacy/` **chưa từng được track** (`git log --diff-filter=AD -- legacy` = 0; hai file gốc ở gốc repo tới `888dc29`); bảng lỗi trong README có **40** dòng (summary cũ ghi 45); `docs/wiki/` 62 file track, gồm thư mục con `s303/`; Prettier: hai file `.md` đều sạch ở `HEAD`, còn 5 file `.ts` lệch sẵn (3 file test + 2 config Vite).

#### 2. `project-summary.md` (+264/−179, 347 dòng)

Viết lại thành bản tổng quan hiện trạng tại `9a03cca`: cấu trúc theo cây thật; 10 thay đổi của đợt port (đánh số lại — bản cũ có hai mục "9" và mục "8" đứng sau "9"); mục mới "Sau khi port (21/09 → 05/11)" từ tầng AJAX tới Pirate; Verification tách bốn mức *đã đo* / *đã chạy theo bug report* / *unit test* / *chưa từng thấy trên game*; lỗi sau khi port; Status; việc còn lại viết lại (thử các lượt sau 04/10, load extension, nguyên nhân đổi town không tới nơi, P/L/R/U/V, mục cho `8d0293d`, README lệch, strict cho `empire-overview`).

**Chỗ sai của summary cũ đã sửa:** `legacy/` "có, xoá sau" → chưa từng có; 45 → 40 lỗi; 698/38 → 959/40; "Send Resources chưa chạy trên game" → đã (04/10 "tạm ok", 02/11 Auto Wine 9 town / 4 chuyến, 29/10 Auto Build máy 2); "dựa trên bản nháp trong `sample/`" → ngoài repo.

#### 3. `README.md` (+232/−94 sau Prettier, 941 dòng) — 19 chỗ

| Chỗ | Sửa thành |
| --- | --------- |
| Bảng vai trò, "Getting started" | thêm pirate captures, queue chung giữa các máy; đoạn trỏ tới `docs/` và `project-summary.md` |
| Cây `Layout` | theo file thật: thêm `http`, `notifications`, `messages`, `bug-report`, `data-transfer`, `ui/window`, `queue-note`, `diagnostics`, `pirate`, `sync-towns`, `transport-buttons`, `wine-warning`, `building-help-crawler`, `queue-view`, `data-transfer-ui`, `ajax-trace`, `jquery-compat`; kích thước `constants` 3,0k / `render` 4,1k / `game-api` 1,8k; thêm `tools/` và `docs/`; sửa dòng `model.ts` thụt sai |
| Ngữ cảnh Empire Overview | `GM_addStyle` 20 chỗ; bỏ `GM_openInTab`, `GM_xmlhttpRequest`; danh sách `@grant` thật |
| Task queue | snippet theo `app.ts:1011` (`canRun`, `allowsType`); bảng **5** outcome; `retry` chỉ chặn loại của nó (§2.J); bỏ sau 5 lần ném lỗi; `TabLock`; đoạn về notepad (§2.AE) |
| Auto Wine | bỏ dẫn `sample/wine-distribution*.js`; nguồn board → cache → tay; các cải tiến (press, tàu nguyên, rượu trên đường, town khô nhất trước, tự chọn nguồn, bỏ town tự đủ), Import; ghi chú phụ thuộc board viết lại |
| IkaEasy | bỏ đường dẫn `sample/IkaEasy-V3…`; thêm tầng AJAX và số đo 328–974 ms / 2.367 ms |
| `setInputValue` | `input`, `change`, rồi `.blur()` (bản cũ "dispatch blur" — chính là lỗi chạy handler hai lần) |
| "Deliberately not adopted" | không thay `ajax.Responder` vì đo 25/09 game chỉ giữ một responder; board nghe `ajaxSuccess` (`main.ts:116`) |
| Packaging | `gm-shim` chỉ còn `GM_addStyle` + `unsafeWindow`; jQuery trang 4.0.0 / UI 1.14.2; **extension chưa từng chạy trên game** (§2.W) |
| `$.now` | 45 → 43 |
| Bảng nhóm key | theo `data-transfer.ts` (GLOBAL_KEYS / ACCOUNT_SUFFIXES; key `***acc***` → config); test bắt key thiếu |
| Bug Report | lưu file JSON + log 200 dòng + `gameData`, đã bỏ token; helper console giữ nguyên |
| Cảng biển | ghi chú "đã thay thế 03/10": `#js_transportPanel`, `?view=transport&destinationCityId=`, `selectvalue` |
| "Still unverified" | click dropdown **không** đổi town (đo 25/09); còn mở: `.upgrade_desc`, mọi thứ sau 04/10, extension, đổi town không tới nơi |
| Notes for future edits | `legacy/` → lịch sử git trước `888dc29`; đọc §2 handover trước khi đụng cách nói chuyện với game; key mới / chuỗi mới / crawl mới đặt ở đâu |

Giữ nguyên: hai bảng lỗi lịch sử (40 dòng), "The bug that took four rounds", smoke test, Type strictness (số 786/149 là lịch sử), ba dấu `---` lặp.

#### 4. Lỗi của chính mình

- Summary bản đầu ghi "ba" file lệch Prettier — đo lại là năm (thêm hai config Vite); và mô tả `docs/wiki/` thiếu `s303/`.
- README bản đầu dẫn "§2.C" cho số đo Wine Press — số đó nằm ở "Số đo về rượu" trong §2, không phải §2.C; sửa thành "số đo về rượu trong §2".
- Trả lời người dùng bằng tiếng Anh một lượt; người dùng nhắc "nói tiếng việt".
- Hai lần đầu đếm `pirate.test.ts` và số chỗ cố ý làm hỏng ở §2.AJ sai (35 / 46 thay vì 31 / 32) — đã sửa ở §2.AJ từ 05/11, ghi lại đây vì cùng loại.

#### 5. Chưa kiểm chứng

- Không thử gì trên game; mọi câu "đã chạy trên game" trong hai file lấy từ bug report ghi trong handover.
- `npm run dev:*` với HMR (README dòng 45–47) không chạy thử, giữ nguyên.
- jQuery UI 1.14.2 lấy từ chính README (capture trước), không đo lại.
- `dist/` 05/11 19:37 chỉ so bằng mốc giờ và grep marker, không so từng byte.

### 2.AL Pirate: start queue gỡ cờ captcha; đổi town trước khi mở Pirate Fortress (11/11/2026)

**Chưa commit lúc viết; sau đó commit `58c3da4` (code) và `b4e420d` (tài liệu), đã push (kiểm 21/11). Có trong `dist/` build 11/11 10:18 — người dùng build, không build trong phiên; userscript 10:18:09, sau lần sửa nguồn cuối 10:14:46 (grep trong `Ikariam Send Resources.user.js` / `dist/extension/page/send-resources.js`: `ika_pirateOpenFortress` 1 / 1, `Queue held` 1 / 1, `starting it lifted the hold` 1 / 1). Chưa so từng byte. Chưa thử trên game.** Bản tiếng Anh: handover §36. 959 → 969 → 977 test, 40 file; `tsc --noEmit` và `tsc -p tsconfig.strict.json` = 0; prettier sạch trên mọi file đã sửa.

#### 1. Bug report 11/11: Start Auto Wine, queue không chạy

**Người dùng báo:** "bấm start auto wine, đã tạo queue, dù đã start timer (button đổi thành 'stop timer') và tàu đang free, nhưng queue transport ko thực thi", kèm `sample/ikariam-bug-report-Smalldevil-2026-11-11-02-57-00.json` (userscript Send Resources `21.0.0`, s303-en; 7 nhóm lỗi, không nhóm nào về queue; log 200 dòng, mới nhất trước).

**Đọc từ log:**

- 10/11 15:35:19 `Pirate started: level 1 from S-Sparta`; 15:35:20 `Pirate: the game asks for the security word in S-Sparta; stopped` → cờ `captchaPending` bật. Sau đó **không** có lần bấm Start Pirate nào.
- 11/11 9:55:32 `Sync finished: 9/9 towns in 9.3s`, `Auto Wine: levelling to ~2069.6h, allocating 68480 wine across 4 towns`, `This tab now runs the task queue`; 9:55:33 `Pirate waits for the security word - the queue holds until Start Pirate`.
- `gameData.pirateCaptures[2]` (10/11 08:35:20 UTC): `reason: "the game asks for the security word"`, `entries` không có `provideFeedback`, `captureBox` là form có `captchaNeeded`.

**Nguyên nhân:** luật §2.AJ phần 9 ("queue chờ captcha tới Start Pirate") chạy đúng như viết; Start Auto Wine với Transport đã bật **không** gọi `toggleQueueRunner()` (`app.ts`, chỉ gọi `if (!isAutoStart())`), nên không có gì gỡ cờ. Lỗi thật là cờ chỉ hiện trong log — nút ghi "Stop Timer" trên một queue không chạy.

**Cách gỡ ngay đã đưa người dùng** (bản đang cài): gõ captcha trong fortress rồi Start Pirate (Stop sau nếu không muốn chạy Pirate); hoặc console `localStorage.setItem("SmalldevilikaPirateRun", JSON.stringify({running:false,nextAt:0,failingSince:null}))` rồi tải lại — key = tên account + `ikaPirateRun` (`core/storage.ts:27`). **Lỗi của chính mình:** cách "Start rồi Stop Pirate" ghi ở §2.AJ phần 7 sai khi captcha chưa được gõ — Start gửi capture ngay (`startPirate` đặt `nextAt: Date.now()`), nhận lại form, `stopPirate({ captchaPending: true })` bật lại cờ.

**Người dùng chọn** (hỏi trước khi sửa): **"Bấm start queue là gỡ"** — mọi lần chủ động bắt đầu queue gỡ cờ; Start Pirate vẫn gỡ như cũ.

| Thay đổi | Ở đâu |
| -------- | ----- |
| `clearPirateCaptchaHold()` — gỡ cờ, Pirate vẫn dừng, báo listener; trả về có cờ để gỡ không | `features/pirate.ts:578` |
| `releaseCaptchaHoldOnStart()` — gỡ cờ, ghi log, toast `PIRATE.holdReleased` | `app.ts:396` |
| Gọi ở: `toggleQueueRunner` khi bật (`app.ts:406`); Start Auto Wine **kể cả khi Transport đã bật** (`:447`); Import (`:547`); Start Build (`:820`); Start Timer Build khi bật (`:826`) — *29/11, §2.AS: chỉ khi có gì để xây; bị từ chối thì giữ hold*. Bấm Stop không gỡ | `app.ts` |
| Dòng `#ikaPirateHold` "Queue held: Pirate waits for the security word. Start Pirate, or start the queue, to go on." dưới nút Pirate, chỉ hiện khi cờ bật; `refreshPirateHold` | `ui/panel.ts:144`, `:216`, `:219`; listener `app.ts:1116` |
| Chữ: `holdLine`, `holdReleased`; `captchaNoticeBody` / `captchaToast` / dòng log "…until Pirate or the queue is started" | `messages.ts:290-305`, `app.ts:252` |

**Test** 959 → 969 (+10): `pirate.test.ts` +1 (gỡ cờ, Pirate vẫn dừng, trả về false khi không có cờ); `app.test.ts` +6 — **REGRESSION** Start Auto Wine với Transport đã bật gỡ cờ (dòng "Queue held" ẩn, toast), Start Timer Transport (runner chạy: queue rỗng drain và reload), Start Timer Build, bấm Stop không gỡ, Import với Transport đã bật, Start Build; `panel.test.ts` +3 (ẩn khi không có cờ; hiện khi có, ẩn sau khi gỡ; hiện ra khi captcha tới lúc panel đang mở). **Đã thấy đỏ 11/11 + 2/2**: bỏ từng điểm gỡ (Auto Wine, Transport, Build Timer, Import, Build Start), Stop cũng gỡ, app không vẽ lại dòng, không toast, `clearPirateCaptchaHold` không làm gì, dòng luôn ẩn — và **`app.ts` của `HEAD` làm test REGRESSION đỏ**. Lần đầu "dòng luôn ẩn" xanh: test chỉ kiểm chiều hiện → ẩn; thêm test chiều ẩn → hiện, đỏ.

#### 2. Mở Pirate Fortress từ town khác

**Người dùng báo:** "khi cần nhập captcha thì mở Pirate Fortress, tuy nhiên thiếu bước chuyển town nên nếu town hiện tại ko có Pirate Fortress thì ko mở dc, hãy chuyển town trước rồi mới mở".

**Ràng buộc đã đo:** đổi town **luôn tải lại trang** (02/10, `gotoTown`), nên không thể đổi rồi mở trong cùng trang. Board đã giải bài tương tự (`ika_pendingBoardView`, `24061f0`, chạy được trên game): lưu view vào `sessionStorage`, mở **ngay khi trang mới khởi động** bằng `loadUrl(…, townAlreadySwitched)` → `gotoAjaxURL` (`empire-overview/game-api.ts:164-210`, `:318-323`), không chờ sự kiện nào. Pirate làm cùng thời điểm.

| Thay đổi | Ở đâu |
| -------- | ----- |
| `openFortressWhenIdle(settings, waited, maySwitchTown)`: rảnh rồi — đúng town → mở; khác town và được đổi → `switchTownToOpenFortress`; khác town sau khi đã đổi → bỏ, log, **không đổi lại** (tránh vòng tải lại) | `features/pirate.ts:743` |
| `PENDING_FORTRESS_KEY = "ika_pirateOpenFortress"` (`sessionStorage`, chỉ tab này: `cityId`, `position`, `at`), `PENDING_FORTRESS_MAX_AGE_MS = 60_000` | `:789`, `:791` |
| `isInTown(cityId)`: `modelCurrentCityId()` (`relatedCityData.selectedCity`), không có model thì breadcrumb so với danh sách town | `:822` |
| `openFortressNow` — `ajaxHandlerCall('?view=pirateFortress&activeTab=tabBootyQuest&cityId=…&position=…')` | `:830` |
| `switchTownToOpenFortress`: tìm số town trong dropdown, lưu ý định, `gotoTown(townNumber)`; game trả lời không tải lại mà tới nơi → mở luôn; lỗi → xoá ý định, log | `:851` |
| `openPendingFortress()` lúc khởi động: quá 60 s → bỏ; đúng town → mở, xoá; sai town → bỏ, log | `:896`, gọi ở `app.ts:1120` |

**Người dùng sẽ thấy:** thông báo desktop → trang tải lại vào town có fortress → fortress mở với form. Toast mất theo lần tải lại; thông báo desktop và dòng "Queue held" còn (cờ lưu trong account store).

**Test** 969 → 977 (+8): `pirate.test.ts` +7 trong `describe("opening the fortress from another town")` — **REGRESSION** đang ở town khác thì `gotoTown(0)` và ý định được lưu, không gọi mở; trang mới ở đúng town → mở và xoá; đổi không tải lại mà tới nơi → mở; trang mới vẫn sai town → không đổi lần hai, xoá; ý định quá 1 phút → bỏ; đổi lỗi → xoá, không ném; không có ý định → không làm gì. `app.test.ts` +1: `start()` mở fortress đang chờ. Hai test captcha cũ đặt town hiện tại là town có fortress (`standIn("297057")`) — trước đó chúng ngầm coi như đã ở đúng town. **Đã thấy đỏ 8/8**: mở từ town bất kỳ (đúng lỗi người dùng báo), đổi lại khi chưa tới, không lưu ý định, không xoá sau khi mở, không giới hạn tuổi, đổi lỗi vẫn giữ, đọc sai town, app không gọi `openPendingFortress`. **Lỗi của chính mình:** lần đầu "không lưu ý định" báo xanh vì patch thử sai cú pháp (file test không nạp được, không test nào chạy); làm lại bằng patch hợp lệ → đỏ. Test mức app lúc đầu để sót `window.ikariam` cho test sau — đã xoá trong `finally`.

#### 3. Số đo mới từ bug report này (chưa xử lý)

- **Capture gửi bằng GET được server nhận**: nhiều dòng `capture under way` ngày 06/11 — trả lời câu hỏi GET / POST ở §2.AJ phần 7.
- **Response của chính request capture do tool gửi có form captcha** (10/11 08:35 UTC) — mục còn mở ở §2.AJ phần 7, nay đã đo.
- **Pirate dừng nhầm hai lần ngày 06/11 khi không có captcha**: 4 lần `Failed to fetch` liền nhau cách 11 s, 13:48–13:49 và 13:52 — mỗi lần một thông báo dừng. Lỗi riêng của Pirate, chưa sửa.
- Một `TXT_ERROR_CITY_BUILDING_LEVEL_TOO_SMALL` lúc 06/11 13:26:20; capture 11 s sau chạy được.
- `gameData.townSwitches` có 5 bản ghi, log có nhiều câu trả lời đổi town **không reload** ngày 09/11, 10/11 — dữ liệu §2.AH đang chờ. Chưa phân tích.
- Lỗi khác trong report, chưa phân tích: `maxSci` null trong `getResearchTip` (×4), `parseCulturalPossessions` `reading '0'` (×3), "Script error." theo cặp (cross-origin, như §2.O).

#### 4. Chưa kiểm chứng

- Mọi thứ trên game: gỡ cờ khi bấm start, dòng "Queue held", đổi town rồi mở fortress.
- Đổi town được trả lời **không reload** và không tới nơi (kiểu §2.AH) → fortress không mở; log ghi lý do.
- CSS của game có ghi đè thuộc tính `hidden` của dòng "Queue held" không (CSS của tool: không quy tắc nào).
- `README.md`, `project-summary.md` chưa cập nhật cho mục này.

**Cần thử trên game (cài lại từ `dist/` 11/11 10:18):** gỡ cờ hiện tại (hoặc để bản mới gỡ: bấm Start Auto Wine) → queue chạy, có toast. Khi Pirate gặp captcha lúc đang ở town khác S-Sparta: trang tải lại vào S-Sparta và fortress mở với form; panel có "Queue held…"; gõ chữ, Capture, rồi Start Pirate hoặc start queue.

### 2.AM Auto Build Settings theo từng town; level dự kiến; kiểm queue; notepad không ghi khi building đang mở (21/11/2026)

**Đã commit và push: `d9e42ac` (phần 1, 16:19) và `44eb873` (phần 2–5, 17:33), kiểm 21/11 bằng `git fetch` rồi `git rev-parse HEAD origin/refactor` = `44eb873`. Tài liệu này chưa commit lúc viết. Không có trong `dist/`** — `dist/` vẫn là bản 11/11 10:18 (grep `autoBuildTown` trong `Ikariam Send Resources.user.js` / `dist/extension/page/send-resources.js`: 0 / 0); không build lại `dist/` trong phiên (nó gitignore và là bản duy nhất của build 11/11 — chưa hỏi người dùng). Chỉ build thử bundle Send Resources ra scratchpad bằng `npx vite build --config build/vite.send-resources.ts --outDir <scratchpad>` để kiểm compile + grep. **Chưa thử trên game.** Bản tiếng Anh: handover §37. 977 → 989 → 995 → 1026 → 1037 → 1041 → 1044 test, 40 file; `npm run typecheck` (cả hai config) exit 0; prettier sạch trên mọi file `src` đã sửa (các file đã có đều sạch ở `HEAD`).

#### 1. Dropdown chọn town trong dialog (`d9e42ac`, 977 → 989)

**Người dùng yêu cầu:** "tại dialog setting queue build, hãy thêm dropdown chọn town (tương tự setting queue transport). Khi chọn town thì list building sẽ show tương ứng. Table queue ko hiển thị tất cả như hiện tại mà sẽ show theo town đã dc chọn".

| Thay đổi | Ở đâu |
| -------- | ----- |
| Dropdown `#autoBuildTown` (town từ `getTownList()`, mặc định town đang mở); bảng chỉ còn 2 cột: building của town chọn, queue của town chọn | `ui/dialogs.ts:565`, `openAutoBuildDialog` `:719` |
| Town đang mở: đọc trang như cũ. **Town khác: `fetchTown(cityId)`** (cùng request với Scan nhanh), không đổi town — đổi town reload trang và đóng dialog | `showBuildTown` `ui/dialogs.ts:653`; `fetchTownSlots` `features/auto-build.ts:938` |
| `positionsFromResponse`: lấy `updateGlobalData.backgroundData.position`, không có thì `updateBackgroundData.position`, **chỉ khi `id` = town đã hỏi** | `features/auto-build.ts:913` |
| Câu trả lời về muộn cho town đã bị bỏ chọn thì bỏ qua (như `fillPirateLevels`); lỗi thì hiện lý do | `ui/dialogs.ts:653` |
| Nút `+` mang `ika-town`; `addBuildingToQueue(positionId, buildingName, townName)` không còn đọc breadcrumb | `features/auto-build.ts:154`, `app.ts:805` |

**Đã đo trên capture thật** (`sample/1`, `sample/2`, chỉ đọc local, không đưa vào test): phần tử thứ N của `position` là ô N (`buildingId`, `name`, `level`, `isBusy`, `building`; ô trống là `{ buildingId: null, building: "buildingGround …" }`); `backgroundData.id` là **số** `297057`, khớp `cityId` trong payload — nên so bằng `String(id) === cityId`.

**Test** +12 (12 test mới, cộng test REGRESSION về tên town có `&` viết lại cho town lấy từ dropdown): cả 13 đỏ trên code cũ; bỏ chốt "câu trả lời về muộn" → 1 đỏ; bỏ chốt so `id` → 1 đỏ.

#### 2. Level dự kiến màu đỏ (995)

**Người dùng yêu cầu:** "tại list building, hãy thêm level dự kiến của building theo queue bằng màu đỏ. Ví dụ: bấm dấu cộng 2 lần thì hiển thị tavern 15 (17)".

- `plannedLevels(townName)` — level cao nhất đang lưu cho **từng ô** (`positionId`), không theo tên: capture có 4 ô `Warehouse 20` (`features/auto-build.ts:132`).
- `<span style="color:red">(17)</span>` là thẻ riêng cạnh nhãn, không nằm trong `ika-building` của nút `+` → `+` trên dòng `(26)` vẫn lưu `Warehouse 27`.
- `+` / `−` vẽ lại cả list từ `listedBuildings` (danh sách ô đã nhớ), **không hỏi lại game** (`ui/dialogs.ts:573`, `refreshTownQueueCell` `:757`).

**Test** +6: 5 đỏ trên code cũ; test "`−` làm mất ngoặc" không thể đỏ trước (chưa có ngoặc) — bỏ bước vẽ lại → 3 đỏ; so theo tên thay vì ô → 2 đỏ.

#### 3. Xoá dây chuyền, tự kiểm queue đã xong, town không có trong dropdown (1026)

**Người dùng yêu cầu:** "(1) nếu cùng 1 building, nếu xoá queue thấp thì các queue sau tự xoá theo, ví dụ có 11 12 13 14, xoá 13 thì chỉ còn 11 12. (2) auto tự check … building đã nâng cấp tay lên 15, mà vẫn còn queue 13 14 15 thì xem như 3 queue đó đã hoàn thành và xoá … tôi nghĩ nên tách phần xử lý validate này ra. (3) Queue mà ko có trong dropdown thì ko run".

**Người dùng chọn** (hỏi trước, một câu): tạo file mới `src/send-resources/features/build-queue-validation.ts` (hàm thuần, không DOM, không lưu); (a) chỉ tính level **đã xây xong** — ô đang xây lên 15 thì chưa xoá queue 15; (b) kiểm ở cả hai chỗ: lúc Auto Build tới town và lúc dialog hiện town; (c) nghi ngờ thì **không xoá**; (d) town không có trong dropdown: giữ queue, chỉ không chạy; (e) trang không có dropdown nào: không lọc, không tắt timer Build.

| Thay đổi | Ở đâu |
| -------- | ----- |
| `completedUpgrades(queue, slots)` — mục có level ≤ level đã xây của ô. Giữ lại khi: ô không đọc được, ô chứa building khác tên, nhãn không có level, mục chép từ notepad (`Position 9 13`, không có tên để so), level ô không đọc được. `splitUpgradeLabel("Town Hall 12")` | `features/build-queue-validation.ts:32`, `:52` |
| `splitRunnableTowns(towns, dropdownNames)` — dropdown rỗng thì không giữ lại gì | `features/build-queue-validation.ts:74` |
| `readTownSlots()` (trang) và `slotStatesFromPositions()` (game) cho cùng dạng `SlotState`; `buildingSlotsOf` dựng list của dialog | `features/auto-build.ts:815`, `:884`, `:823` |
| `removeCompletedUpgrades(townName, slots)` (lưu khi có gì bị xoá, ghi log); `pruneCompletedInCurrentTown(townName)` **chỉ khi breadcrumb là town đó** | `features/auto-build.ts:258`, `:285` |
| Handler: tự kiểm sau khi tới town (`:512`), trước kiểm "đang xây" | `features/auto-build.ts:486` |
| Dialog: `listBuildings` tự kiểm trước khi vẽ queue | `ui/dialogs.ts:615` |
| `removeUpgradeAndLater` cho nút `−` ở cột queue (cùng ô, level ≥ level xoá). **Nâng cấp xong vẫn chỉ xoá đúng level đó** (`removeBuildingFromQueue`) | `features/auto-build.ts:211`; `app.ts:811` |
| `enqueueAutoBuild` không xếp lượt cho town không có trong dropdown (log tên); `hasConfiguredUpgrades` chỉ đếm town chạy được | `features/auto-build.ts:379`, `:343` |

**Lỗi tìm thêm trong lúc làm, đã sửa (notepad):** tự xoá → `saveAutoBuild` → hẹn đồng bộ sau 2 s; claim chạy trước đó và **không huỷ hẹn**. Đo bằng test với harness notepad: 3 lần ghi `'Q2nw|@18k;@18l'`, `'Q2nw|'`, `'Q2nw|@18l'` — lần thứ ba **đưa mục vừa claim trở lại notepad** sau claim, tức đổi `actionRequest` trong lúc building đang mở (đúng kiểu lỗi 29/10, §2.AF) và máy khác có thể chạy lại mục đó. Sửa: `claim()` gọi `cancelPendingChangeSync()` — lần ghi của claim đã gồm mọi thay đổi local (`queue-note.ts:881`, `:1069`).

**Test** +31: 23 đỏ trên code cũ (file validation tạo trước với hàm rỗng để đỏ vì sai kết quả chứ không vì thiếu module) + test notepad đỏ (3 lần ghi thay vì 2). Cố ý làm hỏng: `<=` → `<` 9 đỏ; tính cả level đang xây 1; bỏ so tên 2; bỏ chốt dropdown rỗng 6 (trong đó **4 test cũ của app** — xác nhận (e) giữ hành vi cũ); bỏ chốt breadcrumb 1; nâng cấp xong cũng xoá dây chuyền 2; handler không tự kiểm 2; xếp lượt không lọc 2; dialog không tự kiểm 2. Test "level ô không đọc được thì giữ" không thể đỏ khi bỏ chốt đó (`null` so như 0, không level lưu nào bằng 0) — chốt chỉ để rõ ràng.

#### 4. Chọn lại mục của lượt, hoãn đồng bộ khi runner bận, nút `−` cạnh `+` (1037)

**Người dùng chọn:** sửa "lượt đã xếp vẫn xây mục đã xoá trong dialog" và "sửa danh sách lúc runner đang mở building vẫn đổi token"; thêm "dấu − bên cạnh + để tiện tăng giảm".

| Thay đổi | Ở đâu |
| -------- | ----- |
| Handler: mục của lượt **không còn trong danh sách** (đã xây, hoặc xoá trong dialog) → chạy mục đầu còn lại của town; hết thì kết thúc lượt, không claim, không bấm | `features/auto-build.ts:518` |
| `setChangeSyncHold(hold)`; khi timer đồng bộ tới mà `hold()` đúng → hẹn lại | `queue-note.ts:1082`, `:1084`, `queueChanged` `:1108` |
| `removeHighestLevel(positionId, townName)` — bỏ level cao nhất của ô; nút `−` (`build.decrease`) **mờ (disabled) khi ô chưa có gì** | `features/auto-build.ts:238`; `app.ts:819`; `ui/dialogs.ts:584` |

**Test** +11, 11/11 đỏ trên code cũ. **2 test handler cũ đỏ như dự đoán** (chạy task với danh sách lưu rỗng) — sửa fixture, không sửa quy tắc: `beforeEach` lưu mục của task cho hai nhóm test handler. Không có nó, nhiều test handler khác vẫn xanh nhưng **kết thúc sớm, không còn kiểm gì**; lỗi "chỉ đỏ khi chạy cả file" cũng từ đây: `claimUpgrade.mockResolvedValueOnce({ status: "gone" })` của một test kết thúc sớm không được dùng và lọt sang test sau (`mockClear` không bỏ giá trị `Once` đang chờ). Các file test khác đặt task nâng cấp (`app.test.ts`, `send-resources.test.ts`, `queue-note.test.ts`, `queue-view.test.ts`) chỉ kiểm hàng đợi, không chạy handler thật. Cố ý làm hỏng 5 chỗ: quy tắc cũ 2 đỏ, bỏ hoãn 1, app không nối 1, `−` không mờ 1, `−` bỏ mục cuối thay vì level cao nhất 1.

#### 5. Hoãn giữa các tab; đồng bộ lúc tải trang và sau Scan cũng chờ (1041 → 1044)

**Người dùng chọn:** "Fix luôn đi" (tab khác mở dialog vẫn đổi token), rồi "Làm đi" (đồng bộ lúc tải trang / Scan ở tab khác).

| Thay đổi | Ở đâu |
| -------- | ----- |
| Mốc bận theo account trong storage: `KEY.runnerBusy = "ikaRunnerBusy"` (`{ since }`), `markRunnerBusy`, `isRunnerBusyInAnyTab` (hết hạn `RUNNER_BUSY_MAX_AGE_MS` = 2 phút), `clearOwnRunnerBusyMark` (chỉ xoá mốc **tab này** ghi), `runWhileMarkedBusy` | `state.ts:39`, `:195`, `:209`, `:220`, `:233`, `:238` |
| Hai handler bọc `runWhileMarkedBusy`; `pagehide` → `clearOwnRunnerBusyMark`; điều kiện hoãn `runner.isBusy \|\| isRunnerBusyInAnyTab()` (nối ở `:1096`, trước đồng bộ lúc tải trang ở `:1134`) | `app.ts:1081`, `:1084`, `:1086`, `:1096` |
| Key vào bảng export nhóm `runtime` | `src/core/data-transfer.ts:108` |
| `waitWhileHeld(when)` — kiểm lại mỗi `HOLD_POLL_MS` = 250 ms (runner rảnh tới ~1 s giữa hai task); gọi trước đồng bộ lúc tải trang và sau Scan. **Claim không bao giờ chờ** (nó là lần ghi của chính task đang bận) | `queue-note.ts:1093`, `:1101`, `:1059`, `:1129` |

**Test** +7 (4 test app mới + 3 test notepad mới; thêm `KEY.runnerBusy` vào test bảng export đã có): đỏ trên code cũ là 3/4 test app mới + test bảng export, rồi 2/3 test notepad; "mốc quá cũ" và "claim không chờ" xanh sẵn theo thiết kế, chứng minh bằng làm hỏng. Cố ý làm hỏng 9 chỗ, mỗi chỗ 1 đỏ: runner không ghi mốc, hoãn bỏ qua tab khác, mốc không hết hạn, không xoá khi `pagehide`, xoá cả mốc tab khác, bảng export thiếu key, đồng bộ lúc tải trang không chờ, Scan không chờ, claim chờ (đỏ vì timeout 5005 ms). 1 test cũ (hoãn đồng bộ sau thay đổi) sửa fixture: bật cờ bận **sau** đồng bộ lúc tải trang.

#### 6. Lỗi của chính mình

- Lần typecheck đầu ghi `exit=0` — đó là exit của `tail`; `tsc` thật báo 3 import thừa. Sau đó luôn đọc exit của chính `tsc`.
- Spy `Storage.prototype.setItem` không bắt được `localStorage` của happy-dom → lần đỏ đầu của test "runner ghi mốc" không chứng minh gì; đổi sang `vi.spyOn(localStorage, "setItem")`, chứng minh lại bằng làm hỏng.
- Doc `/** Sync a little after … */` của `queueChanged` bị đẩy lên trên `cancelPendingChangeSync`; sửa ở lượt sau (`queue-note.ts:1107`).
- Lần đầu đề xuất "level cao nhất trong queue" mà chưa thấy trường hợp xoá level thấp làm số báo cao hơn thực tế; người dùng giải quyết bằng xoá dây chuyền (phần 3).

#### 7. Chưa kiểm chứng

- **Mọi thứ trên game.** Riêng: phần tử N của `position` = ô `#positionN` / `js_CityPositionNLink` trên trang (test chỉ dùng dữ liệu tự viết); tên game gửi so với `title` trên trang (dấu `` ` `` trong `Forester`s House`, `’` trong `Gods’ Shrine` — khác nhau thì mục không bao giờ bị tự xoá, chiều an toàn); `isBusy` / `completed` của town đang xây; giao diện popup một cột queue; nút `−` disabled có mờ với CSS của game không; màu đỏ có bị CSS game ghi đè không.
- `pagehide` có chạy khi game tự reload để đổi town không. Không chạy → mốc cũ còn tới 2 phút → đồng bộ lúc tải trang chờ, và **runner của tab đó chờ theo** (`mayRunQueue` `app.ts:239` cần `queueNoteAllowsRunning()`).
- Mốc chỉ được kiểm **một lần trước khi** đồng bộ bắt đầu: tab khác bắt đầu đồng bộ trong khoảng runner rảnh, rồi runner nhận task mới, thì lần đồng bộ đó vẫn chạy hết. Hẹp (2 request; task nâng cấp chờ ~1,2 s trước claim) nhưng còn.
- Task dài hơn 2 phút thì phần còn lại mất bảo vệ.
- Thiếu test: bỏ `runWhileMarkedBusy` khỏi `sendResource` không làm test nào đỏ; "đang làm task thì cùng tab trả về hoãn" chưa test.
- Scan ở tab khác lúc runner chạy dài: bước notepad chỉ ghi log, không toast — trông như treo.
- Thao tác tay của người chơi ở tab khác cũng đổi token — tool không chặn được.
- Còn mở từ phần 1 (người dùng chưa trả lời): tiêu đề popup vẫn là town đang mở khi dropdown chọn town khác; breadcrumb không khớp mục nào của dropdown thì dropdown hiện town đầu còn bảng hiện town đang mở, chọn lại town đầu không làm gì.
- Lượt đã lưu của town sau đó biến mất khỏi dropdown vẫn trả `failed` (bug report + thông báo) — người dùng: "ok", giữ.
- `README.md`, `project-summary.md` chưa cập nhật cho §2.AL và mục này.

**Cần thử trên game:** build lại (`npm run build` — `dist/` hiện tại không có mục này), cài lại Send Resources. Mở Auto Build Settings: chọn town khác → list building của town đó; `+` hai lần → `Tavern 15 (17)` đỏ; `−` cạnh `+` → `(16)`; `−` ở cột queue trên một level giữa → các level sau mất theo. Nâng cấp tay một building đang có queue rồi mở lại dialog → các level đã đạt biến mất. Để Auto Build chạy một lượt có town đã đạt level → log "already has … removed from the saved list" và lượt đi tiếp mục sau.

---

### 2.AN Giao diện Auto Build / Transport, Clear All, Crawl by id, prompt review, review toàn `src` và bug report 23/11 (22–23/11/2026)

**Commit `1c62a7c` (code + test, 30 file `src`, +2838/−124, 23/11 15:46) và `7105b25` (hai tài liệu + `docs/prompts/review-source-workflow.md` mới, 15:46). `1c62a7c` và `7105b25` người dùng push; sau đó `349d8f3` (căn phải `+ −`) và `4560372` (bản viết chi tiết này), cùng commit sửa dòng trạng thái, push theo yêu cầu của người dùng. Có trong `dist/` người dùng build 23/11 15:40 (userscript) / 15:39 (extension) — không build trong phiên, sau lần sửa nguồn cuối 15:38:07; grep userscript / extension: `isPageLeaving` 5 / 6, `forgetBuildListBase` 2 / 2, `ikaPirateCaptureOut` 2 / 2, `nameNotepadCopies` 2 / 4, `find the port", false` 1 / 1; Empire Overview `readGameCount` 7 / 7, `ikariam?.model` 5 / 5. Không so từng byte. Chưa thử trên game, trừ các số đo người dùng gửi ở phần 1, 2 và 9.** Bản tiếng Anh: handover §38. Test **1044 → 1116**, 40 file; `npm run typecheck` (cả `tsconfig.json` lẫn `tsconfig.strict.json`) exit 0; prettier sạch trên các file `src` đã chạm, trừ `core/ikariam/http.test.ts` lệch sẵn từ trước (chỉ đổi một dòng comment, không format lại). Mọi `file:line` dưới đây tính tại `1c62a7c`.

#### 1. List building một hàng; lỗi cột 3.521 px (1044 → 1045 → 1054)

**Người dùng yêu cầu:** "tại list building, name building, level dự kiến và các button hãy xếp nằm trên 1 hàng / button - xếp nằm bên phải button +".

| Thay đổi | Ở đâu |
| -------- | ----- |
| Mỗi building một `<span>` flex: tên, level dự kiến (đỏ), `+`, `−` theo đúng thứ tự; bỏ `<br/>`; `float:none` | `BUILDING_LINE_STYLE`, `ui/dialogs.ts:642`; `renderBuildingList` `:651` |
| Rule float của bảng chỉ áp span con trực tiếp của ô (`td > span`), không áp span đỏ trong dòng | `ui/styles.ts:108` |
| **Sau commit (người dùng: "tại dialog setting building, button +- hãy set algin right"):** `+` có `margin-left:auto`, nên `+ −` nằm sát mép phải của ô, tên bên trái | `BUILDING_BUTTONS_STYLE` `ui/dialogs.ts:649`, dùng ở `:667` (commit riêng sau `7105b25`) |

- **Lỗi của mình, người dùng thấy trên game:** sheet của tool có `#autoBuildTable span { float: left; width: 100% }` và `#autoBuildTable button { float: right }`. Bỏ `<br/>` thì 24 dòng float được tính nối nhau khi đo độ rộng. Người dùng chạy snippet console mình đưa: ô List Building 3.521 px, cột queue ở x = 4.162, ngoài khung cuộn 1.250 px. Trước đó mình còn đổ việc `−` nằm trái `+` cho CSS của game — thật ra là rule `float: right` của chính tool (mình chỉ tìm trong `sample/`, không grep `styles.ts`).
- **Test:** 1 test "một hàng" (style flex + nowrap + `float:none`, không còn `<br>`, `+` rồi `−`, level đỏ; sau đó thêm assertion `+` có `margin-left: auto`, `−` không — `dialogs.ts` của `7105b25` → `1 failed`) — đỏ trên code cũ (`expected <br></br>`); 1 test sheet (`panel.test.ts`: `td > span`, không còn `#autoBuildTable span {`) — hai test đỏ khi về code trước bản sửa float (`2 failed`). Chỉ chốt chuỗi CSS, không chốt layout (happy-dom không có layout).

#### 2. Transport Settings: bảng sang phải, cao bằng form; `clear: both`; block Amount (1045 → 1048 → 1049)

**Người dùng yêu cầu:** "dialog setting queue transport set chiều cao bằng với setting queue building, nếu queue dài thì xuất hiện thanh scroll dọc / tối ưu ui, chuyển table list queue transport qua bên phải"; khi hỏi chọn "bằng cột form bên trái". Rồi "dialog setting queue transport bị lỗi hiển thị, table dropdown và amount block che mất" kèm DOM và số đo. Rồi "block amount cho max height gấp đôi hiện tại, nếu phép tính dài quá thì hiển thị ... là dc"; khi hỏi chọn "rộng tối đa 520px".

| Thay đổi | Ở đâu |
| -------- | ----- |
| Hàng flex `.ika-send-layout`: form trái (`#transporterSendForm`, `flex: none`), khung bảng phải (`overflow-y: auto`) | `SEND_FORM_COLUMN_ID` `ui/dialogs.ts:70`; sheet `sendAmountsStyles` (`ui/dialogs.ts:176`) |
| `max-height` khung bảng = chiều cao form, đo mỗi lần vẽ bảng; form chưa có chiều cao thì để nguyên (thay cách cắt 10 dòng) | `matchTableToFormHeight`, `ui/dialogs.ts:141` |
| `clear: both` cho hàng flex | sheet, `ui/dialogs.ts:182` (comment ở `:169` ghi số đo) |
| Block Amount: `min-width 260px`, `max-width 520px`; cột tồn kho `minmax(0, 1fr)`; chữ tồn kho `overflow: hidden` + `text-overflow: ellipsis` | `SEND_AMOUNTS_MAX_WIDTH_PX` `:163`; `:210`; `:240` |

- **Đo trên game (DOM người dùng dán):** `max-height: 312px`, form 312 px — chiều cao được đọc sau khi game dựng xong popup.
- **Lỗi hiển thị — số đo người dùng chạy:** khung popup 480 px ở x = 716; `.popupContent` rộng 820 px; hàng flex bắt đầu ở x = 1.196 = 716 + 480, rộng 359 px; form 392 px tràn ra; khung bảng 0 px. Có phần tử float rộng 480 px ở đầu popup (suy ra là các mảnh header — header cao 0 vì nội dung bắt đầu cùng y = 290 — **chưa đo trực tiếp**); flex là BFC nên đứng cạnh float thay vì xuống dưới. Layout cũ (khối thường) tự xuống dưới float nên không lỗi.
- **Test:** test "10 dòng rồi cuộn" **thay** bằng 4 test (bảng ở phải form trong một hàng; 30 dòng → khung 313 px với form 312,4; 1 dòng vẫn 300 px; form chưa có chiều cao thì không đặt) — với code cũ `3 failed | 1 passed` (test cuối là chốt; bỏ `if (height <= 0) return;` → `1 failed`). Assertion `clear: both` trong test bố cục: bỏ `clear` → đỏ. 1 test block Amount: với CSS cũ → `1 failed`.

#### 3. Clear All (1049 → 1053; theo dropdown 1073)

**Người dùng yêu cầu:** "thêm button clear all tại dialog setting queue transport và setting queue building, tại setting queue building thì chỉ khi bấm clear chỉ clear theo town đang chọn tại dropdown". Bản đầu đọc town trong bảng; sau review người dùng chọn "đúng dropdown".

| Thay đổi | Ở đâu |
| -------- | ----- |
| Nút Clear All cạnh Remove Last; xoá mọi `sendResource` (cả Auto Wine), task loại khác giữ | nút `ui/dialogs.ts:280`; action `app.ts:902` (`queue.removeType`) |
| Nút Clear All cạnh Save; làm rỗng danh sách đã lưu của town chọn trong `#autoBuildTown` | nút `ui/dialogs.ts:806`; `pickedBuildTown` `:824`; `clearTownQueue` `features/auto-build.ts:241`; action `app.ts:984` |

- Không hỏi xác nhận; xoá đi qua notepad sang máy khác (người dùng đã chấp nhận xoá lan ở §2.AM). Khi dropdown lệch bảng (town trên màn hình không có trong dropdown), town của dropdown bị xoá mà màn hình không đổi.
- **Test:** 4 test (transport xoá hết kể cả Auto Wine, giữ task upgrade; build: town đang mở; town chọn sau; dialog đóng thì không làm gì) — code cũ `4 failed`; làm hỏng chốt "dialog đóng" → `1 failed`. Sau khi đổi sang dropdown: +1 test (dropdown đổi mà không bắn `change`, bảng vẫn W-Athens → M-Corinth bị xoá) — đỏ với bản đọc bảng.

#### 4. Crawl by id; file lỗi cho mọi crawl (1054 → 1066 → 1071; ba crawl cũ → 1083)

**Người dùng yêu cầu:** "tính năng crawl thì hãy thêm opt craw theo id, khi chọn thì sẽ mở dialog cho phép nhập id, và chọn id html hoặc js … mục đích là để có thể tự debug, ko phải tốn công paste command vào console nữa"; khi hỏi chọn: HTML + CSS layout, JS chạy code, tải file JSON, nhận id hoặc selector. Giữa chừng: "nếu có xảy ra lỗi gì ko thể craw dc thì export rõ chi tiết lỗi". Sau review: ba crawl cũ "có".

| Thay đổi | Ở đâu |
| -------- | ----- |
| Loại crawl "By id" mở box riêng `#ikaElementCrawl` (ô nhập, chọn HTML/JS, Crawl, Close), **không** dùng popup chung — popup chung sẽ thay mất dialog cần xem | `openElementCrawlBox` `ui/dialogs.ts:911`; `element: openElementCrawlBox` `app.ts:665`; `"crawl.element.run"` `app.ts:1118` |
| HTML: tìm theo id trước rồi selector; `outerHTML`; với ≤ 300 phần tử: vị trí, 39 thuộc tính layout đã tính, chỉ số rule CSS khớp (mỗi rule một lần), `unreadableSheets` kèm lỗi | `crawlElement` `send-resources/diagnostics.ts:543`; `ruleMatches` `:460` |
| JS: `AsyncFunction` (một biểu thức, có hay không `;` cuối, hoặc thân hàm có `return`); kết quả qua `toJsonSafe` (vòng tham chiếu, phần tử HTML, hàm, getter ném lỗi, cắt độ sâu/độ dài) | `crawlCode` `send-resources/diagnostics.ts:708`; `toJsonSafe` `:603` |
| Lỗi nào cũng ra file `ok: false` + `error {stage, name, message, stack, cause}`; một phần tử / một sheet đọc lỗi thì ghi lỗi cạnh nó, phần còn lại vẫn đọc | `crawlErrorOf` `send-resources/diagnostics.ts:349`; `CrawlStopped` `:337` |
| Ba crawl cũ: lỗi → file `ikariam-crawl-<loại>-failed-…json`; Building không có dialog (`find`), Wine scan từ chối (`scan`, đúng lý do scan đưa ra) / không có nguồn (`source`), Pirate chưa biết town (`settings`) / đọc fortress lỗi (`fetch`, kèm `cause`); cả đường `crawl.wineFrom` | `runCrawlSavingErrors` `app.ts:675`; `saveCrawlFailure` `:686`; `crawlWine` `:489`; `crawlPirate` `:615`; `building-help-crawler.ts:152`; `scanBuildings(…, onRefused)` `features/auto-build.ts:755` |

- **Lỗi của mình:** bản đầu báo mọi lỗi HTML là "selector sai"; bộ lọc `::` mình viết là code chết (trình duyệt vốn không khớp pseudo-element; làm hỏng không test nào đỏ) — thay `ruleMatches` gọi `matches` thẳng, bị từ chối thì thử từng phần.
- **Test:** đợt đầu 12 test mới + 1 viết lại (danh sách loại crawl có `element`) — code cũ `13 failed`; làm hỏng: bỏ xử lý `;` cuối → `2 failed`, bỏ `seen.delete` → `1 failed`. Xuất lỗi: +5 test và sửa vài test theo toast mới — code trước khi người dùng nhắn `9 failed`. Ba crawl cũ: +10 test (4 Wine, 3 Building, 2 Pirate, 1 lý do scan) — `11 failed` (test thứ 11 đỏ vì `mockImplementationOnce` của test trước rò sang trên code cũ — lỗi cô lập test, sửa bằng `mockReset`).
- **Lưu ý:** các lệnh console mình đưa trước đó phải bỏ lớp `copy(JSON.stringify(…))` khi dán vào ô JS (`copy` chỉ có trong DevTools). CSP của trang có thể chặn chế độ JS — khi đó file ghi lỗi `compile` (chưa đo).

#### 5. Khung popup rộng theo nội dung (1071 → 1073, cùng test dropdown ở phần 3)

**Người dùng chọn:** "sửa đi". `#${DIALOG_ID} .popupMessage` (có dấu cách) không bao giờ khớp vì khung chính là `.popupMessage`; đổi thành `#${DIALOG_ID}.popupMessage` (`ui/styles.ts:91`), cùng `.popupContent` `width: max-content !important`. Áp cho **mọi** dialog của tool. Test sheet: với file cũ → đỏ. Chưa đo trên game.

#### 6. Prompt review cho project

**Người dùng yêu cầu:** "đọc kĩ sample/prompts/review-source-workflow.md / tham khảo và tạo prompt tương ứng cho project này, file tạo tại docs/prompts"; rồi "double check lại docs/prompts/review-source-workflow.md".

- `docs/prompts/review-source-workflow.md` (301 dòng, tiếng Việt), từ bản mẫu người dùng đặt ở `sample/prompts/` (gitignore): giữ khung của bản SAMS (5 nguyên tắc → MAP → EXPAND → 10 pass → PROVE → REFUTE → REPORT, 3 phụ lục), bỏ hết phần SAMS; xếp pass theo lỗi thật của project, 4 nguồn mỗi nguồn một bảng kèm lệnh lấy lại: S1 README "Bugs introduced by this refactor" (16), S2 review §2.X (20), S3 lỗi của mình 21–23/11 (13 = 12 + 1 defect), S4 commit `fix` sau port (21, lệnh phải có giờ `--since='2026-09-21 00:00'`).
- Double check sửa 15 chỗ mình viết chưa kiểm (ví dụ trùng nguồn chưa chứng minh, "tới tay người dùng" cho lỗi bắt được ở review, nghĩa của `retry`, `--since` không giờ bỏ sót `edb962a`, backtick vỡ). Sau F3 (phần 7) câu P7.1 cập nhật theo bộ lọc token mới.

#### 7. Review toàn `src` theo prompt, và sửa (1083 → 1095)

**Người dùng:** "ok, review toàn bộ src theo prompt docs/prompts/review-source-workflow.md, cho phép tạo agent riêng cho p10", rồi "fix hết đi"; khi hỏi chọn: Import không xoá máy khác, cập nhật plan + handover, F1 cả hai chiều.

- **Cách review:** P1–P9 tự làm (quét theo lớp trên `send-resources` + `core`, đọc kỹ các đường thao tác lên game); P10 một agent chỉ đọc; mọi 🔴/💡 của agent kiểm lại tại dòng. Đo trước khi đọc: suite 1083, typecheck hai cấu hình 0, prettier (3 file test lệch cũ), build thử hai bundle.
- **Độ phủ:** **đọc kỹ** — `handleSendResource`, `features/auto-build.ts` (dọn danh sách tới `handleUpgradeBuilding`), `core/task-queue.ts` (`TabLock`, `TaskRunner`), `queue-note.ts` (merge, claim, ghi notepad), đường capture của Pirate, `gotoTown`, Import (`core/data-transfer.ts` + phần UI), handler lỗi toàn cục của `core/bug-report.ts`; **chỉ quét theo lớp** — `core/ikariam/http.ts`, `features/auto-wine.ts`, `features/wine-distribution.ts`, `ui/panel.ts`, `core/ui/window.ts`, `game-state.ts`, `town-cache.ts`, `features/summary-account.ts`, `features/transport-buttons.ts`, `tools/`; **Empire Overview** — các chỗ quét ra đã phân tích (phần 8), ~12k dòng còn lại **chưa đọc kỹ**.

| # | Vấn đề | Sửa | Ở đâu | Test (đỏ khi làm hỏng) |
| - | ------ | --- | ----- | ---------------------- |
| F1 ⚠️ | Pirate chỉ chờ runner **của tab mình**; khoá Pirate (lấy khi Start/Resume) và khoá runner (lấy lúc tải trang) có thể ở hai tab | hold check `runner.isBusy \|\| isRunnerBusyInAnyTab()`; mốc `ikaPirateCaptureOut` (theo account, `runtime`, hết hạn 60 s > timeout 15 s) quanh `sendCapture`; `mayRunQueue` chờ mốc | `app.ts:1264`, `:256`; `pirate.ts:614`, `:631`, `:695`; `core/data-transfer.ts:106` | 4 test + bảng export; 6 kiểu làm hỏng, mỗi kiểu đỏ |
| F2 ⚠️ | Handler nâng cấp không bắt `TownSwitchPendingError` → ném 5 lần trong ~5 s, bị bỏ, thông báo "task dropped" | bắt → `endTownTurn` (handler gửi hàng `defer` vì shipment không có vòng sau) | `features/auto-build.ts:552` | 1 test, đỏ trên bản sao lưu |
| F3 ⚠️ | File crawl không lọc token (input ẩn `actionRequest`, `url`) | `crawlFileText` = `redactTokens` với token của model, của tool, mọi input `name="actionRequest"`; một `saveCrawlFile` cho mọi file | `send-resources/diagnostics.ts:733`, `:753`; `app.ts:712` | 3 test; bỏ lọc → 3 đỏ; bỏ phần input → 2 đỏ |
| F4 | Import ghi đè danh sách build → lần đồng bộ sau xoá trên máy khác mục file thiếu | `forgetBuildListBase()` sau Import **khi file có `listAutoBuild`** và có ghi: bỏ phần upgrade của base (shipment giữ) | `queue-note.ts:704`; `ui/data-transfer-ui.ts:166` | 4 test; no-op / xoá cả base / không điều kiện → mỗi cái đỏ |
| F5 | `mockClear` + `…Once` (rò sang test sau) | `mockReset` + đặt lại `{status: "go"}` | `auto-build.test.ts`, `send-resources.test.ts` (beforeEach) | test tạm để lại `Once`: `mockClear` 2 đỏ, `mockReset` 0 (đã gỡ) |
| R1–R3 🔴 | 3 comment trỏ mục plan (`§2.A`, `§2.AE`, `§1`) | bỏ; grep `§` trong `src` + `tools` = 0 | `send-resources.ts`, `queue-note.ts`, `http.test.ts` | — |
| Q1–Q5 💡 | câu NotFound viết thẳng; nhánh dự phòng không tới được; 7 export không ai dùng; `any` trong test mới; `z-index` không giải thích | `ELEMENT_CRAWL.notFound` (`send-resources/messages.ts:508`); `CodeCrawl` union, thu hẹp bằng `"error" in capture`; bỏ `export`; `SavedCrawlFile`; `ELEMENT_CRAWL_BOX_Z_INDEX` (`ui/dialogs.ts:899`) | — | typecheck hai cấu hình |

- **Đánh đổi:** F4 (người dùng chọn) — level đã xoá ở máy khác sau lúc export có thể quay lại từ file cũ; F3 — file crawl không còn cho biết form mang token nào. F1 chỉ thu hẹp khe hai tab kiểm cùng lúc (cùng loại §2.AM phần 7), chưa đóng.
- **Không phải finding (đánh đổi có chủ ý, đã ghi trong code):** `?.click()` nút max freighter; coi như đã gửi sau submit (thà mất một chuyến hơn gửi trùng).
- **Lỗi của mình trong lượt này:** kỳ vọng đầu của test F4 sai (`Warehouse 22`; notepad trả `Position 8 22`); `!capture.ok` không thu hẹp vì base tsconfig tắt `strictNullChecks`; F4 bản đầu không có điều kiện (advisor bắt được); tiêu đề một test F1 nói "hoặc quá cũ" mà chỉ kiểm "đã xoá"; lượt quét đầu chỉ chạy trên `send-resources` + `core`; cả phiên trước đó chỉ chạy `tsc -p .`, quên `tsconfig.strict.json`; agent P10 ghi một file grep vào scratchpad.

#### 8. Mục tên tạm từ notepad; một toast; Empire Overview (1095 → 1102 → 1107)

**Người dùng:** "sửa 1 đi, 2 gộp lại, 3 phân tích tiếp", rồi "Empire Overview: đã phân tích, CHƯA sửa -> sửa đi".

| Thay đổi | Ở đâu |
| -------- | ----- |
| Mục chép từ notepad (`Position 8 22`, notepad không mang tên) được đặt tên theo building của ô khi ô đã đọc được và có tên; `removeCompletedUpgrades` gọi trước khi kiểm, nên level đã xây bị bỏ thay vì nâng thêm. Chỉ đổi tên thì vẫn lưu, notepad **không** bị ghi | `nameNotepadCopies` `features/build-queue-validation.ts:78`; gọi ở `features/auto-build.ts:287` |
| Scan bị từ chối: người gọi truyền `onRefused` tự báo, không truyền thì toast như cũ — Crawl Wine hết hai toast | `features/auto-build.ts:755` |
| `readGameCount`: bỏ dấu phân cách hàng nghìn theo ngôn ngữ game (`thousandSeperator`; `getLocalisedString` trả lại chính tên khoá khi chưa có bản dịch → khi đó `","`), hiểu `1.2k` (dấu không phải phân cách là dấu thập phân), bỏ chữ trước chữ số đầu, `NaN` khi không có số | `empire-overview/utils.ts:51` |
| Dùng ở 6 chỗ (mỗi chỗ có comment theo quy ước file port): `parseUnits` (lính đang huấn luyện — `parseInt` của mảng match: `"1,234"` → **1**, đo bằng node), lính có sẵn, nhà khoa học, lính trong chuyến đi, tàu rảnh, action point | `game-api.ts:831`, `:867`, `:1306`, `:1482`, `:1807`; `models/city.ts:235` |

- **Test:** tên tạm +7 (3 hàm thuần, 2 lúc dọn queue, 1 handler — `Position 5 25` ở ô level 25 không bị bấm, 1 notepad — chốt tính chất có sẵn); đỏ: `auto-build.ts` bản sao lưu → 3, không đặt tên → 1, đặt tên mọi mục → 2, nhận tên rỗng → 1. Toast: test "tells the caller why…" **viết lại**, đỏ trên code trước. Empire Overview +5 (3 helper, 2 qua board: đợt huấn luyện `1,234` qua `parseBarracks`, nhà khoa học `1,234` qua Town Hall); `game-api.ts` của HEAD → 2 đỏ, helper giữ dấu phân cách → 4 đỏ. **Chưa có test riêng** cho lính có sẵn, chuyến đi, tàu rảnh, action point (một lời gọi mỗi chỗ, xem bằng diff).
- **Phân tích Empire Overview (trước khi sửa):** 0 candidate — 26 `innerHTML` ở `parseCityMilitary` (đã bỏ dấu phân cách), 2 `script.innerHTML`, 8 `JSON.parse` (có try / trong `parseViewData` có try + `reportBug` / subscriber đã cô lập), 1 `void` (handler `unhandledrejection`), 1 `setInterval` (trả hàm huỷ), 1 `.html()` (tooltip của board). Quét `parseInt` **một phần**: 121 lời gọi, regex một dòng bắt 5, đọc tay thêm 1.
- **Vì sao cần đặt tên:** `completedUpgrades` không bao giờ bỏ mục tên tạm (tên không khớp), và `handleUpgradeBuilding` không so level của ô với nhãn — mục tên tạm có level đã xây bị nâng thêm một level; có sẵn với mọi bản chép từ notepad, F4 thêm một đường tạo ra chúng. Tàu rảnh: header có thể viết `1.2k` (`readNumberOrNull` của `core/dom.ts` có xử lý `k`); `NaN` giữ để `|| 0` của chỗ gọi đọc như trước.
- **Giới hạn:** town khác trong dialog lấy tên từ server (`fetchTownSlots`); tên server khác `title` trên trang (`` ` ``, `’`) thì mục đã đổi tên không khớp lúc ghé town → không bao giờ bị bỏ (an toàn) → nâng thừa vẫn chưa loại trừ với các building đó. Sau khi đổi tên, task của vòng không khớp nhãn nữa → lượt ghé lấy mục đầu của town (bình thường cùng upgrade). **Chưa sửa:** `getLocalizationStrings` (`game-api.ts:483`) `JSON.parse` nội dung một chuỗi JS (`JSON.parse('…')` của trang; `\'` không phải JSON hợp lệ), chỉ chạy khi `unsafeWindow.LocalizationStrings` không có — nghi vấn chưa chứng minh. Lỗi của mình: test đầu kỳ vọng `"1,2k"` → `NaN` khi dấu phân cách là `.` — sai, khi đó `,` là dấu thập phân.

#### 9. Bug report 23/11 11:46: đổi town hỏng ngay sau "Back to the town view" (1107 → 1116)

**Người dùng:** "check sample/ikariam-bug-report-Smalldevil-2026-11-23-04-46-02.json", rồi "sửa đi".

- **Đo trong log:** 4/4 lệnh đổi town gửi trong vòng 1 s sau "Back to the town view" (11:43:08 → M-Argos, 11:43:36 → M-Rhodes, 11:44:03 → M-Eretria sau cả shipment lẫn keep-alive, 11:44:47 → M-Rhodes) đều "reloaded into another town" 1–3 s sau; 7/7 lệnh không đứng sau thao tác đó đều được game trả lời; 11:45:21 (sau một lần như vậy) không rõ kết quả (vết đổi town chỉ giữ 5). Trước mỗi lần hỏng đều có lần ghi notepad đổi token. 5 lần "Notepad not updated before acting: Failed to fetch" cũng ngay sau thao tác đó (claim bị cắt; lần này không ghi gì). Có thể xảy ra theo code, chưa thấy: claim ghi notepad xong rồi trang chết trước `saveBase`, lần đồng bộ sau lấy số lượng đã giảm của notepad cho một chuyến chưa gửi.
- **Nguyên nhân (suy từ thời gian):** click về town view reload trang 1–3 s sau, runner đã chạy task kế và gửi lệnh đổi town trên trang sắp chết. Đây là lỗi còn mở từ 26/10 (handover §6, §27); bản sửa đầu chờ trong handler làm một chuyến gửi 8 lần, đã gỡ.
- **Bản ghi #9 = F2 xảy ra thật** (5 lần ném trong 4 s, bị bỏ) trên bản cài trước khi sửa F2.
- **Lỗi khác trong report:** đã biết — "Script error." (cross-origin, 67 + 5), `maxSci` (4), `infoBox` (10, handler inline của trang game), `reading '0'` ở `culturalPossessions_assign` (2); mới, nhỏ — `reading 'model'` ở `ResourceProduction.updateProd` lúc tải trang (20/11, 1 lần).

| Thay đổi | Ở đâu |
| -------- | ----- |
| `backToCity` khi thật sự bấm đánh dấu trang **đang rời đi** 8 s (trong bộ nhớ — reload là hết; hết hạn nếu không reload); `backToCity(…, false)` không đánh dấu | `PAGE_LEAVING_HOLD_MS` `navigation.ts:650`; `isPageLeaving` `:662`; `backToCity` `:671` |
| Chờ theo dấu: runner (`mayRunQueue`), keep-alive (`setReloadGuard`), Pirate (hold check), hoãn đồng bộ notepad (task xong → `queueChanged` hẹn đồng bộ 2 s sau, đúng lúc trang reload; thêm sau khi advisor chỉ ra) | `app.ts:256`, `:1257`, `:1264`, `:1272` |
| Nhánh tự chờ town view để tìm cảng không tính là rời trang | `features/send-resources.ts:193` |
| `updateProd` không chạy khi `ikariam?.model` chưa có | `empire-overview/resource-production.ts:63` |

- Handler vẫn trả `done` ngay, nên task đã rời queue trước khi chờ — không lặp lỗi gửi 8 lần.
- **Test +9:** 3 `navigation` (đặt / hết hạn; `false` không đặt; không có link không đặt), 1 handler gửi hàng (nhánh tìm cảng — hỏi tại thời điểm bấm vì `run` cho đồng hồ chạy qua 8 s), 4 app (runner không drain trong 8 s rồi drain; chốt keep-alive; hold check Pirate; hoãn đồng bộ notepad), 1 Empire Overview. Làm hỏng: runner / keep-alive / Pirate / đồng bộ notepad bỏ dấu, nhánh tìm cảng đánh dấu → mỗi cái 1 đỏ; không đánh dấu → 4 đỏ; bỏ chốt `updateProd` → 1 đỏ.
- **Lỗi của mình:** test `navigation` đầu dùng đồng hồ thật (lệch 1–2 ms); bản đầu của test nhánh tìm cảng xanh cả khi làm hỏng (dấu đã hết hạn lúc hỏi); comment mới có `§27` (rule 11, một giờ sau R1–R3) — đều đã sửa.

#### 10. Chưa kiểm chứng

- **Review chưa xong phần:** đọc kỹ ~12k dòng còn lại của Empire Overview và các file chỉ quét theo lớp (phần 7, "Độ phủ").
- **Layout trên game:** dòng building một hàng, cột queue trong khung; bảng transport bên phải sau `clear: both`; block 520 px; khung popup rộng theo nội dung ở mọi dialog (dialog hẹp như Pirate 400 px có thể nhỏ hơn 480; header/footer có thể vẫn 480 px; dialog rộng có thể tràn mép phải màn nhỏ); box Crawl by id (`z-index` 30.000).
- **Crawl by id:** CSP của trang với chế độ JS; thời gian khớp rule với 300 phần tử.
- **F1:** khe hai tab cùng kiểm vẫn còn; submit bị từ chối vì token cũ mà code coi là đã gửi — chưa đo.
- **Phần 8:** game có viết dấu phân cách / `k` ở 6 chỗ đếm của Empire Overview không; tên server khác tên trên trang.
- **Phần 9:** reload 1–3 s chỉ đo sau "shipment sent"; dấu cũng theo drain ("the queue ran dry"), Scan đi bộ ("building scan finished"), "Auto Build needs the town view" (`retry`) và keep-alive — click nào đổi view mà không reload thì runner đứng tối đa 8 s mỗi lần (chậm, không sai); 8 s có đủ không.

**Cần thử trên game (cài lại cả hai userscript từ `dist/` 15:40):**
1. Auto Build Settings: mỗi building một hàng, `−` bên phải `+`, cột queue nằm trong khung cuộn; Clear All chỉ xoá town chọn ở dropdown.
2. Transport Settings: bảng bên phải form, cuộn khi queue dài, block Amount không quá 520 px, phép tính dài có `…`; Clear All xoá mọi dòng.
3. Crawl → By id: HTML trên `ikaMationTransporterDialog` khi mở Transport, Auto Build, Pirate Settings (gửi file — đo header/footer của khung popup); JS `ikariam.model` — tìm chuỗi token thật trong file (phải không có); JS trên trang barracks đang huấn luyện: `[...document.querySelectorAll('#unitConstructionList .army')].map(e => e.nextElementSibling.textContent)` (có dấu phân cách / `k` → E1 thật).
4. Chạy queue có nhiều shipment rồi Auto Build: sau mỗi "Back to the town view" không còn "Switch to … sent" trong cùng giây; Bug Report sau đó không còn "reloaded into another town" kiểu này; nếu còn lệnh đổi town hỏng, lượt nâng cấp kết thúc ("next town") thay vì "task dropped".
5. Hai tab: Start Pirate ở tab không chạy queue — capture chờ khi tab kia đang mở building / form gửi hàng.
6. Import một file export có danh sách build: các mục chỉ có ở máy khác không bị xoá.

### 2.AO Kích thước `dist`: vì sao tăng, và bản extension bỏ comment (24/11/2026)

**Lúc viết chưa commit; sau đó commit `d66a890` (tài liệu `b3c960f`), đã push (kiểm 26/11).** `build/build-extension.mjs` (+4 dòng) và hai tài liệu này. `git fetch` 25/11: `origin/refactor` = `HEAD` = `07275df`. `dist/` thật **chưa build lại** (project: hỏi trước khi build lại `dist/`; sau đó người dùng build 25/11 17:01 — §2.AP). Mọi phép đo dưới đây build vào thư mục tạm (bản copy `git archive` của từng commit, `node_modules` link sang), không đụng `dist/` của người dùng.

**Người dùng hỏi:** "Tại sao cứ càng viết thì file dist build ra càng dài vậy, dù source thêm ko nhiều, double check lại cho tôi, xem có thể tối ưu ko". Sau báo cáo, người dùng chọn: "A".

#### 1. Vì sao `dist` dài ra — code thật tăng

Build lại 6 mốc bằng đúng config của project (chỉ đổi `outDir`):

| Commit | Ngày | Send Resources: source | Send Resources: `dist` | Empire Overview: `dist` |
| ------ | ---- | ---------------------- | ---------------------- | ----------------------- |
| `180fead` | 04/10 | 351 KB | 151 KB | 503 KB |
| `455047d` | 22/10 | 370 KB | 158 KB | 505 KB |
| `9a03cca` | 05/11 | 497 KB | 227 KB | 507 KB |
| `b4e420d` | 11/11 | 504 KB | 230 KB | 507 KB |
| `44eb873` | 21/11 | 529 KB | 241 KB | 507 KB |
| `07275df` | 23/11 | 566 KB | 260 KB | 508 KB |

- Userscript **đã bỏ hết comment** (trong `dist` chỉ còn 25 dòng comment, toàn là header `==UserScript==`), nên `dist` tăng theo **code**, không theo comment.
- Code (đã bỏ comment bằng `ts.transpileModule` với `removeComments`, bỏ thụt lề) của `src/send-resources` + `src/core`: **162.535 → 272.303 byte (+109.768, +68%)** từ `180fead` tới HEAD; source có comment +212.288 byte.
- Đóng góp lớn nhất (code, byte):

  | File | Trước → sau | Ghi chú |
  | ---- | ----------- | ------- |
  | `queue-note.ts` | 0 → 20.280 | mới (đồng bộ notepad) |
  | `features/pirate.ts` | 0 → 16.403 | mới |
  | `ui/dialogs.ts` | 10.938 → 22.512 | gần gấp đôi |
  | `app.ts` | 13.023 → 24.003 | |
  | `diagnostics.ts` | 3.982 → 11.695 | các kiểu Crawl |
  | `messages.ts` | 9.538 → 17.070 | |
  | `features/auto-build.ts` | 10.672 → 16.954 | |
  | `features/auto-wine.ts` | 6.177 → 12.329 | |
  | `core/ikariam/http.ts` | 6.720 → 12.444 | |
  | `navigation.ts` | 5.756 → 10.722 | |

- **Empire Overview đứng yên** (~505 KB): code port từ bản cũ — `debug.ts` 122 KB (28% code), 19 ảnh PNG base64, chuỗi template HTML/CSS dài (9 dòng > 2.000 ký tự, tổng 96 KB).
- Các bản build cũ dùng `node_modules` hiện tại — bảng chỉ phản ánh thay đổi của source, không tính thay đổi của công cụ build.

#### 2. `dist/` của người dùng bị prettier format lại sau khi build

- Prettier chạy trên bản build HEAD ra file **khớp từng byte** với `dist/Ikariam Send Resources.user.js` (`diff` 0 dòng, 288.424 byte); Empire Overview cũng ra đúng 546.517 byte. Bản build thô: 259.615 / 508.016 byte (thụt lề tab).
- Chênh lệch: **+28.809 byte (+11%)** Send Resources, **+38.501 byte (+7.6%)** Empire Overview.
- `npm run build` không làm việc này: chạy `node build/build.mjs userscript` trên bản copy ra file trùng byte với bản build thô (tab). `npm run format` chỉ format `src/**/*.ts` và `build/**/*.ts`.
- Giờ sửa file (`stat`, chỉ ghi nhận): extension 16:00:45, userscript Empire Overview 16:00:48, Send Resources 16:00:50 — ngược thứ tự `build.mjs` build. Riêng điều này không chứng minh gì (chạy `build:extension` rồi `build:userscript` riêng cũng ra thứ tự đó); bằng chứng là file prettier khớp từng byte. **Thứ format lại chưa biết là gì** (người dùng chưa chọn tìm — cách C).

#### 3. Thay đổi: extension bỏ comment (cách A, người dùng chọn)

| Thay đổi | Ở đâu |
| -------- | ----- |
| `comments: false` trong `rollupOptions.output` của từng entry extension, kèm comment tiếng Anh nói lý do | `build/build-extension.mjs:96-99` |

- Tên option kiểm trong type của rolldown (`node_modules/rolldown/dist/shared/define-config-BhJ90aEv.d.mts:882`: `comments?: boolean | CommentsOptions`, `false` = bỏ mọi comment), không lấy theo trí nhớ.
- **Đo trên bản copy, build bằng đúng file đã sửa:** `send-resources.js` 408.595 → **261.589 byte (−36%)**; `empire-overview.js` 563.848 → **509.513 byte (−10%)**. JSDoc còn 0 / 0 (trước: 647 dòng mở `/**` ở Send Resources); nhãn `#region` vẫn còn 41 / 36; `node --check` ok cả hai; rolldown không in cảnh báo.
- **Không mất comment bản quyền:** bản cũ chỉ có 1 chỗ khớp `@license|/*!|//!|@preserve` — header jQuery UI CSS nằm **trong chuỗi** truyền cho `GM_addStyle`, bản mới vẫn còn (grep 1). Không có `#region node_modules` trong cả hai file — không thư viện nào bị đóng gói.
- `npx vitest run`: **1116 passed (1116)** (thay đổi chỉ ở build, không đổi số test).
- `prettier --check build/build-extension.mjs` báo lỗi — **có sẵn ở HEAD** (dòng 48, 158), không phải do thay đổi này.

#### 4. Không chọn

- **B. Minify userscript:** Send Resources 260 → 148 KB (−43%), Empire Overview 508 → 351 KB (−31%); gzip 51 KB / 113 KB (bản thường 71 / 129 KB). Đổi lại stack trace trong bug report và file lỗi Crawl gần như không đọc được (426 dòng, tên hàm bị đổi), Tampermonkey không dùng sourcemap. Mình không khuyên.
- **C. Tìm thứ format lại `dist/`:** −29 KB / −38 KB, không cần sửa code; còn mở.

#### 5. Lỗi của mình

- Báo cáo 23/11 bảo người dùng build lại vì `dist/` chưa có `349d8f3`. Đúng với bản 15:40 (`ui/dialogs.ts` sửa lúc 15:58:56), nhưng người dùng đã build lại lúc 16:00, trước báo cáo đó: mình nói trạng thái `dist/` theo trí nhớ, không `stat` lại. `dist/` hiện tại có nó — `grep -c 'margin-left:auto'` = 1 (userscript) / 2 (extension) — và khớp bản build HEAD qua prettier (phần 2).

#### 6. Chưa kiểm chứng

- Load extension trong Chrome sau khi bỏ comment (dấu hiệu gián tiếp: userscript đã bỏ comment và chạy được — không có code nào cần comment lúc chạy, nhưng chưa thử).
- Thời gian load / parse của bất kỳ cách nào.
- Thứ đã format lại `dist/` sau khi build.

**Cần làm:** `npm run build:extension` (hoặc `npm run build`) rồi bấm Reload trên thẻ extension ở `chrome://extensions`. Các bước thử của §2.AN (ghi "`dist/` 15:40") dùng `dist/` 23/11 16:00 hiện tại — bản 15:40 không còn.

### 2.AP Crawl Page và Crawl Research; số liệu V; quyết định L và P (25/11/2026)

**Lúc viết chưa commit; sau đó commit `6ad3365` (code + test) và `b3c960f` (tài liệu), đã push (kiểm 26/11).** `src/core/ikariam/http.ts`, `src/send-resources/app.ts` (+ `app.test.ts`), `diagnostics.ts`, `messages.ts`, `ui/dialogs.ts` (`git diff --shortstat -- src`: 6 file, +1048/−31) và hai tài liệu này; §2.AO cũng còn chưa commit. Có trong `dist/` người dùng build 25/11 17:01:52–17:02:00, sau lần sửa nguồn cuối 16:57:23 (grep userscript / extension: `ikaPageCrawl` 1 / 1, `researchTracks` 5 / 5, `noViewChange` 1 / 1; extension có cả §2.AO: `/**` 0 / 0). Người dùng đã chạy cả hai crawl trên game. Bản tiếng Anh: handover §40. Mọi `file:line` dưới đây tính tại `6ad3365`. 1116 → 1125 → 1127 test, 40 file; `tsc` cả `tsconfig.json` và `tsconfig.strict.json` exit 0; prettier sạch trên các file đã sửa; `grep -rn "§" src tools` = 0.

#### 1. Yêu cầu và lựa chọn

Người dùng dán danh sách "chờ người dùng" (P, L, R, V, phần U còn thiếu, các bước thử §2.AN) và yêu cầu: **"sửa tính năng crawl để get các thông tin cần thiết"**. R là quyết định, các bước thử là việc trên game — crawl không lấy được. Hỏi trước, người dùng chọn:

- **P, L:** thêm loại crawl **Page** — người chơi tự mở màn hình, tool lưu lại.
- **V:** thêm loại **Research** — tool tự gửi request.
- **U:** giữ nguyên — trang Help chỉ liệt kê 50 cấp quanh cấp hiện tại, crawl không vượt được.

Sau khi xem file đầu: **"tiếp tục"** với ba việc — thêm các nhánh research, sửa hài lòng "+250 capital", đối chiếu tiếp với code (phần 4 giải thích vì sao không sửa hài lòng).

#### 2. Thay đổi

| Thay đổi | Ở đâu |
| -------- | ----- |
| Loại crawl `page`, `research`; chữ `PAGE_CRAWL`, `RESEARCH_CRAWL` | `send-resources/messages.ts:481`, `:518`, `:531` |
| `openCrawlBox` (box nổi, dùng chung với By id, class `CRAWL_BOX_CLASS`); `openPageCrawlBox` / `closePageCrawlBox` (`#ikaPageCrawl`). **Page không chạy từ nút của dialog Crawl** (chọn ở đây, theo advisor): popup chung có thể đóng chính màn hình cần chụp | `ui/dialogs.ts:953`, `:969`, `:978` |
| `crawlPage`: URL, tiêu đề, mọi `form` ngoài phần của tool với từng trường (`input, select, textarea, button`, cả trường ẩn — giá trị, checked, có hiện không), HTML form (20.000 ký tự), `visibleControls` (bỏ nút của tool), HTML trang bỏ `TOOL_UI` (cửa sổ, launcher, dialog, box crawl của tool, `#empireBoard`, `#ika-toast-stack`), bỏ `<script>` và ảnh `data:`, cắt ở 2.000.000 ký tự kèm cờ `truncated` | `diagnostics.ts:858`, `TOOL_UI` `:760` |
| `visibleGameControls(leaveOut)` tách từ phần chụp form gửi hàng; Bug Report không đổi | `diagnostics.ts:147` |
| `collectResearchViews`: mỗi town (`ownTownIds`) Town Hall (đúng request của Scan), rồi `academy`, `temple` nếu `slotOfBuilding` thấy trong `position`; một lần `palace`, `researchAdvisor`, mọi nhánh research, `finances`; request lỗi ghi lỗi và chạy tiếp; trả town đang chọn nếu bị đổi; gom token của mọi response để lọc. **Temple và Palace thêm ở đây** (cho priest và chính thể; đã báo người dùng, người dùng chưa xác nhận riêng) | `diagnostics.ts:999`, `:971` |
| `researchTracksOf` đọc tab của Research Advisor; `askEveryResearchTrack` gửi `view=noViewChange&researchType=<nhánh>&templateView=researchAdvisor`, **nhánh đang mở gửi cuối** (người dùng chọn thêm nhánh), không có nhánh đang mở thì không đổi nhánh nào (chọn ở đây) | `diagnostics.ts:927`, `:1092` |
| `crawlFileText(payload, moreTokens)`; `saveCrawlFile(…, moreTokens)` | `diagnostics.ts:1147`, `app.ts:812` |
| `crawlResearch`: **từ chối** khi queue đang chạy / bận ở bất kỳ tab nào, trang đang rời đi, hay Pirate đang gửi capture (chọn ở đây, phòng xa — *sửa 26/11:* lúc viết ghi "mỗi response đổi token", nhưng `8d0293d` đo được view không đổi token; đổi nhánh `noViewChange` thì chưa đo); file + toast số view và số lỗi. `runPageCrawl`; mục `CRAWLS`; action `crawl.page.run` / `crawl.page.close` | `app.ts:663`, `:714`, `:764`, `:1221` |
| `tokenInEntries` export | `core/ikariam/http.ts:218` |

File Research `ikariam-crawl-research-<account>-<UTC>.json`: `server`, `towns[]` (`cityId`, `name`, `townHall`, `buildings.academy`, `buildings.temple`), `palace`, `researchAdvisor`, `researchTracks` (`tracks`, `active`, `restored`, `skipped`), `finances`, `selectionMoved`; mỗi view là `{ request, response }` hoặc `{ request, error }`. File Page `ikariam-crawl-page-<account>-<UTC>.json`.

#### 3. Test

`app.test.ts`: `describe("Crawl page")` (4) và `describe("Crawl research")` (7), trong "the Crawl dialog"; test liệt kê các loại crawl giờ có 6. Test Research giả game qua `fetch`: 2 town, mỗi response một token mới, token đó cũng nằm trong một ô ẩn của HTML, có các tab của Research Advisor.

**Đã thấy đỏ, mỗi lần làm hỏng một chỗ** (`break-crawl.mjs`, `break-tracks.mjs` trong scratchpad, chạy với `-t` — chạy một phần; `md5sum -c` / `cmp` OK sau đó), **15/15**: gom token, từ chối khi bận ở tab khác, tìm ô Academy, request lỗi làm dừng crawl, trả town đang chọn, để board trong HTML, bỏ trường ẩn, để `<script>`, cờ `truncated`, để ảnh `data:`, Page chạy từ dialog thay vì box, nút của tool trong `visibleControls`, nhánh đang mở không gửi cuối, đổi nhánh khi không có nhánh đang mở, bỏ `templateView`.

**Thiếu test:** chỉ test lý do từ chối "bận ở tab khác" (chưa test runner đang chạy, trang đang rời đi, Pirate); nhánh `ok: false` của Page; request Research Advisor tự lỗi; `restored: false`.

#### 4. File người dùng gửi, và đối chiếu với code

Account Arthas Menethil (`s303-en`, 6 town, Technocracy, Palace ở M_Strahnbrad, không có Temple). File: research `…-09-46-47`, `…-10-04-03`; page `…-09-46-53` (city view + Daily Tasks), `…-10-04-44` (dialog Barbarian Village), `…-10-08-19` (form tấn công), `…-10-09-25` (phá thuộc địa). **Không file nào lộ token** (mọi chuỗi hex dài còn lại là tên ảnh CDN hoặc `version` của `queueETA`). Lúc ghi tài liệu này (17:12) trong `sample/` chỉ còn hai file page cuối.

Số đo chi tiết ở handover §2 ("Added 25/11"). Tóm tắt:

- Mảng `position`: `building` là class của công trình (`"academy"`, `"palace"`, `"palaceColony"` = Governor's Residence, `"buildingGround land"` = ô trống).
- Town Hall có đủ: dân số tối đa (`js_TownHallMaxInhabitants`), `ScientistCount`, `PriestCount`, bảng phân rã hài lòng (`js_TownHallSatisfactionOverview…`), tổng (`js_TownHallHappinessLargeValue`).
- Research Advisor chỉ trả nhánh đang mở; mỗi nhánh lấy bằng `noViewChange&researchType=…`; danh sách nằm ở `new_js_params` (đổi nhánh) hoặc `load_js.params` (mở advisor).
- Palace ghi chính thể ("Technocracy"); Finances ghi chi phí scientist từng town.

| Công thức của board | Game, 6 town |
| ------------------- | ------------ |
| Dân số tối đa: `floor(10·TH^1,5)·2+40` + Holiday 50 + Economic Future 20/cấp, + Well Construction 50 + Utopia 200 khi có Palace | khớp 6/6 (+70 town thường, +320 town có Palace) |
| Vàng scientist `6 + researcherCost − 3 × Letter Chute` | 4 = 6 + 1 − 3; Finances −488 / 122, −276 / 69 |
| Tavern `basicBonus[cấp]`, museum `basicBonus[cấp]`, hiệp ước 50 × hàng | khớp 6/6 (448 / 430 / 266, 590, 700 = 14 × 50) |
| Phục vụ rượu: `wineBonus[i]` với `wineUse[i]` ≈ tiêu thụ gộp (±1) | khớp 6/6 (255 → 1644, 216 → 1485, 198 → 1408, 181 → 1332) |
| Research 25 × Holiday + 10 × Economic Future, + 250 khi có Palace | game: research +35 mọi town, capital +250 chỉ tính ở town có Palace — tổng bằng nhau |

**Không sửa code.** Người dùng đã chọn "sửa hài lòng +250" theo phân tích sai của mình (bên dưới); số đo cho thấy code đúng.

#### 5. `wineSpendings` — hai số đo ngược nhau (chưa sửa)

- 26/09 (handover §2): `ikariam.model.wineSpendings` = 933 = `wineUse[42]` — **gộp**.
- 25/11: `updateGlobalData.headerData.wineSpendings` trong response Town Hall do tool fetch là **đã trừ Wine Press** ở 6/6 town: 153 với press cấp 40 và mức phục vụ `wineUse[24]` = 255 (153 = 255 × 0,6); tương tự 166 / press 35, 173 / 20, 130 / 40, 145 / 27, 179 / 1.
- Hai nguồn khác nhau, cách nhau hai tháng; chưa biết cái nào giải thích cái nào. Nếu model giờ cũng là số đã trừ, `modelWineConsumption` (`core/ikariam/model.ts`) trừ press **hai lần** → Auto Wine và town cache tính thiếu đúng bằng % của press (tới ~40% ở các town này) — **chưa đo**. ~~Board không bị: nó kiểm `inArray(wineUse)` nên chịu được cả hai.~~ **Sửa 27/11 (review 26/11): câu này sai.** Số đã trừ mà trùng một ô của bảng (150 = `wineUse[18]`, 300 = `wineUse[26]`) bị board coi là số gộp và trừ press thêm một lần (`models/city.ts`, `updateCityDataFromAjax`). Tần suất chưa đo.
- **Cách kiểm:** ở một town có Wine Press, cùng lúc: Crawl by id JS `ikariam.model.wineSpendings` trên city view, và Crawl Research — so với `headerData.wineSpendings` của town đó.

#### 6. L và P

- **L** (form tấn công Barbarian Village, `#plunderForm`): `function=attackBarbarianVillage`, `cargo_army_<id>` mỗi loại quân, ô tàu `transporter` (`#extraTransporter`), nút `#plunderbutton`. **Người dùng: "cái này cần chiến thuật nên để user tự điền" — không làm.**
- **P** (phá thuộc địa, `#abolishCity_c`): form `action=DeleteColony`, `cityId`, ô `captcha` + ảnh `#js_captchaImage`. Game đã bắt nhập chữ xác nhận. **Người dùng: "bỏ".**
- Ghi chú nhỏ, chưa sửa: comment ở `src/send-resources/features/barbarian.ts:24` gọi `li` đầu tiên là "the label" — thật ra là **vàng**; bỏ qua nó là đúng (vàng không cần tàu), chỉ comment sai.

#### 7. Lỗi của chính mình

- **Báo nhầm "+250".** Từ file research đầu, mình báo board thiếu 250 hài lòng ở 5 town không có Palace; người dùng chọn sửa. Dòng mình đọc có class `invisible` ở các town đó — cộng lại các dòng so với tổng của game mới thấy. Không sửa code. Bài học: đọc class của dòng, không chỉ chữ.
- Fixture đầu thiếu `id` của town → `ownTownIds` rỗng, test không gửi gì; `openCrawl` xoá `window.ikariam` nên game giả phải dựng sau đó.
- `.at()` trong test làm typecheck lỗi (`lib` trước es2022).
- Một assertion về nút của box kiểm `data-ika-action`, thứ `visibleControls` không lưu — không thể đỏ; viết lại theo chữ trên nút, đã thấy đỏ.
- `researchTracksOf` export mà không ai dùng ngoài file — bỏ `export`.
- Ghi "30 request" cho một lần Research khi viết tài liệu; đếm lại là 20 (6 Town Hall, 6 Academy, Palace, advisor, 5 nhánh, Finances).

#### 8. Chưa kiểm chứng

- Đổi nhánh research có làm đổi tab người chơi thấy trong Research Advisor không, và gửi nhánh đang mở cuối có trả lại không (`restored: true` chỉ nghĩa là request đó được trả lời).
- `wineSpendings` (phần 5).
- Priest, malus chính thể, research cấp > 1, account khác, chính thể khác.
- Kích thước file Research ở account khác (account này: 2.102.024 byte, 20 request).
- Scan chạy song song với Research không bị từ chối.

### 2.AQ Việc không cần game cũng không cần người dùng quyết: `8d0293d`, test Crawl, README và summary (26/11/2026)

**Đã commit 28/11 cùng §2.AR** (code `3a7d2ae`, tài liệu `64a1135`; đã push 28/11). Lúc viết, chưa commit: `src/send-resources/app.ts`, `diagnostics.ts` (comment), `app.test.ts` (+5 test), `features/barbarian.ts` (comment), `README.md`, `project-summary.md` và hai tài liệu này. §2.AO, §2.AP đã commit và người dùng đã push (`git fetch` 26/11: `origin/refactor` = `HEAD` = `b3c960f`). Bản tiếng Anh: handover §41. 1127 → 1132 test, 40 file. Mọi `file:line` tính theo working tree chưa commit 26/11.

Người dùng hỏi "còn gì trong plan chưa làm dc ko", rồi: **"cái gì làm ngay thì làm đi"**.

#### 1. `8d0293d` (03/11) — giờ mới có mục

`fix: put the tool's new session token into the page, and send a refused town switch again once` — `core/ikariam/http.ts`, `send-resources/navigation.ts` + test, +250/−16, 882 → 888 test. Đã commit và push 03/11, chưa từng có mục trong hai tài liệu.

- **Vì sao:** một action của tool (▲ trên board, ghi notepad) đổi `actionRequest` trên server, còn trang giữ mã cũ; lệnh đổi town tiếp theo của trang bị trả "The last action was invalid" và đứng yên.
- **Theo ghi chép trong commit `8d0293d` (đo trên game ngày 03/11, hôm nay không đo lại):** action đổi token, **view thì không**; câu từ chối là `provideFeedback` **type 11**, không reload; gửi lại đúng lệnh đó bằng tay 5 s sau thì reload vào town.
- **`adoptToken`** (`core/ikariam/http.ts`): mọi token request của tool nhận được ghi vào cả `ikariam.model.actionRequest`; `actionRequestToken()` giờ ưu tiên token của model (`pageModelToken() ?? latestToken`). Model bị khoá thì bắt lỗi, dùng bản của module.
- **Lệnh đổi town bị từ chối gửi lại một lần** (`resendRefusedSwitch`, `navigation.ts`): chỉ lệnh `gotoTown` gửi (`ika_pendingTownSwitch` giờ có `cityId`, cờ `resent`), trong 30 s, trang chưa tới town; chờ 300 ms rồi gửi lại form. Lệnh người chơi tự gửi thì không đụng.
- **Thay hai quyết định cũ:** §2.AE ("không ghi token mới vào `ikariam.model`") và §2.AF (người dùng chọn chỗ claim thay vì "đưa mã mới vào trang") — đã ghi chú ở handover §5.

#### 2. Sửa comment token của Research

§2.AP và code ghi "mỗi response của Research đổi token" và lấy đó làm lý do từ chối. `8d0293d` đo được view **không** đổi token; đổi nhánh `noViewChange` thì chưa đo. Comment của `crawlResearch` (`app.ts:658`) và `collectResearchViews` (`diagnostics.ts:994`) viết lại; việc từ chối và gom mọi token **giữ nguyên** như biện pháp phòng. Không đổi hành vi.

#### 3. +5 test Crawl (1127 → 1132)

`app.test.ts`, nhóm "the Crawl dialog": Research từ chối khi Pirate đang gửi capture, và khi queue đang chạy ở tab này (`openCrawl` và helper Research giờ nhận cờ timer); không đổi nhánh nào khi chính Research Advisor không đọc được (`skipped` ghi lý do); `restored: false` khi request trả nhánh về bị lỗi; Page lưu `ok: false` kèm lỗi khi không đọc được trang. **Đã thấy đỏ 5/5** (`break-gaps.mjs` trong scratchpad, chạy với `-t` — chạy một phần; `md5sum -c` OK): bỏ điều kiện Pirate, bỏ điều kiện runner, `catch` của Page ném lại, `skipped` để trống, `restored` luôn `true`. **Còn thiếu test:** từ chối khi trang đang rời đi.

#### 4. `barbarian.ts`

Comment ở `features/barbarian.ts:24` gọi `li` đầu là "the label" — thật ra là **vàng** (đo 25/11); bỏ qua nó vẫn đúng. Viết lại comment, ghi rõ danh sách của Barbarian Fleet chưa capture. Không đổi hành vi.

#### 5. `README.md` và `project-summary.md` tới §2.AP

Số đo 26/11: 29.619 dòng TypeScript ngoài test (core 4.133 · send-resources 12.471 · empire-overview 12.867 · extension 148), 21.151 dòng test trong 40 file (file thứ 40 là `tools/collect-dom-report.test.ts`), 92 commit, 79 từ sau port; phiên bản không đổi; prettier vẫn 5 file lệch sẵn như cũ. Cả hai file đã chạy `prettier --check` — sạch.

- **`project-summary.md`:** cập nhật theo `b3c960f`; số commit, kích thước, cây thư mục (`build-queue-validation`, `docs/prompts/`); mục "sau khi port" tới 26/11 (§2.A–§2.AQ, handover §1–§41) — thêm Pirate (đổi town trước khi mở fortress, gỡ cờ khi start queue), Auto Build Settings theo town, 22–23/11, extension bỏ comment, Crawl By id / Page / Research; câu "model là số gộp" thêm số đo 25/11; "đã chạy trên game" thêm GET của Pirate được nhận, form captcha trong response của tool, đối chiếu V; bỏ hai điểm Pirate khỏi "chưa từng thấy"; thêm các lỗi 11/11, 21/11, 23/11 và review 22–23/11; Status 26/11 (1.132 test, `dist/` 25/11); Remaining work viết lại (bỏ P, L, `8d0293d`, README drift; thêm `wineSpendings`, phần review còn lại).
- **`README.md`:** §2.A–§2.AQ; cây thư mục (`build-queue-validation.ts`, các crawl trong `diagnostics.ts`, box crawl trong `dialogs.ts`, `docs/prompts/`); kích thước 26/11; comment `canRun` theo `mayRunQueue` hiện tại (Pirate gửi capture / cờ captcha, trang đang rời đi); mục Crawl trong "Getting a report out"; "Still unverified" thêm `wineSpendings`; "Measured facts first": token (action đổi, view không; tool ghi token mới vào model) và số rượu gộp / đã trừ còn tranh cãi.

#### 6. Chưa làm, vì sao

- **Phần review `src` còn lại** (§2.AN phần 10: đọc kỹ ~12k dòng Empire Overview và các file chỉ quét theo lớp) — đủ lớn để cần agent; phải hỏi người dùng trước.
- Mọi việc cần game hoặc người dùng giữ nguyên (§5).

---

### 2.AR Review toàn tool bằng 4 agent, sửa mọi phát hiện trừ `parseFinances` (26–27/11/2026)

**Đã commit 28/11** (code + test `3a7d2ae`, tài liệu `64a1135`; đã push 28/11). Lúc viết, chưa commit (cùng các file của §2.AQ): 32 file trong `src` và `tools` (`git diff --shortstat -- src tools`: +1687/−458; **sau phần 10: 35 file, +1788/−477, 1192 test**), file test mới `src/empire-overview/models/city.test.ts` (người dùng đồng ý), và hai tài liệu này. Bản tiếng Anh: handover §42. 1133 → 1187 test, 40 → 41 file. Mọi `file:line` tính theo working tree chưa commit 27/11.

**Cách kiểm:** `npx vitest run` 41 file, 1187 pass; `tsc` cả hai cấu hình exit 0; `prettier --check` mọi file code đã sửa trừ `http.test.ts` (lệch sẵn từ HEAD — test mới nối vào bản HEAD, +162/−0); `grep -rn "§" src tools` = 0. ~~**Mỗi bản sửa hành vi trong `src` đã thấy đỏ**~~ **Sửa 27/11 (phần 10): chưa phải mọi bản** — hai nhánh vẫn xanh khi làm hỏng, tới khi thêm test ở phần 10. Mỗi bản sửa: làm hỏng có chủ ý, chạy test với `-t` (chạy một phần), trả file, `md5sum -c` OK. Thay đổi trong `tools/collect-dom-report.js` không có test riêng (file test của nó vẫn pass nhưng không chạm tới phần toạ độ và `actionRequestRotated`); sửa comment và gỡ code chết chỉ dựa vào cả suite và hai `tsc`. Chưa thử trên game, `dist/` chưa build lại.

#### 1. Review

Người dùng đồng ý chạy 4 agent chỉ đọc: Send Resources + core; đường response của Empire Overview (`game-api.ts`, `main.ts`, `database.ts`); `render.ts`; models. Khoảng 965k token. Mỗi phát hiện mình kiểm lại tại dòng trước khi báo. Agent sai 2 chỗ (`iSci` có tồn tại; bộ lọc quân đang tới nằm ở `global-data.ts`). Một agent in 160 ký tự của `sample/1/response.txt` (có token thật) vào transcript trong `/tmp` — **người dùng chọn để nguyên**.

Người dùng: **"fix hết đi"**; rồi chọn: Import **chặn theo kho lúc Import**; town rời đế chế **để nguyên**; được tạo `models/city.test.ts`; token trong `/tmp` để nguyên. 27/11 thêm: hai tab board cùng mở thì tab lưu sau thắng — **giữ nguyên**; khoá đánh dấu Import dùng chung mọi account — **giữ chung**.

#### 2. 🔴 Dữ liệu town do tool fetch ghi vào town đang hiện

Khi trang không ở city view (đảo, bản đồ), response tool fetch cho town khác (▲, Pirate đổi town, Crawl Research) bị đọc như của town đang hiện: `islandId` thành city id của town kia, toạ độ NaN, priest / scientist của Town Hall ghi nhầm town rồi lưu vào storage. Response fetch là city view của chính town đó (`backgroundView=city`). Giờ `ikariam._fetchedResponse` bật trong lúc xử lý response đó (`game-api.ts:526`): `viewIsCity` true, `viewIsIsland` / `viewIsWorld` false, `CurrentCityId` là town được fetch; tắt trước khi trả. Test trong `startup.test.ts`, kiểm cả view và town sau response.

#### 3. Token (`core/ikariam/http.ts`)

- Chỉ nhận token khác token đã gửi (`absorbToken`, `:256`) — response đến muộn không đưa token cũ trở lại.
- `adoptToken` (`:219`) ghi cả ô ẩn `#js_ChangeCityActionRequest` của form đổi town (form này gửi ô của chính nó — §2.AQ chưa tính tới).
- ~~Các request lần lượt chờ tới lượt theo khoảng cách, khoảng cách giữ chung cho cả hai bundle~~ **Sửa 27/11 (phần 10): mốc chỉ ghi sau khi chờ, nên hai script cùng chờ từ một mốc vẫn gửi cùng lúc; giờ đặt chỗ trước khi chờ** — khoảng cách giữa hai bundle (`waitForRequestSlot`, `:283`; mốc `pageWindow.ikaToolLastRequestAt`, `:88`); token đọc **sau** khi chờ.
- `postIkariamForm`: response dạng mảng vẫn lấy token và ghi trace trước khi báo lỗi.
- Test: `describe("the session token between requests")` (`http.test.ts:779`), 6 regression + 1 đối chứng.

#### 4. Empire Overview (⚠️)

- **Import bị board ghi đè.** Sau một lần Import có khoá board, board **ngừng lưu tới khi reload** (`database.ts:222`): tab hiện tại qua `BOARD_DATA_IMPORTED_EVENT`, tab khác qua sự kiện `storage` của khoá `ikaBoardDataImportedAt` (`core/storage.ts:104`) mà Import ghi (`ui/data-transfer-ui.ts:185`); khoá thuộc nhóm `runtime` nên không export mặc định. **Thiết kế đầu của mình nghe chính các khoá của board** → một lần lưu bình thường ở tab này làm mọi board khác ngừng lưu hẳn; advisor phát hiện, có test chứng minh (đỏ) rồi mới đổi. **Giữ như cũ (người dùng 27/11):** hai board cùng mở thì tab lưu sau thắng.
- `Load`: kiểm `globalData` là object trước khi đọc (thiếu thì `Init` ném lỗi, board không chạy); thêm đủ town rồi mới `init` (`:172`).
- ▲ khoá suốt lúc nâng cấp đang gửi, kể cả khi ô vẽ lại (`render.ts:130`).
- Upgrade dài hơn 2^31−1 ms (24,8 ngày) không còn xong ngay (`events.ts:35`, hẹn lại từng đoạn); response trong 5 s cuối không kéo level về (`building.ts:137`).
- Tooltip không còn hiện số của lần trước; tooltip tổng research không ném lỗi (`maxSci` khi không có town) — **chính là lỗi trong bug report thật ngày 11/11 và trước đó**.
- Xây lại toàn bộ tab Build giữ tên town và AP.
- Models: town 0 AP giữ 0; ~~tra cả `wineUse2`~~ **sửa 27/11 (phần 10): đã tra trên mọi server — ở s303 số 179 (đã trừ press cấp 1) bị trừ thêm lần nữa; giờ chỉ s202 dùng bảng của s202**; `plundergold`, `tavernlevel`, priest khi chưa biết dân số tối đa; sức chứa kho theo warehouse xong theo timer hoặc bonus đổi (`models/city.ts:766`); quân đang tới được đếm; movement reload vẫn đọc được quân; `Resource.update` so độ chênh.
- "Hôm nay / ngày mai" tính từ nửa đêm giờ địa phương (`utils.ts:218`).
- `formSubmit` bỏ qua response fetch (`game-api.ts:649`).
- Khởi động khi `ikariam.model` chưa có: `resource-production.ts:88`, `main.ts:149` hết ném lỗi; `MODEL_AVAILABLE` vẫn phát khi danh sách town tới sau model (`main.ts:164`).
- Finances phát đúng `GLOBAL_UPDATED` (`game-api.ts:1121`); `CITY_UPDATED` kích hoạt lưu; `parseCulturalPossessions` bỏ qua town lạ (`:759`).

#### 5. Send Resources

- **Save, popup chọn nguồn và Import của Auto Wine không nạp kế hoạch mới khi có task đang chạy dở ở bất kỳ tab nào** (`isQueueSending`, `app.ts:449`: `runner.isBusy || isRunnerBusyInAnyTab()`). Save vẫn lưu settings, toast nói lý do. Timer bật mà đang rảnh thì vẫn nạp như cũ (một test cũ dựa vào điều này).
- **Import cắt mỗi chuyến theo phần kho còn trống** (sức chứa − tồn kho trong town cache, `features/auto-wine.ts:650`), rồi làm tròn xuống theo tàu; phần cắt ở lại town nguồn; kho đầy thì bỏ town; chưa biết sức chứa thì không cắt; toast nêu từng chỗ cắt.

#### 6. 💡

Sửa comment: `ui/panel.ts` (cửa sổ luôn mở; doc block chuyển về `buildLauncher`), `features/auto-wine.ts` (hai đường dự phòng), `core/ikariam/http.ts` (probe cũ không thể thấy token đổi), `main.ts`, `tools/collect-dom-report.js` — `actionRequestRotated` giờ so với token trong response (`:772`), kết luận đổi town bỏ toạ độ khỏi tên (`:827`). Sửa thêm: `removeClass` có dấu phẩy, guard deployment (`ikariam.CurrentCityId`), Shift+1…5 báo board, research từ 1.000/giờ, tên town trong tooltip của dòng. Gỡ code chết (mỗi mục grep 0 chỗ gọi): `render.ts` (`#helpMuseum`, `#helpShop`, `#empire_Allianz`, tooltip và click wonder, `wonder_size`, `setFinanceData` và bộ đếm, `className` / `costCell`, `.html` vô tác dụng trên `<tr>`), `game-api.ts` (`case "plunder"` thứ hai, `parseMilitaryTransport`, hai factory object transport, `currentShips`, nhánh dự phòng của `getLocalizationStrings`), `database.Prefix`, models (`processUnitBuildList`, `clearUnitBuildList`, `getUnitTransportsByUnit`, `subtractUpgradeResourcesFromCity`, `getPremiumTimeRemaining`). Cố ý giữ: `getUnitBuildsByUnit` (`render.ts` còn đọc), `removeUnit` (đã sửa, có test).

**Đính chính:** §2.AP phần 5 ghi "board chịu được cả số gộp lẫn số đã trừ" — sai; đã gạch và ghi chú tại chỗ.

#### 7. Chưa làm, vì sao

- **`parseFinances` vẫn gán dòng bảng cho town theo thứ tự khoá.** File Crawl Research có view Finances không còn trong `sample/`; chưa biết cấu trúc ô. Cần chạy lại **Crawl Research**, hoặc Crawl Page ở màn hình Finances.
- Không sửa theo thoả thuận: `wineSpendings` bị trừ press hai lần (cần đo), town rời đế chế, model `Population` vẫn serialize vào mỗi lần lưu.
- ~~`README.md` và `project-summary.md` chưa cập nhật cho §2.AR.~~ Đã làm 28/11 (phần 10).

#### 8. Lỗi của chính mình

Thiết kế nghe sự kiện `storage` ở trên. Sai số trong test (code đúng): test tavern dùng 7 (khớp mức 2 ±1); 2.345 chỗ trống là 4 tàu chứ không phải 2. Một lần làm hỏng không đổi gì (sức chứa `undefined` → NaN, không cắt) nên test vẫn xanh — đã làm lại cho đúng. Test `Load` đầu tiên thiếu settings nên sẽ xanh cả khi không sửa. Gỡ `.html` vô tác dụng trước khi kiểm `$node` (kiểm sau: luôn là `<tr>` không có table bên trong).

#### 9. Chưa đo

Mọi thứ trên game: hành vi token, cửa sổ 5 s, chuyến chở vượt sức chứa kho, hai tab thật, `setTimeout` tràn trên trình duyệt. Thay đổi của `collect-dom-report.js`: test của nó pass nhưng không chạm tới, chưa chạy trong trình duyệt. Khi DOM ready mà chưa có `ikariam.model`, wrapper của production span không được cài và không thử lại (trước đây thì ném lỗi).


#### 10. 27/11: review thay đổi theo workflow, và sửa hết

Người dùng: "đọc kĩ lại rules / sau đó review source change theo docs/prompts/review-source-workflow.md, run lần lượt, cho phép tạo agent mới cho p10", rồi **"Fix hết đi"**.

**Review:** Phase 0 so với `b3c960f` (= `origin/refactor`, 0/0); P1–P9 làm tại chỗ, P10 một agent mới chỉ đọc; REFUTE là một lượt riêng. Candidate: P1 3 · P2 1 · P3 0 · P4 2 (bỏ 1) · P5 1 · P6 0 · P7 0 · P8 0 · P9 3 (hệ quả) · P10 10 (bỏ 1).

**Đã sửa:**
- **`wineUse2` tra trên mọi server** — lỗi của mình ở phần 4 (agent review đã ghi "chỉ s202"). Đo 25/11 ở s303: 179 (đã trừ press cấp 1) có trong `wineUse2`, không có trong `wineUse` → board trừ press lần nữa (177,21). Giờ mỗi server dùng bảng của mình như `tavernlevel` (`models/city.ts`, `updateCityDataFromAjax`). Test cũ khẳng định hành vi sai trên s303; giờ chạy như s202 (`ikariam._Server`, trả về trong `finally`), thêm test s303 giữ 179.
- **Khoảng cách giữa hai script** — đặt chỗ trước khi chờ (`core/ikariam/http.ts`, `waitForRequestSlot`); chuỗi `requestTurn` thành thừa (bỏ đi vẫn xanh) nên đã gỡ. Test với hai bản module (`vi.resetModules()` giữa hai lần import): hai lần gửi cách nhau ≥ 300 ms. Hai script có thấy cùng một `window` của trang không — **chưa đo** trên trình duyệt.
- **Ba test còn thiếu:** phân loại khoá đánh dấu (`data-transfer.test.ts`); `plundergold` cho thủ đô và cho thuộc địa của đế chế nhiều town; Save của Auto Wine khi task của chính tab này kéo dài quá mốc bận (`vi.doMock` `handleSendResource` trong đúng một test).
- **Chất lượng code (P10):** doc của `queueWineRun` về đúng chỗ; `database.Init` bỏ `host`; `init` của `main.ts` bỏ tham số đầu không đọc, cùng đối số tương ứng trong `bind`; gỡ `getWonder` và `toast_movementAdded`; `var` mới đổi thành `const`/`let`; comment chỗ lưu liệt kê đủ nguồn `CITY_UPDATED`; `stopSavingAfterOutsideWrites` đổi tên thành `stopSavingAfterImport`.

**Bỏ sau REFUTE:** khoá đánh dấu bị ghi khi từ chối chuyển account (quyết định 27/11 của người dùng đã bao); đoạn chữ toast ghép trong `auto-wine.ts` (giống code xung quanh); tên test nhắc "bug reports of 11/11" (nó nêu chính lỗi).

**Người dùng chọn để nguyên (28/11, "Leave it"):** `militaryMovements` của `GlobalData` không còn chỗ đọc nhưng được lưu cùng `globalData`, giống `Population`; save cũ vẫn đưa nó trở lại khi load.

**28/11: `README.md` và `project-summary.md` cập nhật tới §2.AR.** Số đo theo cách 26/11: 29.673 dòng ngoài test (core 4.226 · send-resources 12.552 · empire-overview 12.747 · extension 148), 22.612 dòng test trong 41 file; 92 commit, 79 từ sau port, phiên bản không đổi. README: khoá đánh dấu Import và việc board ngừng lưu sau Import; dòng `City.getWonder` (gỡ 27/11); "Still unverified" thêm việc hai script có thấy cùng một `window` của trang không. Summary: hai đợt 26–27/11 và các lỗi đã sửa, `parseFinances` còn mở, Status 28/11 (1.192 test; `dist/` 25/11 chưa có gì của đợt này; hai userscript build được từ cây hiện tại, build vào thư mục tạm). Cả hai qua `prettier --check`.

`parseFinances` vẫn chặn: `sample/` chưa có capture bảng Finances (chỉ có link menu).

**Đã kiểm:** `npx vitest run` 41 file, 1192 pass; `npm run typecheck` exit 0; prettier trên file đã chạm: chỉ `http.test.ts` (lệch từ HEAD; output prettier chỉ khác ở dòng 293 cũ); build hai userscript vào scratchpad; `dist/` chưa có thay đổi này. Chạy lại mọi tripwire trên cây cuối (sao lưu `cp`, `cmp` sau): mỗi bản sửa và mỗi test mới đều đỏ; spec cũ bị thay (`isBoardDataKey`, `wineUse2`, `requestTurn`, no-op) đều có spec mới đã đỏ; đổi chỗ hai đối số `bind` của `main.ts` → 2/3 test retry đỏ.

**Lỗi của mình trong lượt review:** `-t "2^31"` không khớp test nào (`-t` là regex); một lần làm hỏng `* 950` trúng nhánh Palace chưa có test; một filter không khớp tên test mới — chạy lại cho đúng, đều đỏ.

### 2.AS Start Timer của Build không bật khi không có gì để xây (29/11/2026)

**Đã commit 29/11 (`a796cf0` code + test, `df023e0` tài liệu), đã push (kiểm 01/12); có trong `dist/` build 30/11 13:30 (grep toast `no saved upgrade is in a town of this account` 1 / 1).** Lúc viết, chưa commit: `src/send-resources/app.ts` (+8), `messages.ts` (+4), `app.test.ts` (+125) — `git diff --shortstat -- src`: 3 file, +137; và hai tài liệu này. Bản tiếng Anh: handover §43. 1192 → 1197 test, 41 file.

#### 1. Lỗi người dùng báo

"khi chỉ có queue transport mà ko có queue building, nếu bấm start timer của transport sau đó bấm start timer của building thì timer của building vẫn run dù ko có queue".

**Nguyên nhân (đọc code):** Start Timer của Build bật cờ `isAutoBuildStart` không cần biết có gì để xây. Cờ chỉ tắt trong `onDrain` (`app.ts:1358-1360`, khi `hasConfiguredUpgrades()` false), mà runner chỉ gọi `onDrain` khi **không còn task nào được phép chạy** (`core/task-queue.ts`, `tick`). Shipment của Transport là task được phép → queue không bao giờ "cạn" → nút Build ghi "Stop Timer" tới khi Transport gửi xong. Bật Build một mình với danh sách rỗng: runner chạy một vòng rỗng, `onDrain` tắt cờ rồi **reload trang** ("the queue ran dry").

#### 2. Người dùng chọn (hỏi trước, 29/11)

**"Không cho bật"** — không chọn "không cho bật + tự tắt giữa chừng", cũng không chọn "vẫn cho bật, tự tắt ở tick sau".

#### 3. Sửa

- `build.toggleTimer` (`app.ts:1131`): khi bật mà `hasConfiguredUpgrades()` false → toast `BUILD_DIALOG.nothingToBuild` (`messages.ts:344`) rồi thoát, **trước** mọi tác dụng phụ: cờ không bật, nhãn vẫn "Start Timer", runner không đụng tới, captcha hold của Pirate **không** gỡ (không có timer nào bắt đầu). Dùng `hasConfiguredUpgrades` (không có tác dụng phụ), không dùng kết quả của `enqueueAutoBuild` (hàm đó xoá task upgrade và bỏ tick account trong bảng tổng trước khi đếm). Hai hàm đếm cùng một thứ: `enqueueAutoBuild` xếp đúng một task cho mỗi town chạy được.
- "Không có gì để xây" gồm cả: danh sách rỗng, và mọi town đã lưu đều không có trong dropdown town của account — một câu toast chung: "no saved upgrade is in a town of this account's town list". Trang không có dropdown thì như trước: không lọc gì (§2.AM).
- Nút Stop, Start (một vòng), `onDrain` giữ nguyên.
- Chỉ hai chỗ ghi cờ: `grep "setFlag(FLAG.isAutoBuildStart"` → `app.ts:1136` (nút) và `:1359` (`onDrain`).

#### 4. Test (`app.test.ts`, 1192 → 1197)

- describe mới "Build's Start Timer with nothing to build" (`app.test.ts:322`): **REGRESSION** Transport đang chạy có shipment → cờ tắt, nhãn "Start Timer", toast, runner vẫn chạy cho Transport, shipment còn nguyên; Build một mình → runner không chạy, không reload sau 1,1 s; town không có trong dropdown → từ chối; có upgrade → bật như cũ, không toast.
- Pirate: Start Timer của Build bị từ chối → captcha hold còn.
- Hai test cũ bật Build với danh sách rỗng ("Build's Start does not turn Transport's switch on…", captcha "Build's Start Timer") thêm một upgrade đã lưu (`saveOneUpgrade`, `app.test.ts:206`); phần khẳng định giữ nguyên.
- **Tripwire** (sao lưu `cp`, `cmp` OK sau mỗi lần): tắt chốt chặn → 4 test mới đỏ; gỡ captcha hold trước chốt chặn → test hold đỏ.

#### 5. Đã kiểm

`npx vitest run`: 41 file, 1197 pass; `npm run typecheck` exit 0; `prettier --check` sạch trên 3 file code (cả ba sạch ở HEAD).

**Phân loại:** lỗi sản phẩm — lỗi người dùng báo. Thiếu test — chưa có test bật Build với danh sách rỗng khi Transport đang chạy. Lỗi của mình — không có ở lượt này.

#### 6. Chưa làm

- Bật Build khi có danh sách, xây hết giữa chừng mà Transport còn shipment → nút vẫn "Stop Timer" tới khi queue cạn. **Người dùng chọn không sửa** (không chọn phương án "tự tắt giữa chừng").
- Chưa commit (chưa được yêu cầu).

#### 7. Chưa đo

Chưa thử trên game; toast trông thế nào chưa xem. Test gọi thẳng handler đã bắt, không qua click thật. `dist/` vẫn là bản 25/11 — không có lần sửa này, cũng không có §2.AQ / §2.AR. *01/12: `dist/` build 30/11 13:30 đã có cả ba (grep, xem dòng Git 01/12 ở đầu file); chưa thử trên game.*

### 2.AT Tám chỗ thiếu test trong danh sách tồn đọng (01/12/2026)

**Commit `8cde7d2`** (code + test; tài liệu `5b810c2`), đã push ngoài phiên (kiểm 02/12: `origin/refactor` = `5b810c2`). Trong đó: 8 file test (3 file mới: `src/send-resources/features/barbarian.test.ts`, `src/empire-overview/models/movement.test.ts`, `build/build-extension.test.ts` — người dùng đồng ý tạo), `build/build-extension.mjs` (tách `extensionManifest()`), `vitest.config.ts` (thêm `build/**/*.test.ts`), và hai tài liệu này. 1197 → 1225 test, 41 → 44 file. Bản tiếng Anh: `docs/session-handover.md` mục E.

#### 1. Yêu cầu

Người dùng hỏi plan và handover còn việc gì chưa làm, rồi chọn nhóm việc không cần game cũng không cần người dùng quyết: **"làm nhóm 1 đi, được tạo file test mới"** — tám chỗ thiếu test ở mục E của handover, và hai dòng "chưa commit" đã cũ trong tài liệu.

#### 2. Đo trước khi viết test

Mỗi chỗ thiếu được đo bằng cách làm hỏng đúng quy tắc đó rồi chạy test (`break.mjs` trong scratchpad: sửa một chuỗi, chạy, trả file lại và so từng byte — "restored: identical" mọi lần):

- **Hai chỗ đã được phủ, handover ghi cũ:** bỏ `runWhileMarkedBusy` khỏi handler gửi hàng → test "Save queues no new plan while this tab's own task outlasts its busy mark" (thêm 27/11) đỏ; bỏ `isPageLeaving()` khỏi chốt từ chối của Crawl Research → test "refuses on a page the tool has just clicked away from" (`3a7d2ae`, 28/11) đỏ. Không viết thêm test cho hai chỗ này.
- **Còn thiếu thật:** bỏ `runner.isBusy` khỏi hold của đồng bộ notepad hay khỏi hold của Pirate — 190/190 test của `app.test.ts` xanh; đổi trần 50% thành 100%, hay bỏ mức sàn 0 — 1209/1209 test xanh; `readGameCount` → `parseInt` ở lính có sẵn, lính trong chuyến đi, action point — 162/162 test của Empire Overview xanh. Chỗ "tàu rảnh" không còn: `currentShips` đã gỡ ở §2.AR.

#### 3. Test mới, và đã thấy đỏ

| Chỗ thiếu | Test | Làm hỏng → đỏ |
| --------- | ---- | ------------- |
| Hold của chính tab khi task kéo dài quá mốc bận | `app.test.ts` "this tab's own task holds the notepad sync and Pirate even after it outlasts its busy mark" | bỏ `runner.isBusy` khỏi hold notepad → đỏ; khỏi hold Pirate → đỏ (chạy với `-t` — chạy một phần) |
| `collect-dom-report.js`: `actionRequestRotated`, bỏ toạ độ | `tools/collect-dom-report.test.ts` +2: token mới → `true`, cùng token → `false`, không token → `null`; dropdown có toạ độ → chọn town khác, ghi tên không toạ độ, lần dán sau ra `WORKS` | không bỏ toạ độ; so với token của model thay vì token trong response; không bao giờ `null` → mỗi cái đỏ |
| `barbarian.ts` | file mới, 5 test: vàng không tính, làm tròn lên, +1; sức chứa đã Calibrate; Barbarian Fleet; chỉ thêm nhãn một lần; view khác và trang không có `#container` | `Math.round`; tính cả vàng; cố định 500; bỏ chốt một lần; Fleet đọc selector của Village; bỏ +1; nhánh Village chạy với mọi node; không có `#container` thì nghe `body` → 8/8 đỏ |
| Thông báo "tàu tới" | file mới `movement.test.ts`, 4 test: tên hai town, `key`, `happenedAt`; một lần dù board xem lại; town người khác; chưa tới thì im | bỏ thông báo; báo mỗi lần xem; đảo tên hai town; `happenedAt` = lúc này; bỏ tên "another player's town"; báo cả khi chưa tới → 6/6 đỏ |
| Trần 50%, mức sàn, `isMaxLevel`, `winePressSavingPercent` | `model.test.ts` +3 (press cấp 60 tiết kiệm 50%; `reductionBuildingPercent` 0/17/50/64/−3), `building.test.ts` +5 (gỗ theo Carpenter, cộng 14% research, tối đa 64%; `isMaxLevel` ở 49/50/61, warehouse 90; `isUpgradable` false khi max), `city.test.ts` +1 (press cấp 60 → 466,5 từ 933; `tavernlevel` 42; `wineBonus[42]`) | trần 100; bỏ sàn; chi phí đọc cấp thô; `maxLevel` 0 cũng tính; `>` thay `>=`; `isUpgradable` bỏ qua max; press không trần; từng chỗ gọi press (3) → 10/10 đỏ |
| `readGameCount` ở 3 chỗ còn lại | `startup.test.ts` +2 (lính có sẵn `1,234`; lính trong chuyến đi `1,234`), `city.test.ts` +1 (action point trên header `1,024`) | `parseInt` ở từng chỗ → mỗi chỗ 1 đỏ |
| Manifest của extension | `build/build-extension.mjs` tách `extensionManifest()` (export, `writeManifest` gọi nó; JSON ra **khớp từng byte** `dist/extension/manifest.json`); file mới `build/build-extension.test.ts`, 4 test: mọi pattern Chrome đọc đúng luật match pattern (kèm test cho chính bộ kiểm), diễn đàn loại bằng glob, manifest v3, version theo `versions.json` | đưa lại pattern diễn đàn vào `exclude_matches` (đúng lỗi 04/10); bỏ glob; `*` ở TLD; `manifest_version` 2; version lấy của script khác → mỗi cái đỏ. Test "the pattern check itself…" kiểm chính hàm kiểm trong file test, không có code sản phẩm để làm hỏng |

#### 4. Bẫy gặp khi làm

- **happy-dom để `previousSibling` của MutationRecord là `null`** (đo bằng một test tạm, đã xoá), còn trình duyệt điền node đứng trước — đúng trường observer của `barbarian.ts` đọc. Test của nó thay `MutationObserver` bằng bản giữ callback và tự đưa record như trình duyệt.
- `vitest.config.ts` chỉ gom test trong `src/` và `tools/`; thêm `build/**/*.test.ts` để test manifest chạy. `tsconfig.json` đã gồm `build/**/*.ts` và tắt `noImplicitAny`, nên import file `.mjs` qua typecheck.

**Hai file không phải test** cũng đổi: `build/build-extension.mjs` (export `extensionManifest()`, `writeManifest` gọi nó) và `vitest.config.ts` (thêm `build/**/*.test.ts`) — cần để test manifest chạy được mà không build.

#### 5. Phát hiện, không sửa

`barbarian.ts`: cả hai nhánh observer gọi `annotate(…, true)`, nên dạng nhãn `ships (total)` không bao giờ được vẽ — nhánh chết, hành vi đúng như người dùng chọn 03/10 (`3f8a51b`). Ghi vào handover mục D.

#### 6. Lỗi của chính mình

- Handover viết sáng 01/12 chép mục E từ bản backup mà không làm hỏng để kiểm: hai chỗ (handler gửi hàng không đánh dấu bận; Research khi trang đang rời đi) đã có test từ 27–28/11; chỗ "tàu rảnh" của `readGameCount` đã không còn từ §2.AR.
- Test `barbarian.ts` bản đầu dùng `MutationObserver` thật, giả định happy-dom điền `previousSibling` — 4/5 test ra rỗng; đo ra giới hạn của happy-dom rồi mới đổi cách.
- Lượt làm hỏng đầu bỏ sót ba test ("chưa tới thì im", "view khác / không `#container`", "manifest v3"); advisor chỉ ra, đã chạy thêm năm lần làm hỏng, đều đỏ.

#### 7. Đã kiểm

`npx vitest run`: 44 file, 1225 pass. `npm run typecheck` (cả hai cấu hình): exit 0. `prettier --check` sạch trên mọi file test đã chạm và `vitest.config.ts`; `build/build-extension.mjs` vẫn chỉ lệch hai chỗ có sẵn từ HEAD (dòng `MATCHES` và dòng `process.argv`). Ba file test sạch ở HEAD được `prettier --write` (+132/−0, chỉ dòng mới). `grep "§"` trong ba file mới: 0.

#### 8. Chưa đo

`writeManifest()` / `buildExtension()` sau khi tách hàm: **đã chạy trong một bản sao ở scratchpad** (cây làm việc, `node_modules` link sang; không đụng `dist/` của người dùng, giờ sửa vẫn 14:15) — `manifest.json`, `content.js`, `page/empire-overview.js`, `page/send-resources.js` **khớp từng byte** bản trong `dist/` (`cmp`). Không thử gì trên game hay trong trình duyệt: `collect-dom-report.js` vẫn chưa từng chạy trong trình duyệt; test manifest kiểm pattern, không kiểm Chrome có load được không. `dist/` (người dùng build lại 01/12) không có thay đổi của lượt này — chỉ test và một refactor build ra cùng manifest.

### 2.AU Bảy lỗi đã biết trong danh sách tồn đọng (01–02/12/2026)

**Commit:** lúc viết chưa commit; sau đó commit `c562bf9` (code + test) và `4f2f50e` (tài liệu), đã push ngoài phiên (kiểm 02/12). 15 file trong `src` (9 file code, 6 file test; không có file mới). 1225 → 1241 test, 44 file. Bản tiếng Anh: `docs/session-handover.md` mục D.

#### 1. Yêu cầu

Người dùng chọn "Nhóm 2: sửa lỗi đã biết"; mình đề xuất hướng sửa từng lỗi (đọc code trước), người dùng chọn A–G. Câu "Nhóm khác" người dùng tick cả H, I lẫn "Không sửa nhóm này" — mâu thuẫn, **chưa làm H, I**, hỏi lại.

#### 2. Đã sửa

| # | Lỗi | Sửa | Ở đâu |
| - | --- | --- | ----- |
| A | Handler đã trả `done` mà bước xoá task khỏi queue lưu ném lỗi → bị coi như handler ném lỗi, task giữ lại, **chuyến hàng gửi lại** (phát hiện khi đọc code để đề xuất). **Phạm vi đo được sau khi sửa:** chỉ chặn trường hợp lỗi nằm ở bước ghi queue của runner. Storage đầy thật thì mọi `setItem` đều ném, và `logInfo` ném trước — ngay sau cú bấm gửi (`send-resources.ts:314`, `backToCity` ở `navigation.ts:674`) và ở dòng đầu nhánh `catch` của runner — xem phần 5 | Ghi kết quả tách khỏi `try` của handler (`recordResult`). Ghi lỗi với `done` / `progress` / `failed` → runner **dừng hẳn trên trang này** (cờ `halted` trong bộ nhớ: `tick` và `start()` không chạy nữa, kể cả drain — drain reload trang và task chạy lại), `reportBug`, callback `onResultNotRecorded` → toast `QUEUE_RUNNER.resultNotRecorded`. `defer` / `retry` ghi lỗi thì bỏ qua (không đụng game). Không ghi gì vào storage trên đường này (`reportBug` tự chặn lỗi; `logInfo` thì không — không gọi; `logInfo` chặn lỗi từ §2.AV) | `core/task-queue.ts` (`recordResult`, `haltOnUnrecordedResult`, `isHalted`), `app.ts`, `messages.ts` |
| B | `TabLock` `.catch(() => {})` nuốt cả lỗi thật của Web Locks → runner âm thầm không bao giờ chạy | Lỗi không phải abort (`release` cũng abort) → `writeToConsole`, `reportBug`, cấp lock như trình duyệt không có Web Locks (mất bảo vệ giữa các tab cho tab đó — hành vi cũ khi không có API) | `core/task-queue.ts` |
| C | Pirate dừng sau 4 lần `Failed to fetch` liền (06/11) dù game không có gì sai | `isNetworkFailure`: `TypeError` của fetch, `AbortError` (hết giờ), HTTP 5xx là lỗi mạng; không phải JSON, "not a response array", thiếu token thì không. Lỗi mạng **không tính vào 30 s**: thử lại sau 10, 20, 40, 80… s; 5 phút mới dừng (`PIRATE_NETWORK_GIVE_UP_MS`, khoá thông báo riêng). Capture thành công thì đếm lại từ đầu. Run lưu từ trước (không có hai trường mới) đọc như chưa lỗi | `features/pirate.ts` |
| D | AP "N/undefined" khi Town Hall > 65 (bảng 66 mục) | Không có số tối đa → chỉ hiện N | `empire-overview/render.ts` (`setActionPoints`) |
| E | Bảng xem trước Auto Wine theo thứ tự cấu hình, queue theo ít giờ rượu trước | Một hàm `byFewestHoursLeft` (ổn định; town không uống xếp cuối) dùng cho cả queue và bảng xem trước | `features/auto-wine.ts`, `ui/dialogs.ts` |
| F | Toast `skippingOtherAccount` hiện ngay trước `confirm()`, bị che | Câu đó vào đầu nội dung `confirm` thứ hai, bỏ toast | `ui/data-transfer-ui.ts` |
| G | DOM ready mà chưa có `ikariam.model` → wrapper `updateGlobalData` của span sản lượng không cài, không thử lại | Cài một lần (`wrapUpdateGlobalData`, cờ `updateGlobalDataWrapped`), ngay nếu có model, không thì khi `MODEL_AVAILABLE` phát; hàm của game giữ trong closure (gọi qua `model.ResourceProduction_updateGlobalData` thì cài hai lần là tự gọi chính mình) | `empire-overview/resource-production.ts` |

#### 3. Test, và đã thấy đỏ

Mỗi test mới đỏ trên code `HEAD` hoặc khi làm hỏng đúng chỗ (`break.mjs`, trả file và so từng byte; nhiều lần chạy với `-t` — chạy một phần):

- **A** — `task-queue.test.ts` +4 (`done` không chạy lại; dừng hẳn, không drain, `start()` không làm gì; `failed` như vậy; `defer` bỏ qua): 4/4 đỏ trên `HEAD`; làm hỏng chốt `tick`, chốt `start`, `defer` cũng dừng, bỏ `stop()` → mỗi cái đỏ. `app.test.ts` +1 (toast, runner dừng): bỏ nối callback → đỏ.
- **B** — `task-queue.test.ts` +2 (cấp lock khi trình duyệt từ chối; thôi chờ rồi thì không cấp): REGRESSION đỏ trên `HEAD`; bỏ chốt abort → 2 đỏ.
- **C** — `pirate.test.ts` +5 và sửa 1 (test cũ dùng `new Error("Failed to fetch")`; fetch thật ném `TypeError` — đổi cho đúng, kết quả có thêm `network: true`): 7 lần làm hỏng (không bao giờ là mạng; không giãn; dừng ở 30 s; không bao giờ dừng; thành công giữ số đếm; mọi HTTP là mạng; `TypeError` không phải mạng) → mỗi cái đỏ. Test "run lưu từ trước" lúc đầu **chưa từng đỏ** (advisor chỉ ra) — siết lại (mốc 10 s đúng tới mili-giây, và vẫn dừng sau 5 phút); bỏ giá trị mặc định của số lần thử, hay của mốc bắt đầu → mỗi cái đỏ.
- **D** — `startup.test.ts` +1: đỏ trên `render.ts` của `HEAD`.
- **E** — `auto-wine.test.ts` +2 (thứ tự bảng xem trước; chính hàm so sánh): bảng về thứ tự cấu hình → đỏ; town không uống xếp đầu → đỏ; hoà trả −1 → đỏ. **Hoà trả 1, hay bỏ dòng hoà, vẫn xanh** (V8 giữ thứ tự với dữ liệu này) — `return 0` giữ vì đúng hợp đồng, chỉ chốt được một phần.
- **F** — `data-transfer-ui.test.ts` sửa 1 test (toast → nội dung confirm): đỏ trên `HEAD`.
- **G** — `startup.test.ts` +1: bỏ đăng ký `MODEL_AVAILABLE` → đỏ; bỏ chốt một lần → đỏ (nhờ khẳng định hàm gốc đã lưu vẫn là của game); bỏ cả hai chốt → `Maximum call stack size exceeded`.

#### 4. Code thừa gỡ trong lúc làm

Hai chỗ lần làm hỏng cho thấy không có tác dụng quan sát được, đã gỡ: tập id "đã chạy, chưa ghi" của A (chốt `halted` ở đầu `tick` đã chặn trước) và điều kiện `!this.requested` của B (`release` abort trước).

#### 5. Phát hiện — `logInfo` khi storage đầy (sửa ở §2.AV)

`logInfo` (`core/logger.ts:59`) gọi `localStorage.setItem` không chặn lỗi. **Đo bằng một test tạm (đã xoá):** `logInfo` ném lỗi, handler luôn ném lỗi → 8 tick, handler chạy 8 lần, task không bao giờ bị bỏ, lỗi thoát ra ngoài cả 8 lần — dòng `logInfo` đầu nhánh `catch` của runner ném trước khi đếm, nên giới hạn 5 lần cũng không áp (có từ `HEAD`). Với storage đầy thật, handler gửi hàng ném sau cú bấm gửi (dòng log "Sent …" và "Back to the town view"), nên **chuyến hàng vẫn có thể gửi lại mỗi giây**; bản sửa A không chạm tới đường này. Cách đóng: chặn lỗi trong chính `logInfo` (một `try`, như `reportBug`) — ngoài A–G; người dùng đồng ý, **đã sửa ở §2.AV**. Hai lưu ý nhỏ: `isNetworkFailure` coi mọi `TypeError` là lỗi mạng, nên một lỗi code trong đường request được thử lại 5 phút thay vì 30 s; sau khi runner dừng hẳn (A), nút Transport/Build vẫn ghi "Stop Timer" và Start không làm gì tới khi tải lại — toast nói phải tải lại.

#### 6. Lỗi của chính mình

Test của D lần đầu viết trong `node -e '…'`: chữ "town's" đóng chuỗi của shell (bẫy handover §4) — viết lại bằng file. Test ở mức app của A lần đầu kỳ vọng tên town, fixture không có dropdown — sửa kỳ vọng, code đúng.

#### 7. Đã kiểm

`npx vitest run`: 44 file, 1241 pass. `npm run typecheck` (cả hai cấu hình): exit 0. `prettier --check` sạch trên mọi file `.ts` đã sửa (cả `render.ts`, `resource-production.ts`, `task-queue.ts` sạch ở `HEAD`). `grep "§"` trong các file `src` đã sửa: 0.

#### 8. Chưa đo

Không thử gì trên game hay trình duyệt: storage đầy thật, Web Locks bị từ chối thật, lỗi mạng của Pirate thật, AP ở Town Hall > 65, nội dung `confirm`, span sản lượng khi model tới muộn. Sau khi tải lại trang mà storage vẫn đầy, task "đã chạy, chưa ghi" chạy lại ở **mỗi** lần tải trang: cú bấm gửi tự tải lại trang trong một hai giây, cờ `halted` chỉ nằm trong bộ nhớ, trang mới khởi động lại runner (Transport đang bật) và task vẫn còn trong queue lưu — tức là với storage đầy, chuyến hàng **có thể bị gửi lại mỗi lần tải trang**, trừ khi có gì ném trước trên trang mới (lúc khởi động, hay một lần ghi storage trong handler trước cú bấm — `recordRouteTime` thì tự chặn lỗi). Chưa đo. (Bản trước ghi "chạy lại một lần" — sai, sửa 02/12.) **Sửa ở §2.AW.** `dist/` không có đợt này.

### 2.AV `logInfo` khi storage đầy; gỡ setting IkaLogs; xoá hai key không còn đọc (02/12/2026)

**Commit:** lúc viết chưa commit; sau đó commit `c562bf9` (code + test) và `4f2f50e` (tài liệu), đã push ngoài phiên (kiểm 02/12) (cùng đợt với §2.AU). 9 file trong `src` (6 file code: `logger.ts`, `render.ts`, `helpers.ts`, `constants.ts`, `state.ts`, `app.ts`; 3 file test; không có file mới) — `render.ts`, `app.ts` và cả ba file test cũng có thay đổi của §2.AU. 1241 → 1244 test, 44 file. Bản tiếng Anh: `docs/session-handover.md` mục C, D.

#### 1. Yêu cầu

Sau báo cáo §2.AU, người dùng trả lời: (1) "sửa đi" — chặn lỗi trong `logInfo` (§2.AU phần 5); (2) "làm luôn" — H và I như đã đề xuất: gỡ setting IkaLogs (giữ mục trong schema để settings đã lưu vẫn nạp), xoá một lần lúc khởi động `ikaQueueNoteMachine` và `ikaWindowOpen_<panel>`. Câu hỏi commit không được trả lời — không commit.

#### 2. Đã sửa

| # | Lỗi | Sửa | Ở đâu |
| - | --- | --- | ----- |
| 1 | `logInfo` gọi `localStorage.setItem` không chặn lỗi: storage đầy thì dòng "Sent …" ném ngay sau cú bấm gửi, runner coi là chưa gửi và **gửi lại mỗi giây** (đo ở §2.AU phần 5); dòng `logInfo` đầu nhánh `catch` của runner cũng ném, trước khi đếm | Bọc riêng `setItem` trong `try`; lỗi → `writeToConsole("warn", …)`. Dòng log vẫn lên ô log và console, chỉ mất bản lưu qua reload. Không gọi `reportBug` (`bug-report.ts` import `logger.ts`) | `core/logger.ts` |
| H | Setting IkaLogs (mặc định tắt) nạp script từ ikalogs.ru vào trang game | Gỡ checkbox, handler `change`, hai chuỗi `onIkaLogs` / `onIkaLogs_description`, đoạn nạp script và import `addScript`. Giữ `ON_IKA_LOGS` và mục `onIkaLogs` trong schema — như `autoUpdates` | `empire-overview/render.ts`, `helpers.ts`, `constants.ts` |
| I | `ikaQueueNoteMachine` (từ khi bỏ khoá hai máy, §2.AF) và `ikaWindowOpen_<panel>` (từ khi panel luôn mở, §27) nằm lại trong storage, không ai đọc | `forgetUnreadKeys(WINDOW_ID)` mỗi lần `start()`, ngay trước `migrateLegacyQueues`: xoá đúng hai key (không quét theo tiền tố — `ikaWindow_<panel>` là vị trí panel, nằm cạnh). Chỉ account đang mở; account khác xoá khi account đó tải. Không thêm cờ "đã xoá" (sẽ là một key mới); xoá cái đã mất thì không làm gì | `send-resources/state.ts`, `app.ts` |

#### 3. Test, và đã thấy đỏ

- **1** — `task-queue.test.ts` +1 (dùng `logInfo` thật qua `vi.importActual`, có `#txtLogger`; cú "bấm gửi" làm storage đầy, sau đó dòng "Sent" được log): qua 3 tick, gửi đúng 1 lần, runner dừng hẳn, dòng log vẫn trên ô log. Bỏ `try` → đỏ. **Lần đầu test mù**: spy trên `Storage.prototype.setItem` không chạm tới `localStorage` của happy-dom, bỏ `try` vẫn xanh — đổi sang spy trên chính `localStorage`, rồi mới đỏ.
- **H** — `startup.test.ts` +1 (setting lưu sẵn là bật, trước khi nạp entry point; khẳng định setting đã được đọc là `true`, không có `<script>` nào trỏ ikalogs, tab Settings vẽ mà không có `#empire_onIkaLogs`): đưa lại đoạn nạp script → đỏ; đưa lại checkbox → đỏ.
- **I** — `app.test.ts` +1 (hai key bị xoá, vị trí panel giữ nguyên, key của account khác giữ nguyên): bỏ lời gọi → đỏ; bỏ từng dòng xoá → mỗi cái đỏ.

Các lần làm hỏng đều qua `break.mjs` (trả file, so từng byte); phần lớn chạy với `-t` — chạy một phần.

#### 4. Phát hiện, không sửa

- **Đọc code, chưa đo (sửa ở §2.AW):** ở giới hạn 5 lần ném, runner xoá số đếm rồi mới `queue.removeById` — lệnh này ghi storage. Storage đầy thì nó ném: task ở lại, số đếm đã về 0, task chạy thêm từng lượt 5 lần, mãi. Nhánh "không có handler" cũng gọi `removeById`. Không phải gửi lại một chuyến đã đi (handler ném trước khi xong), nhưng lặp lại thao tác trên UI game.
- `empire-overview/add-script.ts` không còn ai gọi. Chưa xoá file (rule 6) — hỏi người dùng; người dùng đồng ý, xoá ở §2.AW.
- **Bản sửa chỉ đóng vòng trong một trang.** Sau khi tải lại mà storage vẫn đầy, task "đã chạy, chưa ghi" chạy lại ở **mỗi** lần tải trang: cú bấm gửi tự tải lại trang trong một hai giây, cờ `halted` chỉ nằm trong bộ nhớ, trang mới khởi động lại runner (Transport đang bật) và task vẫn còn trong queue lưu — tức là với storage đầy, chuyến hàng **có thể bị gửi lại mỗi lần tải trang**, trừ khi có gì ném trước trên trang mới (lúc khởi động, hay một lần ghi storage trong handler trước cú bấm — `recordRouteTime` thì tự chặn lỗi). Chưa đo. (Bản trước ghi "chạy lại một lần" — sai, sửa 02/12.) Người dùng đồng ý hướng giữ kết quả trong `sessionStorage` — **sửa ở §2.AW**.

#### 5. Đã kiểm

`npx vitest run`: 44 file, 1244 pass. `npm run typecheck` (cả hai cấu hình): exit 0. `prettier --check` sạch trên mọi file `.ts` đã sửa. `grep -i "ikalogs\|addScript"` trong `src` ngoài test: chỉ còn `add-script.ts`, schema, `ON_IKA_LOGS` và hai comment REMOVED.

#### 6. Chưa đo

Không thử gì trên game hay trình duyệt: storage đầy thật, tab Settings thật, hai key trên storage thật. `dist/` không có đợt này.

### 2.AW Không gửi lại qua các lần tải trang; bỏ task khi storage đầy; xoá `add-script.ts` (02/12/2026)

**Commit:** lúc viết chưa commit; sau đó commit `c562bf9` (code + test) và `4f2f50e` (tài liệu), đã push ngoài phiên (kiểm 02/12) (cùng đợt với §2.AU, §2.AV). 5 file trong `src`: `core/task-queue.ts`, `send-resources/app.ts`, hai file test (`core/task-queue.test.ts`, `send-resources/app.test.ts` — cả hai cũng có thay đổi của §2.AU/§2.AV), và xoá `empire-overview/add-script.ts`. 1244 → 1251 test, 44 file. Bản tiếng Anh: `docs/session-handover.md` mục C, D.

#### 1. Yêu cầu

Người dùng dán ba câu hỏi còn mở của §2.AV kèm "tiếp tục" — mình hiểu là đồng ý cả ba: (1) chặn gửi lại qua các lần tải trang bằng `sessionStorage`; (2) sửa `removeById` khi storage đầy; (3) xoá `add-script.ts`. Câu hỏi commit không có trong đó — không commit.

#### 2. Đã kiểm trước khi làm

`sessionStorage` có quota riêng với `localStorage` không: theo MDN mỗi loại 5 MiB một origin; một bug của Mozilla ghi Chrome và IE tính riêng từng loại, còn Gecko khi đó dùng chung một quota (localStorage đầy thì sessionStorage cũng không ghi được). **Không đo** — chỉ đọc tài liệu. Vì vậy lần ghi vào `sessionStorage` có `try`: nếu nó cũng lỗi, không giữ được gì và trang sau chạy như trước. Id task là `<type>-<thời điểm>-<bộ đếm>` (`makeTaskId`), thực tế không trùng; vẫn so cả `type` trước khi áp.

#### 3. Đã sửa

| # | Lỗi | Sửa | Ở đâu |
| - | --- | --- | ----- |
| 1 | Storage đầy: bước ghi queue lỗi sau khi chuyến hàng đã đi, runner dừng (cờ `halted` trong bộ nhớ); cú bấm gửi tự tải lại trang, task vẫn trong queue lưu, trang mới chạy lại runner → **có thể gửi lại mỗi lần tải trang** (đọc code, §2.AV phần 4) | Option mới `unrecordedResultsKey`: khi dừng vì không ghi được, kết quả (`done` / `progress` / `failed`) được giữ trong `sessionStorage` theo id task, kèm `type`. Ở mỗi tick, trước khi kiểm UI và handler: task có kết quả giữ lại (cùng `type`) thì **áp kết quả đó, không chạy handler**; áp được → xoá mục giữ lại (một `progress` giữ nguyên id, không xoá thì phần còn lại không bao giờ được gửi); vẫn đầy → dừng lại, mục giữ nguyên. Ghi `sessionStorage` lỗi → `writeToConsole`, như trước. App truyền `<account>ikaUnrecordedTaskResults` (một tab có thể đổi account) | `core/task-queue.ts` (`applyKeptResult`, `keepResult`, `readKeptResults`, `writeKeptResults`), `app.ts` |
| 2 | Storage đầy: ở giới hạn 5 lần ném, runner xoá số đếm rồi mới `removeById` — lệnh này ném, task ở lại, chạy thêm từng lượt 5 lần, mãi; nhánh "không có handler" thì lỗi thoát khỏi `tick` | Bọc `removeById` ở cả hai nhánh; lỗi → `haltOnUnrecordedResult(task, { status: "failed", reason }, e)` — dừng, và kết quả `failed` được giữ để trang sau bỏ task. Ở giới hạn, số đếm chỉ xoá sau khi bỏ được | `core/task-queue.ts` |
| 3 | `empire-overview/add-script.ts` không còn ai gọi (§2.AV) | Xoá file (được git theo dõi, sạch — lấy lại được bằng `git checkout`) | — |

#### 4. Test, và đã thấy đỏ

`task-queue.test.ts` +7 (mô phỏng tải lại: trang đầu dừng, rồi một `TaskRunner` **mới** trên cùng store và cùng `sessionStorage` của happy-dom): áp `done` giữ lại thay vì gửi lại; vẫn đầy thì dừng lại, không chạy; không áp kết quả cho task khác `type`; áp `progress` một lần rồi gửi phần còn lại; `sessionStorage` cũng lỗi thì vẫn dừng, không lỗi thoát ra; giới hạn 5 lần mà không bỏ được → dừng, trang sau bỏ task (`onTaskDropped`); không có handler mà không bỏ được → dừng, không lỗi thoát ra. `app.test.ts` sửa 1 test (kết quả được giữ dưới key của account).

7 lần làm hỏng `task-queue.ts`, mỗi lần chạy **cả file** `task-queue.test.ts`: bỏ bước áp (4 đỏ); không giữ khi dừng (4 đỏ); không xoá mục đã áp (2 đỏ); không so `type` (1 đỏ); bỏ `try` khi ghi `sessionStorage` (1 đỏ); bỏ `try` ở giới hạn 5 lần (1 đỏ); bỏ `try` ở nhánh không có handler (1 đỏ). Bỏ dòng truyền key trong `app.ts` → test app đỏ (chạy với `-t` — một phần).

#### 5. Lỗi của chính mình

- `vi.restoreAllMocks()` **không gỡ** spy đặt trên `sessionStorage` / `localStorage` của happy-dom: spy của test "sessionStorage cũng lỗi" rò sang test sau và làm nó đỏ (chạy riêng thì xanh). Đổi sang `mockRestore()` tường minh — cả ở test `logInfo` của §2.AV (cùng kiểu spy, là test cuối của nhóm nên chưa lộ).
- Một lệnh `awk '{print length($0)>0}'` lúc kiểm tài liệu §2.AV đã **ghi ra file `0`** ở thư mục gốc repo (`>` trong awk là chuyển hướng). Phát hiện ở `git status`, đã chuyển vào scratchpad.
- Bản nháp đầu của một test có đoạn thừa (gọi `sailThenFill` hai lần) — sửa trước khi chạy.

#### 6. Đã kiểm

`npx vitest run`: 44 file, 1251 pass. `npm run typecheck` (cả hai cấu hình): exit 0. `prettier --check` sạch trên mọi file `.ts` đã sửa. Sau khi xoá, `grep "add-script\|addScript"` trong `src`, `build`, cấu hình: 0 dòng. `grep "sessionStorage.clear\|localStorage.clear\|new TaskRunner("` ngoài test: chỉ một `TaskRunner` (`app.ts`, có truyền key), không chỗ nào xoá sạch `sessionStorage`.

#### 7. Còn lại, chưa đo

- Quota riêng của `sessionStorage` trong Chrome: chỉ từ tài liệu; với Firefox kiểu cũ (quota chung) thì không giữ được gì, như trước.
- `sessionStorage` thuộc từng tab: nếu tab khác lấy `TabLock` trong lúc trang tải lại, tab đó có thể chạy task (không thấy kết quả giữ lại).
- Toast `resultNotRecorded` vẫn ghi `"…" ran` — với task không có handler thì task chưa chạy.
- Không thử gì trên game hay trình duyệt. `dist/` không có đợt này.

### 2.AX jQuery của test về 2.2.4; bốn lỗi đã biết; ô tồn kho `—`; R "có, để sau" (02/12/2026)

**Commit:** lúc viết chưa commit; sau đó commit `47e6bdb` (code + test) và `3a9e170` (tài liệu), chưa push (kiểm 02/12); có trong `dist/` người dùng build 02/12 14:16 và 14:32. 23 file: `package.json`, `package-lock.json`, `build/build-extension.mjs`; 18 file trong `src` (11 file code, 7 file test); `tools/wine-transport.js` và file mới `tools/wine-transport.test.ts` (người dùng đồng ý tạo). 1251 → 1273 test, 44 → 45 file. Bản tiếng Anh: `docs/session-handover.md` mục A, C, D.

#### 1. Yêu cầu

Người dùng dán các việc tồn đọng kèm "tiếp tục". Trong lúc đó người dùng đã nâng `happy-dom` 20 → 21 và `jquery` 2 → 4 (commit `21031c9`, đã push), làm 2 test khởi động board đỏ. Hỏi hai lượt, người dùng chọn: jQuery của test về 2.2.4 (happy-dom 21 giữ nguyên); sửa cả bốn lỗi (rượu đang trên biển, `wine-transport.js`, Scan đi bộ dừng sớm, toast Bug Report 15 s); town chưa có số hiện `—`; R: có, để sau; được tạo `tools/wine-transport.test.ts`; Scan đi tiếp xong thì **báo bấm lại** (không tự chạy tiếp Auto Wine Start / Crawl Wine); toast rút gọn **cả** tóm tắt **lẫn** các dòng cố định.

#### 2. jQuery và happy-dom của test

- Gói npm `jquery` **chỉ dùng cho test** (`startup.test.ts` nạp nó): userscript `@require` jQuery 2.2.4 từ CDN (`build/vite.empire-overview.ts:20`), extension dùng jQuery của trang. Nâng lên 4 không đổi gì trên game, nhưng test chạy khác bản thật.
- `npm install --save-dev jquery@^2.2.4` (người dùng đồng ý): với happy-dom 21 vẫn **5 test khác đỏ** — happy-dom 21 tắt tải trang trong iframe, mà jQuery 2.2.4 mở một iframe `about:blank` để dò `display` mặc định. Bật `enableIframePageLoading` trong docblock `@vitest-environment-options` của `startup.test.ts` (option theo file **thay** option của config, nên đặt ở config không có tác dụng với file này — đã thử, rồi bỏ khỏi `vitest.config.ts` vì không cần). 1251 pass.
- `npm audit` báo các lỗ XSS của jQuery ≤ 3.4.1: đúng với bản 2.2.4 mà userscript nạp trên game từ trước tới giờ — không do lần đổi này.

#### 3. Đã sửa

| # | Lỗi | Sửa | Ở đâu |
| - | --- | --- | ----- |
| 1 | Auto Wine không tính rượu đang trên biển: kế hoạch sau gửi lại phần của town đó | Sổ `ikaWineAtSea` (account store, nhóm `runtime` của bản xuất dữ liệu): chuyến **rượu** do tool gửi được ghi sau cú bấm — town nhận (city id), lượng, giờ tới = lúc gửi + thời gian tuyến `recordRouteTime` vừa đọc trên form. Tuyến chưa có thời gian thì không ghi. Bọc `try`, không bao giờ ném sau cú bấm. `buildWineTowns` cộng rượu chưa tới vào tồn kho; chuyến đã tới bị bỏ khi đọc/ghi | `state.ts` (`recordWineAtSea`, `wineAtSeaFor`), `features/send-resources.ts` (`noteWineAtSea`), `features/auto-wine.ts`, `core/data-transfer.ts` |
| 2 | `wine-transport.js`: tên có dấu phẩy tách thành hai ô; town không có số ghi tồn kho 0 nên nhận phần lớn | Ghi: `csvCell` đặt tên có `,` / `"` trong ngoặc kép (`"` nhân đôi); ô `stock` để **trống** khi không có số. Tool: `splitCsvLine` đọc ô có ngoặc kép; ô `stock` trống → `null` (không qua `Number("") === 0`); town không có số bị bỏ khỏi phép chia, có cảnh báo. Phần chạy chính chỉ chạy khi gọi bằng `node` (như `build-extension.mjs`), các hàm được export để test | `features/auto-wine.ts` (`buildWineCsv`, `csvCell`), `tools/wine-transport.js` |
| 3 | Scan đi bộ (không đọc được model) dừng ở lần đổi town đầu tiên vì đổi town tải lại trang; Auto Wine Start và Crawl Wine không bao giờ xong | Trước mỗi lần đổi town, tiến độ (town tiếp theo, đã đi, các town lỗi) lưu vào `sessionStorage` (`<account>ikaWalkScan`); `start()` gọi `resumeWalkScan`: tiến độ chưa quá 5 phút và runner không chạy → ghi town vừa tới rồi đi tiếp; runner đang chạy → từ chối như Scan mới. Xong thì toast thêm câu "bấm lại Start / Crawl". Lưu trước khi đổi town nên town không tới được không bị thử lại vòng vòng | `features/auto-build.ts` (`walkTowns`, `resumeWalkScan`), `app.ts`, `messages.ts` |
| 4 | Toast Bug Report luôn hiện đủ 15 s (tóm tắt 800 ký tự) | Chỉ còn số lỗi và lỗi mới nhất (60 ký tự); các dòng cố định viết ngắn, chỉ nêu cái thiếu (bỏ dòng "createPopup included") | `app.ts`, `messages.ts` |
| — | Transport Settings: town board chưa có số hiện `0` như kho trống | Board đánh dấu `_measured: false` cho mọi tài nguyên của town **tạo mới** (`database.addCity` không có dữ liệu lưu); `Resource.update` đặt `true`. Town lưu từ trước không có trường này → coi là đã đo (không đổi hiển thị). `readStoredStock` trả `null` khi `_measured === false` → ô hiện `—`, tooltip "No figure for this town's stock yet: press Scan" | `empire-overview/database.ts`, `models/resource.ts`, `game-state.ts`, `ui/dialogs.ts`, `messages.ts` |

#### 4. Test, và đã thấy đỏ

Mỗi lần làm hỏng qua `break.mjs` (trả file, so từng byte), chạy trọn các file test liên quan — trừ nơi ghi `-t` (một phần):

- **Toast** — `app.test.ts` +1 (12 lỗi dài, không có form: dòng "Newest" đúng 60 ký tự, `toastDuration` < 15 s), sửa 3 test theo câu mới: độ dài 60 → 800 đỏ; chọn lỗi cũ nhất thay vì mới nhất đỏ (`-t`).
- **Ô `—`** — `game-state.test.ts` +1, `app.test.ts` +1, `startup.test.ts` +2 (một test gọi thẳng `addCity` / `update`; một test xuyên suốt: hai town của mình trong `relatedCityData`, một `updateGlobalData` cho một town, `database.Save()`, rồi `readStoredStock` của Send Resources — town có response ra số, town kia `null`; advisor chỉ ra test đầu chưa chứng minh đường thật đi qua hai hàm đó): bỏ chốt `_measured === false`; không đánh dấu town mới; `update` không đặt `true`; không đặt tooltip "chưa có số"; không trả tooltip cũ → mỗi cái đỏ.
- **`wine-transport.js`** — `tools/wine-transport.test.ts` 5 test, `auto-wine.test.ts` +1 và sửa 1 (test cũ chốt đúng hành vi lỗi: tồn kho 0): đọc ô trống thành 0; không lọc town không có số; ô có ngoặc kép tách bằng dấu phẩy; `""` không thành `"`; tool chạy khi bị import; `csvCell` không đặt ngoặc; ghi 0 khi không có số → mỗi cái đỏ. **Đọc dòng tiêu đề bằng `splitCsvLine` không quan sát được** (tiêu đề không có ngoặc kép) — trả về như cũ.
- **Rượu trên biển** — `send-resources.test.ts` +3 (fixture thêm option `cargo` và tồn kho gỗ: chuyến gỗ lúc đầu bị hoãn vì không có ô gỗ nên test "không phải rượu" chưa chứng minh gì — lần làm hỏng bỏ điều kiện rượu vẫn xanh, sửa fixture rồi mới đỏ), `auto-wine.test.ts` +1, `data-transfer.test.ts` +1: bỏ lời gọi; bỏ điều kiện rượu; bỏ `try`; ghi cả khi tuyến chưa có thời gian; không cộng vào tồn kho; không bỏ chuyến đã tới; không lọc theo town; bỏ phân loại key → mỗi cái đỏ.
- **Scan đi tiếp** — `auto-build.test.ts` +5, `app.test.ts` +1: không lưu trước khi đổi town; lưu chỉ số town hiện tại thay vì town sau; không xoá khi xong; đi tiếp tiến độ cũ hơn 5 phút; không từ chối khi runner chạy; không ghi town vừa tới; không thêm câu "bấm lại"; `start()` không gọi → mỗi cái đỏ.

- **Chốt chặn `main` của tool** — chạy một bản sao trong thư mục trống ở scratchpad: gọi thẳng thì in "No input folder…", không ghi gì; **gọi qua symlink thì không làm gì cả** — Node đưa `import.meta.url` đường thật, còn `process.argv[1]` giữ đường đã gõ (thư mục `/home/chien-nv/Projects/dump/ikariam-tool` của người dùng trỏ về `/data/...`). Sửa: so hai đường sau `realpathSync`; chạy lại bản sao, cả hai cách đều in đúng. **`build/build-extension.mjs` (`8cde7d2`, 01/12) có cùng chốt chặn** — chạy build từ đường `/home/...` thì phần extension im lặng bỏ qua. Người dùng bảo sửa: cùng cách (`realpathSync` hai đường). Kiểm bằng một bản sao trong scratchpad (`src`, `node_modules` là symlink tới repo, nên bản build ghi vào `dist/` của scratchpad, không đụng `dist/` của repo): chạy **qua symlink** → build đủ `manifest.json`, `content.js`, `page/empire-overview.js`, `page/send-resources.js`, exit 0. (Bản ghi trước ở đây nói chốt chặn "chưa từng chạy thật" vì `dist/` 01/12 build trước `8cde7d2` — nhưng người dùng đã build lại `dist/` 02/12 12:50, có extension, nên nó đã chạy, từ một đường khớp.)

#### 5. Lỗi của chính mình

- Đặt setting iframe vào `vitest.config.ts` trước — không có tác dụng vì `startup.test.ts` có option riêng; phải đọc mã của vitest mới thấy.
- Test "không phải rượu" lúc đầu không chứng minh gì (xem trên).
- Test toast lúc đầu cho 12 lỗi cùng một mili-giây (đồng hồ giả đứng yên) nên "mới nhất" là lỗi đầu — sửa bằng `vi.setSystemTime`.
- Chốt chặn `main` của tool viết theo `build-extension.mjs` mà không thử qua symlink — hỏng với đường `/home/...` của chính người dùng; advisor chỉ ra, đã sửa (phần 4).

#### 6. Đã kiểm

`npx vitest run`: 45 file, 1273 pass. `npm run typecheck` (cả hai cấu hình): exit 0. `prettier --check src build tools/wine-transport.js tools/wine-transport.test.ts`: sạch. `node --check tools/wine-transport.js`: qua. Không chạy `node tools/wine-transport.js` (thư mục `input-wine-transport` có sẵn, sẽ ghi file mới vào `output-wine-transport`). `dist/`: người dùng build lại 02/12 12:50:58–12:51:06, ngoài phiên — grep userscript / extension: `ikaUnrecordedTaskResults` 1 / 1, `forgetUnreadKeys` 2 / 2, `ikaWalkScan` 0 / 0, `ikaWineAtSea` 0 / 0; Empire Overview `ikalogs.ru/js` 0 / 0 — tức là có §2.AU–§2.AW, **không có §2.AX**. *(Sau đó người dùng build lại 14:16:15 và 14:32:11–12: grep userscript / extension: `ikaWalkScan` 1 / 1, `ikaWineAtSea` 2 / 2, `No figure for this town` 1 / 1; Empire Overview `_measured` 2 / 2 — có §2.AX.)*

#### 7. Còn lại, chưa đo

- Rượu trên biển: chỉ chuyến **tool gửi** và **tuyến đã có thời gian**; chuyến gửi tay không biết. Board có lưu các chuyến đang đi (`models/movement.ts`, cả rượu) — một nguồn khác nếu muốn. File CSV của Crawl Wine (`buildWineCsv`) **không** cộng rượu trên biển (vẫn tồn kho đo được). Town cache chưa thấy rượu đã tới cho tới khi town được mở lại — như trước.
- `wine-transport.js`: làm tròn theo tàu, sức chứa tàu theo trình duyệt, chỉ chạy Node v24 — không đổi. File crawl cũ đã ghi `0` cho town không có số thì không phân biệt được.
- Toast (**tính** bằng đúng công thức `4000 + 50 × ký tự`, trần 15 000 ms, không đo trên trang): account 11 ký tự, 3 lỗi, chưa chụp form, createPopup đọc được → 215 ký tự, 14 750 ms; createPopup không đọc được → 246 ký tự, chạm trần; account dài hơn 5 ký tự (16) → 220 ký tự, chạm trần. Biên rất mỏng.
- Scan đi tiếp: chỉ trong cùng tab (`sessionStorage`); việc đã gọi Scan không tự chạy tiếp (theo lựa chọn); Import của Auto Wine giữ file trong bộ nhớ nên mất khi tải lại.
- Ô `—`: town board đã lưu `0` trước đợt này vẫn hiện `0` tới khi board cập nhật nó.
- Không thử gì trên game hay trình duyệt. `dist/` (02/12 12:50) không có đợt này; `dist/` 14:16 và 14:32 thì có (phần 6).

### 2.AY Cấu hình Vite đọc được bằng `configLoader: 'native'` (02/12/2026)

**Commit:** lúc viết chưa commit; sau đó commit `bb3a902`, tài liệu `39789eb`, chưa push (kiểm 02/12). 4 file: `build/vite.send-resources.ts`, `build/vite.empire-overview.ts`, `build/shared.ts`, `tsconfig.json`. Không đổi test (1273). Bản tiếng Anh: `docs/session-handover.md` mục A, C.

#### 1. Yêu cầu

Người dùng chạy `npm run build` (02/12 14:16) và dán output. Build ra đủ, nhưng Vite cảnh báo hai file cấu hình userscript dùng thứ mà `configLoader: 'native'` — dự định thành mặc định ở một bản Vite chính sau này — không đọc được: `import "./shared"` không có đuôi, và `import "./versions.json"` không có import attribute. Người dùng bảo sửa đúng hai chỗ đó.

#### 2. Đã sửa

| Chỗ | Sửa |
| --- | --- |
| `build/vite.send-resources.ts`, `build/vite.empire-overview.ts` | `from "./shared"` → `from "./shared.ts"` |
| `build/shared.ts` | `import versions from "./versions.json" with { type: "json" };` |
| `tsconfig.json` (ngoài hai chỗ được nêu, **bắt buộc**) | `"allowImportingTsExtensions": true` kèm comment — không có thì TypeScript từ chối import có đuôi `.ts`; hợp lệ vì `noEmit: true` |

#### 3. Đã kiểm

- `npm run typecheck` (cả hai cấu hình): exit 0. `prettier --check build tsconfig.json`: sạch. `npx vitest run`: 45 file, 1273 pass.
- `npx vite build --config build/vite.<script>.ts --configLoader native --outDir <scratchpad>` cho từng userscript: exit 0, **không còn cảnh báo**; danh sách và thời gian các file trong `dist/` trước và sau như nhau (không đụng `dist/`).
- Hai userscript build như vậy **giống từng byte** (`cmp`) với `dist/` người dùng build 14:16, và với `dist/` build lại 14:32 (sau lần sửa này).

#### 4. Còn lại

- *(Sửa ở §2.BA.)* `vitest.config.ts` cũng có cảnh báo cùng loại khi chạy test: `import "./build/shared" without a file extension (vitest.config.ts:2:23)`. Ngoài hai chỗ được nêu — chưa sửa, hỏi người dùng.
- Extension không build qua `--configLoader native` (nó build bằng `build/build-extension.mjs`, không qua hai file cấu hình này).

### 2.AZ Câu `stockTitle`; tiêu đề và dropdown của Auto Build Settings; rượu gửi tay; CSV cộng rượu trên biển; file Import qua reload; toast ngắn hơn; sức chứa tàu theo account (02/12/2026)

**Commit:** lúc viết chưa commit; sau đó commit `f9e9773` (code + test), tài liệu `39789eb`, chưa push (kiểm 02/12). 13 file trong `src` (7 file code: `core/data-transfer.ts`, `app.ts`, `features/auto-wine.ts`, `game-state.ts`, `messages.ts`, `ship-capacity.ts`, `ui/dialogs.ts`; 6 file test) và `tools/wine-transport.js` (một dòng ghi chú) — 14 file trong commit. *(Bản ghi lúc commit nói "14 file trong `src` (7 code, 7 test)" — sai, sửa 02/12.)* 1273 → 1290 test, 45 file. Bản tiếng Anh: `docs/session-handover.md` mục C, D. Thêm 1 dòng ghi chú ở đầu `tools/wine-transport.js` (cột `stock` giờ đã cộng rượu trên biển).

#### 1. Yêu cầu

Người dùng dán các mục còn mở kèm "tiếp tục". Câu `stockTitle` sửa thẳng. Hỏi hai lượt; người dùng chọn: tiêu đề popup **theo dropdown**; dropdown **thêm dòng town đang mở** khi danh sách không có nó; **rượu gửi tay (từ board)**; **CSV Crawl Wine cộng rượu trên biển**; **giữ file Import qua reload** — lần bấm Import kế tiếp dùng luôn file đã giữ; **toast ngắn hơn nữa**; **sức chứa tàu theo account**. Lượt hỏi đầu mình mô tả sai lựa chọn sức chứa tàu ("file crawl ghi cột sức chứa, tool dùng") — tool không dùng sức chứa tàu; việc làm tròn ở Import của Auto Wine, với một cờ chung cả trình duyệt — nói rõ và hỏi lại. Điểm lạ thứ hai trong file crawl 05/11 (tồn kho giống hệt giữa 09:20 và 09:50): người dùng **bỏ qua**. Điểm lạ thứ nhất (M_Pyrewood `0, 0`): §2.AX đã xử lý cả hai khả năng (chưa đo → ô trống, tool bỏ qua; đã đo và không uống → không nhận gì).

#### 2. Đã sửa

| # | Lỗi | Sửa | Ở đâu |
| - | --- | --- | ----- |
| 1 | `stockTitle` ghi "as saved at the last Scan", nhưng số là ước tính của board lúc lưu | "…as the Empire Overview board last saved it (its own estimate at that moment, not counted forward)…" | `messages.ts`, comment `ui/dialogs.ts` |
| 2 | Tiêu đề popup Auto Build Settings đứng yên ở town mở lúc đầu khi dropdown đổi town | Đổi town thì tiêu đề đổi theo: tìm đoạn chữ bằng đúng tiêu đề đã mở, **trong khung popup nhưng ngoài `.popupContent` và ngoài phần hộp thoại tự vẽ** (bảng có `<th>` mang tên town); không thấy thì không đổi gì. Markup tiêu đề của game **chưa từng chụp** | `ui/dialogs.ts` (`setPopupTitle`, `buildDialogTitle`) |
| 3 | Town đang mở không có trong danh sách town: dropdown hiện town đầu, bảng hiện town đang mở, chọn town đầu không làm gì | Thêm dòng đầu `<town> (on screen, not in the list)` (giá trị `openTown`), được chọn sẵn; `buildTownName` đổi giá trị đó thành town đang mở cho `showBuildTown` và `pickedBuildTown` (Clear All xoá đúng town đó) | `ui/dialogs.ts`, `messages.ts` |
| 4 | Rượu gửi tay không được Auto Wine tính | `readBoardWineAtSea`: các chuyến board lưu ở `globalData.fleetMovements` (đích = city id, `_arrivalTime` epoch ms chưa tới, có rượu). `wineAtSeaTo` = **lớn hơn** của sổ tool và board — không bao giờ đếm hai lần (board cũng thấy chuyến của tool), có thể đếm thiếu | `game-state.ts`, `features/auto-wine.ts` |
| 5 | CSV Crawl Wine ghi tồn kho đo được, không cộng rượu đang tới | Tồn kho **đo được** cộng `wineAtSeaTo`; town không có số vẫn để trống | `features/auto-wine.ts` (`buildWineCsv`) |
| 6 | File Import của Auto Wine mất khi Scan đi bộ làm trang tải lại | Lưu file vào `sessionStorage` (`<account>ikaKeptWineImport`) trước Scan, xoá khi Scan xong trên trang đó. Lần bấm Import kế tiếp, nếu có file giữ chưa quá 5 phút, dùng luôn (toast `importKeptFile`), không mở hộp chọn file; file được kiểm lại như file đọc từ đĩa. Khi Scan đi tiếp xong, 5 phút của file giữ tính lại từ đầu (advisor chỉ ra: mốc ban đầu đặt trước Scan, một lượt đi bộ dài ăn hết thời gian). Câu "bấm lại" của Scan đi tiếp nhắc cả Import | `app.ts` (`keepWineImport`, `takeKeptWineImport`, `acceptWineTransportFile`), `messages.ts` |
| 7 | Toast Bug Report vẫn chạm trần 15 s khi không đọc được `createPopup` hay tên account dài | Lỗi mới nhất 40 ký tự; "then cleared" → "cleared"; dòng form "No shipment form (open it, press again)." **Đo** bằng `toastDuration` thật: account 23 ký tự, không có `createPopup`, không có form → 216 ký tự, 14,8 s. **Tính** (cùng công thức, không đo): thêm dòng `Quick upgrades: N.` (Bug Report có bản ghi ▲ của board) → chạm 15 s, cả với account 11 ký tự; account khoảng 26 ký tự cũng chạm. Chưa hỏi có rút nữa không | `app.ts`, `messages.ts` |
| 8 | Sức chứa tàu là cờ chung cả trình duyệt (`ika_perShipCapacity`, `ika_freighterCapacity`) — dùng cho gửi hàng, nút ±tàu, nhãn Barbarian, Auto Wine | Calibrate ghi vào store của account (`ikaPerShipCapacity`, `ikaFreighterCapacity`, nhóm `config` của bản xuất); đọc: của account → cờ chung cũ → giá trị gốc. Trước khi có state (test, đường gọi sớm) vẫn ghi/đọc cờ chung. Làm tròn theo tàu và Node v24 không đổi | `ship-capacity.ts`, `core/data-transfer.ts` |

#### 3. Test, và đã thấy đỏ

Mỗi lần làm hỏng qua `break.mjs` (trả file, so từng byte); những chỗ ghi `-t` là chạy một phần:

- **Toast** — `app.test.ts` +1 (trường hợp xấu nhất), sửa 2 test theo câu mới: đưa lại dòng form dài; 40 → 60 ký tự; đưa lại "then cleared" → mỗi cái đỏ (`-t`). Lần đầu test trường hợp xấu nhất **đỏ thật** (221 ký tự, đúng trần) — tính tay của mình lệch vài ký tự; rút "then cleared" mới qua.
- **Rượu gửi tay / CSV** — `game-state.test.ts` +2, `auto-wine.test.ts` +2, `startup.test.ts` +1 (xuyên suốt: `addFleetMovement` → `database.Save()` → `readBoardWineAtSea`): bỏ lọc theo town; bỏ lọc chuyến đã tới; đọc sai key; cộng thay vì lấy lớn hơn; chỉ dùng sổ tool; CSV không cộng; CSV ghi số cho town không có số → mỗi cái đỏ.
- **Sức chứa theo account** — `ship-capacity.test.ts` +2, `data-transfer.test.ts` +1: calibrate ghi cờ chung; bỏ đọc của account; bỏ đọc cờ chung cũ; bỏ phân loại key → mỗi cái đỏ.
- **File Import** — `app.test.ts` +4: không giữ trước Scan; không xoá sau Scan; không dùng file giữ; không xét hết hạn; không có toast; không tính lại 5 phút khi Scan đi tiếp xong → mỗi cái đỏ (`-t`). Hai test lúc đầu đỏ vì **lỗi test của mình** (mock Scan bỏ mất phần board sau Scan; khẳng định khi Scan chưa xong).
- **Dropdown** — `app.test.ts` +4 (`openDialog` có thêm khung giống game: tiêu đề ngoài, nội dung trong `.popupContent`): không đổi tiêu đề; không nhớ tiêu đề mới; bỏ loại trừ phần nội dung; không thêm dòng town đang mở; giá trị `openTown` không đổi thành town đang mở → mỗi cái đỏ (`-t`). **Lần làm hỏng bỏ loại trừ lúc đầu xanh** (tiêu đề đứng trước nội dung nên vẫn thay đúng) — thêm test "khung không hiện tiêu đề như đã đưa thì không đổi tên gì", rồi mới đỏ. Một loạt làm hỏng đầu tiên **không chạy test nào** (mẫu `-t` viết sai hoa/thường, "203 skipped") — chạy lại với mẫu đúng.

#### 4. Đã kiểm

`npx vitest run`: 45 file, 1290 pass. `npm run typecheck` (cả hai cấu hình): exit 0. `prettier --check src build tools/wine-transport.js tools/wine-transport.test.ts tsconfig.json`: sạch.

#### 5. Chưa đo

- Markup tiêu đề popup của game: chưa chụp; nếu tiêu đề không phải đúng chữ đã đưa, tiêu đề không đổi (đã có test).
- Rượu gửi tay: chỉ khi board đã thấy chuyến đó (view quân sự); lấy số lớn hơn nên có thể đếm thiếu; chuyến bị gọi về vẫn được tính tới giờ tới.
- Sức chứa theo account: account chưa calibrate lại dùng cờ chung cũ (có thể là của account khác) — như trước cho tới khi calibrate.
- Không thử gì trên game hay trình duyệt. `dist/` (14:32) không có §2.AY, §2.AZ.

### 2.BA `vitest.config.ts` với loader native; toast Bug Report vừa trần; tóm tắt và trạng thái git (02/12/2026)

**Commit:** lúc viết chưa commit; sau đó commit `52c188f` (code + test), tài liệu `f392371`, người dùng push 17:29 (kiểm 02/12). Các file: `vitest.config.ts`, `src/core/ui/window.ts`, `src/send-resources/app.ts`, `src/send-resources/app.test.ts`, `project-summary.md`, plan và handover. 1290 → 1293 test.

#### 1. Yêu cầu

Người dùng bảo làm năm việc nhỏ còn lại: push 6 commit; sửa cảnh báo Vite của `vitest.config.ts`; cập nhật `project-summary.md`; sửa dòng Git cũ trong plan và handover; rút toast Bug Report thêm cho khỏi chạm trần (§2.AZ phần 2).

#### 2. Đã làm

| Việc | Làm gì | Đã kiểm |
| ---- | ------ | ------- |
| Push | `git push origin refactor` → "Everything up-to-date": **người dùng đã push lúc 17:18:10, ngoài phiên** (reflog của ref remote: "update by push"); lúc 17:23 không còn gì để đẩy | `git fetch`: `origin/refactor` = `HEAD` = `998410f`, `0 0` |
| `vitest.config.ts` | `import { alias } from "./build/shared.ts"` — như hai file cấu hình userscript ở §2.AY | `npx vitest run` không còn dòng "unsupported by `configLoader: 'native'`"; 45 file pass |
| Toast Bug Report | Dòng lỗi mới nhất không còn cắt cố định 40 ký tự: `bugReportToast` thử từ 40 ký tự xuống, lấy độ dài đầu tiên cho câu dưới trần (dùng chính `toastDuration` và `TOAST_MAX_MS`, nay được export); dưới 12 ký tự thì bỏ hẳn dòng đó | `app.test.ts` +3 (tên 23 ký tự, không có `createPopup`, 5 quick upgrade, 12 lỗi → dòng "Newest" ngắn hơn 40 và vẫn có, dưới 15 s; tên 42 ký tự → còn vài ký tự chỗ, dưới 12 → bỏ dòng; tên 50 ký tự → không còn chỗ → bỏ dòng). Làm hỏng: bỏ kiểm độ dài → đỏ; khi không vừa thì vẫn đưa 40 ký tự → đỏ; hạ ngưỡng 12 → 1 → đỏ (cả ba `-t`). Hai lần đầu làm hỏng ngưỡng và nhánh bỏ dòng **xanh** — chưa có test rơi vào hai nhánh đó; thêm hai test tên dài rồi mới đỏ |
| `project-summary.md` | Số test, các đợt §2.AY–§2.BA, dòng git | `prettier --check`: sạch |
| Dòng Git của plan và handover | Theo số đo mới | — |

#### 3. Còn lại

- Toast: câu không có dòng "Newest" vẫn có thể chạm trần với tên account rất dài — **tính** (không đo): có quick upgrades, không có `createPopup`, không có form, tên khoảng 57 ký tự trở lên.
- `dist/` (14:32) không có §2.AY–§2.BA.

### 2.BB Nút Start Transport / Start Build; bỏ nút Start (một vòng) của Build (03/12/2026)

**Commit:** lúc viết chưa commit; sau đó cùng §2.BB thành commit `ffbec93` (03/12 17:14), người dùng push 17:17:37. Các file: `src/send-resources/messages.ts` (nay `src/core/messages/send-resources.ts`, §2.BC), `ui/panel.ts`, `app.ts`, `app.test.ts`, `ui/panel.test.ts` (`git diff --stat -- src`: 5 file, +96/−234), `README.md`, `project-summary.md`, plan và handover. 1293 → 1291 test.

#### 1. Yêu cầu

Người dùng (03/12): trong panel Send Resources, nút "Start Timer" của Transport đổi thành "Start Transport" (chạy thì "Stop Transport"); nút "Start Timer" của Build đổi thành "Start Build" ("Stop Build"); bỏ nút Start của Build và các hàm đi kèm, test kĩ để không ảnh hưởng Start Build. Người dùng gõ "start stransport", "start buid" — hiểu là Transport, Build; viết hoa theo kiểu "Start Pirate" có sẵn. Sau đó người dùng chọn: hai câu còn nói "Transport's timer" đổi theo tên nút; cập nhật cả bốn tài liệu.

#### 2. Đã làm

| Việc | Làm gì | Đã kiểm |
| ---- | ------ | ------- |
| Nhãn nút | `BUTTON.startTimer` / `stopTimer` (hai nút dùng chung qua `timerLabel()`) thay bằng `startTransport` / `stopTransport` / `startBuild` / `stopBuild`; mỗi nút có cặp nhãn riêng, cả lúc dựng panel lẫn `setQueueButtonLabel` / `setAutoBuildButtonLabel`. `BUTTON.start` giữ lại (Start của Auto Wine) | `panel.test.ts`: nhãn của từng nút lúc panel vừa dựng, sau mỗi lần lật, và nút kia không đổi theo |
| Bỏ Start (một vòng) của Build | Bỏ nút, lệnh `build.startNow`, và cả phần "một vòng": `oneOffRunTypes`, khoá `sessionStorage` `ika_oneOffRunTypes`, `save` / `add` / `clear` / `restoreOneOffRunTypes`, nhánh của nó trong `syncRunnerToFlags`, `allowsTaskType`, `onDrain` và lúc khởi động | grep `oneOff\|startNow\|ika_oneOffRunTypes` trong `src` (trừ test): 0. `panel.test.ts`: không còn `build.startNow`, nhóm Build đúng ba nút `["Start Build", "Settings", "Scan"]`. `app.test.ts`: `actions["build.startNow"]` không có; khoá `ika_oneOffRunTypes` cũ còn trong tab + một upgrade trong queue → reload không bật runner |
| Câu chữ theo tên nút | `BUILD_DIALOG.nothingToBuild`: "…then press Start Build." (trước: "start the timer"); title nút Import: "…and press Start Transport for you."; toast `importQueued`: "Transport is running (Stop Transport stops it)." (hai câu sau người dùng chọn) | `app.test.ts`: toast `nothingToBuild`, title của nút Import, toast sau Import |
| Test | Bỏ 3 test chỉ của nút Start một vòng (một vòng rồi dừng, gỡ cờ captcha — đã có test cho Start Build, giữ vòng qua reload). Test "runner đánh dấu account bận" chuyển sang Start Build, với `saveOneUpgrade()` (town có trong danh sách town — `hasConfiguredUpgrades` từ chối town "Nowhere"). Test "with an upgrade saved" kiểm thêm upgrade đã lưu nằm trong queue. Đổi tiêu đề test và comment tả nhãn hiện tại; comment, tiêu đề kể lỗi cũ (đọc "Stop Timer" lúc đó) giữ nguyên | dưới |

**Làm hỏng có chủ đích** (`break.mjs`, mỗi lần 1–2 file test, không phải cả suite) — cả 12 lần đều đỏ: nhãn đầu của nút Build thành Start Transport; nhãn đầu của nút Transport thành Start Build; nhãn dừng của Build thành Stop Transport; nhãn dừng của Transport thành Stop Build; nút Start cũ đặt lại vào nhóm Build; runner bật khi còn khoá `ika_oneOffRunTypes`; Start Build không xếp upgrade (2 test đỏ — trước khi thêm kiểm queue chỉ có 1); Start Build không bật cờ (3 test); Stop Build không gỡ upgrade (1 test); title nút Import về câu cũ; toast Import về câu cũ; toast `nothingToBuild` về "then start the timer.".

**Kiểm cả gói:** `npx vitest run`: 45 file, 1291 pass (1293 − 3 + 1). `npm run typecheck`: exit 0. `prettier --check src build tools/wine-transport.js`: sạch. Build userscript Send Resources vào scratchpad (không đụng `dist/`), grep (sau cả hai câu Import): "Start Timer" 0, "Stop Timer" 0, "Transport's timer" 0, `build.startNow` 0, `ika_oneOffRunTypes` 0, "Start Transport" 2, "Stop Transport" 2, "Start Build" 2, "Stop Build" 1.

#### 3. Còn lại

- **Mất một chức năng, đúng yêu cầu:** không còn cách chạy một vòng build mà không bật Start Build. Một tab đang dở vòng "một lần" lúc cập nhật: upgrade còn trong queue nằm đó tới lần Start Build sau (`enqueueAutoBuild` xoá rồi xếp lại); khoá `ika_oneOffRunTypes` sót lại không còn ai đọc, mất khi đóng tab.
- Chưa xem trên màn hình: nhãn dài hơn có làm nút xuống dòng không.
- Extension không build thử được (thư mục ra cố định vào `dist/`). `dist/` hiện tại (18:49 / 17:48) không có §2.BB. Chưa thử trên game. *(Sau đó: có trong `dist/` 03/12 17:15, build từ `ffbec93`.)*

### 2.BC Gom mọi chữ hiển thị về `src/core/messages/` (03/12/2026)

**Commit:** lúc viết chưa commit; sau đó cùng §2.BB thành commit `ffbec93` (03/12 17:14), người dùng push 17:17:37 (cùng §2.BB, người dùng chọn để chung). *Lúc viết:* `git mv` đã **stage** hai lần đổi tên (`src/core/messages.ts` → `src/core/messages/common.ts`, `src/send-resources/messages.ts` → `src/core/messages/send-resources.ts`); file mới `src/core/messages/empire-overview.ts` **chưa track** — commit phải `git add` nó, nếu không `constants.ts` import một file không có trong commit. 1291 → 1295 test.

#### 1. Yêu cầu

Người dùng (03/12): gom mọi message/component về common để sau này làm đa ngôn ngữ; kiểm lại toàn `src`. Người dùng chọn: thư mục `src/core/messages/`, mỗi script một file; bảng tiếng Anh của Empire Overview chuyển về đó; **không gom log**. Đợt sau (cùng ngày) người dùng chọn tiếp: tách phần hiển thị của định dạng số / thời gian; giữ chữ của game và ghi chú rõ; gom tên / mô tả script (header userscript, manifest) về messages, chấp nhận yêu cầu Node `^22.18.0 || >=23.6.0`.

#### 2. Đã làm

| Việc | Làm gì | Đã kiểm |
| ---- | ------ | ------- |
| Cấu trúc | `common.ts` (core dùng chung, tên extension), `send-resources.ts`, `empire-overview.ts`; mỗi bundle chỉ import file của mình và `common.ts`; không có `index.ts`. 27 file đổi import; tên, khoá, chữ giữ nguyên | grep đường dẫn cũ trong `src`: 0. Bundle Send Resources sau bước này: 0 dòng khác bản trước |
| Bảng `en` của Empire Overview | Chuyển nguyên văn từ `Constant.LanguageData.en` (`constants.ts:324–629`) sang `EMPIRE_OVERVIEW_EN`; `constants.ts` trỏ `en: EMPIRE_OVERVIEW_EN`, proxy rơi về `en` giữ nguyên; file không import gì (`debug.ts` đọc nó lúc bundle đang nạp). Thêm 4 khoá cho chữ viết thẳng: `board_name` (mục menu, `debug.ts`), `reset_button`, `check_all`, `check` (`render.ts`) | thân bảng giống từng byte (sau khi bỏ thụt lề); 274 → 278 khoá; diff bundle chỉ là bảng chuyển chỗ, 4 khoá, 2 chỗ đọc. `startup.test.ts` +1: đổi giá trị trong bảng thì menu và 3 nút hiện theo; đặt lại chữ cố định ở 4 chỗ → đỏ |
| Định dạng số / thời gian | `common.ts`: `TIME_UNIT_LABELS` (chữ sau mỗi đơn vị khi tool in), `NUMBER_FORMAT` (dấu nghìn, dấu thập phân, locale). `format.ts` in bằng chúng; `parseDurationSeconds` đọc chữ của game bằng bảng riêng `GAME_TIME_SUFFIXES` (Map) | đổi nhãn `h` → đỏ 3 test in thời gian, test `parseDurationSeconds` vẫn xanh; đổi dấu nghìn → đỏ 2 test `formatNumToStr`, `parseGameNumber` vẫn xanh; đổi locale → đỏ 9 test. Người gọi `parseDurationSeconds` chỉ đọc `#journeyTime` / `#loadingTime` của game |
| Lý do task thất bại người chơi thấy | `TASK_FAILED.sameTown`, `TASK_FAILED.townNotFound` (thông báo "Task dropped"), `QUEUE_NOTE.townListUnreadable` (toast đồng bộ notepad) | +3 test (mỗi lý do một test); đổi chữ trong messages → đỏ cả ba |
| Nhãn "Auto Wine" trong bảng Transport Settings | `AUTO_WINE.queueLabel`, chỉ để hiển thị (`shipmentLabelText` trong `dialogs.ts`); dấu lưu `AUTO_WINE_LABEL` giữ nguyên vì queue và notepad so khớp theo nó | đổi chữ hiển thị → đỏ đúng test bảng; 430 test còn lại của 5 file chạy cùng (`app.test.ts`, `task-queue.test.ts`, `queue-note.test.ts`, `queue-view.test.ts`, `auto-wine.test.ts`) vẫn xanh |
| Tên / mô tả script | `SCRIPT_META` trong `send-resources.ts` và `empire-overview.ts`, `EXTENSION_META` trong `common.ts`; `build/vite.*.ts` và `build/build-extension.mjs` import từ đó (Node trần import file `.ts`); `package.json` thêm `"engines": { "node": "^22.18.0 \|\| >=23.6.0" }` (type stripping bật mặc định từ 22.18.0 / 23.6.0 — đã tra release notes); sửa comment `build/shared.ts` | header `==UserScript==` của cả hai userscript giống từng byte bản trước; manifest (`extensionManifest()`) giống từng byte; build bằng loader mặc định và `--configLoader native` ra cùng một file; `SCRIPT_META` / `EXTENSION_META` không có trong bundle (0 / 0) |
| Chữ của game, giữ lại | Ghi chú tại `selectors.ts` (tiêu đề tàu), `game-api.ts` (`parsePalace`, khoá lưu "Current form"), `render.ts`, `constants.ts` (`Government`), `models/global-data.ts` và `database.ts` ("Ikacracy"); đầu `common.ts` nói rõ chúng nằm ngoài có chủ ý | — |

**Quét lại toàn `src`:** ngoài grep, lần này dùng trình phân tích TypeScript (script trong scratchpad) liệt kê mọi chuỗi / template có chữ trong `src` (trừ test và `src/core/messages/`), bỏ đối số của hàm log và DOM, rồi lọc phần người chơi có thể thấy: 1880 → 106 dòng, đọc từng dòng; `constants.ts` đọc riêng (ngoài bảng ngôn ngữ chỉ có tên chính thể — chữ của game). Phần còn lại là log, khoá, selector, nội dung file bug report / crawl.

**Kiểm cả gói:** `npx vitest run`: 45 file, 1295 pass. `npm run typecheck`: exit 0. `prettier --check src build tools/wine-transport.js package.json`: sạch. Bundle Empire Overview giống từng byte bản trước bước 2; diff bundle Send Resources chỉ gồm các thay đổi trên. Hai bundle không kéo chữ của nhau ("Reset all settings to default" trong Send Resources: 0; "Start Transport" trong Empire Overview: 0).

#### 3. Còn lại (lúc viết; phần 4 xử lý các dòng đánh dấu)

- *(Xong ở phần 4.)* **Thông điệp lỗi ném ra (`new Error(...)`, 27 chỗ ngoài test) chưa gom:** một số tới tay người chơi — handler ném 5 lần liền thì task bị bỏ, thông điệp lỗi hiện trong thông báo "Task dropped" (`task-queue.ts:658–664` → `app.ts:1438–1447`); lỗi đồng bộ notepad hiện trong toast (`queue-note.ts:796` → `:1159`).
- **Lý do đã gom cũng đi vào log và bug report**: khi dịch, các dòng đó sẽ theo ngôn ngữ đang chọn, trái với "log giữ tiếng Anh". *(Vẫn mở; nay gồm cả thông điệp lỗi của phần 4.)*
- *(Xong ở phần 4.)* **Auto Wine đọc số do bảng Empire Overview in ra** (`auto-wine.ts:81–105`): dịch dấu nghìn / thập phân của bảng thì đọc sai.
- **Server không phải tiếng Anh**: chữ của game giữ trong code chỉ khớp server tiếng Anh.
- *(Đo thêm ở phần 4.)* Giới hạn của lần quét: bộ lọc bỏ đối số `.attr(` / `.replace(` / `.data(` và từ đơn viết thường.
- *(Đo ở phần 4.)* Chưa build extension; `dist/` 18:49 không có §2.BB, §2.BC; chưa thử trên game. *(Sau đó: có trong `dist/` 03/12 17:15, build từ `ffbec93`.)*

#### 4. Đợt 3 (03/12, cùng ngày)

Người dùng chọn: **gom cả 27** thông điệp lỗi; menu "Empire Overview" đặt lại chữ sau khi settings nạp; board công bố dấu phân cách số; `package-lock.json` để npm tự thêm `engines`.

| Việc | Làm gì | Đã kiểm |
| ---- | ------ | ------- |
| Thông điệp lỗi | 19 chỗ viết thẳng chuyển vào `CORE_ERRORS` (`common.ts`: http, `waitFor`, tên account, selector), `ERRORS` (`send-resources.ts`: state, đổi town, form vận chuyển), `BOARD_ERRORS` (`empire-overview.ts`: thiếu jQuery, mục ajaxResponse hỏng) — 18 trong 27 chỗ `new Error(` cộng một `new TownSwitchPendingError(`; 9 chỗ `new Error(` còn lại vốn đã dùng messages (`IMPORT_ERRORS`, `AUTO_WINE`) hoặc truyền một biến (lý do task, `event.message` của trình duyệt). Chữ giữ nguyên | diff bundle: chữ từng thông điệp giống trước. Đổi chữ từng thông điệp (mỗi lần cả suite): 13 / 18 đỏ (2 test so chữ quá lỏng được siết: `navigation.test.ts` `ajaxHandlerCall`, `bug-report.test.ts` selector). 5 không test nào bắt: `noAccountName`, `stateNotInitialised` (lỗi lập trình), `noWayToSwitch`, `ERRORS.notResponseArray` (ném rồi bị nuốt, chỉ để rẽ nhánh), `noJQuery` (ném lúc nạp) |
| Pirate nhận lỗi mạng theo mã, không theo chữ | `isNetworkFailure` trước dò `/HTTP 5\d\d/` trong thông điệp — dịch là hỏng. Nay `http.ts` ném `IkariamHttpError` mang `status`; `isNetworkFailure` xét `status` 500–599 | `pirate.test.ts`: `IkariamHttpError(503)` → mạng, `(404)` → không, một `Error` có chữ "HTTP 503" → không (không dò chữ nữa) |
| Menu "Empire Overview" | `empire.Init` gọi `applyLoadedLanguage()` sau `database.Init()`: đặt lại chữ menu theo `LanguageData[ngôn ngữ đã chọn].board_name` | `startup.test.ts` +1: chọn ngôn ngữ thử `xx` trước khi board chạy → menu vẽ lúc nạp là "Empire Overview", sau Init là chữ của `xx`; bỏ lời gọi / bỏ dòng đặt chữ → đỏ |
| Dấu phân cách của board | `applyLoadedLanguage` công bố `{ thousands, decimal }` của ngôn ngữ đang chọn lên `window` của trang (`publishBoardNumberFormat`, `ikaBoardNumberFormat`); Auto Wine (`readWineBoard`) đọc số bằng `parseNumberInFormat(text, readBoardNumberFormat())`, không có thì đọc như trước | `format.test.ts` +2, `auto-wine.test.ts` +1 (`"32.495"` với `{".", ","}` → 32495), `startup.test.ts` (cùng test trên: công bố `{".", ","}`); tráo hai dấu khi công bố / Auto Wine bỏ qua format / không đổi dấu thập phân → đỏ |
| Bundle trang của extension | Chép cây làm việc sang scratchpad (bỏ `node_modules` — dùng symlink —, `dist`, `.git`, `sample`), chạy `node build/build.mjs extension` trong bản chép | build xong; `manifest.json` và `content.js` giống từng byte `dist/extension` thật; trang Send Resources có "Start Transport" 2, `IkariamHttpError` 3, `ikaBoardNumberFormat` 1, "Start Timer" 0, `build.startNow` 0; trang Empire Overview có `board_name` 3, `ikaBoardNumberFormat` 1, "Start Transport" 0 |
| Quét thêm | Thêm đối số `.attr(` / `.replace(` / `.data(` và từ đơn viết thường ở chỗ hiển thị (text node, `title`, `data-tooltip`…) | không thêm chữ hiển thị nào: tên thuộc tính, đường dẫn ảnh, giá trị đánh dấu `dynamic`, mã ngôn ngữ `en` |

Sửa thêm: hai comment ghi chú chữ của game (`game-api.ts`, `selectors.ts`) lần trước bị dồn thành một dòng dài — ngắt lại.

**Kiểm cả gói:** `npx vitest run`: 45 file, 1300 pass (1295 + 5; thêm sau: `http.test.ts` — fetch trả 503 thì ném `IkariamHttpError` với `status` 503; trả về `Error` thường → đỏ. Ba chỗ `catch` trong `http.ts` đều `throw e`, nên lỗi tới Pirate nguyên vẹn). `npm run typecheck`: exit 0. `prettier --check src build tools/wine-transport.js package.json`: sạch. Header `==UserScript==` của cả hai userscript vẫn giống từng byte; hai bundle không kéo chữ của nhau (0 / 0).

**Còn lại sau phần 4:** lý do / thông điệp lỗi đã gom cũng vào log và bug report (khi dịch sẽ theo ngôn ngữ); 5 thông điệp lỗi chưa có test; `package-lock.json` chưa có `engines` ở mục gốc (người dùng chọn để npm tự thêm); chỉ chạy thử trên Node 24.22; chữ của game chỉ khớp server tiếng Anh; `dist/` 18:49 không có §2.BB, §2.BC; chưa thử trên game. *(Sau đó: có trong `dist/` 03/12 17:15, build từ `ffbec93`.)* *(Và: lần npm 13:17 đã ghi `engines` vào `package-lock.json`.)*

#### 5. Đợt 4 (03/12, chiều)

Người dùng chọn: log và bug report giữ tiếng Anh (ghi quy tắc); bỏ lệnh ném lỗi bị nuốt ở `navigation.ts`; áp lại ngôn ngữ ngay khi đổi; thêm test quét giao diện đã vẽ.

| Việc | Làm gì | Đã kiểm |
| ---- | ------ | ------- |
| Quy tắc log | Đầu `common.ts` và `README.md`: các file trong `src/core/messages/` là bản gốc tiếng Anh; bản dịch sau này là bảng riêng cho phần người chơi thấy, log và bug report vẫn đọc bản gốc. Chưa có cơ chế dịch nên không đổi code | — |
| `ERRORS.notResponseArray` | Bỏ lệnh ném bị nuốt ngay: không phải mảng thì giữ dòng trace "not a response array: …" như cũ (vẫn bắt lỗi khi xử lý mảng, như trước); bỏ khoá | `navigation.test.ts`: thêm ca JSON không phải mảng (`{"error":1}`); dòng log ra như trước. Bundle Send Resources không còn khoá |
| Đổi ngôn ngữ | Chọn ngôn ngữ chỉ gán giá trị (`render.ts`, `#empire_languageChange`), nút Save chỉ đổi view bằng ajax — không tải lại trang. Handler gọi `applyLoadedLanguage()` (nay export từ `empire.ts`) | `startup.test.ts` +1 — **chưa thấy xanh**, xem dưới |
| Test quét giao diện | `app.test.ts`: thay `common.ts` và `send-resources.ts` bằng bản đánh dấu (mỗi chuỗi và kết quả mỗi hàm có `⟦` đứng trước; message có thẻ HTML hay `>` trần thì đánh dấu từng đoạn chữ), dựng panel, Transport Settings, Auto Wine Settings, Auto Build Settings, Crawl, Crawl by id; mọi chữ / `title` / `placeholder` / `data-tooltip` có chữ cái mà thiếu dấu thì báo (trừ tên town / công trình của fixture và log) | xanh khi chạy riêng và khi chạy cả file (207 / 207). Làm hỏng có chủ đích, mỗi màn một chỗ: nút panel, `title` ô tồn kho, đoạn thêm trong Auto Wine, nút Clear của Auto Build, nút Run của Crawl, `placeholder` của Crawl by id → cả 6 đỏ |

**Lỗi của mình trong lúc viết test quét (đã sửa):** đọc popup bằng `querySelector` nên lấy nhầm popup đầu (Transport) cho mọi dialog — hai lần làm hỏng ở Auto Wine / Auto Build xanh vì vậy; regex đánh dấu `[^<]+` nuốt cả `>`; `.at(-1)` không có trong `lib` của dự án (typecheck đỏ). Cũng phát hiện: các module bị `vi.mock` bằng `importOriginal` ở đầu `app.test.ts` được giữ lại qua `vi.resetModules()`, nên chạy sau test khác chúng vẫn mang messages chưa đánh dấu — test đăng ký lại chúng bằng cùng factory.

**Node cũ (máy này có sẵn qua nvm, không cài thêm):** Node 20.20.2 và 18.20.8 không import được `src/core/messages/common.ts` từ `build-extension.mjs` (`ERR_UNKNOWN_FILE_EXTENSION`) — đúng như `engines`. Userscript build trên Node 20.20.2 ra file giống từng byte bản Node 24 (Vite tự đòi `^20.19.0 || >=22.12.0`).

**jQuery 4 (ngoài phiên):** 03/12 13:17:36 `package.json` đổi `jquery` `^2.2.4` → `^4.1.0`, `package-lock.json` và `node_modules/jquery` (4.1.0) theo — không phải phiên này chạy npm. jQuery 4 bỏ selector `:last`, nên `debug.ts` (`$(".menu_slots > .expandable:last")`) không chèn mục menu: 5 test khởi động Empire Overview đỏ (đo: trong test, `jQuery.fn.jquery` = 4.1.0, `:last` chọn được 0 phần tử). Bản chép cây làm việc lúc 12:47 (trước các thay đổi chiều nay) cũng đỏ đúng 4 test đó. `package.json` cũng mang mốc 13:17:36 (`stat`); lần npm đó còn ghi `engines` vào mục gốc của `package-lock.json`. **Thử** (`break.mjs`, file khôi phục): đổi `debug.ts` sang `$(".menu_slots > .expandable").last()` thì cả 74 test khởi động xanh dưới jQuery 4.1.0 — gồm 3 test mới của đợt 3–4, lần đầu thấy xanh (bằng chứng từ lần thử, không phải suite). Bốn `children(":first")` trong `game-api.ts` cũng hỏng dưới jQuery 4 (không test nào chạm tới). Bundle không mang jQuery (userscript `@require` 2.2.4 từ CDN) nên thay đổi này chỉ ảnh hưởng test. Chưa đổi lại — chờ người dùng.

**Bốn thông điệp lỗi chưa có test** (danh sách đợt 3): nay mỗi cái một test — `noAccountName` (`http.test.ts`), `stateNotInitialised` (`app.test.ts`), `noWayToSwitch` (`navigation.test.ts`: tên lấy từ model, mục dropdown không có gì để bấm, không form, không board — đường này có thật), `noJQuery` (`startup.test.ts`); đổi chữ từng cái → đỏ.

**Kiểm cả gói:** `npx vitest run`: 45 file, **1301 pass, 5 fail** (5 test khởi động, do jQuery 4). `npm run typecheck`: exit 0. `prettier --check`: sạch. Header hai userscript vẫn giống từng byte; 0 / 0 chuỗi lọt giữa hai bundle.

**Còn lại:** 6 lần làm hỏng của test quét chạy bằng `-t`, trước khi sửa phần đăng ký lại mock; test "follows a change of language" và các test khởi động chưa thấy xanh dưới jQuery 2.2.4 (không có bản 2.2.4 nào trên đĩa ngoài cache npm); test quét chưa phủ dialog Pirate, Bug Report, Import / Export dữ liệu, và chữ không đánh dấu nằm chung text node với chữ đã đánh dấu thì không bắt được; dấu phân cách chỉ có tác dụng nếu hai userscript dùng chung một `window` (chưa quan sát); `dist/` 18:49 không có §2.BB, §2.BC; chưa thử trên game. *(Sau đó: có trong `dist/` 03/12 17:15, build từ `ffbec93`.)*

### 2.BD jQuery 4: `.last()` / `.first()`; Crawl → Debug (03/12/2026)

**Commit:** lúc viết chưa commit; sau đó cùng §2.BE thành commit `e8e885e`, push 03/12 21:30:07 (reflog của `origin/refactor`). *Lúc viết:* 7 file sửa (`git diff --stat`: +249/−9) và 2 file mới người dùng đồng ý tạo: `src/send-resources/features/debug-crawl.ts`, `debug-crawl.test.ts`. 1306 → 1327 test, **tất cả xanh** (jQuery của test vẫn là 4.1.0).

#### 1. Yêu cầu

Người dùng (03/12, trả lời các câu hỏi còn mở): (1) sửa phần jQuery — hiểu là giữ 4.1.0 và sửa code; (2) chuỗi tiếng Việt trong `startup.test.ts` là nội dung thử đa ngôn ngữ, giữ; (3) giữ phần tài liệu đã tự sửa và cập nhật tới mới nhất; (4) giữ `IkariamHttpError`; (5) bỏ qua message sai định dạng của `ffbec93`; (6) URL cập nhật để sau; `dist/` bị định dạng lại là do người dùng tự chạy prettier. Thêm: **Crawl có option Debug, mọi điểm cần đo trên game đưa vào đó**. Người dùng chọn đủ 4 nhóm phép đo (đọc ngay; chỉ đúng trang; cần request; ghi sẵn từ lúc khởi động), cho gửi request như Research, code ở file mới.

#### 2. Đã làm

| Việc | Làm gì | Đã kiểm |
| ---- | ------ | ------- |
| jQuery 4 | `debug.ts`: `$(".menu_slots > .expandable").last()` thay `:last`; `game-api.ts`: 4 chỗ `.children(":first")` → `.children().first()`. Đây cũng là **lỗi sản phẩm của extension (suy luận, chưa quan sát)**: extension chạy bằng jQuery của game (4.0.0 lần đo gần nhất), nơi `:last` sẽ không chọn được gì nên mục menu của board sẽ không hiện — extension chưa từng được xác nhận nạp (B6) | `npx vitest run`: 1306 pass dưới jQuery 4.1.0 (trước: 5 test khởi động đỏ); đặt `:last` lại → 5 đỏ. Bốn chỗ `:first` (toast sau khi đọc Palace, Finances, Research Advisor, Premium) không test nào chạm tới |
| Crawl → Debug | `features/debug-crawl.ts`: danh sách `PROBES` `{ id, handover, question, run }`, mỗi phép đo trả `measured` / `notOnThisPage` (kèm việc cần mở) / `refused` (queue bận, không gửi request) / `failed`; một phép đo ném lỗi không dừng các phép khác. 12 phép đo: B1 `townSwitches`; B2 `modelWineSpendings` (model + cấp Wine Press trên city view) và `townHallWineSpendings` (request, cùng lúc); B3 `financesTable` (request, từng ô); B4 `popupWidths`; B5 `trainingCounts`; B6 `packaging` (build, Tampermonkey hay không, jQuery của trang); B8 `pageLifecycle`; B9 `sharedWindow`; F `queueHeldLine`, `buildingTitles`, `notepadResponse` (request). Không có B7 (fetch Research Advisor chính là điều đang lo). `app.ts`: `CRAWLS.debug` lưu qua `saveCrawlFile` (che token), từ chối gửi request khi runner chạy / bận / Pirate đang capture như Research; toast `DEBUG_CRAWL.saved`. Nhãn trong `CRAWL_DIALOG.kinds.debug` | `debug-crawl.test.ts` 17 test (mọi trạng thái, mọi phép đo; request mock, fixture tự dựng); `app.test.ts` +2 (file đủ phép đo, không token, toast; Transport đang chạy → 3 phép đo request `refused`). Làm hỏng: bỏ từ chối request (app / probe), đọc sai cấp Wine Press, không xét pagehide, `shared` luôn true, bỏ try/catch → đỏ hết |
| Bộ ghi | `recordPageLoad(townSwitchPending())` gọi ở `start()` trước khi bất cứ gì xử lý lệnh đổi town của trang trước; ghi load / `pagehide` vào `sessionStorage` `ikaPageLifecycle` (30 mục). `openPopup` nhận thêm loại dialog (`transportSettings`, `autoBuildSettings`, `pirateSettings`) và gọi `recordPopupWidths(loại, tiêu đề)` ngay sau `createPopup` — khung co theo nội dung bằng CSS (`styles.ts`, `width: max-content`), không có code đổi cỡ sau đó: độ rộng khung, từng phần và viewport vào `ikaPopupWidths`. Crawl và hộp chọn nguồn không ghi (Crawl luôn mở khi bấm Debug); phép đo B4 báo riêng ba dialog, dialog chưa mở ghi "not opened in this tab", không dialog nào thì `notOnThisPage`. `navigation.ts` thêm `townSwitchPending()`. sessionStorage không thuộc phân loại của `data-transfer.ts` | `app.test.ts` +2 (mở Transport Settings → ghi dưới `transportSettings`, tiêu đề "Mass transport resources"; chỉ mở Crawl → B4 `notOnThisPage`; khởi động khi còn lệnh đổi town → `load`, `afterSwitch: true`); bỏ từng lời gọi → đỏ |

**Lỗi của mình trong đợt này (đã sửa):** `debug-crawl.ts` import `ui/panel` để lấy id dòng "Queue held" → vòng import qua `dialogs.ts`, 2 test của Crawl Page / Bug Report đỏ; nay `app.ts` truyền id qua context. Lại dùng `.at()` (không có trong `lib`) — lần thứ hai. Đoán sai tiêu đề dialog Transport. Test "Queue held" ban đầu giả định happy-dom ẩn `[hidden]` (nó không làm) — nay thử bằng một luật CSS đè lên.

**Thiếu test (sản phẩm đúng):** truyền danh sách token cho `saveCrawlFile` là phòng thủ dư — `crawlFileText` đã che token mới nhất của trang, và phép đo duy nhất chép HTML (notepad) chỉ mang token đó; bỏ việc truyền → không test nào đỏ.

**Kiểm cả gói:** `npx vitest run`: 46 file, 1327 pass. `npm run typecheck`: exit 0. `prettier --check src build …`: sạch. Header hai userscript giống từng byte; bundle Empire Overview không còn `expandable:last`; 0 / 0 chuỗi lọt giữa hai bundle.

#### 3. Còn lại

- Chưa chạy Debug trên game; các phép đo chỉ có ý nghĩa khi có file từ game. Cách đo B4: mở lần lượt Transport, Auto Build, Pirate Settings rồi Crawl → Debug; B5: đứng ở barracks / shipyard đang huấn luyện; B2, F `buildingTitles`: city view của town có Wine Press; B6: chạy từ bản extension; B8: đổi town vài lần rồi Debug trong cùng tab.
- B6 (extension nạp được) và B7 vẫn cần người dùng tự nhìn; các giả định khác của mục F (làm tròn thời gian, Escape…) không đo được bằng crawl.
- `dist/` 17:34 không có §2.BD. *(Sau đó: người dùng build lại 18:07, có §2.BD — ba file Debug của §2.BE chạy từ bản đó.)*

### 2.BE Kết quả Crawl → Debug trên game; sửa theo số đo (03/12/2026)

**Commit:** lúc viết chưa commit; sau đó cùng §2.BD thành commit `e8e885e`, push 03/12 21:30:07. 1327 → 1330 test, tất cả xanh.

#### 1. Số đo

Ba file Debug của người dùng (`sample/ikariam-crawl-debug-Smalldevil-2026-12-03-11-08-15.json`, `…-11-13-44.json`, `…-11-13-55.json`; Edge, Tampermonkey, bản userscript 21.0.0) và một Crawl JS (`…-crawl-js-…-11-14-05.json`: bảng id → tên của 9 town, 297034 W-Athens … 297042 M-Eretria). File trong `sample/` là dữ liệu thật — không chép vào test.

| Hàng handover | Đo được | Kết luận |
| ------------- | ------- | -------- |
| B1 | 5 bản ghi "answered without a reload"; ở 4 bản thuộc Smalldevil, town trên trang lúc nhận câu trả lời **là town đích** (297035 M-Corinth, 297036 M-Aegina, 297038 C-Thebes, 297039 S-Sparta). Bản thứ 5 (297348 S-Clone1) là town bị chiếm tạm của account khác, đã giải phóng — người dùng: bỏ qua | Game có lúc **đổi town tại chỗ** (ajax, `changeView` / `closeView`, không `custom reload`). `gotoTown` đã xử lý: chờ tên town trên trang bằng town đích rồi xoá lệnh chờ (`navigation.ts`). Bản ghi loại này được ghi cho mọi câu trả lời không tải lại, kể cả khi đã tới nơi → **báo động giả** trong Bug Report. Loại "reloaded into another town" (triệu chứng thật) không có trong dữ liệu |
| B2 | W-Athens: model 407, `headerData` 244, Wine Press 40 (407 × 60% = 244,2). S-Sparta (không Wine Press): 483 / 483 | `model.wineSpendings` là số **gộp**, `headerData` là số **ròng** — `modelWineConsumption` (trừ Wine Press khỏi số của model) đúng |
| B3 | Bảng Finances: mỗi hàng ghi tên town ở ô đầu; thứ tự W-Athens … M-Eretria = id tăng dần; mỗi ô hai số ("6,171 6,171.00") | Cách ghép theo vị trí đúng trên account này (board cũng duyệt theo id tăng dần); nay ghép theo tên (phần 2) |
| B4 | Viewport 1912. Transport: khung 803, header **480**, nội dung 801, footer 803. Auto Build: 480 / 480 / 320 / 480. Pirate: 480 / 480 / 436 / 480 | Lo ngại §38 đúng: header giữ 480 dưới khung rộng; không tràn màn hình. Đã sửa (phần 2) |
| B5 | ["802","300","50"], ["200","47","120","100","100"] | Chưa kết luận: chưa có số ≥ 1000 |
| B6 | `packaging: "userscript"`; jQuery của trang **4.0.0**; `typeof GM_info` false (Send Resources chạy `@grant none`) | jQuery 4 của game xác nhận (lý do của `.last()` ở §2.BD); trường `GM_info` vô nghĩa — đã bỏ |
| B8 | Một lần người chơi đổi town có tải lại (W-Athens → S-Sparta, 11:12:41Z): `pagehide` trước lần nạp mới 376 ms | `pagehide` **có chạy** trước lần tải lại vì đổi town (một lần đo). Phần tóm tắt cũ chỉ đếm lệnh đổi do tool gửi → nay đếm cả (phần 2) |
| B9 | Board trên trang, Send Resources đọc được dấu board công bố | Hai userscript **dùng chung** `window` (bản userscript, Edge + Tampermonkey); bản extension chưa đo |
| F | "Queue held" ẩn → `display: none`; notepad: ô nằm trong entry **`addWindow`**, `textarea#js_notesMessages.notesTextBox`, có `#chars_notes` (giới hạn ký tự không thấy); title công trình dùng `` ` `` ("Forester`s House", "Architect`s Office", "Carpenter`s Workshop") như bảng tên của board; ô đang nâng cấp có class `building constructionSite animated` — **không có loại công trình** — nhưng title vẫn là "Optician (49)" | CSS game không đè `hidden`; thân câu trả lời notepad đã có; Gods' Shrine chưa so (town không có) |

#### 2. Đã làm (người dùng chọn)

| Việc | Làm gì | Đã kiểm |
| ---- | ------ | ------- |
| B4 | `styles.ts`: `#ikaMationTransporterDialog.popupMessage > .header { width: auto !important; min-width: 480px; }` — header theo khung, không nhỏ hơn 480 | `panel.test.ts` (luật có trong stylesheet); bỏ luật → đỏ. Độ rộng thật trên game chưa đo lại |
| B6 | Bỏ trường `tampermonkey` khỏi phép đo `packaging` (`build.packaging` là thông tin đúng) | `debug-crawl.test.ts`; bundle Send Resources: `GM_info` 0 |
| B8 | Phép đo `pageLifecycle` thêm `townChangeReloads` / `townChangeReloadsAfterPagehide`: mọi lần nạp vào town khác lần nạp trước (`cityId` trên URL), ai đổi cũng tính | test: chuỗi sự kiện có một lần đổi có `pagehide`, một lần không, một lần nạp lại cùng town → 2 / 1; đếm mọi lần nạp → đỏ |
| Danh sách town | Phép đo mới `townList` (B1, B3): id → tên các town của account, từ `relatedCityData` (`modelOwnCities`) | test (town của người khác bị loại); id dạng số → đỏ |
| B3 | `parseFinances` nhận các hàng `table.table01 tr`, ghép mỗi hàng với town có tên ở ô đầu (bỏ hàng không khớp: tiêu đề, tổng); bỏ `.slice(2)` và biến `updateTime` không dùng | `game-api.test.ts` +1: bảng liệt kê ngược thứ tự board → đúng town; lấy town đầu cho mọi hàng / không `trim` tên → đỏ |
| B2 | **Chưa sửa board.** `updateCityDataFromAjax` còn nhận dữ liệu từ đường thứ hai (`updateBackgroundData` ghép `dataSetForView`), chưa biết `dataSetForView.wineSpendings` gộp hay ròng — "luôn coi là ròng" có thể sai ở đường đó. Phép đo `modelWineSpendings` thêm `dataSetForViewWineSpendings` | `debug-crawl.test.ts`; bỏ trường → đỏ |

Làm hỏng có chủ đích ở phần này (mỗi lần 1 file test): 6 / 6 đỏ. **Kiểm cả gói:** `npx vitest run`: 46 file, 1330 pass; `npm run typecheck`: exit 0; prettier sạch; header hai userscript giống từng byte.

#### 3. Còn lại

- **B1, đề xuất (chưa làm):** khi câu trả lời không tải lại mà town trên trang đã là town đích, ghi loại "landed without a reload" (hoặc không ghi), để Bug Report không báo giả; giữ ghi khi trang vẫn ở town cũ. Chờ người dùng.
- **B2:** Debug ở city view của town có Wine Press (vd. W-Athens) để đo `dataSetForViewWineSpendings`, rồi mới quyết sửa board.
- **B5:** Debug ở barracks / shipyard có một hàng quân ≥ 1000.
- **B4:** đo lại sau khi build có luật header mới.
- **B7**, bản extension (B6, B9) chưa đo. `dist/` 18:07 có §2.BD, **không có §2.BE** (grep userscript Send Resources: `townChangeReloads` 0, `dataSetForViewWineSpendings` 0, luật header 0): lần Debug tới cần build lại, nếu không file sẽ thiếu `townList`, `dataSetForViewWineSpendings` và phần đếm mới của B8.
- **B2, cách đo cho đúng:** `dataSetForView` là dữ liệu lúc nạp trang; game có lúc đổi town tại chỗ (B1) nên sau một lần đổi như vậy nó có thể là số của town khác. Mở W-Athens, nhấn **F5** (tải lại hẳn) rồi Debug; trong file, `cityId` của lần `load` cuối trong `pageLifecycle.events` phải bằng `modelWineSpendings.cityId`.

### 2.BF Số đo Debug lần 2 (có bản extension); sửa B2, B4, B8, B1; board trống trên Chrome (03/12/2026)

**Commit:** lúc viết chưa commit; sau đó commit `23e1090`, push 03/12 22:47:54. *Lúc viết:* 10 file (`git diff --stat`: +330/−10). 1330 → 1337 test, tất cả xanh.

#### 1. Số đo

Ba file Debug, build có §2.BE (có `townList`, `dataSetForViewWineSpendings`), từ máy Windows: `…-14-55-52.json`, `…-14-56-20.json` (userscript, Edge 158, W-Athens) và `…-14-58-44.json` (**extension**, Chrome 158, M-Corinth). Dữ liệu thật — không chép vào test.

| Hàng | Đo được | Kết luận |
| ---- | ------- | -------- |
| B2 | W-Athens (press 40): model 407, `dataSetForView` 407, Town Hall 244. M-Corinth (press 40, trang nạp 38 s trước): model **244**, `dataSetForView` 407, Town Hall 244 | **Sửa kết luận §2.BE** (lỗi của mình: kết luận từ hai mẫu): `model.wineSpendings` là số gộp ngay sau khi nạp trang, rồi bị `model.updateGlobalData` của game ghi đè bằng `headerData` (ròng) — suy luận từ hai mẫu, code của tool không ghi vào đó (grep). `dataSetForView` luôn gộp, nên board không thể "luôn coi là ròng" |
| B6 | `packaging: "extension"`, Chrome 158; board trên trang và công bố dấu phân cách | **Extension nạp được**, hai bundle chạy, board qua hết `empire.Init` (dấu phân cách chỉ công bố ở cuối Init). Nhưng người dùng báo: **board trên Chrome không hiện thông tin** dù đổi town hay Scan |
| B9 | `shared: true` ở cả hai bản | Chung `window` cả trong extension |
| B8 | `pagehide` trước mọi lần tải lại thấy được (3 + 3, cộng 1 hôm trước); một lần đổi 297034 → 297035 đếm đúng | Có chạy. URL ở W-Athens không có `cityId` → không biết town có đổi |
| B4 | Sau luật §2.BE: header Transport vẫn **480** dưới khung 803 | Luật đầu không có tác dụng (phần 2) |
| B1 | 14:57:55: đổi tới 297035, trang vẫn ở M-Rhodes, `provideFeedback` type 11 ("Caution: The last action was invalid…"); token gửi `#nbxlao` = token 4 request Town Hall của tool vừa được trả lại; trang tải lại hai lần, 14:58:06 đã ở 297035 | Lần đầu thấy một lần đổi **không tới nơi** thật. Bản ghi không nói ai gửi, có gửi lại không |

#### 2. Đã làm (người dùng: "sửa hết")

| Việc | Làm gì | Đã kiểm |
| ---- | ------ | ------- |
| B2 | `model.ts`: `modelWineSpendingsKind()` — model bằng `dataSetForView.wineSpendings` là số lúc nạp (gộp), khác là đã bị ghi đè (ròng), không có `dataSetForView` thì giữ cách đọc cũ (gộp). `modelWineConsumption` chỉ trừ Wine Press khỏi số gộp (Auto Wine, bộ nhớ đệm town, ô sản lượng của board dùng hàm này). Phép đo B2 thêm `modelReadAs`. Người dùng không chọn giữa ba cách đã đề xuất — mình chọn cách (a) | `model.test.ts` +3 (bằng → 244,2; khác → 244; không có → gộp); bỏ nhánh ròng / luôn gộp → đỏ. Số bộ nhớ đệm đã lưu khi còn trừ hai lần sẽ được ghi lại ở lần đọc sau |
| B4 | Luật mới `#ikaMationTransporterDialog > .header { width: 100% !important; min-width: 480px; }` (không cần `.popupMessage`; `100%` giãn được cả header float / định vị). Bộ ghi độ rộng thêm class của khung, `position` / `float` / `display` / `width` tính toán và `style` inline của header | `panel.test.ts`, `debug-crawl.test.ts`; đặt lại luật cũ → đỏ. **Chưa đo trên game** |
| B8 | Mỗi lần nạp lưu thêm id town của model; phần đếm đổi town dùng id đó khi URL không có `cityId` | test (lưu id; đếm theo id của model); bỏ từng phần → đỏ |
| B1 | Điều tra `resendRefusedSwitch`: chỉ gửi lại một lần, khi tab này có lệnh đổi do tool gửi cho đúng town đó — không thấy lỗi logic; thiếu là dữ liệu. Bản ghi đổi town thêm `sentByTool` và `resend` (vd. "resend in 0.3s", "not resent: not sent by this tab's tool"); sau khi gửi lại ghi thêm một bản ghi "resent after an invalid-action refusal" | `navigation.test.ts` (3 test có sẵn được thêm kiểm tra); bỏ `sentByTool` / bỏ bản ghi sau khi gửi lại → đỏ |
| Board trống trên Chrome | **Chưa sửa — chưa biết nguyên nhân.** Từ code: đường dữ liệu tới board giống hệt giữa hai bản (`ajaxSuccess` của jQuery trang và sự kiện `ika:ajaxResponse`); không thấy board dùng hàm jQuery 4 nào chưa được bù (đã liệt kê các hàm jQuery 4.1.0 bỏ). Khác biệt còn lại: jQuery UI của game (1.14.2 lần đo trước) — test giả lập jQuery UI bằng hàm rỗng, nên chưa test nào chạy jQuery UI thật; và Chrome có `localStorage` riêng, board bắt đầu trống. Thêm phép đo `board` vào Debug: những gì board vẽ (số hàng bảng tài nguyên, số ô tồn kho có số, tab, mục menu), jQuery UI của trang, số town board đã lưu cho account và số town trong đó có số đo thật (`_measured` khác `false`), và 8 lỗi gần nhất do board ghi (`ikaBugReports`, build `empire-overview` — đúng tên board tự ghi, `diagnostics.ts:81`). Một file phân biệt được: chưa lưu gì / lưu mà không vẽ / đã vẽ | `debug-crawl.test.ts` (lọc lỗi theo script; bỏ lọc → đỏ) |

Làm hỏng có chủ đích (mỗi lần 1 file test): 8 / 8 đỏ. **Kiểm cả gói:** `npx vitest run`: 46 file, 1337 pass; typecheck exit 0; prettier sạch; header hai userscript giống từng byte.

#### 3. Còn lại

- **Board trống trên Chrome:** cần từ Chrome (bản extension, Tampermonkey tắt): bấm **Bug Report** (lỗi của board nằm chung `ikaBugReports`), và một **Debug** sau khi build lại (phép đo `board`).
- Các sửa B2, B4, B8, B1 chưa đo trên game; cần build lại rồi Debug.
- B1, đề xuất cũ chưa trả lời: không ghi "answered without a reload" như một sự cố khi trang đã ở đúng town đích.
- **Board đọc `wineSpendings` (`city.ts:176`):** đã có số đo cho đường 1 (`updateGlobalData`: `headerData` luôn ròng); đường 2 (`updateBackgroundData`) ghép `dataSetForView` (gộp, có thể của town khác sau một lần đổi tại chỗ). `updateCityDataFromAjax` không biết đường nào gọi → cần một cờ từ mỗi nơi gọi. Chưa làm; hỏi người dùng.
- B5, B7 chưa đo.

### 2.BG Board trống trên Chrome: `tabs("select")`; số đo Debug lần 3 (03/12/2026)

**Commit:** lúc viết chưa commit; sau đó commit `59d1f42`, push 03/12 23:09:55. Các file: `src/empire-overview/render.ts`, `startup.test.ts`, tài liệu. 1337 → 1338 test.

#### 1. Số đo

Từ máy Windows: Debug `…-16-00-56.json` và Bug Report `…-16-00-29.json` (**extension**, Chrome 158, W-Athens), Debug `…-16-01-56.json` (userscript, Edge 158), và các dòng Console của Chrome. Dữ liệu thật — không chép vào test.

| Việc | Đo được | Kết luận |
| ---- | ------- | -------- |
| Board trống trên Chrome | Phép đo `board`: 9 hàng, **0 ô tồn kho có số**; đã lưu 9 town, **9 có số đo thật**; jQuery UI 1.14.2. Bug Report: `no such method 'select' for tabs widget instance`, 5 lần, tại `RestoreDisplayOptions` (`render.ts`), trong subscriber `modelAvailable` | **Nguyên nhân tìm được:** lưu đủ mà không vẽ. `tabs("select", …)` bị jQuery UI bỏ từ 1.10; userscript `@require` UI 1.9.2 nên vẫn chạy, extension dùng UI 1.14.2 của game nên ném lỗi giữa subscriber, phần vẽ sau đó không chạy |
| B4 | Edge, sau luật thứ hai: Transport — khung 803, **header 803** (`float: left`, `position: static`, không có style inline), khung có class `popupMessage`; Auto Build, Pirate: 480 / 480 | **Đã sửa, đo được.** Header float giải thích vì sao `width: auto` không giãn |
| B2 | W-Athens (cả hai bản): model 407 = `dataSetForView` 407 → `modelReadAs: "gross"`; Town Hall 244 | Đúng với cách đọc mới; chưa có mẫu `"net"` sau khi sửa |
| B8 | Mỗi lần nạp có `cityId` từ model (297034); `pagehide` trước mọi lần tải lại | Bộ ghi id town từ model chạy trên game |
| B1 | Log Bug Report: 21:57:54 đổi tới 297034 bằng token `#nbxlao` → tải lại (`custom reload`); 21:57:55 đổi tới 297035 bằng **chính token đó** → bị từ chối (type 11); 21:58:04 đổi lại bằng token mới `#n2u21b` → tải lại. Không có dòng "Switch to … sent through" của tool | Lần đổi bị từ chối là lần thứ hai gửi trước khi trang kịp tải lại, dùng lại token đã tiêu; có vẻ do người chơi (không có dòng gửi của tool). Không phải lỗi của tool |
| Lỗi khác | `infoBox is not defined` (18 lần, từ thuộc tính `onmouseover` inline); các "Script error." (lỗi chéo nguồn, không có chi tiết); Console: thông báo cookie, "Permissions policy violation: unload", cảnh báo iframe sandbox | `infoBox` không có trong code của tool (grep: 0) — thuộc trang game. Các dòng Console là của trang game |

#### 2. Đã làm

| Việc | Làm gì | Đã kiểm |
| ---- | ------ | ------- |
| Board trống | `RestoreDisplayOptions`: `tabs("option", "active", …)` thay `tabs("select", …)` — có ở cả UI 1.9.2 và 1.14. Giá trị lưu (`activeTab`) vốn đọc bằng `tabs("option", "active")`, nên cùng kiểu | `startup.test.ts` +1: jQuery UI giả lập ném lỗi như 1.14 khi gọi `select` → không có lỗi nào, có lời gọi `option active`; đặt lại `select` → đỏ. grep `tabs("select"` trong `src`: 0. **Chưa thử trên game** |

**Thiếu test:** jQuery UI trong test chỉ là hàm rỗng (trừ test trên); các lời gọi `button({ icons })` (8 chỗ) chưa kiểm với UI 1.14 — tuỳ chọn lạ thì không ném lỗi, có thể chỉ mất icon.

**Kiểm cả gói:** `npx vitest run`: 46 file, 1338 pass; typecheck exit 0; prettier sạch.

#### 3. Còn lại

- Build lại bản extension, Reload trong `chrome://extensions`, rồi xem board có số; Debug để thấy `stockCellsWithFigures` > 0.
- Board đọc `wineSpendings` theo đường `headerData` (§2.BF phần 3) — chưa trả lời. Đề xuất B1 "landed without a reload" — chưa trả lời. `boxHtml` của notepad — chưa trả lời.
- B5, B7 chưa đo.

### 2.BH Số đo Debug lần 4; board đọc `headerData` là ròng; bỏ báo động giả B1; bỏ chữ notepad khỏi file (03/12/2026)

**Commit:** lúc viết chưa commit; sau đó commit `5dcad2a`, push 03/12 23:30:11. *Lúc viết:* 8 file (`git diff --stat`: +123/−7). 1338 → 1341 test.

#### 1. Số đo

Debug `…-16-12-13.json` (**extension**, Chrome 158, W-Athens), sau khi người dùng build lại với §2.BG. Dữ liệu thật — không chép vào test.

| Việc | Đo được | Kết luận |
| ---- | ------- | -------- |
| Board trên Chrome | **54** ô tồn kho có số (lần trước 0); lỗi `tabs("select")` cuối cùng lúc 16:06:04, không lặp lại sau đó; một "Script error." 16:11:01 (`page/empire-overview.js:622`) | **Đã sửa, đo được** (§2.BG). "Script error." là lỗi chéo nguồn, không có chi tiết — chưa rõ |
| B2 | W-Athens: model **244**, `dataSetForView` 407, Town Hall 244, press 40 → `modelReadAs: "net"` | Mẫu đầu tiên sau khi sửa: suy luận ở §2.BF đúng; `modelWineConsumption` trả 244, không trừ hai lần |
| B1 | 16:11:47: đổi tới 297034, trang đã ở W-Athens, `sentByTool: false` | Trường `sentByTool` chạy trên game; đây là một báo động giả nữa (người chơi đổi tại chỗ) |
| B8 | 2 lần đổi town có tải lại (297034 → 297042 → 297034), cả hai có `pagehide` trước; URL không có `cityId`, id lấy từ model | Phần đếm theo id của model chạy đúng |
| B9 | Chung `window` trong extension | Như trước |

#### 2. Đã làm (người dùng: "tiếp tục" — hiểu là đồng ý cả bốn đề xuất)

| Việc | Làm gì | Đã kiểm |
| ---- | ------ | ------- |
| Board đọc `wineSpendings` | `game-api.ts`: câu trả lời `updateGlobalData` báo kèm `{ wineSpendingsNet: true }` khi `headerData` có `wineSpendings` (đo được là ròng). `city.ts` `updateCityDataFromAjax(id, cityData, source)`: có cờ thì lấy nguyên số; không có cờ (đường `updateBackgroundData`, ghép `dataSetForView` — chưa đo `entry[1]` có mang `wineSpendings` không) thì giữ phép đoán theo bảng tavern | `city.test.ts` +1 (300 — có trong bảng tavern — có cờ → 300; không cờ → 180); `startup.test.ts` +1 (`updateGlobalData` → cờ; `updateBackgroundData` → không); bỏ cờ ở board / ở nơi gửi → đỏ |
| B1 | `navigation.ts`: câu trả lời không tải lại, không bị từ chối, mà trang đã ở town được hỏi (`modelCityName(id)` = town trên trang) → không ghi bản ghi; vẫn ghi khi trang ở town khác hoặc bị từ chối | `navigation.test.ts` +1 (tại chỗ → không ghi; trang ở town khác → ghi); luôn ghi → đỏ |
| Notepad | Phép đo `notepadResponse`: chữ trong ô `textarea` thay bằng `[text left out]`; độ dài vẫn ghi ở `notesTextLength` | `debug-crawl.test.ts`; giữ chữ → đỏ |

Làm hỏng có chủ đích (mỗi lần 1 file test): 4 / 4 đỏ. **Kiểm cả gói:** `npx vitest run`: 46 file, 1341 pass; typecheck exit 0; prettier sạch.

#### 3. Còn lại

- Đường `updateBackgroundData` của board vẫn đoán gộp / ròng; `dataSetForView` có thể của town khác sau một lần đổi tại chỗ (có từ trước).
- "Script error." ở `empire-overview.js:622` chưa rõ. *(04/12, §2.BI phần 2: rất có thể là bộ ghi lỗi của board bắt lỗi trang / trình duyệt — chưa xác nhận.)*
- B5, B7 chưa đo; B4 trên bản extension chưa đo.

### 2.BI Scan nạp quân sự của từng town; số đo Debug lần 5 (04/12/2026)

**CHƯA commit.** 8 file (`git diff --stat`: +353/−31 — gồm cả phép đo `cityMilitary` của phần 2) và tài liệu này. 1341 → 1345 test.

#### 1. Yêu cầu

Người dùng: "Military của board ko tự load quân sự khi scan, phải mở troop in town của từng town mới bắt đầu load". Chọn "Đo trước rồi làm" và "Mỗi lần Scan". Trước đây board chỉ đọc quân của một town khi trang Troops in town của town đó được mở trên màn hình (`parseCityMilitary` đọc `#tabUnits` / `#tabShips` của trang).

#### 2. Số đo

Phép đo mới `cityMilitary` (handover "Military") trong `src/send-resources/features/debug-crawl.ts`: hỏi `view=cityMilitary&activeTab=tabUnits&cityId=X&backgroundView=city&currentCityId=X&templateView=cityMilitary` cho một town khác trước rồi town trên trang; ghi tên các entry, `backgroundData.id`, tiêu đề, các ô của `#tabUnits > div.contentBox01h` / `#tabShips > …` (tiêu đề cột và ô số, theo vị trí) và town được chọn của model sau đó. Dữ liệu thật — không chép vào test.

| File | Đo được | Kết luận |
| ---- | ------- | -------- |
| `…-05-48-38.json` | Bản đầu của phép đo gửi `currentCityId` = town trên trang: câu trả lời cho town khác mang quân của town trên trang | **Lỗi của mình** trong phép đo, không phải của game: `currentCityId` phải là town được hỏi (như `fetchTown`). Đã sửa, đo lại |
| `…-05-52-46.json` (extension, jQuery 4.0.0) | Đứng ở 297034, hỏi 297035 rồi 297034: `backgroundData.id` đúng town được hỏi, bảng của hai town khác nhau; entry: `updateGlobalData`, `changeView`, `updateTemplateData`, `popupData`, `removeIngameCounterData`, `ingameCounterData`, `updateBacklink`; tiêu đề cột khớp vị trí `parseCityMilitary` đọc (ô 0 và 9 là tên người chơi); town được chọn của model không đổi | Request dùng được cho Scan |
| `…-06-08-38.json` (extension, jQuery 4.0.0, UI 1.14.2; người dùng build lại 04/12 13:07:20 — bundle có §2.BI, grep bên dưới) | Đứng ở 297039, hỏi 297034 rồi 297039: như trên; một ô có dấu phẩy hàng nghìn ("1,135"). Phép đo `board`: hai lỗi `uncaught` "ResizeObserver loop completed with undelivered notifications." ở `page/empire-overview.js:622` | Đo lại được với cặp town khác. **Dòng 622 là bộ ghi lỗi của chính board** (`window.addEventListener("error", …)` → `new Error(event.message)` khi trình duyệt không kèm `event.error`), nên stack luôn chỉ về đó: lỗi của trang / trình duyệt, không phải của code board (cột 41 của dòng 622 trong bundle 13:07 là `new Error(`, khớp `:622:41` trong file). ResizeObserver loop là cảnh báo của trình duyệt. "Script error." ở §2.BH **rất có thể** cùng bộ ghi đó (cùng dòng), nhưng chưa xác nhận: file `…-16-12-13.json` không còn trong `sample/` để so cột, và bundle lúc đó đã bị build đè |

File thứ ba **không** cho biết tab Military có đầy sau Scan không: phép đo `board` không đếm ô quân sự.

#### 3. Đã làm

| Việc | Làm gì | Đã kiểm |
| ---- | ------ | ------- |
| Hỏi quân của một town | `src/core/ikariam/http.ts`: `fetchTownMilitary(cityId)` — request của phần 2, `currentCityId` = `cityId` | `sync-towns.test.ts`: mỗi town hỏi (`townHall`, id, id) rồi (`cityMilitary`, id, id); đổi `currentCityId` thành town của người chơi → đỏ |
| Scan hỏi thêm quân | `src/send-resources/features/sync-towns.ts` `refreshEveryTown`: sau `fetchTown(id)` thành công thì `fetchTownMilitary(id)` trong `try/catch` riêng. Town không trả lời thì không hỏi quân; chỉ quân lỗi thì ghi log `Sync: troops of town … failed`, town vẫn tính là đã sync | `sync-towns.test.ts` +1 (quân lỗi → `synced` 3, `failed` rỗng); test town lỗi kiểm thêm là town đó không bị hỏi quân. Bỏ request quân / đếm quân lỗi thành town lỗi / vẫn hỏi quân của town lỗi → đỏ |
| Board đọc câu trả lời | `src/empire-overview/game-api.ts` `parseViewData`: câu trả lời do tool hỏi (`fetched`) có view `cityMilitary` → đọc HTML của chính câu trả lời (`changeView`) bằng `DOMParser` (tài liệu trơ: không chạy script, không tải ảnh) rồi `parseCityMilitary($root)`. `parseCityMilitary($root?)`: không truyền thì đọc trang như cũ. Town là town của câu trả lời (`_currentCity` lúc đọc), rồi trả lại town trên trang như mọi câu trả lời do tool hỏi | `startup.test.ts` +2: câu trả lời của 297035 ghi đúng quân vào 297035, trang có bảng khác số mà 297034 không đổi; trang Troops in town người chơi tự mở vẫn đọc từ trang (đường này trước đây không có test). Bỏ nhánh `cityMilitary` / đọc trang thay vì `$root` / bỏ đường đọc trang / đường trang đọc HTML → đỏ |
| Test cũ đổi số (đổi hành vi có chủ đích) | Scan gửi 2 request mỗi town: `sync-towns.test.ts` 3 → 6 và 4 → 7; `auto-build.test.ts` 2 → 4 | — |

`render.updateChangesForCityMilitary` (subscriber của `MILITARY_UPDATED`) vẽ lại theo `cityId` được truyền, không theo town trên trang — đọc code, chưa đo.

Làm hỏng có chủ đích: 8 / 8 đỏ (lần đầu break "bỏ đường đọc trang" xanh vì đường này chưa có test; thêm test rồi đỏ). **Kiểm cả gói:** `npx vitest run`: 46 file, **1345 pass**; `npm run typecheck` exit 0; `prettier --check "src/**/*.ts" "build/**/*.ts"` sạch. Build hai userscript vào scratchpad (`vite build --outDir`): được; `dist/` không bị ghi đè. Bản người dùng build 13:07:20: `Sync: troops of town` 1 / 1 (Send Resources userscript / extension), `view === "cityMilitary" && typeof html` 1 / 1 (Empire Overview).

**Lỗi của mình:** phép đo bản đầu (phần 2); test board đỏ lần đầu ("1" thay vì 1250) vì fixture chưa đặt dấu phân cách hàng nghìn — không phải lỗi sản phẩm; ESLint **không chạy** (thiếu cấu hình dạng mới, chỉ in thông báo chuyển đổi) — "exit 0" lúc đó là của `tail`.

#### 4. Còn lại

- **Chưa thử trên game:** sau Scan, tab Military có đủ quân cho mọi town, đúng từng town không.
- HTML quân nằm trong entry nào: phép đo tìm theo mọi chuỗi trong câu trả lời, không ghi entry; board đọc `changeView`. Nếu sai chỗ, `parseCityMilitary` ném lỗi trước `updateUnits` — không ghi số sai.
- Thời gian Scan: số request gấp đôi; chưa đo trên game.
- jQuery: test chạy 4.1.0; `$(Document).find` trên 2.2.4 của userscript chưa thử.
- Có từ trước, không sửa: nếu Research Advisor đang mở lúc Scan, nhánh `updateTemplateData` đổi `view` thành `researchAdvisor` → câu trả lời Town Hall và quân của Scan bị bỏ qua, không báo.
- Phép đo `cityMilitary` đã đo xong — giữ hay bỏ khỏi Debug: chờ người dùng.

## 3. Phase 2 — UI

### Quyết định thiết kế: **không** gộp panel vào board

IkaEasy có một cửa sổ bốn tab (`tpl/dummy/empire/window.ejs`). Dự án này có hai bề mặt riêng:

- **Board Empire Overview** — đã ổn: kéo được, có tab (Resource / Build / Army / Settings / Help), dùng CSS của chính game.
- **Panel Send Resources** — `div#userscript`, ghim cứng ở `top:45px; left:635px`, **12 nút** xếp một hàng, toàn bộ style viết inline (`src/send-resources/ui/panel.ts`).

Gộp lại sẽ khiến Send Resources phụ thuộc Empire Overview trở lại — đúng thứ mà town cache được xây để gỡ bỏ. Thay vào đó: tách một widget cửa sổ dùng chung ra `src/core/ui/` cho cả hai.

| #      | Việc                                                                                                                                                                                                                                                                                                                                                                                                                  | Lấy mẫu từ                               |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 2.1 ✅ | `createWindow({ title, width })` — header / body / footer, kéo được, ESC đóng, `max-height` theo viewport, append vào `#container`, dùng class của game (`table01 dotted`, `tabmenu`)                                                                                                                                                                                                                                 | `js/helper/win.js`, `tpl/helper-win.ejs` |
| 2.2 ✅ | Thu panel còn một điểm mở cửa sổ đó, thay vì 12 nút dán đè lên game. **Từ 25/09 là nút cố định ở góc dưới trái** (`buildLauncher`), không phải mục trong menu trái: mục menu làm header không cập nhật (§2.C). **03/10:** lại là mục trong menu trái, **không có `expandable`** (class đó mới là thứ làm header hỏng, §2.M phần 1); nút góc chỉ còn dự phòng khi không có menu; cửa sổ nhớ đang mở/đóng (§2.M phần 2) | `addToLeftMenu` trong `js/utils.js`      |
| 2.3 ✅ | Nhóm điều khiển theo tính năng — đã làm thành sáu nhóm **Wine** / **Transport** / **Build** / **Queue** / **Account** / **Data** — thay vì một hàng phẳng                                                                                                                                                                                                                                                             | `tpl/dummy/empire/window.ejs`            |
| 2.4 ✅ | Dòng trạng thái sống: task đang chạy, độ dài queue, tàu rảnh, action point. Tàu rảnh + action point thêm 28/09 (§2.G)                                                                                                                                                                                                                                                                                                 | `#empire_sync` + overlay của tab         |
| 2.5 ✅ | Bỏ toạ độ pixel cứng; nhớ vị trí cửa sổ vào storage                                                                                                                                                                                                                                                                                                                                                                   | `settings.window`                        |
| 2.6 ✅ | Overlay "đang đồng bộ" + icon refresh xoay, thay vì im lặng. **04/10 (§2.T phần 2):** chỉ làm icon ↻ ở tiêu đề Town của 3 bảng, xoay khi Send Resources làm mới mọi town; không overlay                                                                                                                                                                                                                               | `.empire-tab-overlay`                    |
| 2.7 ⏸  | Cập nhật bảng **tăng dần** thay vì vẽ lại toàn bộ mỗi vài giây (mất vị trí scroll, nháy). **Người dùng 04/10: chỉ làm khi có lỗi cụ thể**                                                                                                                                                                                                                                                                             | CHANGELOG 4.0.0.0                        |
| 2.8 ✅ | Tooltip dùng chung: tồn kho / trần kho / sản lượng / % — thay cho `data-tooltip="dynamic"` của game. **04/10 (§2.T phần 7):** `dynamic` là tooltip của chính board và đã có phần lớn số liệu; chỉ thêm tooltip cho số tồn kho                                                                                                                                                                                         | `js/helper/tooltip.js`                   |

### Đã làm tới đâu

2.1 ở `src/core/ui/window.ts` (kéo được, ESC đóng, nhớ vị trí). 2.2–2.3 và 2.5 ở `src/send-resources/ui/panel.ts`: một nút cố định ở góc dưới trái (`buildLauncher`) mở cửa sổ, sáu nhóm **Wine / Transport / Build / Queue / Account / Data**, vị trí lưu theo tài khoản. Ban đầu là một mục trong `.menu_slots`; đã bỏ ngày 25/09 vì chính mục đó làm header của game ngừng cập nhật (§2.C). **03/10: mục menu trở lại**, lần này **không có class `expandable`** — đo trên game: chính class đó làm header hỏng (§2.M phần 1). Nút góc chỉ hiện khi trang không có `.menu_slots`. Từ 03/10 cửa sổ cũng nhớ đang mở hay đóng qua các lần tải trang, lần đầu thì mở (§2.M phần 2).

**2.4 xong (28/09, §2.G).** Footer có task đang chạy, độ dài queue, số tàu rảnh (thương thuyền + freighter) và action point (`setTransferInfo`).

**2.6–2.8 nằm ở board Empire Overview**, nên chờ câu hỏi 2 ở mục 6. **04/10: người dùng trả lời "có"** (§2.T phần 1): **2.6 xong** (icon ↻ xoay khi đồng bộ, §2.T phần 2), **2.8 xong ở mức rút gọn** (tooltip trên số tồn kho — phần còn lại board đã có, §2.T phần 7), **2.7 chỉ làm khi có lỗi cụ thể** (nháy, mất vị trí cuộn).

**Cố ý không lấy:** templater EJS. Dự án đã có TypeScript và template literal; thêm một engine template nữa chỉ tăng bề mặt bảo trì mà không được gì.

---

## 4. Phase 3 — đối chiếu tính năng

Bảng dưới là **toàn bộ** tuỳ chọn người dùng của IkaEasy V4 (`lang/en.js`, dòng 103–153), đặt cạnh những gì dự án này đã có.

Cột **Build** cho biết tính năng chạy được ở đâu: `US` = userscript (Edge), `EXT` = extension (Chrome), `cả hai`.

### 4.1 Đã có — không cần làm gì

| Tính năng IkaEasy               | Ở dự án này                                                        |
| ------------------------------- | ------------------------------------------------------------------ |
| Empire overview — Resources     | Tab Resource của board                                             |
| Empire overview — Buildings     | Tab Build                                                          |
| Empire overview — Military      | Tab Army                                                           |
| Hàng đợi xây dựng               | Auto Build + task queue (của ta còn bền hơn: retry/defer, lưu đĩa) |
| Chi tiết sản lượng trong thành  | `resource-production.ts` (các span `rp*` ở thanh trên)             |
| Tính hàng cho Barbarian Village | `barbarian.ts`                                                     |
| Ẩn quảng cáo / premium / ...    | Các setting của Empire Overview (`newsTicker`, `birdSwarm`, ...)   |
| Hotkey đổi thành phố            | `render.ts` (Shift+1..5, Q/W/E, Space)                             |
| Tự nhận daily bonus             | Setting `dailyBonus`                                               |

### 4.2 Nên thêm — xếp theo giá trị trên công sức

| #    | Tính năng                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Build       | Cần gì trước                 |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | ---------------------------- |
| A ✅ | **Nút ±500 / +1k / +5k / +50k trên form transport.** Rẻ nhất trong bảng, dùng mỗi lần gửi tay. `tpl/transport-buttons.ejs`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | cả hai      | —                            |
| B ✅ | **Xem và sửa queue.** `TaskQueue` đã có `removeById` / `replaceById` / `moveToBack` dựa trên id — đúng để sửa khi đang chạy. UI hiện tại là **một dòng text** (`describeCurrentTransfer`). Không xem được còn bao nhiêu lệnh, không xoá được lệnh sai, không đổi thứ tự. API có rồi, chỉ thiếu mặt.                                                                                                                                                                                                                                                                                                                          | cả hai      | —                            |
| C ✅ | **Cảnh báo hết rượu.** `empireStore` đã mang `wineCurrent` + `wineConsumption` mọi town → "còn mấy giờ" là phép tính trên dữ liệu đang có. Tô đỏ town dưới ngưỡng.                                                                                                                                                                                                                                                                                                                                                                                                                                                           | cả hai      | —                            |
| D ✅ | **Chỉ báo kho đầy.** Sọc chéo đỏ/cam trên progress bar khi chạm trần. Thuần CSS, bê gần nguyên từ `css/empire-resources.css`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | cả hai      | —                            |
| E ✅ | **Nút nâng cấp nhanh ngay trong tab Build.** Ta có tab Build nhưng phải mở từng thành phố mới nâng được. `js/helper/buildingUpgrade.js` + `tpl/dummy/empire/other/building.ejs` **✅ 04/10 (§2.T phần 6):** nút ▲ ở ô `upgradable`, gửi thẳng link của nút Upgrade lấy từ view công trình; mỗi lần bấm lưu response cho Bug Report. **04/10 tối (§2.V):** người dùng thử — ô không chuyển sang đang nâng cấp; sửa bằng tải lại town sau khi thành công, chưa thử lại.                                                                                                                                                        | cả hai      | Phase 1                      |
| F ⬜ | **Kéo-thả chuyển tài nguyên giữa các thành phố.** Kéo một dòng town thả lên town khác → mở form transport điền sẵn. `js/page/modules/empire/resources.js:220` **Người dùng 04/10: không làm lúc này** (board đã có nút transport mỗi hàng; giá trị thêm thấp).                                                                                                                                                                                                                                                                                                                                                               | cả hai      | Phase 1                      |
| G ⬜ | **Kéo-thả điều quân / hạm đội.** Tương tự F nhưng cho tab Army. **Người dùng 04/10: không làm lúc này.**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | cả hai      | Phase 1, F                   |
| H ✅ | **Khoá đồng bộ giữa nhiều tab.** Hiện **chưa có gì** ngăn hai task runner ở hai tab cùng lái một tài khoản và gửi trùng. `js/helper/syncLock.js`                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | cả hai      | —                            |
| I ⬜ | **Tab Espionage.** Số điệp viên rảnh theo thành phố, đang phái đi đâu, mục tiêu. Ta không có gì tương đương. `js/page/modules/empire/espionage.js` **Người dùng 04/10: không làm lúc này.**                                                                                                                                                                                                                                                                                                                                                                                                                                  | cả hai      | Phase 1                      |
| J ✅ | **Thông báo desktop**: xây xong, sắp xong, transport đã tải / đã đến / đã về, tuyển quân xong. Đây là thứ biến script thành công cụ chạy nền thật sự. **✅ 04/10 (§2.T phần 5):** 4 loại — xây xong, tàu tới, rượu sắp hết, task bị bỏ — mỗi loại một checkbox; `Notification` của trang, chỉ khi tab còn mở. Chưa thử trên game.                                                                                                                                                                                                                                                                                            | xem ghi chú | Phase 1                      |
| K ✅ | **Cấp công trình hiện ngay trên city view** — khỏi rê chuột từng cái. `option.city_details` **✅ 04/10 (§2.T phần 4):** nhãn `12` / `12→13` trên mỗi công trình. Chưa thử trên game.                                                                                                                                                                                                                                                                                                                                                                                                                                         | cả hai      | —                            |
| L ⬜ | **Chọn tàu chở tự động cho Barbarian Village.** Ta mới _hiển thị_ số tàu cần (theo sức chứa merchant ship đã Calibrate từ §2.F, trước đó hard-code 520); họ _chọn_ luôn, dùng đúng cấp nâng cấp Workshop. **Người dùng 04/10: làm khi có capture** form tấn công Barbarian Village. **25/11 (§2.AP): có capture; người dùng — không làm, cần chiến thuật nên để người chơi tự điền.**                                                                                                                                                                                                                                                                                                                                          | cả hai      | —                            |
| M ⬜ | **Tìm đảo theo tham số ở world view.** `js/page/modules/worldmap-islandSearch.js` **Người dùng 04/10: không làm lúc này.**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | cả hai      | —                            |
| N ⬜ | **Chi tiết đảo ở island view** — action point, chủ tàu, thông tin thành phố/mỏ. **Người dùng 04/10: không làm lúc này.**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | cả hai      | —                            |
| O ⬜ | **Ghi chú (notes).** Lưu trong IndexedDB theo server. `js/page/modules/notes.js` **Người dùng 04/10: chưa cần** (game đã có sổ ghi chú; O không tự động hoá gì).                                                                                                                                                                                                                                                                                                                                                                                                                                                             | cả hai      | —                            |
| P ⬜ | **Chặn phá nhầm thuộc địa không di dời được.** Một hộp xác nhận, tránh mất trắng một thành phố. **Người dùng 04/10: làm khi có capture** màn phá thuộc địa (nút và form). **25/11 (§2.AP): bỏ** — capture cho thấy game đã bắt nhập chữ xác nhận (captcha) trước khi phá.                                                                                                                                                                                                                                                                                                                                                                                                                                                    | cả hai      | —                            |
| Q ⬜ | **Nút trả lời nhanh / xử lý hiệp ước trong Diplomacy.** **Người dùng 04/10: không làm lúc này.**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | cả hai      | —                            |
| R ◐  | **Kiểm tra bản mới.** Ta không có cơ chế cập nhật nào — Tampermonkey cần `@updateURL`/`@downloadURL`, extension cài tay thì không có gì. **◐ 04/10 (§2.T phần 3):** bỏ `CheckForUpdates` của board — nó trỏ tới script gốc trên greasyfork (id 764). Kênh cập nhật riêng cần URL công khai: chờ người dùng.                                                                                                                                                                                                                                                                                                                  | cả hai      | —                            |
| S ✅ | **Auto Wine: làm tròn lượng gửi theo sức chứa tàu.** `distributeWine` chia tới từng đơn vị, nên một chuyến 621 rượu tốn 2 thương thuyền (620/tàu trên server đang test). Làm tròn theo bội số của `ship-capacity.ts` để đỡ tốn tàu, nhất là khi tàu rảnh đang thiếu; phần dư giữ lại town nguồn. **✅ 04/10 (§2.S phần 1, commit `b2e9084`):** phần ≥ 1 tàu làm tròn xuống theo tàu nguyên; phần < 1 tàu gửi nguyên.                                                                                                                                                                                                         | cả hai      | 2.A                          |
| T ✅ | **Auto Wine: tính rượu tiêu hao trong lúc chở.** Tới lúc hàng cập bến, town nhận đã uống thêm `consume × thời gian di chuyển`, nên mức giờ thực tế thấp hơn `targetHours`. Cần thời gian di chuyển giữa hai town — Send Resources hiện chưa đọc con số này ở đâu cả. **✅ 04/10 (§2.S phần 2, commit `b2e9084`):** thời gian bốc hàng + đi biển ghi theo tuyến khi gửi thật; Auto Wine chia theo tồn kho lúc tàu tới.                                                                                                                                                                                                        | cả hai      | 2.A                          |
| U ◐  | **Chi phí và thời gian nâng cấp đúng với game.** Đề xuất 29/09 là công thức; **01/10 đổi hướng: giữ bảng `Constant`, nạp lại số của chính game** (trang Help > building details). Đã nạp chi phí, thời gian, hiệu ứng và `maxLevel` logic; công thức giảm giá đã áp (tối đa 64%). **03/10:** thời gian tính thêm buff server và Chronos' Forge, làm tròn tới giây (§2.M phần 3). Còn: cấp vượt quá số cấp trang Help liệt kê. Ghi chú về U bên dưới. **04/10 (§2.U):** thêm 704 cấp > 50 từ trang Help của s303 (thời gian × 2, chi phí ÷ 0,86). Còn thiếu: 5 công trình không có trong s303 và các cấp quá cửa sổ đã crawl. | chỉ board   | nguồn số cho cấp > 50        |
| V ◐  | **Hiệu ứng của research tính đúng với game.** Người dùng đề xuất 01/10, bốn điểm: giảm chi phí xây dựng, giảm chi phí vàng cho scientist, dân số tối đa, hài lòng. Hiện trạng: ghi chú về V bên dưới (17/10: đã ghi công thức hiện tại của ba điểm còn lại và danh sách số liệu cần thu thập). **25/11 (§2.AP): số liệu lấy bằng Crawl Research; ba điểm còn lại khớp game trên 1 account.**                                                                                                                                                                                                                                                                                                                                                                                                                        | chỉ board   | chi tiết (người dùng sẽ ghi) |

**Đã làm: A, B, C, D, E, H, J, K, S, T; R ở mức tối thiểu.** D và H ghi ở §2.G; S và T ở §2.S; E, J, K, R ở §2.T. **Người dùng chọn 04/10** (câu hỏi 3): P, L làm khi có capture; F, G, I, M, N, Q không làm lúc này; O chưa cần. **25/11 (§2.AP):** có capture của cả hai — L không làm (người chơi tự điền), P bỏ.

- **A** — `src/send-resources/features/transport-buttons.ts`. Khác plan một điểm có chủ đích: các bước **không** cố định 500/1k/5k/50k mà là **bội số của sức chứa đo được** (`ship-capacity.ts`). Con số của IkaEasy là một/hai/mười/ trăm tàu ở sức chứa gốc 500; nâng cấp cargo xong là chúng hết tròn. Trên server đang test, một thương thuyền chở 620 và một freighter 53.000.
- **B** — `src/send-resources/ui/queue-view.ts`. Mỗi dòng mang `id` của task (sửa theo danh tính, không theo vị trí), đánh dấu task đang chạy, có nút hoãn và xoá từng dòng.
- **C** — tính toán ở `features/wine-warning.ts`, hiển thị trong nhóm Wine của panel (`ui/panel.ts`). Khi chưa có số liệu nào thì nói thẳng là chưa có, thay vì báo mọi town đều ổn — hai chuyện đó không giống nhau.

**Ghi chú về U (chi phí và thời gian nâng cấp).**

**Cập nhật 01/10 — đã nạp số của game vào `Constant.BuildingData`.** Commit `c38dca4` (nút crawl `6ed66c6`), lúc viết chưa push; sau đó đã push (kiểm 17/10: `origin/refactor` = `772a055`), chưa thử trên game. `dist/` do người dùng build lúc 01/10 02:23 đã có (đã grep: số mới của Academy, trần 50% trong `modelWineConsumption`, nút Crawl Building).

- **Nguồn.** Wiki (fandom) đã cũ; game đổi cả đường cong chi phí (3.795/3.900 ô lệch, nhiều ô lệch trên 100%). Số mới lấy từ dialog Help > building details của game (`?view=buildingDetail&buildingId=N&helpId=1`), server `s800-en`, bằng nút tạm **Crawl Building** trong nhóm Data của panel Send Resources (`send-resources/features/building-help-crawler.ts` — gỡ khi xong việc). 33 file thô, mỗi công trình một file, ở `docs/wiki/building-help-<class>-<id>.json`; `docs/wiki/mapping.txt` là bảng icon → tài nguyên (người dùng cung cấp). Class của 33 công trình trùng đúng 33 key của `BuildingData`, `buildingId` cũng trùng.
- **Đã nạp:** `wood`/`wine`/`marble`/`glass`/`sulfur` (crystal của game = `glass`), `time`, `maxLevel`, và các field hiệu ứng đã có sẵn: `academy.maxScientists`, `warehouse.capacity`, `dump.capacity`, `tavern.wineUse`/`basicBonus`/`wineBonus`, `museum.basicBonus`, `port.loadingSpeed`. Không đụng: `tavern.wineUse2` (server `s202`), `townHall.actionPointsMax` (game không có cột này). Các cột hiệu ứng khác của game (units "allows:", Diplomacy Points, Priests, Loading Speed của Trading Post...) không có field tương ứng nên chưa lấy.
- **Thời gian giờ là bảng, không còn công thức.** `time` là mảng giây theo cấp (index = cấp hiện tại, như chi phí); `getUpgradeCost` đọc `time[level] || 0`. Số lấy từ chữ game hiển thị, nên từ khoảng cấp 9 chỉ chính xác tới đơn vị thứ hai (ví dụ `1M 22D` mất phần giờ). **Đo được, không đoán:** `1M` = 30 ngày (công thức chính xác của Academy khớp 10/10 cấp có tháng chỉ với 30), `1Y` = 365 ngày (Chronos' Forge khớp 50/50 cấp với 365, lệch 5 cấp với 360). ✅ 04/10 (§2.P): đã sửa thành 30 ngày ở cả `core/format.ts` lẫn `empire-overview/utils.ts`. Trước đó: `core/format.ts` (`TIME_FACTORS`) tính `M` = 2.520.000 s ≈ 29,17 ngày — sai theo số đo này, chưa sửa (ngoài phạm vi).
- **✅ Giảm thời gian (03/10, §2.M phần 3).** `getUpgradeCost` tính `round(giây gốc × (1 − buff server) × 0,8^cấp Chronos' Forge × (1 + chính thể))` × 1000. Buff nhập theo tài khoản trong bảng Account của Send Resources; Forge chỉ áp trong town của nó, trừ chính nó.
- **`maxLevel` là max logic, không phải trần của game.** Game đã bỏ giới hạn cấp. `maxLevel` = cấp mà hiệu ứng ngừng tăng, theo mô tả hoặc bảng của trang Help; không nêu thì `0` (không có max). `isMaxLevel` = `maxLevel > 0 && cấp >= maxLevel`. Công trình đạt max vẫn tô xám như cũ và vẫn bấm được để nâng.

  | Công trình                                                | maxLevel | Căn cứ                                                                            |
  | --------------------------------------------------------- | -------- | --------------------------------------------------------------------------------- |
  | carpentering, architect, optician, fireworker, vineyard   | 50       | "reduced by 1% ... up to a maximum of 50%"                                        |
  | forester, stonemason, glassblowing, winegrower, alchemist | 70       | "increases ... by 2% ... up to a maximum of 140%"                                 |
  | palace                                                    | 20       | "an additional town" mỗi cấp, "a total of 21 towns"                               |
  | blackMarket                                               | 25       | bảng: thuế chạm sàn 1% ở cấp 25 (đơn vị cuối mở ở cấp 23)                         |
  | shrineOfOlympus                                           | 21       | bảng: "Blessed Cities" đạt 21 ở cấp 21 rồi đứng yên                               |
  | còn lại                                                   | 0        | mô tả không nêu. Sea Chart Archive nói trần 90% nhưng không nói mỗi cấp bao nhiêu |

- **◐ 04/10 — đã thêm cấp > 50 từ trang Help của s303 (§2.U):** 704 cấp ở 28 công trình, thời gian × 2 (s303 xây nhanh gấp đôi), chi phí ÷ 0,86 (s303 hiển thị sau 14% research của tài khoản). Đo trên các cấp trùng với s800: 696/696 ô thời gian, 1.640/1.640 ô chi phí. Đoạn dưới là hiện trạng trước 04/10, giữ lại; phần còn thiếu nay ở §2.U phần 4.
- **⏸ (trước 04/10) Còn thiếu — cấp vượt quá số cấp trang Help liệt kê** (51+; Palace và Governor's Residence 31+). Trang Help chỉ in 50 (hoặc 30) cấp dù game không giới hạn. Người dùng chọn **để trống**, sẽ tìm cách bổ sung sau. Hệ quả hiện tại: chi phí và thời gian của các cấp đó ra `0` (`|| 0` có sẵn), nên công trình ở đó bị tô "có thể nâng" và tooltip ghi 0; sức chứa warehouse/depot và `basicBonus` của tavern/museum ở các cấp đó tính `0` (đã thêm `|| 0` để không ra `NaN`). Trước đây bảng cũ có số tới cấp 61–87 tuỳ công trình.
- **✅ Công thức giảm giá (01/10, người dùng cung cấp).** Bảng là **số gốc** của game; `getUpgradeCost` trừ một lần, cộng dồn, không nhân chồng: Pulley 2% + Geometry 4% + Spirit Level 8% + công trình giảm giá 1%/cấp **tối đa 50%** (`REDUCTION_BUILDING_MAX_PERCENT` trong `core/ikariam/model.ts`) — tổng tối đa 64%. Carpenter → wood, Wine Press → wine, Architect → marble, Optician → crystal, Firework Test Area → sulfur. Làm tròn giữ `Math.round` như cũ (người dùng chưa nói cách làm tròn; một điểm trong bảng wiki cũ — Academy cấp 1, Pulley: 64 × 0,98 = 62,72 hiện 62 — gợi ý game làm tròn xuống, chưa kiểm). Đã chạy thử trên Academy cấp 50: 0,86 / 0,76 (Carpenter 10) / 0,36 (Carpenter 50 và 60). Chưa có test trong repo. Wine Press giảm **rượu tiêu thụ** của Tavern cũng đã có trần 50% (01/10) — xem "Phạm vi của 5 công trình giảm giá" trong ghi chú về V.
- **Đã thử công thức, bỏ theo yêu cầu.** Từ số game, Academy khớp chính xác: wood `floor(5·L·e^(0.292757·L)) + 28` (50/50), crystal `floor(5·L·e^(0.32156·L)) + 100` (46/46), thời gian `floor(105·L·e^(k·L)) − 98` với k ≈ 0.15617. Có thể hữu ích nếu cần suy ra cấp > 50.

Hiện trạng trước 01/10, đọc từ code ngày 29/09 (giữ lại để đối chiếu):

- **Chi phí là bảng.** `Constant.BuildingData[tên].wood / glass / marble / sulfur / wine` (`empire-overview/constants.ts`, từ dòng 1285) là mảng số theo từng cấp, hoặc `0` cho loại không cần. `getUpgradeCost` (`empire-overview/models/building.ts:114-194` lúc đó; 22/10 là dòng 149–217) lấy phần tử ở `level = _level + isUpgrading`; cấp vượt độ dài mảng thì `|| 0`, tức **chi phí 0, không báo gì**.
- **Giảm giá cộng dồn rồi làm tròn:** nghiên cứu Pulley −2%, Geometry −4%, Spirit Level −8%, cộng thêm −1%/cấp của công trình giảm giá tương ứng (Carpenter → wood, Architect → marble, Optician → glass, Firework Test Area → sulfur, `vineyard` → wine). Phép cộng dồn và việc `vineyard` giảm chi phí wine đều là **chép từ bản gốc, chưa kiểm** trên game.
- **Thời gian đã là công thức, nhưng tham số cứng:** `round(a / b · c^(level+1) − d) · 1000 · (1 + GovernmentData[chính thể].buildingTime)`, với `time: { a, b, c, d }` riêng cho từng công trình. Tooltip chia thêm 3 cho server tốc độ, nhưng chỉ nhận ra `s201`/`s202` (cứng trong `render.ts`, `serverTyp`).
- **Dùng ở ba chỗ:** tooltip của tab Build (`render.ts`, `getBuildingTooltip`), tô màu "đủ tài nguyên để nâng" (`isUpgradable`, `render.ts:2785` lúc đó; 22/10 định nghĩa ở `models/building.ts:245`, dùng ở `render.ts:3093` và `:3101`), và trừ tài nguyên dự kiến khi bấm nâng (`subtractUpgradeResourcesFromCity`). Send Resources và Auto Build không dùng.

**Đã chọn (29/09): hướng 1, công thức.** Người dùng có sẵn nguồn công thức và sẽ cung cấp sau; chưa bắt đầu cho tới khi có. Hướng 2 ghi lại để tham khảo.

Hai hướng đã cân nhắc:

1. **Công thức theo từng công trình** (ý của người dùng). Cần một nguồn công thức đáng tin: nguồn nào, dạng gì (ví dụ `a · b^level` làm tròn), và hệ số lấy ở đâu. Kiểm chứng: so với bảng hiện có ở **mọi** cấp (bảng là dữ liệu duy nhất đang có), rồi so vài công trình với số game hiển thị.
2. **Đọc số thật từ game**, như IkaEasy V4 (`js/helper/buildingUpgrade.js`): gọi ajax view của công trình, đọc `#buildingUpgrade ul.resources > li`. Số đó đã trừ mọi giảm giá nên không cần tự tính, nhưng tốn một request mỗi công trình (IkaEasy cache theo `thành phố:vị trí:cấp`). IkaEasy chỉ đọc chi phí, không đọc thời gian; thời gian ở view đó **chưa được capture**. Có thể kết hợp: số thật khi đã đọc, công thức khi chưa.

Việc này nằm ở board, nên cũng chạm câu hỏi 2 ở §6. Trước khi làm, cần một capture `#buildingUpgrade` (chi phí + thời gian) của vài công trình ở cấp đã biết, để có số thật mà đối chiếu.

**Ghi chú về V (hiệu ứng của research).** Người dùng sẽ cải thiện bốn điểm dưới đây; **chi tiết người dùng sẽ ghi sau — chưa làm gì cho tới khi có.** *(25/11: đã đo bằng Crawl Research thay cho việc người dùng ghi — xem "Kết quả 25/11" bên dưới.)* Hiện trạng đọc từ code ngày 01/10, bản port giống hệt legacy:

- **Board chỉ biết research nào đã nghiên cứu, không biết hiệu ứng của nó.** `parseResearchAdvisor` (`empire-overview/game-api.ts`) chỉ chạy khi người chơi tự mở Research Advisor, đọc `currResearchType` trong JSON `new_js_params` / `load_js.params` của `updateTemplateData`, và từ mỗi mục chỉ lấy id (`aHref`), level (`"(N)"` trong tên → `N − 1`, không có thì `liClass === "explored"` → 1) và tên. Lưu ở `globalData._research.topics`, đọc bằng `getResearchTopicLevel(id)`. JSON đó còn gì khác thì **chưa capture**.
- **Mọi hiệu ứng là số cứng trong code:**

  | Điểm cần cải thiện               | Research                                                                                         | Code hiện tại                                                        | Ở đâu                                              |
  | -------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- | -------------------------------------------------- |
  | ✅ Giảm chi phí xây dựng (01/10) | Pulley −2%, Geometry −4%, Spirit Level −8% + công trình giảm giá tối đa 50%                      | cộng dồn, tối đa 64%, trừ trên số gốc — ghi chú về U                 | `models/building.ts`, `getUpgradeCost`             |
  | Giảm chi phí vàng cho scientist  | Letter Chute                                                                                     | `6 + GovernmentData.researcherCost − LetterChute × 3` vàng/scientist | `models/city-research.ts`, `_researchCostModifier` |
  | Dân số tối đa                    | Well Construction +50, Utopia +200, Holiday +50, Economic Future +20/cấp                         | cộng thêm vào dân số tính từ Town Hall                               | `models/city.ts`                                   |
  | Hài lòng                         | Holiday (2080) ×25, Economic Future (2999) ×10, Well Construction (3010) ×50, Utopia (2120) ×200 | cộng vào `r.research`                                                | `models/city.ts`, `_getSatisfactionData`           |

**Công thức hiện tại của ba điểm còn lại (đọc lại từ code 17/10, bản port giống legacy; chưa điểm nào được đối chiếu với game, và không có test nào cho ba hàm này — chưa grep hết, lần đọc không thấy).**

*1. Vàng của scientist* — `models/city-research.ts`, `_researchCostModifier`:

```
vàng mỗi scientist = (6 + researcherCost của chính thể − 3 × cấp Letter Chute (3110)) × serverTyp
vàng mỗi giờ       = số scientist × vàng mỗi scientist
```

- `researcherCost` bằng 0 ở mọi chính thể trừ một chính thể có giá trị 1 (chưa tra tên). `serverTyp` = 3 trên server `s201`/`s202`, còn lại 1.
- Số scientist lấy từ game, hoặc suy ngược từ chi phí nếu chi phí mới hơn lần cập nhật số scientist.
- Cùng file có phần điểm nghiên cứu sinh ra: Paper +2%, Ink +4%, Mechanical Pen +8%, Scientific Future +2% (mỗi cấp, tính trên scientist không bị tham nhũng), cộng hàng văn hóa nhân hệ số chính thể. Người dùng không nhắc tới phần này.

*2. Dân số tối đa* — `models/city.ts`, `_getMaxPopulation`:

```
cơ bản = floor(10 × cấp Town Hall^1,5) × 2 + 40        (0 nếu không có Town Hall)
+ 50   nếu có Well Construction (3010) VÀ (town có Palace HOẶC chỉ có 1 town)
+ 200  nếu có Utopia (2120) VÀ town có Palace
+ 50   nếu có Holiday (2080), mọi town
+ 20 × cấp Economic Future (2999)
```

Well Construction, Utopia và Holiday chỉ xét **có / không** (cấp > 0); chỉ Economic Future nhân theo cấp.

*3. Hài lòng* — `models/city.ts`, `_getSatisfactionData`, tổng của:

| Phần | Cách tính |
| ---- | --------- |
| Thành phố | cố định 196 |
| Museum | 50 × số hàng văn hóa + `basicBonus[cấp museum]` (0 nếu không có museum hoặc quá bảng) |
| Chính thể | `happiness` + `happinessWithoutTemple` nếu town không có Temple |
| Tavern | `basicBonus[cấp tavern]` + `wineBonus` ứng với mức rượu tiêu thụ (so với bảng `wineUse`, sai số 1; mức tiêu thụ đã cộng lại phần Wine Press giảm) |
| Research | 25 × Holiday (2080) + 10 × Economic Future (2999) + 50 × Well Construction (3010) nếu có Palace hoặc chỉ có 1 town + 200 × Utopia (2120) nếu có Palace |
| Priest | `priest × 500 / dân số tối đa × happinessBonusWithTempleConversion`, tối đa 150 |

Dân số được dự báo (`projectPopData`): `happiness = (1 − tham nhũng) × tổng − dân số`; dân số tiến dần tới đó theo `1 − e^(−giờ/50)`, chặn ở dân số tối đa; tăng trưởng = `happiness × 0,02 × serverTyp`.

**Chỗ đáng nghi, cần đối chiếu với game khi người dùng có số liệu:**

- Well Construction (3010) và Utopia (2120) dùng cho **cả** dân số tối đa lẫn hài lòng, nhưng ở dân số tối đa tính "có / không", ở hài lòng thì **nhân theo cấp** (×50, ×200). Chưa biết game tính đúng như vậy không.
- Dòng research của hài lòng cộng 50 × Well Construction khi chỉ có 1 town rồi trừ lại đúng số đó khi town vừa có Palace vừa là town duy nhất: kết quả có thể đúng nhưng chép từ bản gốc, chưa kiểm.
- Hệ số 3 theo server `s201`/`s202`, hằng 196, các hệ số 0,02 / 0,04 / 0,08 và 0,02 của tăng trưởng đều là số cứng chép từ bản gốc.
- Với `s202`, hiệu ứng rượu của tavern dò bảng `wineUse2` (hài lòng), còn chỗ khác chỉ dò `wineUse` (§2.I mục 2).
- Cấp quá bảng help cho 0 (tavern, museum) — sau §2.U đã có số tới cấp 51+ cho phần lớn công trình, nhưng chưa phải tất cả.

**Cần người dùng thu thập (người dùng nói sẽ bổ sung sau; chưa làm gì cho tới khi có):**

```
Vàng scientist : số scientist, vàng/giờ thực tế game hiển thị, cấp Letter Chute, chính thể, server
Dân số tối đa  : dân số tối đa game hiển thị ở vài town (có / không Palace, 1 town / nhiều town) kèm cấp Town Hall và các research đã nghiên cứu
Hài lòng       : bảng phân rã hài lòng game hiển thị (thành phố, museum, chính thể, tavern, research, priest) cho vài town, kèm cấp Museum/Tavern, rượu, số priest
Research       : cấp hiện tại của Holiday, Economic Future, Well Construction, Utopia, Letter Chute
```

Cách đối chiếu đề xuất: với mỗi town, so từng phần game hiển thị với `_getSatisfactionData` (và dân số tối đa, vàng scientist); phần nào lệch thì mới sửa đúng phần đó. Không đổi công thức trước khi có số game để so.

**Kết quả 25/11 (§2.AP), account Arthas Menethil, 6 town, Technocracy, 1 Palace, không Temple:** dân số tối đa khớp 6/6 (Well Construction, Utopia, Relaxation holiday đã nghiên cứu, Economic Future cấp 1); vàng scientist 4 = 6 + 1 − 3 × Letter Chute (1), khớp Finances; hài lòng khớp từng phần — tavern, phục vụ rượu, museum, hiệp ước, research +35, capital +250 **chỉ ở town có Palace** (dòng đó `invisible` ở town khác). **Không sửa gì.** Hai điểm đáng nghi ở trên (Well Construction / Utopia "có / không" ở dân số, "nhân theo cấp" ở hài lòng) chưa phân biệt được: cả hai chỉ có cấp 1. Chưa có số: priest, malus của chính thể, chính thể khác.

**Phạm vi của 5 công trình giảm giá** (người dùng cung cấp 01/10). Mỗi công trình giảm 1%/cấp, tối đa 50%, cho **mọi** chỗ trong town dùng tài nguyên của nó, không chỉ xây dựng. Trần 50% là `REDUCTION_BUILDING_MAX_PERCENT` trong `core/ikariam/model.ts`, dùng chung cho cả hai script.

| Công trình         | Giảm    | Áp cho                                                                 | Code hiện tại                                                                                                                                                                                                                                                                                                                                     |
| ------------------ | ------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Carpenter          | wood    | Building, Units (Generals), Ships (Generals)                           | Building ✅. Units/Ships: code không tính chi phí quân và tàu                                                                                                                                                                                                                                                                                     |
| Architect          | marble  | Building                                                               | ✅                                                                                                                                                                                                                                                                                                                                                |
| Optician           | crystal | Building, Units, Ships, Improvements (Workshop), Experiments (Academy) | Building ✅. Còn lại: code không tính                                                                                                                                                                                                                                                                                                             |
| Firework Test Area | sulfur  | Building, Units, Ships                                                 | Building ✅. Units/Ships: code không tính                                                                                                                                                                                                                                                                                                         |
| Wine Press         | wine    | Building, Units, Tavern                                                | Building ✅. **Tavern ✅ 01/10**: trần 50% ở `modelWineConsumption` (`core/ikariam/model.ts` — Auto Wine, town cache, span sản lượng) và 3 chỗ trong `empire-overview/models/city.ts` (`updateCityDataFromAjax`, `tavernlevel`, `_getSatisfactionData`, qua `winePressSavingPercent`). Trước đó tính `cấp/100` không trần. Units: code không tính |

"Code không tính" nghĩa là không có gì để sửa hôm nay: `Constant.UnitData` chỉ có `baseTime` và `baseCost`, không có chi phí tài nguyên của quân/tàu, và code không có phần nào về cải tiến Workshop hay thí nghiệm Academy. Nếu sau này thêm, phải áp giảm giá theo bảng này.

**Ghi chú về J (thông báo).** **✅ Làm 04/10 (§2.T phần 5).** **Sửa 04/10:** câu "extension đã khai `"permissions": ["notifications", "alarms"]`" dưới đây **sai** — manifest (`build/build-extension.mjs`) chỉ có `host_permissions`; có lẽ nhầm sang manifest của IkaEasy. Bản đã làm dùng `Notification` của trang cho cả hai bản build. Nguyên văn cũ: ~~Extension đã khai `"permissions": ["notifications", "alarms"]` nên làm được đầy đủ, kể cả khi tab game không ở trước mặt.~~ Bản userscript chỉ dùng được `Notification` API của trang và cần người dùng cấp quyền — nhắc được khi tab còn mở, không nhắc được khi đã đóng. Nên coi đây là tính năng **ưu tiên cho bản extension**, userscript làm mức rút gọn.

### 4.3 Cố ý không lấy

| Tính năng                            | Vì sao                                                                                                                                                                                          |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Anti-Captcha cho Pirate Fortress     | Captcha ở đó tồn tại chính là để chặn tự động hoá. Nối vào dịch vụ giải captcha trả phí để vượt qua là chuyện khác hẳn phần còn lại của dự án, và dễ dính án phạt tài khoản. Không khuyến nghị. |
| Cinema floating player               | Không liên quan tới quản lý đế chế.                                                                                                                                                             |
| Tích hợp IkaLogs                     | Dịch vụ bên thứ ba; đẩy dữ liệu trận đánh ra ngoài. Nếu muốn thì nên là quyết định riêng, không gộp vào đợt này.                                                                                |
| Templater EJS                        | Đã có TypeScript + template literal.                                                                                                                                                            |
| `chrome.storage` thay `localStorage` | Sẽ phá tính năng export/import và khiến hai bản build lệch nhau.                                                                                                                                |

---

## 5. Thứ tự đề xuất

```
✅ TRƯỚC HẾT   §2.A                   cảng biển — sửa 04/10 (§2.O phần 4), người dùng thử: tạm ok (§2.Q)

✅ Phase 1   1.1 → 1.5              nền móng AJAX (1.4 xong 02/10, §2.L)
✅ Phase 2   2.1 → 2.5, 2.6, 2.8    cửa sổ dùng chung + panel; board: ↻ đồng bộ, tooltip số tồn kho (04/10, §2.T)
✅ Đợt rẻ    A, B, C                nút transport, xem queue, cảnh báo rượu
✅ 28/09     D, H, 2.4, log backToCity   (§2.G)
✅ 02/10     §2.K, §2.L             ↑/↓, Start Auto Wine, tồn kho, runner theo timer, chuỗi, 1.4
✅ 03/10     §2.M                   mục menu trái (không `expandable`); panel nhớ mở/đóng; thời gian xây: buff server (✎/✓), Chronos' Forge, làm tròn giây — commit `7ed3a85`
✅ 03/10     §2.N, §2.D             Bug Report lưu file JSON (+ gameData, xoá sau khi lưu); `createPopup` đặt tên; hết báo nhầm `[tên, null]` — commit `32fe3ba`
✅ 03–04/10  §2.O                   runner bỏ task lỗi được (console.error); câu lỗi không số giây; Bug Report kèm log; cảng biển — commit `32fe3ba`
✅ 04/10     §2.P                   bảy việc nhỏ (nhãn, Close, needingShip, tháng 30 ngày, ▶, Warning wine, Space) — commit `32fe3ba`
✅ 04/10     §2.R                   queue và bảng Transport Settings tối đa 10 hàng rồi cuộn; nút Close của Auto Build Settings có lại — commit `32fe3ba`
✅ 04/10     §2.S                   S (tàu nguyên), T (rượu uống trên đường), bốn việc nhỏ — commit `b2e9084`; `barbarian.ts` của người dùng — `3f8a51b`
✅ 04/10     §2.T                   2.6 (↻ đồng bộ), R (bỏ kiểm tra bản mới trỏ nhầm), K (cấp trên city view), J (thông báo desktop), E (▲ nâng cấp nhanh + trace cho Bug Report), 2.8 (tooltip số tồn kho) — commit `c78b49e`
✅ 04/10     §2.U                   U: 704 cấp > 50 từ s303 (thời gian × 2, chi phí ÷ 0,86) — commit `c78b49e`
✅ 04/10 tối §2.V                   nút ▲: tải lại town sau khi nâng cấp thành công để ô chuyển sang đang nâng — commit `cefcc92`, có trong `dist/` 21:21
✅ 04/10 tối §2.W                   extension Chrome: pattern loại trừ diễn đàn chuyển sang `exclude_globs` (manifest bị Chrome từ chối từ `e551bb8`) — commit `9c363f7`, `dist/extension/` đã build lại
✅ 05/10     §2.X                   review toàn bộ `src` (6 agent) và sửa 3 🔴 + 14 ⚠️: board chết âm thầm khi subscriber ném, vòng reload khi hết AP, "town hiện tại" bị fetch đổi, token trong Bug Report, import/XSS, rule 11, 3 file test mới — commit `1baf274` (tài liệu `772a055`), có trong `dist/` 05/10 02:03

✅ ~~Chờ capture form gửi~~: §2.A — có từ Bug Report 03/10 23:04 (§2.O phần 4)
✅ ~~Chờ người dùng thử lại~~: §2.E lỗi 3–6, §2.F → §2.P, U/V — người dùng thử 04/10 với `dist/` 09:09: tạm ok (§2.Q)
✅ ~~Chờ log~~:            §2.O phần 1 — đổi town sang M-Eretria: người dùng báo tạm ok 04/10 (§2.Q); nguyên nhân gốc chưa từng được xác định
✅ ~~Chờ code của game~~: §2.D tham số `createPopup` — xong 03/10 (§2.N phần 2)
⬜ Lượt review sau:        thử trên game thật các mục §2.D (phần "chuỗi còn sót ngoài danh sách §2.D" của §2.L phần 4 đã làm ở §2.P)
✅ 17/10     §2.Y                   Auto Wine gửi town ít giờ rượu nhất trước; hộp thoại Auto Build Settings rộng tối đa 1250px, cột "List Building" ghim, cột town cuộn ngang — commit `21464dd` (tài liệu `534f066`), chưa build
✅ 22/10     §2.Z                   ba mục 💡 của review: poll trạng thái gửi city id, Start xoá lượt nghỉ cũ, log lưu dạng chữ — commit `e7f2acb` (tài liệu `455047d`), có trong `dist/` 22/10
✅ 22/10     §2.AA                  nút Crawl: dialog chọn Building / Wine; crawl Wine Scan rồi lưu `const csv` của các town nhận — commit `e7f2acb` (tài liệu `455047d`), có trong `dist/` 22/10
✅ 22/10     §2.AB                  panel Send Resources thu gọn / mở từng nhóm và cả cửa sổ, nhớ qua tải trang — commit `e7f2acb` (tài liệu `455047d`), có trong `dist/` 22/10
✅ 26/10     §2.AC                  hai bug report: EO hết lỗi `apply`, shipment đổi town chưa tới được hoãn, log đổi town; Esc thu / mở cửa sổ — commit `fac13d6` (tài liệu `3dff502`, `0baafe6`)
✅ 26/10     §2.AD                  Auto Wine tự chọn town nguồn, bỏ town tự làm đủ rượu — commit `1c41ce8` (tài liệu `1f631d4`), có trong `dist/` 26/10 16:22
✅ 29/10     §2.AE                  queue chép vào sổ ghi chú của game, sync giữa các máy, giữ chỗ, khoá — commit `6d0c0a0` (tài liệu `b033eae`), có trong `dist/` 29/10 18:32 (có lỗi nâng cấp)
✅ 29/10 tối §2.AF                  bug report máy 2: giữ chỗ nâng cấp trước khi mở công trình; bỏ khoá; định dạng `Q2` — commit `94d359e` (tài liệu `71d5379`), có trong `dist/` 30/10 10:26, chưa thử trên game
◐ 30/10     §2.AG                  Transport Settings: tồn kho town From (dữ liệu Empire Overview) cạnh ô nhập, trừ các dòng queue — commit `ba2fb35` (tài liệu `6deabe9`), có trong `dist/` 30/10 10:26, chưa thử trên game; town chưa có số hiện `0` — người dùng chọn `—` 02/12, sửa ở §2.AX
◐ 02/11     §2.AH                  bug report 02/11: đổi town không tới nơi (M-Eretria; trả lời không reload); ghi log gọn: `provideFeedback`, tag `actionRequest`, 5 bản ghi `ikaTownSwitchTrace` + 10 dòng `ikaToolRequestTrace` vào Bug Report — commit `9cfdc97` (tài liệu `d643967`), có trong `dist/` 05/11; chờ một Bug Report có bản ghi để tìm nguyên nhân
◐ 03/11     `8d0293d`               mã phiên mới của tool được ghi vào model của trang; lệnh đổi town bị từ chối "invalid action" gửi lại một lần — commit và push; **mục riêng ở §2.AQ phần 1 (viết 26/11)**; chưa thử trên game như một lượt
✅ 05/11     §2.AI                  Crawl Wine ghi mọi town trừ town nguồn; `tools/wine-transport.js` chia rượu giữa các account (mốc chung = mức thấp nhất); Auto Wine Settings có nút Import — commit `8bf7308` (tài liệu `7816bdf`), có trong `dist/` 05/11 19:37, chưa thử trên game
✅ 05/11 tối §2.AJ                  Pirate: capture định kì, captcha (báo ngay, dừng, mở fortress, queue + keep-alive chờ tới Start Pirate), Capture Points trên panel, dialog rộng 400px — commit `7981e7d` (tài liệu `9a03cca`), có trong `dist/` 05/11 19:37, chưa thử trên game
✅ 10/11     §2.AK                  chỉ tài liệu: `project-summary.md` viết lại theo hiện trạng, `README.md` sửa 19 chỗ theo số đo trong code — commit `cda5ff0` (tài liệu `32300fb`)
◐ 11/11     §2.AL                  bug report 11/11: Start Auto Wine không chạy queue vì cờ captcha của Pirate còn giữ — bấm bắt đầu queue giờ gỡ cờ, panel có dòng "Queue held"; Pirate đổi town trước khi mở Pirate Fortress — commit `58c3da4` (tài liệu `b4e420d`), chưa thử trên game
◐ 21/11     §2.AM                  Auto Build Settings theo town, level dự kiến, kiểm queue, notepad không ghi khi building đang mở — commit `d9e42ac` + `44eb873`, chưa thử trên game
◐ 22–23/11  §2.AN                  giao diện Auto Build / Transport, Clear All, Crawl by id, review toàn `src` và sửa, bug report 23/11 — commit `1c62a7c`, `7105b25`, `349d8f3`, `4560372`, chưa thử trên game (trừ số đo người dùng gửi)
◐ 24/11     §2.AO                  extension bỏ comment (`comments: false`) — commit `d66a890`, đã push; có trong `dist/` 25/11; load trong Chrome chưa xác nhận
◐ 25/11     §2.AP                  Crawl Page + Crawl Research (mọi nhánh research); V khớp game trên 1 account; L không làm, P bỏ — commit `6ad3365`, `b3c960f`, đã push; có trong `dist/` 25/11 17:01–17:02; người dùng đã chạy crawl
◐ 26/11     §2.AQ                  viết `8d0293d`; sửa comment token của Research; +5 test Crawl; comment `barbarian.ts`; README + summary tới §2.AP — commit `3a7d2ae` (28/11), đã push 28/11
◐ 26–27/11  §2.AR                  review 4 agent, sửa mọi phát hiện trừ `parseFinances` (chờ Crawl Research mới); review theo workflow và sửa (phần 10); 1192 test — commit `3a7d2ae` + `64a1135` (28/11), đã push 28/11, chưa thử trên game
◐ 01/12     §2.AT                  tám chỗ thiếu test: hai đã được phủ, sáu có test mới (3 file mới), mỗi test đã thấy đỏ; tách `extensionManifest()`; 1225 test — commit `8cde7d2` (tài liệu `5b810c2`), đã push (kiểm 02/12)
◐ 02/12     §2.AU                  bảy lỗi đã biết (A–G): runner dừng khi không ghi được kết quả, TabLock, Pirate và lỗi mạng, AP, thứ tự preview, confirm, span sản lượng; 1241 test — commit `c562bf9` + `4f2f50e`, đã push (kiểm 02/12); có trong `dist/` 02/12 12:50–12:51 (grep, người dùng build); chưa thử trên game
◐ 02/12     §2.AV                  `logInfo` không ném khi storage đầy (hết gửi lại trong trang); gỡ setting IkaLogs; xoá hai key không còn đọc; 1244 test — commit `c562bf9` + `4f2f50e`, đã push (kiểm 02/12); có trong `dist/` 02/12 12:50–12:51 (grep, người dùng build); chưa thử trên game
◐ 02/12     §2.AW                  kết quả không ghi được giữ trong `sessionStorage`, trang sau áp thay vì gửi lại; bỏ task khi storage đầy dừng runner thay vì lặp mãi; xoá `add-script.ts`; 1251 test — commit `c562bf9` + `4f2f50e`, đã push (kiểm 02/12); có trong `dist/` 02/12 12:50–12:51 (grep, người dùng build); chưa thử trên game
◐ 02/12     §2.AX                  jQuery test về 2.2.4; rượu trên biển (chuyến tool gửi); `wine-transport.js` (dấu phẩy, ô trống); Scan đi bộ đi tiếp sau reload; toast Bug Report; ô `—`; 1273 test — commit `47e6bdb` + `3a9e170`, chưa push; có trong `dist/` 02/12 14:16 và 14:32 (grep); chưa thử trên game
◐ 02/12     §2.AY                  cấu hình Vite đọc được bằng `configLoader: 'native'` (hết cảnh báo khi build) — commit `bb3a902`, đã push (17:18, người dùng); có trong `dist/` 02/12 17:15
◐ 02/12     §2.AZ                  `stockTitle`; tiêu đề + dropdown Auto Build Settings; rượu gửi tay (board); CSV cộng rượu trên biển; file Import qua reload; toast; sức chứa tàu theo account; 1290 test — commit `f9e9773` + `39789eb`, đã push (17:18, người dùng); có trong `dist/` 02/12 17:15 (grep); chưa thử trên game
◐ 02/12     §2.BA                  `vitest.config.ts` loader native; toast Bug Report vừa trần; tóm tắt; 1293 test — commit `52c188f` + `f392371`, đã push (17:29, người dùng); phần toast **chưa có** trong `dist/` 17:15, có trong `dist/` 18:49 (userscript) / 17:48 (extension)
◐ 03/12     §2.BB                  nút Start Transport / Start Build; bỏ nút Start một vòng của Build; câu chữ theo tên nút; 1291 test — commit `ffbec93`, đã push (17:17, người dùng); có trong `dist/` 03/12 17:15; chưa thử trên game
◐ 03/12     §2.BC                  mọi chữ hiển thị về `src/core/messages/`; số / thời gian tách hiển thị; tên script và thông điệp lỗi vào messages; dấu phân cách của board; test quét giao diện; 1306 test (5 đỏ do jQuery 4, ngoài phiên) — commit `ffbec93`, đã push (17:17, người dùng); có trong `dist/` 03/12 17:15; chưa thử trên game
◐ 03/12     §2.BD                  jQuery 4: `.last()` / `.first()`; Crawl → Debug (12 phép đo, 2 bộ ghi); 1327 test — commit `e8e885e`, đã push; có trong `dist/` 03/12 18:07 (người dùng build)
◐ 03/12     §2.BE                  số đo Debug trên game (B1–B9, F); header popup theo khung; Finances theo tên; phép đo danh sách town; 1330 test — commit `e8e885e`, đã push
◐ 03/12     §2.BF                  Debug lần 2 (extension); sửa B2 (gộp / ròng), header popup, B8, bản ghi đổi town; phép đo `board`; 1337 test — commit `23e1090`, đã push
◐ 03/12     §2.BG                  board trống trên Chrome: `tabs("select")` → `tabs("option", "active")`; header popup đo được 803; 1338 test — commit `59d1f42`, đã push; đo trên game: board Chrome có số
◐ 03/12     §2.BH                  board coi `headerData` là ròng; bỏ báo động giả B1; bỏ chữ notepad khỏi file Debug; 1341 test — commit `5dcad2a`, đã push
◐ 04/12     §2.BI                  Scan nạp quân sự của từng town (`fetchTownMilitary`, board đọc HTML câu trả lời); phép đo `cityMilitary`; lỗi dòng 622 (lần này) là bộ ghi lỗi của board; 1345 test — chưa commit; có trong `dist/` 04/12 13:07 (người dùng build, grep); tab Military sau Scan chưa thử trên game
◐ 29/11     §2.AS                  Start Timer của Build không bật khi không có gì để xây (trước đó chạy mãi sau shipment của Transport); 1197 test — commit `a796cf0` + `df023e0`, đã push (kiểm 01/12); có trong `dist/` 30/11 13:30; chưa thử trên game
⬜ Chờ người dùng thử:     *(01/12: bản cần cài giờ là `dist/` người dùng build lại 01/12 (cùng nội dung với bản 30/11 13:30), có tới §2.AS; danh sách thử theo khu vực ở `docs/session-handover.md` mục G. 25/11: bản cần cài là `dist/` 25/11 17:01, có tới §2.AP; chưa có lượt thử theo danh sách này)* §2.R → §2.AB trên game (cài lại cả hai userscript từ `dist/` build 22/10 — bản 05/10 02:03 không có §2.Y trở đi); riêng E: một lần thành công (ô phải tự chuyển sang đang nâng), một lần bị từ chối, rồi Bug Report (file không còn token); danh sách thử của §2.X ở cuối mục đó
⬜ Lượt sau của review:    các mục 💡 trong `sample/review-source/review-src-2026-10-04.md` (22/10: ba mục đã sửa ở §2.Z; còn lại cần số đo hoặc người dùng chọn — handover §7)
⬜ Chờ người dùng thử:     §2.W — load lại `dist/extension` trong Chrome (tắt hai userscript trước); bản extension chưa từng chạy trên game
✅ ~~Chờ câu hỏi 2~~:      trả lời 04/10 — 2.6 ✅, 2.8 ✅ (rút gọn); ⏸ 2.7 chỉ khi có lỗi cụ thể
✅ ~~Chờ câu hỏi 3~~:      trả lời 04/10 — E, J, K ✅; R ◐; O chưa cần; F, G, I, M, N, Q không làm lúc này
✅ ~~Chờ capture: P, L~~ — có capture 25/11 (§2.AP): L không làm (người chơi tự điền), P bỏ (game có captcha)
⏸ Chờ người dùng:         R — người dùng trả lời 02/12: **có, để sau** — chờ người dùng đưa URL
◐ U (01/10, 04/10):        số game trong Constant, công thức giảm giá, cấp > 50 từ s303; ⏸ phần còn thiếu ở §2.U phần 4
◐ V (01/10):               giảm chi phí xây dựng xong; vàng scientist, dân số tối đa, hài lòng khớp game trên 1 account (25/11, §2.AP); chưa có số: priest, malus chính thể, chính thể khác
⏸ Còn mở:                 `wineSpendings` gộp hay đã trừ press (§2.AP phần 5) — cần so `ikariam.model.wineSpendings` với `headerData.wineSpendings` cùng lúc
✅ ~~Ghi lại, chưa cần làm: S, T (Auto Wine)~~ — làm 04/10 (§2.S)
```

**§2.A đi trước mọi thứ khác.** Thêm tính năng lên một tầng gửi hàng không chạy được thì không đo được gì, và mọi thử nghiệm thủ công đều vướng phải nó. **04/10:** đã sửa; người dùng thử trên game: **tạm ok** (§2.Q). Trước đó: việc đi trước là **thử nó trên game** (một lượng nhỏ), vì S, T và mọi thử nghiệm Auto Wine đều phụ thuộc nó.

Không còn việc nào "làm được ngay, không phụ thuộc gì": 1.4 xong 02/10 (§2.L). D, H và nửa sau của 2.4 đã xong ngày 28/09 (§2.G). **05/10:** việc kế tiếp là **người dùng cài lại từ `dist/` 05/10 02:03 và thử §2.R → §2.X trên game** (E kèm Bug Report), và **load lại extension Chrome** (§2.W); P, L chờ capture; R chờ câu hỏi 5 ở §6; V chờ người dùng ghi chi tiết. **Cập nhật 26/10:** bản cần cài là `dist/` build 22/10 16:37 (có §2.R → §2.AB, đã grep — handover §1); bản 05/10 02:03 chỉ tới §2.X. **Cập nhật 26/10, sau §2.AC:** bản cần cài là `dist/` build 26/10 13:56 (có §2.R → §2.AC); **không cài bản 12:28** (gửi lặp, §2.AC phần 3). Kiểm queue còn task C-Thebes sót không trước khi bật timer. Lần đổi town nào không tới nơi → bấm Bug Report ngay, để có các dòng `Town switch answered`. **Cập nhật 26/10, sau §2.AD:** bản cần cài là `dist/` build 26/10 16:22 (có §2.R → §2.AD); thử §2.AD theo đoạn "Cần thử trên game" của nó. **Cập nhật 29/10, sau §2.AE:** bản cần cài là `dist/` build 29/10 18:32 (có §2.R → §2.AE, đã grep); thử §2.AE theo đoạn "Cần thử trên game" của nó — cần hai máy (hoặc hai trình duyệt) đăng nhập cùng tài khoản. **Cập nhật 29/10 tối, sau §2.AF:** bản 18:32 làm Auto Build bấm Upgrade mà game không nhận (§2.AF) — cần **build lại** từ working tree có §2.AF rồi thử theo đoạn "Cần thử trên game" của §2.AF. **Cập nhật 30/10, sau §2.AG:** bản cần cài là `dist/` build 30/10 10:26 (có §2.AF và §2.AG, đã grep); thử §2.AF rồi §2.AG theo đoạn "Cần thử trên game" của từng mục. **Cập nhật 02/11, sau §2.AH:** cần **build lại** (`dist/` 30/10 10:26 không có §2.AH), cài lại cả hai userscript; lần đổi town nào không tới nơi → bấm Bug Report (lúc nào cũng được, 5 lần gần nhất được giữ), chép file vào `sample/`. **Cập nhật 25/11, sau §2.AP:** bản cần cài là `dist/` người dùng build 25/11 17:01–17:02 (có tới §2.AP và §2.AO); P, L đã quyết (L không làm, P bỏ); V khớp game trên 1 account; còn mở `wineSpendings` (§2.AP phần 5) và việc load extension trong Chrome; các bước thử §2.AN chưa làm. **Cập nhật 01/12:** bản cần cài là `dist/` người dùng build lại 01/12 (thay bản 30/11 13:30, cùng kích thước; có tới §2.AS, đã grep — dòng Git 01/12 ở đầu file); danh sách việc tồn đọng ở `docs/session-handover.md`.

**Hai việc phát sinh** (việc thứ nhất xong 02/10, §2.L phần 3):

- ~~**Runner chạy mọi loại task bất kể switch nào đang bật.**~~ **✅ 02/10:** runner nhận `allowsType`, mỗi timer chỉ cho chạy loại task của nó. `syncRunnerToFlags` quyết định runner _có chạy không_, không quyết định nó _được chạy gì_. Bật Build Start Timer là chạy luôn cả shipment đang xếp hàng, trong khi nút Transport vẫn ghi "Start Timer". Comment ở `app.ts` liệt kê đúng triệu chứng này như một lỗi đã sửa — nhưng bản sửa chỉ đổi _ai được start runner_.
- **`onDrain` không reset `isAutoBuildStart`.** Khi queue cạn, `setAutoStart(false)` tắt cờ Transport nhưng cờ Build giữ nguyên `true` và nhãn nút không đổi. Nút Build ghi "Stop Timer" trong khi runner đã dừng, và phải bấm hai lần mới chạy lại được. **◐ 26/09:** sửa khi cấu hình Build rỗng (timer tự tắt, §2.E lỗi 2). *(29/11, §2.AS: chỉ tắt khi queue cạn, nên sau shipment của Transport thì không tắt; giờ Start Timer của Build không bật khi không có gì để xây.)* Còn việc trong cấu hình thì cờ cố ý giữ `true` để keep-alive chạy lượt sau, như bản gốc. Việc thứ nhất (runner chạy mọi loại task) đã kiểm tra 26/09 và **không** phải nguyên nhân panel Transport tự mở; đã sửa 02/10.

---

## 6. Câu hỏi còn mở

1. ~~**Chạy 1.1 trước chứ?**~~ **Đã xong.** Probe chạy trên game thật cho kết quả: `Content-Type` là `text/html` nhưng body là JSON (nên không bao giờ được kiểm theo header), payload có mang `actionRequest`, và một request `fetchTown` mất 328–974 ms so với 2367 ms cho mỗi lần đổi town bằng cách đi bộ. 1.2 được viết dựa trên các số đo này.
2. ~~**Phase 2 có bao gồm board Empire Overview không, hay chỉ panel Send Resources?**~~ **Đã trả lời 04/10: có** — 2.6 trước, 2.8 sau, 2.7 chỉ khi có lỗi cụ thể (§2.T phần 1). Câu hỏi gốc: Board đã dùng jQuery UI tabs và kéo thả sẵn; đụng vào nó là đụng 10.767 dòng code port cơ học, rủi ro cao hơn hẳn so với làm lại panel.
3. ~~**Mục 4.2 lấy hết hay lấy một phần?**~~ **Đã trả lời 04/10:** R (tối thiểu) và K trước, rồi O, J, E; P, L khi có capture; F, G, I, M, N, Q không làm lúc này; sau đó O "chưa cần" (§2.T phần 1). Câu hỏi gốc: 22 mục (A–V); A, B, C, D, H đã xong, S và T chỉ ghi lại, U và V do người dùng đề xuất. Bạn đánh dấu mục nào cần, tôi làm theo thứ tự đó.
4. ~~**U: công thức lấy từ đâu, hay đọc số thật từ game?**~~ **Đã trả lời 29/09:** công thức; người dùng có sẵn nguồn và sẽ cung cấp sau. **Đổi 01/10:** giữ bảng `Constant`, nạp số thật từ trang Help của game (§4.2, ghi chú về U). **04/10:** thêm cấp > 50 từ trang Help của s303 (§2.U).
5. **R: có đặt bản build ở một URL công khai (ví dụ GitHub) để dùng `@updateURL` / `@downloadURL` không?** Đó là việc đưa ra ngoài, người dùng quyết. Cho tới khi có câu trả lời, hai script không có kênh cập nhật; kiểm tra cũ trỏ nhầm đã bỏ (§2.T phần 3). **Trả lời 02/12: có, để sau** — người dùng đưa URL khi có; tới lúc đó vẫn không có kênh cập nhật.
