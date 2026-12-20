# 🪐 CTLAS — Interactive Astrophysics & Space Encyclopedia (EN / VI)

Website tương tác toàn diện từ **Cơ bản (Basic)** → **Trung cấp (Intermediate)** → **Nâng cao (Advanced)** về **Vũ trụ học, Hệ Mặt Trời & Ngoại hành tinh, Tốc độ ánh sáng ($c$), Năm ánh sáng ($ly$), Hình ảnh quan sát thực tế (NASA / ESA / JWST / Hubble / EHT)** và **Hình ảnh / Phòng thí nghiệm mô phỏng vật lý thiên văn**, với ngôn ngữ mặc định là **Tiếng Anh (English)** và hỗ trợ chuyển đổi tức thì **English ⇄ Tiếng Việt** cùng **Chế độ Tối (Dark) ⇄ Sáng (Light)**.

---

## ✨ Tính năng nổi bật

1. **🌐 Song ngữ Anh – Việt (`EN ⇄ VI`, mặc định English) & 🌗 Chế độ Sáng – Tối (`Dark ⇄ Light`)**
   - Dịch toàn bộ 100% nội dung học thuật, công thức, thông số hành tinh, mô phỏng Canvas và máy tính vật lý không cần tải lại trang.
   - Độ tương phản màu sắc đạt chuẩn khả năng tiếp cận WCAG AA+ ở cả hai giao diện Sáng và Tối.

2. **🌌 Vũ Trụ Học & Hệ Thống 18 Chuyên Đề Phân Tầng (`Cơ bản → Trung cấp → Nâng cao`)**
   - Biên niên sử 8 kỷ nguyên từ Thời đại lượng tử Planck ($10^{-43}\text{ s}$), Lạm phát vũ trụ, Bức xạ nền Vi sóng CMB ($z \approx 1090$) đến sự giãn nở gia tốc do Năng lượng tối ($\Lambda\text{CDM}$: 68,3% Năng lượng tối • 26,8% Vật chất tối • 4,9% Vật chất thường).
   - Bộ lọc trực tiếp theo cấp độ, chủ đề và ô tìm kiếm công thức / khái niệm.

3. **🪐 Mô Phỏng Quỹ Đạo Hệ Mặt Trời (Keplerian Orrery) & Hồ Sơ 11 Thiên Thể**
   - Mô phỏng Canvas 60fps gồm Mặt Trời, 8 hành tinh, vành đai tiểu hành tinh, Sao Diêm Vương và ngoại hành tinh TRAPPIST-1e.
   - Máy tính cân nặng theo trọng lực bề mặt từng hành tinh + Cửa sổ chi tiết chuyển đổi giữa **Ảnh chụp tàu vũ trụ NASA thực tế** và **Mô phỏng mặt cắt cấu trúc nội tại**.

4. **⚡ Phòng Thí Nghiệm Tốc Độ Ánh Sáng ($c = 299.792.458\text{ m/s}$) & Thuyết Tương Đối Hẹp**
   - Đường đua xung Photon thời gian thực (so sánh $1c$ với tàu nhanh nhất nhân loại Parker Solar Probe $192\text{ km/s}$).
   - Máy tính Hệ số Lorentz ($\gamma = 1/\sqrt{1 - v^2/c^2}$), giãn thời gian ($\Delta t = \gamma \Delta \tau$) và co độ dài ($L = L_0/\gamma$) cho hành trình tới Proxima Centauri.

5. **📏 Bộ Chuyển Đổi Năm Ánh Sáng (`ly`, `pc`, `AU`, `km`) & Bậc Thang Khoảng Cách Vũ Trụ**
   - Giải thích rõ bản chất năm ánh sáng là đơn vị khoảng cách ($\approx 9,461 \times 10^{12}\text{ km}$) và thời gian nhìn ngược về quá khứ (*Lookback Time*).

6. **🔭 Đối Chiếu Hình Ảnh Thực Tế vs. Hình Ảnh Mô Phỏng + Mô Phỏng Hố Đen Kerr**
   - Thanh trượt kéo đối chiếu trực tiếp (**Split-Screen Before/After Slider**) giữa ảnh chụp thật (EHT M87*, Planck CMB, JWST Carina Nebula) và ảnh mô phỏng siêu máy tính (GRMHD Ray-Tracing, $\Lambda\text{CDM}$, Đĩa tiền hành tinh).
   - Phòng mô phỏng tương tác trực tiếp **Thấu kính hấp dẫn & Tăng sáng Doppler quanh Hố đen Kerr**.

---

## 🚀 Cách mở và sử dụng

### Cách 1: Mở trực tiếp không cần cài đặt
Nhấp đúp vào file [`index.html`](./index.html) bằng Chrome, Edge hoặc Firefox.

### Cách 2: Chạy qua Local Web Server
```powershell
powershell -ExecutionPolicy Bypass -File .\start-server.ps1 -Port 8090
```
Sau đó mở trình duyệt tại `http://localhost:8090`.
