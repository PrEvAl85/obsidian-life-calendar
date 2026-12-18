# My Life Calendar

🌐 [English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Türkçe](README.tr.md) · [Tiếng Việt](README.vi.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Bahasa Indonesia](README.id.md) · [Nederlands](README.nl.md)

Chế độ xem cuộc đời theo tuần cho Obsidian: toàn bộ cuộc đời bạn dưới dạng một lưới các ô hình trái tim (52 cột = số tuần trong năm, mỗi hàng = một năm), cùng với nhật ký tích hợp, sự kiện và bản sao lưu JSON (nhập/xuất) tương thích với ứng dụng Android **Life Calendar**.

> Dựa trên ý tưởng [Life in Weeks](https://waitbutwhy.com/2014/05/life-weeks.html) của WaitButWhy. Phong cách hình ảnh tương ứng: những tuần đã sống là trái tim đỏ ♥, những tuần trong tương lai là trái tim xám ♡, tuần sinh nhật có màu xanh lá, sự kiện là những trái tim mang màu riêng của chúng, và những tuần có bài viết nhật ký sẽ có một chấm vàng.

## Cài đặt

### Từ danh mục plugin cộng đồng

1. Trong Obsidian: **Settings → Community plugins → Browse**.
2. Tìm kiếm **My Life Calendar** — plugin được liệt kê trong danh mục Obsidian dưới tên này, chứ không chỉ là Life Calendar — rồi cài đặt.
3. Bật plugin và tắt **Restricted mode** nếu được nhắc.

> Cài đặt thủ công (nếu plugin chưa hiển thị trong danh mục — ví dụ trong khi hồ sơ gửi duyệt đang được xem xét):
>
> 1. Tải bản phát hành mới nhất hoặc build từ mã nguồn (xem bên dưới).
> 2. Sao chép thư mục chứa `main.js`, `manifest.json`, `styles.css` vào vault của bạn:
>    `<YourVault>/.obsidian/plugins/my-life-calendar/`
> 3. Trong Obsidian: **Settings → Community plugins → Reload plugins** (hoặc khởi động lại Obsidian), sau đó bật **My Life Calendar**.

## Lần khởi chạy đầu tiên (hướng dẫn ban đầu)

Khi bạn bật plugin lần đầu tiên, plugin sẽ hỏi **ngày sinh** của bạn (bắt buộc — lưới bắt đầu từ đó). Sau khi lưu, plugin tạo các thư mục riêng để không bao giờ xung đột với các ghi chú khác của bạn:

- `Life Calendar/Journal/` — bài viết nhật ký hằng ngày, mỗi ngày một tệp (`DD.MM.YYYY.md`);
- `Life Calendar/Events.md` — sự kiện trong YAML-frontmatter (`date`, `color`, `title`);
- `Life Calendar/backup.json` — tệp sao lưu JSON (nhập/xuất).

Tất cả đường dẫn đều có thể cấu hình trong phần cài đặt của plugin.

## Tính năng

- **Lưới cuộc đời**: trái tim cho mỗi tuần kể từ ngày sinh của bạn trong suốt tuổi thọ (mặc định 100 năm, có thể cấu hình từ 50–120).
- **Chú giải**: ngày sinh, hôm nay, tuổi (năm + tuần), số tuần có bài viết.
- **Tooltip**: di chuột qua một trái tim để xem các bài viết của tuần đó. Đối với những tuần có bài viết, một tooltip tương tác sẽ xuất hiện với bảng màu (8 màu) và bảng màu viền (8 màu viền) — nhấp vào một ô màu để đổi màu trái tim, nhấp lại (hoặc nút ✕) để đặt lại. Cài đặt được lưu lại và áp dụng ngay lập tức.
- **Nhấp vào một tuần**: mở cửa sổ tuần với các bài viết nhật ký và sự kiện của tuần đó. Mỗi bài viết có nút **📄 Open note** để mở tệp của ngày hôm đó.
- **Kế hoạch và kết quả năm**: nhấp vào tuổi ở bên trái để chỉnh sửa kế hoạch của năm, hoặc nhấp vào năm ở bên phải để viết kết quả của năm đó. Ghi chú là các tệp Markdown `YYYY-plan.md` và `YYYY-summary.md` trong `Life Calendar/Years/`, và một chấm cạnh nhãn đánh dấu một ghi chú đã có nội dung.
- **🗓 Chế độ lưới năm**: nút **🗓 Years** trên thanh công cụ chuyển lưới tuần sang lưới một ô mỗi năm (10 cột, 5 cột trên màn hình hẹp) được tô màu theo các vùng cuộc đời (chuyển màu chéo khi vùng thay đổi trong cùng một năm), với nhãn năm và vùng hiện tại cùng các chấm đánh dấu cho kế hoạch, kết quả, bài viết nhật ký và sự kiện. Nút **📅 Weeks** chuyển lại về lưới trái tim tiêu chuẩn. Nhấp vào bất kỳ năm nào để mở chế độ xem chi tiết: kế hoạch và kết quả với các nút chỉnh sửa, vùng cuộc đời, bài viết nhật ký (Markdown được hiển thị với các thẻ tag và nút mở ghi chú của ngày) và sự kiện.
- **➕ Thêm bài viết nhật ký**: ngày + văn bản → được nối thêm vào tệp của ngày trong `Life Calendar/Journal/`.
- **Sự kiện**: thêm / chỉnh sửa / xóa (ngày, tiêu đề, màu) thông qua cửa sổ Events hoặc bảng lệnh. Sự kiện hiển thị dưới dạng trái tim có màu trên lưới.
- **🎨 Vùng cuộc đời**: đánh dấu các giai đoạn của cuộc đời (ví dụ: phổ thông, đại học, sự nghiệp) bằng nền màu pastel trải ngang qua những tuần mà chúng bao phủ. Mở thông qua nút **Zones** trên thanh công cụ hoặc bảng lệnh: thêm tiêu đề, ngày bắt đầu và ngày kết thúc, rồi chọn một màu pastel. Khi các vùng chồng lên nhau, màu của vùng mới hơn được hiển thị; tooltip liệt kê tất cả các vùng chồng lấn. Vùng được lưu trong cài đặt và được đưa vào bản sao lưu.
- **📤 Xuất bản sao lưu**: tạo `Life Calendar/backup.json` với toàn bộ dữ liệu của plugin: `version`, `birthDate`, `lifespanYears`, `entries`, `events` (đúng định dạng JSON mà BackupManager của ứng dụng Android nhập), cùng các khóa bổ sung mà ứng dụng Android bỏ qua (`ignoreUnknownKeys`): `zones`, `yearNotes` (kế hoạch và kết quả của năm), `custom` (màu và viền theo từng tuần) và `settings` (thư mục, đường dẫn tệp sự kiện/xuất, ngôn ngữ). Nhập tệp vào ứng dụng Android (Profile → backup) hoặc vào một vault Obsidian khác.
- **📥 Nhập bản sao lưu**: khôi phục bản sao lưu như một ảnh chụp toàn bộ của vault nguồn — ngày sinh và tuổi thọ, cài đặt (thư mục, đường dẫn tệp, ngôn ngữ), bài viết nhật ký, sự kiện, kế hoạch và kết quả năm, vùng cuộc đời và màu/viền của tuần đều được tái tạo từ tệp; các ngày nhật ký, sự kiện, ghi chú năm, vùng và kiểu tuần tùy chỉnh hiện có đều bị thay thế. Các bản sao lưu cũ không có những khóa bổ sung mới hơn (`zones`, `yearNotes`, `custom`, `settings`) vẫn được hỗ trợ: những phần đó được giữ nguyên, trong khi bài viết, sự kiện và ngày sinh/tuổi thọ được khôi phục. Dùng tính năng này để chuyển lịch sang tài khoản Obsidian mới hoặc khôi phục từ bản xuất của Android.
- **📜 Feed**: toàn bộ nhật ký trong một danh sách — nút **Feed** trên thanh công cụ mở một cửa sổ với tất cả bài viết được nhóm theo năm, tháng và ngày. Tìm kiếm văn bản, lọc theo khoảng ngày, bộ lọc "chỉ có hình ảnh", nút chuyển đổi sắp xếp (mới nhất trước / cũ nhất trước), cùng với việc mở ghi chú của ngày (**📄**), chỉnh sửa, xóa và sắp xếp lại thứ tự bài viết ngay từ danh sách.
- **Lệnh** (bảng lệnh):
  - `My Life Calendar: Open Life Calendar`
  - `My Life Calendar: Add entry to journal`
  - `My Life Calendar: Events (add / edit / delete)`
  - `My Life Calendar: Zones (add / edit / delete)`
  - `My Life Calendar: Export backup (JSON)`
  - `My Life Calendar: Import from backup (JSON)`

## Vùng cuộc đời (các giai đoạn cuộc sống)

Vùng cuộc đời cho phép bạn đánh dấu các giai đoạn của cuộc sống — phổ thông, đại học, công việc, hôn nhân, v.v. — bằng một dải màu pastel liên tục trải qua những tuần mà chúng bao phủ, để bạn có thể thấy ngay mỗi tuần thuộc giai đoạn nào của cuộc đời.

### Cách tạo một vùng

1. Mở chế độ xem **Life Calendar**.
2. Nhấp vào nút **🎨 Zones** trên thanh công cụ, hoặc chạy lệnh `My Life Calendar: Zones (add / edit / delete)`.
3. Trong cửa sổ **Zones**, nhấp vào **➕** (Add).
4. Điền vào biểu mẫu:
   - **Name** — ví dụ: "University" (bắt buộc);
   - **Start date** — ngày bắt đầu giai đoạn;
   - **End date** — ngày kết thúc giai đoạn (không được sớm hơn ngày bắt đầu);
   - **Color** — chọn một trong 8 màu pastel từ bảng màu.
5. Nhấp **Save**. Vùng được tô trên lưới thành một dải liền mạch bắt đầu từ tuần chứa ngày bắt đầu và kết thúc ở tuần chứa ngày kết thúc.

### Chỉnh sửa và xóa

- **Edit**: mở cửa sổ Zones và nhấp vào hàng của vùng — biểu mẫu chỉnh sửa sẽ mở với cùng các trường.
- **Delete**: trong cửa sổ Zones, nhấp **🗑** bên cạnh vùng.

### Hình thức hiển thị

- Dải màu là một **vùng tô liên tục** phía sau các trái tim: không có khoảng trống giữa các ô trái tim hoặc giữa các năm.
- Lớp tô nằm ở **lớp dưới cùng** — việc thay đổi màu hoặc viền của trái tim không bao giờ che khuất vùng phía sau.
- **Các vùng chồng lấn**: khi hai vùng bao phủ cùng những tuần, màu của vùng có **ngày bắt đầu muộn hơn** được hiển thị đè lên trên; di chuột qua tuần như vậy sẽ liệt kê **tất cả** các vùng chồng lấn trong tooltip (cùng khoảng ngày của chúng).
- Dải vùng chỉ là một dấu đánh dấu trực quan: nó không tạo ra ghi chú hay sự kiện.

### Vùng được lưu ở đâu

Các vùng được lưu trong cài đặt của plugin. Khi bạn **📤 xuất** bản sao lưu, các vùng được ghi vào `backup.json` dưới khóa `zones` (màu ở dạng ARGB, giống như sự kiện). **📥 Nhập** sẽ thay thế các vùng của vault bằng các vùng từ bản sao lưu. Ứng dụng Android bỏ qua khóa `zones`, nên tệp vẫn tương thích.

## 📜 Bảng tin bài viết

Bảng tin là một danh sách theo thứ tự thời gian duy nhất gồm tất cả các bài viết nhật ký từ `Life Calendar/Journal/`. Nó rất tiện để duyệt toàn bộ lịch sử cùng lúc, tìm một bài viết theo văn bản hoặc hình ảnh, và chỉnh sửa mà không cần mở tệp thủ công.

### Cách mở

1. Mở chế độ xem **Life Calendar**.
2. Nhấp vào nút **📜 Feed** trên thanh công cụ.

### Những gì nó có thể làm

- **Nhóm**: các bài viết được nhóm theo năm → tháng → ngày; mỗi tiêu đề ngày hiển thị ngày và thứ trong tuần.
- **Tìm kiếm văn bản**: trường tìm kiếm lọc các bài viết theo nội dung (bao gồm cả liên kết wiki và chú thích hình ảnh).
- **Lọc theo khoảng ngày**: các trường **From** / **To** giới hạn phạm vi hiển thị.
- **Chỉ có hình ảnh**: hộp kiểm chỉ giữ lại những bài viết chứa `![[images]]`.
- **Sắp xếp**: nút ⬇/⬆ chuyển đổi giữa mới nhất trước và cũ nhất trước.
- **Thao tác với bài viết** (góc trên bên phải của mỗi thẻ):
  - **📄** — mở ghi chú của ngày (tệp `DD.MM.YYYY.md`);
  - **▲ / ▼** — di chuyển bài viết lên/xuống trong ngày (sắp xếp lại các khối trong tệp của ngày);
  - **✏️** — chỉnh sửa ngày và văn bản (liên kết wiki và hình ảnh được giữ nguyên);
  - **🗑** — xóa bài viết (có xác nhận).

Các bài viết được hiển thị dưới dạng Markdown trực tiếp: liên kết wiki có thể nhấp được và hình ảnh hiển thị ngay trong danh sách.

## Cài đặt

- Ngày sinh
- Tuổi thọ (50–120 năm)
- Ngôn ngữ: tự động (ngôn ngữ của Obsidian) / tiếng Nga / tiếng Anh
- Thư mục nhật ký, tệp sự kiện, đường dẫn tệp xuất
- Vùng cuộc đời (thêm / chỉnh sửa / xóa qua cửa sổ Zones)
- Đặt lại màu/viền trái tim

## Phát triển

Yêu cầu: Node.js ≥ 18.

```
npm install
npm run dev     # watch mode
npm run build   # production build -> main.js
```

## Ủng hộ dự án

Ứng dụng miễn phí và không có quảng cáo, được phát triển trong thời gian rảnh của tôi. Bạn có thể ủng hộ bằng cách:

- ⭐ gắn sao cho kho lưu trữ;
- kể cho bạn bè về dự án;
- báo lỗi và ý tưởng trong mục Issues.

**Hỗ trợ tài chính:**

- ☕ **Boosty** — https://boosty.to/pws/donate
- 🍩 **DonationAlerts** — https://www.donationalerts.com/r/photowithoutstudio

**Tiền mã hóa:**

- USDT (TRC20): `TRcWS42MhyFRGdGSc6LqTH8CdTy6pLUMn6`
- USDT (BEP20): `0x0905134db34d8d54abf5b60a55406821ed7b8de0`
- BTC: `17hDrZL62DBpTjK6xNCGFFG682jN9PiVF1`
- TON: `UQCzoPJlYLHSoFGmRyh_-_ox1nOMCzx3LwG79xPR5pbjs3Aq`

## Liên hệ

- **Telegram:** [GraphiCoreOne](https://t.me/GraphiCoreOne) — câu hỏi, phản hồi và ý tưởng.

## Giấy phép

MIT
