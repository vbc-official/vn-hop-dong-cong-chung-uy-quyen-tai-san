# Chuẩn bị Hồ sơ và Dự thảo Hợp đồng Công chứng Ủy quyền, Mua bán, Thuê Tài sản

> **Nhóm chuyên môn:** Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính | **Kho độc lập:** `vbc-official/vn-hop-dong-cong-chung-uy-quyen-tai-san` | **Giấy phép:** MIT

Hướng dẫn lập bộ hồ sơ và dự thảo hợp đồng công chứng (ủy quyền cá nhân/doanh nghiệp, mua bán, thuê dài hạn, chuyển nhượng tài sản) đúng quy định Luật Công chứng.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Chuẩn bị Hồ sơ và Dự thảo Hợp đồng Công chứng Ủy quyền, Mua bán, Thuê Tài sản** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 2 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 2 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 2 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Thực hiện giao dịch bắt buộc công chứng hoặc muốn công chứng để tăng giá trị chứng cứ.
- Cần kiểm tra đủ giấy tờ gốc trước khi đến Phòng/Văn phòng công chứng.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `vn-hop-dong-cong-chung-uy-quyen-tai-san` để thực hiện: Chuẩn bị Hồ sơ và Dự thảo Hợp đồng Công chứng Ủy quyền, Mua bán, Thuê Tài sản."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Chuẩn bị Hồ sơ và Dự thảo Hợp đồng Công chứng Ủy quyền, Mua bán, Thuê Tài sản."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Chuẩn bị Hồ sơ và Dự thảo Hợp đồng Công chứng Ủy quyền, Mua bán, Thuê Tài sản."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Công chứng và Bộ luật Dân sự 2015.
- Quy chuẩn trình bày văn bản A4 chuẩn Nhà nước.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Loại giao dịch công chứng** | Hợp đồng ủy quyền, mua bán, cho thuê, thế chấp hoặc di chúc/thừa kế. |
| **Giấy tờ nhân thân & Tài sản** | CCCD/VNeID, đăng ký kết hôn/xác nhận độc thân, Giấy chứng nhận quyền sở hữu. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Loại giao dịch công chứng": "<Hợp đồng ủy quyền, mua bán, cho thuê, thế chấp h>",
  "Giấy tờ nhân thân & Tài sản": "<CCCD/VNeID, đăng ký kết hôn/xác nhận độc thân, G>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm tra thành phần hồ sơ nhân thân và tài sản
  - Xác minh tình trạng hôn nhân để xác định tài sản chung hay tài sản riêng.
  - Kiểm tra tài sản có đang bị thế chấp, kê biên hay tranh chấp hay không.

### Bước 2: Soạn dự thảo hợp đồng và thực hiện công chứng
  - Soạn rõ phạm vi ủy quyền, thời hạn ủy quyền, quyền và nghĩa vụ các bên theo khổ A4 chuẩn.
  - Nộp hồ sơ tại tổ chức hành nghề công chứng và ký trực tiếp trước mặt công chứng viên.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Hợp đồng chuyển nhượng quyền sử dụng đất, nhà ở bắt buộc phải công chứng/chứng thực theo luật định.
- Người được ủy quyền không được vượt quá phạm vi ghi trong hợp đồng ủy quyền.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Thiếu chữ ký đồng ý của vợ/chồng đối với tài sản chung trong thời kỳ hôn nhân.
- [!] Ghi phạm vi ủy quyền chung chung khiến cơ quan tiếp nhận từ chối giải quyết.

### Checklist đầu ra bắt buộc
- [ ] Checklist đầy đủ giấy tờ gốc mang đi công chứng
- [ ] Bản dự thảo hợp đồng ủy quyền/giao dịch rõ ràng, đúng pháp luật

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/vn-hop-dong-cong-chung-uy-quyen-tai-san.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\vn-hop-dong-cong-chung-uy-quyen-tai-san` (Windows) hoặc `~/.gemini/config/plugins/vn-hop-dong-cong-chung-uy-quyen-tai-san` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/vn-hop-dong-cong-chung-uy-quyen-tai-san/` vào `.agents/skills/vn-hop-dong-cong-chung-uy-quyen-tai-san` hoặc `.claude/skills/vn-hop-dong-cong-chung-uy-quyen-tai-san`.

### Cấu trúc tệp trong Repository
```text
vn-hop-dong-cong-chung-uy-quyen-tai-san/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/vn-hop-dong-cong-chung-uy-quyen-tai-san/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
