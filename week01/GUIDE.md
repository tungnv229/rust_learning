# Kế hoạch Học Tuần 1: Nền tảng, Tooling & Tư duy Ownership

**Mục tiêu Tuần 1:** Chuyển đổi tư duy từ kiểu động & Garbage Collector của Python sang kiểu tĩnh, **Ownership**, **Borrowing**, và **Zero-copy Slices (`&str`)** của Rust — nền tảng cốt lõi giúp Rust xử lý dữ liệu và API nhanh gấp hàng chục lần Python.

---

## Lịch trình 7 Ngày (1.5 – 2 giờ/ngày)

### Ngày 1: Làm quen Cargo & Khác biệt cú pháp với Python
1. Đọc & chạy thử crate đối chiếu Python vs Rust:
   ```bash
   cargo run -p day01_python_to_rust
   ```
2. Mở file `week01/day01_python_to_rust/src/main.rs`, đọc kỹ từng hàm và thử cố tình sửa code để xem trình biên dịch `rustc` báo lỗi chi tiết như thế nào.
3. Làm **Rustlings** (`cd rustlings && rustlings`):
   - [ ] `00_intro` (`intro1`, `intro2`)
   - [ ] `01_variables` (`variables1` → `variables6`)

### Ngày 2: Kiểu dữ liệu tĩnh, Hàm & Expression-oriented Rust
- Trong Python, bạn có `x if cond else y`. Trong Rust, **hầu hết mọi khối `{ ... }` đều là biểu thức trả về giá trị** (chú ý dấu `;` ở dòng cuối hàm!).
- Đọc *The Rust Book*: Chương 3 (Common Programming Concepts).
- Làm **Rustlings**:
  - [ ] `02_functions` (`functions1` → `functions5`)
  - [ ] `03_if` (`if1` → `if3`)
  - [ ] `04_primitive_types` (`primitive_types1` → `primitive_types6`)

### Ngày 3: Vectors & Sự khác biệt cốt lõi Stack vs Heap
- Đối chiếu `list` trong Python với `Vec<T>` và `[T; N]` trong Rust: `Vec<T>` bắt buộc chứa các phần tử cùng kiểu `T` nằm liền kề nhau trên RAM (cache-friendly — lý do tính toán số liệu trên Rust/Polars cực nhanh).
- Làm **Rustlings**:
  - [ ] `05_vecs` (`vec1`, `vec2`)

### Ngày 4 & 5: Trái tim của Rust — Ownership & Move Semantics
- Đọc *The Rust Book*: Chương 4.1 & 4.2 (What is Ownership? & References and Borrowing).
- **Điểm mấu chốt cho Python Dev:**
  - Trong Python: `b = a` chỉ tăng biến đếm tham chiếu (`sys.getrefcount`), cả `a` và `b` cùng trỏ tới 1 list trên Heap (dễ gây bug sửa nhầm dữ liệu ở hàm khác!).
  - Trong Rust: Với dữ liệu trên Heap (`String`, `Vec`), `let b = a;` **chuyển hẳn quyền sở hữu (Move)** sang `b`, biến `a` lập tức bị vô hiệu hóa lúc compile. Muốn chỉ cho hàm khác "xem nhờ" hoặc "sửa nhờ", ta dùng **Borrowing** (`&a` hoặc `&mut a`).
- Làm **Rustlings**:
  - [ ] `06_move_semantics` (`move_semantics1` → `move_semantics5`)

### Ngày 6: String vs `&str` (Vũ khí Zero-Copy khi xử lý Data)
- Đọc *The Rust Book*: Chương 4.3 (The Slice Type).
- Hiểu vì sao hàm nhận tham số nên ưu tiên nhận `input: &str` thay vì `input: String` hoặc `input: &String` (nhận được cả chuỗi tĩnh lẫn slice của `String` mà không tốn 1 byte cấp phát RAM mới).
- Xem trước bài `09_strings` trong Rustlings nếu còn thời gian.

### Ngày 7: Thực chiến Mini-Project 1 (`mini_csv_stats`)
Mở thư mục `week01/mini_csv_stats`:
1. Đọc `src/lib.rs` và `src/main.rs` để xem cách Rust bóc tách từng dòng dữ liệu log API (`sample_data/api_metrics.csv`) bằng `&str` (zero-copy).
2. Chạy kiểm tra phần khung có sẵn:
   ```bash
   cargo test -p mini_csv_stats
   ```
3. **Thử thách cuối tuần:** Trong `week01/mini_csv_stats/src/lib.rs` có **3 hàm bài tập** đang để `todo!()` kèm 3 bài test đánh dấu `#[ignore]`:
   - `filter_slow_requests`: Lọc các dòng log có `latency_ms >= threshold_ms`.
   - `error_rate_percent`: Tính tỷ lệ phần trăm request bị lỗi (`status_code >= 400`).
   - `total_payload_for_endpoint`: Tính tổng dung lượng `payload_bytes` của riêng một endpoint chỉ định (ví dụ `"/api/v1/ingest"`).
4. Bỏ `#[ignore]` hoặc chạy lệnh dưới đây cho tới khi toàn bộ test xanh 100%:
   ```bash
   cargo test -p mini_csv_stats -- --include-ignored
   ```
